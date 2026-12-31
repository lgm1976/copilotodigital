(function () {
  var view = document.getElementById("view");
  var toastEl = document.getElementById("toast");
  var state = { app: "Todos", q: "" };

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function appName(id) {
    var a = window.APPS.filter(function (x) { return x.id === id; })[0];
    return a ? a.name : id;
  }
  function highlight(text) {
    return esc(text).replace(/\[([^\]]+)\]/g, '<span class="ph">[$1]</span>');
  }
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toast.t);
    toast.t = setTimeout(function () { toastEl.classList.remove("show"); }, 1800);
  }
  function copy(text) {
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
      toast(ok ? "Prompt copiado" : "No se pudo copiar. Selecciona el texto a mano.");
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { toast("Prompt copiado"); }, fallback);
      } else { fallback(); }
    } catch (e) { fallback(); }
  }

  function promptCard(p) {
    return '<article class="card">' +
      '<div class="card-top">' + ART.icon(p.app, 38) + '<span class="chip">' + esc(appName(p.app)) + '</span></div>' +
      '<h3>' + esc(p.title) + '</h3>' +
      '<p class="goal">' + esc(p.goal) + '</p>' +
      '<div class="prompt-box">' + highlight(p.text) + '</div>' +
      '<p class="tip"><b>Consejo.</b> ' + esc(p.tip) + '</p>' +
      '<div class="card-foot"><span class="chip muted">' + p.text.split(/\s+/).length + ' palabras</span>' +
      '<button class="btn small primary" data-copy="' + esc(p.id) + '" type="button">Copiar prompt</button></div>' +
      '</article>';
  }
  function guideCard(g) {
    var n = window.GUIDES.indexOf(g);
    return '<a class="guide-card" href="#guia-' + g.slug + '">' + ART.cover(g.app, n) +
      '<div class="gc-body"><div class="guide-meta"><span class="chip">' + esc(appName(g.app)) + '</span><span>' + g.minutes + ' min de lectura</span></div>' +
      '<h3>' + esc(g.title) + '</h3><p>' + esc(g.summary) + '</p></div></a>';
  }


  /* Carrusel de la portada: portada fija + un anuncio por sección (datos en hero.js) */
  var MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  function fechaLarga(f) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(f || "");
    return m ? (+m[3]) + " de " + MESES[+m[2] - 1] + " de " + m[1] : "";
  }
  function heroCarousel() {
    var H = window.HERO || {};
    var slides = [];
    slides.push({ key: "portada", tab: "Portada", html:
      '<div class="hero-texto">' +
        '<div class="eyebrow">Copilot en el trabajo, en español</div>' +
        '<h1>Que Copilot trabaje como un buen <em>copiloto</em>.</h1>' +
        '<p class="lead">Una biblioteca de prompts probados y guías cortas para Outlook, Teams, Excel, Word y PowerPoint. Textos originales, pensados para quien trabaja en español.</p>' +
        '<div class="cta-row"><a class="btn primary" href="#prompts">Ver los prompts</a><a class="btn" href="#guia-escribir-buenos-prompts">Aprender a pedir mejor</a></div>' +
      '</div>' +
      '<img class="hero-foto" src="/img/luis-retrato.png" alt="Luis González, autor de Copiloto Digital" width="859" height="1100">' });
    if (window.NOVEDADES && window.NOVEDADES.length) { var nv0 = window.NOVEDADES[0];
      slides.push({ key: "lanzamiento", tab: "Novedades", html:
      '<div class="hero-texto">' +
        '<div class="eyebrow">Novedades · ' + esc(nv0.fecha) + '</div>' +
        '<h2 class="hero-titulo">' + esc(nv0.titulo) + '</h2>' +
        '<p class="lead">' + esc(nv0.texto) + '</p>' +
        '<div class="cta-row"><a class="btn primary" href="' + esc(nv0.url) + '">' + esc(nv0.boton) + '</a><a class="btn" href="#novedades">Todas las novedades</a></div>' +
      '</div>' +
      '<div class="hero-visual-anuncio"><img class="hero-portada-rev" src="' + esc(nv0.imagen) + '" alt="Portada: ' + esc(nv0.titulo) + '" width="500" height="500" style="max-width:270px"></div>' });
    }
    /* Si un bloque de hero.js falta o se ha quedado atrás, se anuncia igualmente lo último publicado */
    var g = window.GUIDES[window.GUIDES.length - 1];
    var hg = H.guias && H.guias.slug === g.slug ? H.guias : { texto: g.summary };
    if (g) slides.push({ key: "guias", tab: "Guías", html:
      '<div class="hero-texto">' +
        '<div class="eyebrow">Nueva guía' + (hg.fecha ? ' · ' + esc(fechaLarga(hg.fecha)) : '') + '</div>' +
        '<h2 class="hero-titulo">' + esc(g.title) + '</h2>' +
        '<p class="lead">' + esc(hg.texto || g.summary) + '</p>' +
        '<div class="cta-row"><a class="btn primary" href="#guia-' + g.slug + '">Leer la guía</a><a class="btn" href="#guias">Todas las guías</a></div>' +
      '</div>' +
      '<div class="hero-visual-anuncio"><img class="hero-portada-rev" src="/revista/hero-guias.jpg" alt="Ilustración generada con IA: el copiloto leyendo una guía" width="720" height="900" style="max-width:250px">' + '<span class="chip">' + esc(appName(g.app)) + ' · ' + g.minutes + ' min de lectura</span></div>' });
    var ultimo = window.PROMPTS[window.PROMPTS.length - 1];
    var hp = H.prompts && (H.prompts.ids || []).indexOf(ultimo.id) >= 0 ? H.prompts : { ids: window.PROMPTS.slice(-3).map(function (p) { return p.id; }), texto: "Los últimos añadidos a la biblioteca, con los huecos marcados para que solo tengas que rellenarlos." };
    var ps = hp.ids.map(function (id) {
      return window.PROMPTS.filter(function (x) { return x.id === id; })[0];
    }).filter(Boolean);
    if (ps.length) slides.push({ key: "prompts", tab: "Prompts", html:
      '<div class="hero-texto">' +
        '<div class="eyebrow">' + ps.length + (ps.length === 1 ? ' prompt nuevo' : ' prompts nuevos') + (hp.fecha ? ' · ' + esc(fechaLarga(hp.fecha)) : '') + '</div>' +
        '<h2 class="hero-titulo">Ya son ' + window.PROMPTS.length + ' prompts listos para copiar.</h2>' +
        '<p class="lead">' + esc(hp.texto) + '</p>' +
        '<div class="cta-row"><a class="btn primary" href="#prompts">Ver los prompts</a></div>' +
      '</div>' +
      '<div class="hero-visual-anuncio" style="flex-direction:row;align-items:flex-start;gap:16px;max-width:470px"><img class="hero-portada-rev" src="/revista/hero-prompts.jpg" alt="Ilustración generada con IA: el copiloto escribiendo un prompt" width="720" height="900" style="max-width:168px;flex:none">' + '<ul class="hero-lista" style="flex:1;min-width:0">' + ps.map(function (p) {
        return '<li>' + ART.icon(p.app, 34) + '<span><b>' + esc(p.title) + '</b><small>' + esc(appName(p.app)) + '</small></span></li>';
      }).join("") + '</ul></div>' });
    var n = window.NEWS && window.NEWS[0];
    var hn = H.novedades && H.novedades.fecha && (!window.NEWS_UPDATED || window.NEWS_UPDATED === fechaLarga(H.novedades.fecha)) ? H.novedades : { texto: "Los cambios del mes en Copilot, con su estado de disponibilidad: qué ya está disponible, qué se está desplegando y qué solo se ha anunciado." };
    if (n) slides.push({ key: "novedades", tab: "Actualidad", html:
      '<div class="hero-texto">' +
        '<div class="eyebrow">Novedades · ' + esc(hn.fecha ? fechaLarga(hn.fecha) : (window.NEWS_UPDATED || n.month)) + '</div>' +
        '<h2 class="hero-titulo">' + esc(n.month) + ': ' + n.items.length + ' cambios en Copilot.</h2>' +
        '<p class="lead">' + esc(hn.texto) + '</p>' +
        '<div class="cta-row"><a class="btn primary" href="#novedades">Ver las novedades</a></div>' +
      '</div>' +
      '<div class="hero-visual-anuncio" style="flex-direction:row;align-items:flex-start;gap:16px;max-width:470px"><img class="hero-portada-rev" src="/revista/hero-actualidad.jpg" alt="Ilustración generada con IA: el copiloto anunciando novedades" width="720" height="900" style="max-width:168px;flex:none">' + '<ul class="hero-lista" style="flex:1;min-width:0">' + n.items.slice(0, 3).map(function (it) {
        return '<li>' + ART.icon(it.app, 34) + '<span><b>' + esc(it.title) + '</b><small>' + esc(it.status) + '</small></span></li>';
      }).join("") + '</ul></div>' });
    var r = H.revista && H.revista.portada ? H.revista : { numero: 1, titulo: "La semana en limpio", portada: "/revista/portada-n1.jpg", texto: "Doce rutinas en PDF para usar Copilot de lunes a viernes en Outlook, Teams, Excel, Word y PowerPoint. 3 €, pago único." };
    slides.push({ key: "revista", tab: "Revista", html:
      '<div class="hero-texto">' +
        '<div class="eyebrow">Revista Copiloto · Nº ' + esc(r.numero) + '</div>' +
        '<h2 class="hero-titulo">' + esc(r.titulo) + '</h2>' +
        '<p class="lead">' + esc(r.texto) + '</p>' +
        '<div class="cta-row"><a class="btn primary" href="/revista/">Ver la revista</a></div>' +
      '</div>' +
      '<div class="hero-visual-anuncio"><img class="hero-portada-rev" src="' + esc(r.portada) + '" alt="Portada de la revista Copiloto Nº ' + esc(r.numero) + '" width="800" height="1000"></div>' });
    return '<section class="hero-carrusel" aria-roledescription="carrusel" aria-label="Lo último en Copiloto Digital">' +
      '<div class="hc-pistas" role="tablist" aria-label="Elige un anuncio">' + slides.map(function (s, i) {
        return '<button class="hc-tab" type="button" role="tab" id="hc-tab-' + s.key + '" aria-controls="hc-' + s.key + '" aria-selected="' + (i === 0) + '"' + (i ? ' tabindex="-1"' : '') + '>' + s.tab + '</button>';
      }).join("") + '<button class="hc-pausa" type="button" aria-label="Pausar el carrusel" hidden>❚❚</button></div>' +
      '<div class="hc-marco">' + slides.map(function (s, i) {
        return '<div class="hero hero-nuevo hc-slide' + (i === 0 ? ' is-active' : '') + '" id="hc-' + s.key + '" role="tabpanel" aria-roledescription="diapositiva" aria-labelledby="hc-tab-' + s.key + '"' + (i ? ' aria-hidden="true"' : '') + '>' + s.html + '</div>';
      }).join("") + '</div></section>';
  }
  /* Comportamiento: pestañas, flechas del teclado y avance automático (8 s) que se para al tocarlo,
     al pasar el ratón o el foco, y que no arranca si el sistema pide reducir el movimiento.
     El mismo código va en site.js (build.js) para las páginas estáticas. */
  function initHero() {
    var root = document.querySelector(".hero-carrusel");
    if (!root || root.getAttribute("data-init")) return;
    root.setAttribute("data-init", "1");
    var tabs = [].slice.call(root.querySelectorAll(".hc-tab"));
    var slides = [].slice.call(root.querySelectorAll(".hc-slide"));
    var pausa = root.querySelector(".hc-pausa");
    var cur = 0, timer = null, parado = false;
    function ir(i, foco) {
      cur = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) {
        s.classList.toggle("is-active", k === cur);
        if (k === cur) s.removeAttribute("aria-hidden"); else s.setAttribute("aria-hidden", "true");
        s.querySelectorAll("a,button").forEach(function (el) { if (k === cur) el.removeAttribute("tabindex"); else el.setAttribute("tabindex", "-1"); });
      });
      tabs.forEach(function (t, k) {
        t.setAttribute("aria-selected", String(k === cur));
        if (k === cur) t.removeAttribute("tabindex"); else t.setAttribute("tabindex", "-1");
      });
      if (foco) tabs[cur].focus();
    }
    function parar() { clearInterval(timer); timer = null; }
    function seguir() { if (!parado && !timer && slides.length > 1) timer = setInterval(function () { ir(cur + 1); }, 8000); }
    function fijarPausa(p) { parado = p; if (p) parar(); else seguir(); pausa.textContent = p ? "▶" : "❚❚"; pausa.setAttribute("aria-label", p ? "Reanudar el carrusel" : "Pausar el carrusel"); }
    tabs.forEach(function (t, k) { t.addEventListener("click", function () { ir(k); fijarPausa(true); }); });
    root.querySelector(".hc-pistas").addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); ir(cur + (e.key === "ArrowRight" ? 1 : -1), true); fijarPausa(true); }
    });
    pausa.addEventListener("click", function () { fijarPausa(!parado); });
    root.addEventListener("mouseenter", parar);
    root.addEventListener("mouseleave", seguir);
    root.addEventListener("focusin", parar);
    root.addEventListener("focusout", function (e) { if (!root.contains(e.relatedTarget)) seguir(); });
    ir(0);
    var reducir = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (slides.length > 1) { pausa.hidden = false; if (reducir) fijarPausa(true); else seguir(); }
  }

  /* Libros del autor (portada: imagen de Amazon por ASIN) */
  window.LIBROS = window.LIBROS || [
    { titulo: "Excel en acción", url: "https://www.amazon.es/dp/B0HW8JRSTT", portada: "https://images-na.ssl-images-amazon.com/images/P/B0HW8JRSTT.01.LZZZZZZZ.jpg", texto: "Aprende Excel construyendo un caso real. Ya disponible." },
    { titulo: "La guía definitiva de la IA generativa", url: "https://www.amazon.es/dp/B0HV7VFJY5", portada: "https://images-na.ssl-images-amazon.com/images/P/B0HV7VFJY5.01.LZZZZZZZ.jpg", texto: "Segunda edición: el método para trabajar con IA sin humo." },
    { titulo: "Curso de Word Avanzado", url: "https://www.amazon.es/dp/B0F2SDFDBY", portada: "https://images-na.ssl-images-amazon.com/images/P/B0F2SDFDBY.01.LZZZZZZZ.jpg", texto: "Documentos profesionales, más allá de lo básico." },
    { titulo: "Curso de Excel Avanzado", url: "https://www.amazon.es/dp/B0HTKCR6J5", portada: "https://images-na.ssl-images-amazon.com/images/P/B0HTKCR6J5.01.LZZZZZZZ.jpg", texto: "Fórmulas, tablas dinámicas y análisis con criterio." },
    { titulo: "Curso de PowerPoint Avanzado", url: "https://www.amazon.es/dp/B0HTTWXM3M", portada: "https://images-na.ssl-images-amazon.com/images/P/B0HTTWXM3M.01.LZZZZZZZ.jpg", texto: "Presentaciones que se entienden y se recuerdan." }
  ];

  /* Novedades de la portada: lo último publicado (productos, libros, guías).
     PARA AÑADIR UNA NOVEDAD: añade un objeto al principio de esta lista con
     fecha, tipo, titulo, texto, imagen (URL completa, sin recortar: se muestra
     con object-fit:contain), url y boton. La sección se pinta sola bajo el hero de la portada
     y la primera novedad sale también como pestaña «Novedades» del carrusel.
     Deja como máximo 3 o 4 visibles. */
  window.NOVEDADES = window.NOVEDADES || [
    { fecha: "31 de diciembre de 2026", tipo: "NUEVO PRODUCTO", titulo: "Kit de investigación con Copilot: Cuadernos y Researcher en la práctica", texto: "40 prompts listos para copiar, 5 flujos completos paso a paso con Cuadernos y Researcher, plantilla de cuaderno con ejemplos y checklist de verificación. PDF de 24 páginas, 5,99 €, pago único.", imagen: "https://copilotodigital.es/revista/portada-kit-investigacion.jpg", url: "/kit-investigacion-copilot/", boton: "Ver el producto" },
    { fecha: "23 de diciembre de 2026", tipo: "NUEVO PRODUCTO", titulo: "Sistema de facturación para Autónomos España 2027", texto: "Mi primer producto en Gumroad: un Excel sin macros que factura, registra y prepara el Modelo 303 y el 130 solos. 7,49 €, pago único.", imagen: "https://copilotodigital.es/revista/portada-autonomos-2027.jpg", url: "/facturacion-autonomos/", boton: "Ver el producto" }
  ];
  window.novedadesSectionHtml = function() {
    if (!window.NOVEDADES || !window.NOVEDADES.length) return '';
    return '<section class="section" id="novedades"><div class="section-head"><div><h2>Novedades</h2><p>Lo último publicado: productos, libros y guías nuevas.</p></div></div>' +
    window.NOVEDADES.map(function (n) {
      return '<article style="display:flex;gap:18px;align-items:center;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:16px 18px;margin-bottom:14px;flex-wrap:wrap"><a href="' + esc(n.url) + '" tabindex="-1" aria-hidden="true"><span style="display:block;width:140px;height:140px;border-radius:var(--radius);overflow:hidden;background:#06283d;flex:none"><img src="' + esc(n.imagen) + '" alt="" width="140" height="140" loading="lazy" style="width:100%;height:100%;object-fit:contain;display:block"></span></a><div style="flex:1;min-width:240px"><p style="margin:0 0 4px;color:var(--ink-soft);font-size:.85rem;font-weight:700;letter-spacing:.04em">' + esc(n.fecha) + ' · ' + esc(n.tipo) + '</p><h3 style="margin:0 0 6px">' + esc(n.titulo) + '</h3><p style="margin:0">' + esc(n.texto) + '</p></div><a class="btn primary" href="' + esc(n.url) + '">' + esc(n.boton) + '</a></article>';
    }).join('') + '</section>';
  };


  var imanCard = '<div class="card" style="background:linear-gradient(150deg,#7c3aed,#db2777);color:#fff;border:0"><span style="font-size:2rem" aria-hidden="true">🎁</span><h2 style="color:#fff">25 prompts de Copilot gratis, en PDF</h2><p>Outlook, Teams, Excel, Word y PowerPoint: cinco prompts por herramienta, listos para copiar y pegar.</p><div class="cta-row" style="margin-top:auto"><a class="btn primary" href="/prompts-gratis/" style="background:#fff;color:#7c3aed">Quiero los 25 prompts</a></div></div>';

  /* Páginas */
  function home() {
    var featured = ["resumen-de-la-manana", "notas-de-reunion", "entrevistame"].map(function (id) {
      return window.PROMPTS.filter(function (p) { return p.id === id; })[0];
    });
    return '' +
    heroCarousel() + window.novedadesSectionHtml() + '<section class="section"><div class="grid-3">' + imanCard +

    '<div class="card" style="background:linear-gradient(150deg,#2b5cf6,#7c3aed);color:#fff;border:0"><span style="font-size:2rem" aria-hidden="true">📄</span><h2 style="color:#fff">Descarga gratis: dos rutinas de Copilot en PDF</h2><p>Extracto de la revista Copiloto Nº 1: ordenar Outlook el lunes y preparar una reunión de Teams sin perder tiempo.</p><div class="cta-row" style="margin-top:auto"><a class="btn primary" href="/descarga/" style="background:#fff;color:#4f3fe0">Descargar el extracto gratis</a></div></div>' +
    '<div class="card" style="background:linear-gradient(150deg,#db2777,#f97316);color:#fff;border:0"><span style="font-size:2rem" aria-hidden="true">✉️</span><h2 style="color:#fff">Novedades y prompts nuevos por correo</h2><p>Solo escribimos cuando hay algo que contar: novedades de Copilot y prompts nuevos. Baja cuando quieras.</p><div class="cta-row" style="margin-top:auto"><a class="btn primary" href="/suscribirse/" style="background:#fff;color:#db2777">Suscribirme</a></div></div>' +
    '</div>' +
    '<div class="card" style="margin-top:16px;background:linear-gradient(120deg,#0b1e3a,#0e7a5f);color:#fff;border:0;flex-direction:row;align-items:center;flex-wrap:wrap;gap:20px"><span style="font-size:2.4rem" aria-hidden="true">💬</span><div style="flex:1;min-width:240px"><h2 style="color:#fff;margin:0 0 6px">Mundo LuisGM, también en WhatsApp</h2><p style="margin:0">Novedades de Copiloto Digital, Kernel Reload, los libros y la revista, directo en tu WhatsApp. Solo cuando hay algo que contar.</p></div><a class="btn primary" href="/canal/" style="background:#25d366;border-color:#25d366;color:#06281a">Unirme al canal</a></div>' +
    '</section>' +

    '<section class="section"><div class="section-head"><div><h2>Las cuatro piezas de un buen encargo</h2><p>Casi todo lo que sale mal con Copilot se arregla añadiendo una de estas.</p></div></div>' +
      '<ol class="pieces">' +
        '<li><b>Contexto</b><span>Quién eres y qué situación tienes delante.</span></li>' +
        '<li><b>Objetivo</b><span>Para qué quieres el resultado.</span></li>' +
        '<li><b>Fuente</b><span>Qué archivo, correo o reunión debe mirar.</span></li>' +
        '<li><b>Expectativas</b><span>Formato, extensión, tono y qué evitar.</span></li>' +
      '</ol></section>' +

    '<section class="section"><div class="section-head"><div><h2>Por dónde empezar</h2><p>Tres caminos según lo que necesites hoy.</p></div></div>' +
      '<div class="paths">' +
        '<a class="path" href="#prompts"><span class="tag">Resolver ya</span><h3>Copia un prompt</h3><p>' + window.PROMPTS.length + ' prompts por aplicación, con los huecos marcados para rellenar.</p></a>' +
        '<a class="path" href="#guia-chat-o-licencia"><span class="tag">Entender</span><h3>Qué tengo yo</h3><p>Diferencias entre el chat incluido y la licencia completa de Microsoft 365 Copilot.</p></a>' +
        '<a class="path" href="#guia-plan-30-dias"><span class="tag">Implantar</span><h3>Plan de 30 días</h3><p>Una forma ordenada de que un equipo lo adopte y mida resultados.</p></a>' +
      '</div></section>' +

    '<section class="section"><div class="section-head"><div><h2>Tres prompts para probar hoy</h2><p>Funcionan en pocos minutos y se adaptan a casi cualquier puesto.</p></div><a class="btn small" href="#prompts">Ver todos</a></div>' +
      '<div class="grid-3">' + featured.map(promptCard).join("") + '</div></section>' +

    '<section class="section"><div class="section-head"><div><h2>Lo último en Copilot</h2><p>Las novedades más recientes, con su estado de disponibilidad.</p></div><a class="btn small" href="#novedades">Ver todas</a></div>' +
      '<div class="grid-3">' + window.NEWS[0].items.slice(0, 3).map(newsCard).join("") + '</div></section>' +

    '<section class="section"><div class="section-head"><div><h2>Últimas guías</h2><p>Las más recientes, de cinco a ocho minutos de lectura y sin relleno.</p></div><a class="btn small" href="#guias">Todas las guías</a></div>' +
      '<div class="grid-3">' + window.GUIDES.slice(-3).reverse().map(guideCard).join("") + '</div></section>' +

    '<section class="section"><div class="section-head"><div><h2>Si quieres ir más allá: la revista</h2><p>Ya va por el Nº 2: Trabajo con memoria.</p></div></div><div class="rev-grid"><img src="/revista/portada-n2.jpg" alt="Portada de la revista Copiloto Nº 2" width="800" height="1131"><div><p><b>Copiloto Nº 2: Trabajo con memoria</b> es una revista en PDF de 31 páginas sobre espacios, agentes y encargos de Copilot, con 11 fichas y prompts listos para copiar.</p><ul><li>Workspaces, los antiguos cuadernos.</li><li>Tu primer agente con Agent Builder.</li><li>Cowork: delegar con aprobación.</li></ul><p><b>3 € (IVA incluido)</b> el Nº 2, o <b>pack Nº 1 + Nº 2 por 4,99 €</b>. Pago único, sin suscripción.</p><div class="cta-row"><a class="btn primary" href="/revista/">Ver la revista y comprarla</a></div></div></div></section>' +

    '<section class="section" id="libros"><div class="section-head"><div><h2>Libros del autor</h2><p>Los libros de Luis González Moreno, autor de Copiloto Digital, en Amazon.</p></div></div><div class="libros">' +
      window.LIBROS.map(function (l) {
        return '<article class="libro"><a class="libro-portada" href="' + esc(l.url) + '" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="' + esc(l.portada) + '" alt="" width="313" height="500" loading="lazy"></a>' +
          '<div><h3>' + esc(l.titulo) + '</h3><p>' + esc(l.texto) + '</p><a class="btn small" href="' + esc(l.url) + '" target="_blank" rel="noopener">Ver en Amazon<span class="sr" style="position:absolute;left:-9999px"> (se abre en otra pestaña)</span></a></div></article>';
      }).join("") + '</div></section>';
  }

  function promptsPage() {
    var filters = ["Todos"].concat(window.APPS.map(function (a) { return a.id; }));
    var html = '<div class="section-head"><div><h1 style="font-family:var(--display);font-size:clamp(2rem,4.5vw,2.8rem)">Biblioteca de prompts</h1>' +
      '<p>Sustituye lo que va entre corchetes por tus datos. Todos funcionan en español.</p></div></div>' +
      '<div class="toolbar">' +
      '<label class="sr" for="q" style="position:absolute;left:-9999px">Buscar prompts</label>' +
      '<input id="q" class="search" type="search" placeholder="Buscar por tema, por ejemplo reunión, ventas, correo" value="' + esc(state.q) + '">' +
      '<div class="filters" role="group" aria-label="Filtrar por aplicación">' +
      filters.map(function (f) {
        return '<button class="filter" type="button" data-filter="' + esc(f) + '" aria-pressed="' + (state.app === f) + '">' + esc(f === "Todos" ? "Todos" : appName(f)) + '</button>';
      }).join("") + '</div>' +
      '<div class="count" id="count" aria-live="polite"></div></div>' +
      '<div class="grid-2" id="plist"></div><section class="section">' + imanCard + '</section>';
    return html;
  }
  function renderPromptList() {
    var q = state.q.trim().toLowerCase();
    var list = window.PROMPTS.filter(function (p) {
      if (state.app !== "Todos" && p.app !== state.app) return false;
      if (!q) return true;
      return (p.title + " " + p.goal + " " + p.text + " " + p.tip + " " + appName(p.app)).toLowerCase().indexOf(q) !== -1;
    });
    var box = document.getElementById("plist");
    if (!box) return;
    box.innerHTML = list.length ? list.map(promptCard).join("") : '<div class="empty" style="grid-column:1/-1">Ningún prompt coincide con esa búsqueda. Prueba con otra palabra o quita el filtro.</div>';
    document.getElementById("count").textContent = list.length + (list.length === 1 ? " prompt" : " prompts");
  }

  function guidesPage() {
    return '<div class="section-head"><div><h1 style="font-family:var(--display);font-size:clamp(2rem,4.5vw,2.8rem)">Guías</h1><p>Explicaciones prácticas para entender qué hace Copilot y cómo trabajar con él.</p></div></div>' +
      '<div class="grid-3">' + window.GUIDES.map(guideCard).join("") + '</div><section class="section">' + imanCard + '</section>';
  }

  function guidePage(slug) {
    var i = -1;
    window.GUIDES.forEach(function (g, n) { if (g.slug === slug) i = n; });
    if (i < 0) return notFound();
    var g = window.GUIDES[i], prev = window.GUIDES[i - 1], next = window.GUIDES[i + 1];
    var nav = '<div class="article-nav">' +
      (prev ? '<a href="#guia-' + prev.slug + '"><small>Anterior</small>' + esc(prev.title) + '</a>' : '') +
      (next ? '<a href="#guia-' + next.slug + '"><small>Siguiente</small>' + esc(next.title) + '</a>' : '') + '</div>';
    return '<article class="article"><a class="back" href="#guias">Volver a las guías</a>' + ART.cover(g.app, i) +
      '<div class="guide-meta"><span class="chip">' + esc(appName(g.app)) + '</span><span>' + g.minutes + ' min de lectura</span></div>' +
      '<h1>' + esc(g.title) + '</h1><p class="summary">' + esc(g.summary) + '</p>' + g.body + '<section class="section">' + imanCard + '</section>' + nav + '</article>';
  }

  function appsPage() {
    return '<div class="section-head"><div><h1 style="font-family:var(--display);font-size:clamp(2rem,4.5vw,2.8rem)">Aplicaciones</h1><p>Elige donde trabajas y verás solo los prompts que encajan.</p></div></div>' +
      '<div class="grid-3">' + window.APPS.map(function (a) {
        var n = window.PROMPTS.filter(function (p) { return p.app === a.id; }).length;
        return '<button class="app-card" type="button" data-app="' + a.id + '"><span class="card-top">' + ART.icon(a.id, 52) + '<span class="chip">' + n + ' prompts</span></span><h3>' + esc(a.name) + '</h3><p>' + esc(a.blurb) + '</p></button>';
      }).join("") + '</div>';
  }

  function newsCard(n) {
    return '<article class="news-card"><div class="card-top">' + ART.icon(n.app, 34) +
      '<span class="chip st st-' + n.status.toLowerCase().replace(/\s+/g, "-") + '">' + esc(n.status) + '</span></div>' +
      '<h3>' + esc(n.title) + '</h3><p>' + esc(n.text) + '</p></article>';
  }
  function newsPage() {
    return '<div class="section-head"><div><h1 style="font-family:var(--display);font-size:clamp(2rem,4.5vw,2.8rem)">Novedades</h1>' +
      '<p>Lo que ha cambiado en Copilot, mes a mes. Actualizado el ' + esc(window.NEWS_UPDATED) + '.</p></div></div>' +
      '<div class="legend"><span class="chip st st-disponible">Disponible</span><span class="chip st st-en-despliegue">En despliegue</span><span class="chip st st-frontier">Frontier</span><span class="chip st st-anunciado">Anunciado</span></div>' +
      window.NEWS.map(function (m) {
        return '<section class="news-month"><h2>' + esc(m.month) + '</h2><div class="grid-2">' + m.items.map(newsCard).join("") + '</div></section>';
      }).join("") +
      '<p class="tip" style="margin-top:32px">Frontier es el programa de acceso anticipado de Microsoft: las funciones pueden cambiar y no están disponibles para todas las cuentas. Resumen elaborado a partir de los resúmenes mensuales y las notas de versión que publica Microsoft; las fechas de despliegue varían según el entorno.</p>';
  }

  function aboutPage() {
    return '<div class="prose"><h1>Sobre Copiloto</h1>' +
      '<p>Copiloto reúne prompts y guías para usar Microsoft Copilot en el trabajo diario, escritos directamente en español. La idea es sencilla: cuanto mejor sabes pedir, menos tiempo pierdes corrigiendo.</p>' +
      '<h2>Cómo está hecho el contenido</h2>' +
      '<p>Los prompts, las guías y el diseño de este sitio son originales. El contenido se ha redactado con ayuda de Claude, un asistente de inteligencia artificial de Anthropic, y se ha contrastado con la documentación pública de Microsoft sobre prompts, planes de Copilot y agentes.</p>' +
      '<div class="notice"><strong>Un aviso importante.</strong> Copilot cambia con frecuencia: nombres, funciones y precios se actualizan cada pocas semanas. Antes de decidir una compra o una configuración, consulta la documentación oficial de Microsoft y a tu administrador de Microsoft 365.</div>' +
      '<h2>Independencia</h2>' +
      '<p>Este sitio no está afiliado a Microsoft ni recibe su respaldo. Los nombres de productos pertenecen a sus propietarios y se usan solo para identificar a qué herramienta se refiere cada texto.</p>' +
      '<h2>Cómo usar los prompts</h2>' +
      '<p>Copia el texto, sustituye lo que va entre corchetes y revisa el resultado antes de usarlo. Si trabajas con información de clientes o datos personales, sigue las normas de tu organización sobre qué se puede pegar en una herramienta de IA.</p></div>';
  }

  function notFound() {
    return '<div class="empty">Esa página no existe. <a href="#inicio">Volver al inicio</a>.</div>';
  }

  /* Router por hash */
  function route() {
    var r = (location.hash || "#inicio").slice(1) || "inicio";
    var html, key = r;
    if (r === "inicio") html = home();
    else if (r === "prompts") html = promptsPage();
    else if (r === "guias") html = guidesPage();
    else if (r === "aplicaciones") html = appsPage();
    else if (r === "novedades") html = newsPage();
    else if (r === "sobre") html = aboutPage();
    else if (r.indexOf("guia-") === 0) { html = guidePage(r.slice(5)); key = "guias"; }
    else html = notFound();
    view.innerHTML = html;
    if (r === "prompts") renderPromptList();
    if (r === "inicio") initHero();
    document.querySelectorAll("#nav a").forEach(function (a) {
      if (a.getAttribute("data-route") === key) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    var guide = r.indexOf("guia-") === 0 ? window.GUIDES.filter(function (g) { return "guia-" + g.slug === r; })[0] : null;
    document.title = (guide ? guide.title + " | " : "") + "Copiloto";
    window.scrollTo(0, 0);
  }

  /* Eventos delegados */
  document.addEventListener("click", function (e) {
    var c = e.target.closest("[data-copy]");
    if (c) {
      var p = window.PROMPTS.filter(function (x) { return x.id === c.getAttribute("data-copy"); })[0];
      if (p) copy(p.text);
      return;
    }
    var f = e.target.closest("[data-filter]");
    if (f) {
      state.app = f.getAttribute("data-filter");
      document.querySelectorAll("[data-filter]").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === state.app));
      });
      renderPromptList();
      return;
    }
    var a = e.target.closest("[data-app]");
    if (a) {
      state.app = a.getAttribute("data-app");
      state.q = "";
      if (location.hash === "#prompts") route(); else location.hash = "prompts";
    }
  });
  document.addEventListener("input", function (e) {
    if (e.target && e.target.id === "q") { state.q = e.target.value; renderPromptList(); }
  });
  window.addEventListener("hashchange", route);
  route();
})();
