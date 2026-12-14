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
    fecha: "2026-12-14",
    slug: "copilot-studio-creditos-licencias",
    texto: "Cuántos créditos gasta cada respuesta de un agente, cuándo la licencia de Copilot lo cubre y por qué un agente puede bloquearse a mitad de mes."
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
    fecha: "2026-11-21",
    numero: 1,
    titulo: "La semana en limpio",
    portada: "/revista/portada-n1.jpg",
    texto: "Doce rutinas en PDF para usar Copilot de lunes a viernes en Outlook, Teams, Excel, Word y PowerPoint. 3 €, pago único."
  }
};
