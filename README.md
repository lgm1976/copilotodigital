# Copiloto Digital

Fuente del sitio https://copilotodigital.es. Este repositorio es la única fuente: la web se genera a partir de lo que hay aquí y no se sube a mano.

## Carpetas

| Carpeta | Qué contiene |
| --- | --- |
| `fuente/` | Contenido y plantilla: `content.js`, `content2.js` (guías y prompts), `content3.js` (novedades), `hero.js` (carrusel), `art.js`, `app.js`, `styles.css`, `index.html`, páginas estáticas, `cabecera.html` y `lastmod.json` |
| `herramientas/` | `build.js`, `check.js`, `aplicar-cabecera.py`, `aplicar-analitica.py` y `construir.sh`, que los ejecuta en orden |
| `recursos/` | Lo que se publica tal cual: retrato, portada de la revista, iconos, tipografías (`fonts/`), `CNAME`, verificación de Bing y el PDF del extracto gratuito |
| `registro/` | Registro de prompts y de guías semanales |

## Cómo se publica

1. Cada cambio llega como pull request.
2. GitHub construye el sitio y ejecuta `check.js` en la pull request. Si sale en rojo, no se acepta.
3. Luis acepta la pull request. Al entrar en `main`, GitHub vuelve a construir y publica en GitHub Pages.
4. Tras publicar, GitHub guarda `fuente/lastmod.json` si han cambiado las fechas del sitemap.

## Construir en local

```
npm ci --prefix herramientas
bash herramientas/construir.sh
```

El resultado queda en `_site/`, que no se guarda en el repositorio.
