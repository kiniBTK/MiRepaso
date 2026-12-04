# Mi repaso

App de repaso escolar para 2º de primaria. HTML sin dependencias, con temas por asignatura y fecha de examen.

## Archivos

- `artifact.html`: versión publicada como app privada en Claude. Es la que se usa en la tablet. No lleva `<html>`, `<head>` ni `<body>` porque Claude los añade al publicar.
- `REPASO.html`: la misma app como archivo suelto, para abrirla en un navegador del ordenador. Es la copia de respaldo.

## Añadir temas

Los contenidos están en el bloque `const TEMAS=[...]` del propio HTML. Cada tema lleva `id`, `asignatura`, `titulo`, `examen` (AAAA-MM-DD o `null`), `anadido` y `ejercicios`.

Tipos de ejercicio: `test`, `vf`, `parejas`, `numero` y `problema`. El formato de cada uno está comentado al principio del script.

## Dónde se usa

App privada en Claude: https://claude.ai/artifact/QQMmeM6s4pJJvgcQsqWWjP. Para actualizarla, se publica `artifact.html` en ese mismo enlace.

## Privacidad

Sin nombre ni fotos de la niña. Solo el texto de los ejercicios. El progreso se guarda en el navegador de la tablet (localStorage).
