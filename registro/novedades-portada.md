# Novedades de la portada

La portada de copilotodigital.es muestra lo último publicado (productos,
libros y guías nuevas) en dos sitios, ambos automáticos:

1. La sección «Novedades», justo debajo del hero.
2. La pestaña «Novedades» del carrusel del hero, que anuncia la novedad
   más reciente. (La antigua pestaña «Novedades» de actualidad de Copilot
   se llama ahora «Actualidad».)

## Cómo añadir una novedad

En `fuente/app.js`, busca `window.NOVEDADES` y añade un objeto **al
principio** de la lista:

    { fecha: "D de mes de AAAA", tipo: "NUEVO PRODUCTO" (o "NUEVO LIBRO" /
      "NUEVA GUÍA"), titulo: "...", texto: "Una o dos frases.",
      imagen: "URL completa de la portada o imagen",
      url: "/ruta-de-la-pagina/", boton: "Ver el producto" }

- La sección y la diapositiva se pintan solas desde esa lista: la
  diapositiva usa la primera novedad; la sección las muestra todas.
- Tarjetas con imagen sin recortar (object-fit: contain), fecha y tipo,
  título, texto y botón alineado.
- Deja como máximo 3 o 4 novedades visibles; retira las más antiguas.
- La imagen debe estar ya publicada en el sitio (por ejemplo en
  recursos/revista/ como .jpg.b64, que se decodifica al construir) o ser
  una URL externa estable.
