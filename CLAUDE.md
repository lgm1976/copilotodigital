# Instrucciones para Claude en este repositorio

- Este repositorio es la única fuente de copilotodigital.es. No entregues ZIP: cada cambio va en una rama nueva y una pull request contra `main`, asignada a lgm1976. Nunca la aceptes (merge) tú: aceptar es publicar, y eso lo decide Luis.
- Antes de abrir la pull request, ejecuta `npm ci --prefix herramientas` y `bash herramientas/construir.sh`. Debe terminar con código 0 e imprimir `estructura ok` y `links N bad 0`. Si falla, no abras la pull request: explica qué falla.
- No subas `_site/` ni `herramientas/node_modules/`. No subas `fuente/lastmod.json`: lo actualiza GitHub al publicar. Si `construir.sh` lo cambia, descarta ese cambio con `git checkout fuente/lastmod.json`.
- Estructura protegida (no tocar salvo petición expresa de Luis): `fuente/app.js`, `fuente/styles.css`, `fuente/index.html`, `fuente/art.js`, `fuente/favicon.svg`, `fuente/cabecera.html`, las páginas estáticas de `fuente/`, todo `herramientas/`, `recursos/` y `.github/`.
- Lo que cambia cada tarea: guía semanal, una guía al final de `window.GUIDES` en `fuente/content.js` o `fuente/content2.js`; prompts semanales, prompts al final de `window.PROMPTS.concat` en `fuente/content2.js`; actualidad mensual, `fuente/content3.js`; revisión trimestral, ediciones mínimas en `fuente/content.js`, `fuente/content2.js` y la frase «Contenido revisado en» de `fuente/index.html`. Cada una actualiza solo su bloque de `fuente/hero.js` y su fila en `registro/`.
- Español de España, sin guiones largos, sin afirmaciones sin fuente oficial.
