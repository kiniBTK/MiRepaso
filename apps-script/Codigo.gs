/**
 * Mi repaso · servidor en Google Apps Script
 * Guarda usuarios (con PIN) y progreso en esta hoja de cálculo.
 *
 * Instalación (una sola vez):
 * 1. Crea una hoja de Google nueva. Extensiones › Apps Script. Pega este código.
 * 2. Ejecuta la función `configurar` (pide permisos la primera vez).
 *    Crea las pestañas «Usuarios» y «Progreso».
 * 3. En «Usuarios», añade una fila: usuario y pin (4 números). Deja vacías «token», «avatar» y «color».
 * 4. Implementar › Nueva implementación › Tipo: Aplicación web.
 *    Ejecutar como: Yo. Quién tiene acceso: Cualquier usuario.
 * 5. Copia la URL que termina en /exec y ponla en config.js del repo.
 *
 * Si cambias el código: Implementar › Gestionar implementaciones › Editar › Versión nueva.
 * Así la URL no cambia.
 */

const HOJA_USUARIOS = 'Usuarios';
const HOJA_PROGRESO = 'Progreso';
const MAX_FALLOS = 8;        // intentos de PIN fallidos antes de bloquear
const BLOQUEO_SEG = 15 * 60; // 15 minutos

function configurar() {
  const ss = SpreadsheetApp.getActive();
  const u = ss.getSheetByName(HOJA_USUARIOS) || ss.insertSheet(HOJA_USUARIOS);
  if (u.getLastRow() === 0) u.appendRow(['usuario', 'pin', 'token', 'avatar', 'color']);
  else if (u.getRange(1, 4).getValue() === '') u.getRange(1, 4, 1, 2).setValues([['avatar', 'color']]);
  u.getRange('B:B').setNumberFormat('@'); // PIN como texto, para no perder ceros
  const p = ss.getSheetByName(HOJA_PROGRESO) || ss.insertSheet(HOJA_PROGRESO);
  if (p.getLastRow() === 0) p.appendRow(['id', 'fecha', 'usuario', 'tema', 'aciertos', 'total', 'estrellas', 'guardado']);
  u.setFrozenRows(1); p.setFrozenRows(1);
}

function doGet() {
  return json_({ ok: true, app: 'Mi repaso' });
}

function doPost(e) {
  let r;
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.accion === 'login') r = login_(d);
    else if (d.accion === 'guardar') r = guardar_(d);
    else if (d.accion === 'progreso') r = progreso_(d);
    else if (d.accion === 'perfil') r = perfil_(d);
    else r = { ok: false, error: 'Acción desconocida.' };
  } catch (err) {
    r = { ok: false, error: 'Error del servidor: ' + err };
  }
  return json_(r);
}

function login_(d) {
  const usuario = norm_(d.usuario);
  const cache = CacheService.getScriptCache();
  const clave = 'fallos_' + usuario;
  const fallos = Number(cache.get(clave) || 0);
  if (fallos >= MAX_FALLOS) return { ok: false, error: 'Demasiados intentos. Espera 15 minutos.' };

  const sh = hoja_(HOJA_USUARIOS);
  const filas = sh.getDataRange().getValues();
  for (let i = 1; i < filas.length; i++) {
    if (norm_(filas[i][0]) === usuario && String(filas[i][1]).trim() === String(d.pin).trim()) {
      let token = String(filas[i][2] || '');
      if (!token) {
        token = Utilities.getUuid();
        sh.getRange(i + 1, 3).setValue(token);
      }
      cache.remove(clave);
      const nombre = String(filas[i][0]);
      return { ok: true, usuario: nombre, token: token, avatar: String(filas[i][3] || ''),
               color: String(filas[i][4] || ''), intentos: leer_(nombre) };
    }
  }
  cache.put(clave, String(fallos + 1), BLOQUEO_SEG);
  return { ok: false, error: 'Usuario o PIN incorrecto.' };
}

function guardar_(d) {
  const usuario = usuarioDeToken_(d.token);
  if (!usuario) return { ok: false, sesion: false, error: 'La sesión ha caducado. Vuelve a entrar.' };
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = hoja_(HOJA_PROGRESO);
    const ids = new Set(sh.getRange(1, 1, Math.max(sh.getLastRow(), 1), 1).getValues().map(f => String(f[0])));
    const filas = (d.intentos || [])
      .filter(x => x && x.id && !ids.has(String(x.id)))
      .map(x => [String(x.id), String(x.fecha), usuario, String(x.tema), Number(x.ok) || 0,
                 Number(x.total) || 0, Number(x.estrellas) || 0, new Date()]);
    if (filas.length) sh.getRange(sh.getLastRow() + 1, 1, filas.length, filas[0].length).setValues(filas);
    return { ok: true, guardados: filas.length };
  } finally {
    lock.releaseLock();
  }
}

function progreso_(d) {
  const usuario = usuarioDeToken_(d.token);
  if (!usuario) return { ok: false, sesion: false, error: 'La sesión ha caducado. Vuelve a entrar.' };
  const f = filaUsuario_(usuario);
  return { ok: true, avatar: f.avatar, color: f.color, intentos: leer_(usuario) };
}

// Guarda el personaje (un emoji) y el color elegidos
function perfil_(d) {
  const usuario = usuarioDeToken_(d.token);
  if (!usuario) return { ok: false, sesion: false, error: 'La sesión ha caducado. Vuelve a entrar.' };
  const avatar = String(d.avatar || '').slice(0, 8);
  const color = /^#[0-9a-f]{6}$/i.test(d.color) ? d.color : '';
  hoja_(HOJA_USUARIOS).getRange(filaUsuario_(usuario).fila, 4, 1, 2).setValues([[avatar, color]]);
  return { ok: true };
}

/* ---------- utilidades ---------- */
function leer_(usuario) {
  const filas = hoja_(HOJA_PROGRESO).getDataRange().getValues();
  const out = {};
  for (let i = 1; i < filas.length; i++) {
    const f = filas[i];
    if (norm_(f[2]) !== norm_(usuario)) continue;
    const fecha = f[1] instanceof Date ? Utilities.formatDate(f[1], 'Europe/Madrid', 'yyyy-MM-dd') : String(f[1]);
    (out[f[3]] = out[f[3]] || []).push({ id: String(f[0]), fecha: fecha, ok: Number(f[4]), total: Number(f[5]), estrellas: Number(f[6]) });
  }
  return out;
}
function filaUsuario_(usuario) {
  const filas = hoja_(HOJA_USUARIOS).getDataRange().getValues();
  for (let i = 1; i < filas.length; i++) {
    if (norm_(filas[i][0]) === norm_(usuario)) return { fila: i + 1, avatar: String(filas[i][3] || ''), color: String(filas[i][4] || '') };
  }
  return { fila: 0, avatar: '', color: '' };
}
function usuarioDeToken_(token) {
  if (!token) return null;
  const filas = hoja_(HOJA_USUARIOS).getDataRange().getValues();
  for (let i = 1; i < filas.length; i++) if (String(filas[i][2]) === String(token)) return String(filas[i][0]);
  return null;
}
function hoja_(nombre) {
  const sh = SpreadsheetApp.getActive().getSheetByName(nombre);
  if (!sh) throw new Error('Falta la pestaña «' + nombre + '». Ejecuta configurar().');
  return sh;
}
function norm_(s) { return String(s || '').trim().toLowerCase(); }
function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
