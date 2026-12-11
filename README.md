# Mi repaso

App de repaso escolar para 2º de primaria. Temas por asignatura y fecha de examen, con ejercicios de tocar, escribir, elegir y problemas.

Web: https://kinibtk.github.io/MiRepaso/

## Archivos

- `temas.js`: **los contenidos**. Es el único archivo que hay que tocar para añadir temas. El formato de cada tipo de ejercicio está explicado al principio.
- `index.html`: la app. No hace falta tocarla para añadir temas.
- `artifact.html`: versión antigua publicada en Claude. Se deja de actualizar.

## Añadir un tema

Copia un tema de `temas.js` y cambia `id` (único), `asignatura`, `titulo`, `examen` (AAAA-MM-DD o `null`), `anadido` y `ejercicios`. Al subir el cambio a `main`, la web se actualiza en un par de minutos.

## Privacidad

El repo es público. Nunca subir fotos de las fichas, nombres ni datos de la niña. El progreso se guarda en el navegador (y más adelante, con usuario, en Supabase; la clave secreta nunca va aquí).
