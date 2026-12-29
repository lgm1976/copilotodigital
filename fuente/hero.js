/* Carrusel de la portada: anuncios de lo último publicado.
   Cada tarea programada actualiza SOLO su bloque, después de añadir su contenido:
   - guias:     tarea de la guía semanal (slug = la guía que acaba de añadir al final de GUIDES).
   - prompts:   tarea de prompts semanales (ids = los prompts que acaba de añadir).
   - novedades: tarea de actualidad mensual (el mes y los elementos se leen de NEWS[0]).
   - revista:   se cambia cuando Luis publica un número nuevo en /revista/ (la tarea de la revista solo entrega el PDF).
   El título, la aplicación y los enlaces salen de los datos del sitio; aquí solo va la fecha y una frase de anuncio.
   fecha: AAAA-MM-DD. texto: una o dos frases, sin comillas dobles sin escapar. */
window.HERO = {
  guias: {
    fecha: "2026-12-29",
    slug: "copilot-en-onedrive",
    texto: "Guía nueva: Copilot en OneDrive resume, compara y responde preguntas sobre tus archivos sin abrirlos, con sus límites de 5 archivos y 150 MB y el coste en créditos de IA."
  },
  prompts: {
    fecha: "2026-12-10",
    ids: ["posturas-hilo-canal", "texto-a-tabla", "adaptar-a-otra-audiencia"],
    texto: "Esta semana: las posturas de un debate en un canal de Teams, texto convertido en tabla en Word y una presentación adaptada a otro público."
  },
  novedades: {
    fecha: "2026-12-05",
    texto: "El rediseño de Copilot en Teams, Cowork con Edge local, conectores con escritura y lo nuevo en Excel y PowerPoint."
  },
  revista: {
    fecha: "2026-12-16",
    numero: 2,
    titulo: "Trabajo con memoria",
    portada: "/revista/portada-pack.jpg",
    texto: "Ya está el Nº 2, Trabajo con memoria. Y el pack Nº 1 + Nº 2 por 4,99 €, los dos números en PDF. Pago único."
  }
};
