/* Ilustraciones e iconos originales de Copiloto. Todo es SVG propio, coloreado con las variables del tema. */
(function () {
  var P = {
    Chat: '<path d="M6 8h20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H14l-6 5v-5H6a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z"/><circle cx="11" cy="15" r="1.2" class="f"/><circle cx="16" cy="15" r="1.2" class="f"/><circle cx="21" cy="15" r="1.2" class="f"/>',
    Outlook: '<rect x="4" y="8" width="24" height="17" rx="3"/><path d="M5.5 10.5l10.5 8 10.5-8"/>',
    Teams: '<circle cx="12" cy="11" r="3.6"/><path d="M5 25c0-4 3-6.6 7-6.6s7 2.6 7 6.6"/><circle cx="23" cy="12.5" r="3"/><path d="M21.5 18.6c3.9-.6 6.7 1.5 6.7 5.2"/>',
    Excel: '<rect x="5" y="6" width="22" height="20" rx="3"/><path d="M5 13h22M5 19.5h22M13 6v20"/>',
    Word: '<path d="M8 4h11l6 6v18H8z"/><path d="M19 4v6h6M12 15h9M12 19.5h9M12 24h6"/>',
    Agentes: '<path d="M14 4l2.7 7.3L24 14l-7.3 2.7L14 24l-2.7-7.3L4 14l7.3-2.7z"/><path d="M25 20l1.1 2.9 2.9 1.1-2.9 1.1L25 28l-1.1-2.9-2.9-1.1 2.9-1.1z"/>',
    PowerPoint: '<rect x="4" y="6" width="24" height="16" rx="2.5"/><path d="M16 22v5M11 27h10M9 17.5l4-4 3 3 5-5"/>'
  };
  var GRAD = {
    Chat: ["--g2", "--g3"], Outlook: ["--g1", "--g2"], Teams: ["--g3", "--g2"],
    Excel: ["--g1", "--g3"], Word: ["--g2", "--g1"], PowerPoint: ["--g3", "--g4"], Agentes: ["--g4", "--g3"]
  };

  function glyph(app, stroke) {
    return '<g fill="none" stroke="' + stroke + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + P[app].replace(/class="f"/g, 'fill="' + stroke + '" stroke="none"') + '</g>';
  }

  /* Icono cuadrado con degradado */
  function icon(app, size) {
    var g = GRAD[app] || GRAD.Chat;
    size = size || 44;
    return '<span class="ico" style="width:' + size + 'px;height:' + size + 'px;background:linear-gradient(135deg,var(' + g[0] + '),var(' + g[1] + '))">' +
      '<svg viewBox="0 0 32 32" width="' + Math.round(size * 0.64) + '" height="' + Math.round(size * 0.64) + '" aria-hidden="true">' + glyph(app, "#fff") + '</svg></span>';
  }

  /* Banner de cabecera para guías y tarjetas */
  function cover(app, n) {
    var g = GRAD[app] || GRAD.Chat;
    var v = n % 3;
    var circles = [
      '<circle cx="640" cy="40" r="150" fill="#fff" opacity=".10"/><circle cx="700" cy="210" r="90" fill="#fff" opacity=".12"/><circle cx="120" cy="230" r="70" fill="#fff" opacity=".08"/>',
      '<circle cx="560" cy="200" r="170" fill="#fff" opacity=".10"/><circle cx="90" cy="30" r="80" fill="#fff" opacity=".10"/><circle cx="330" cy="260" r="60" fill="#fff" opacity=".08"/>',
      '<circle cx="700" cy="120" r="130" fill="#fff" opacity=".12"/><circle cx="470" cy="-10" r="90" fill="#fff" opacity=".09"/><circle cx="60" cy="200" r="100" fill="#fff" opacity=".08"/>'
    ][v];
    var dots = '';
    for (var r = 0; r < 4; r++) for (var c = 0; c < 8; c++) dots += '<circle cx="' + (40 + c * 22) + '" cy="' + (40 + r * 22) + '" r="2" fill="#fff" opacity=".35"/>';
    return '<div class="cover" style="background:linear-gradient(' + (115 + v * 25) + 'deg,var(' + g[0] + '),var(' + g[1] + '))">' +
      '<svg viewBox="0 0 800 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + circles + dots +
      '<g transform="translate(520 40) scale(5.2)" opacity=".95">' + glyph(app, "#fff") + '</g></svg></div>';
  }

  /* Ilustración de portada: ventana de chat rodeada de las aplicaciones */
  function hero() {
    function tile(app, x, y) {
      var g = GRAD[app];
      return '<g transform="translate(' + x + ' ' + y + ')">' +
        '<rect width="72" height="72" rx="20" style="fill:url(#hg-' + app + ')"/>' +
        '<g transform="translate(12 12) scale(1.5)">' + glyph(app, "#fff") + '</g></g>';
    }
    var defs = '<defs>' + ["Outlook", "Teams", "Excel", "Word", "PowerPoint"].map(function (a) {
      var g = GRAD[a];
      return '<linearGradient id="hg-' + a + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(' + g[0] + ')"/><stop offset="1" style="stop-color:var(' + g[1] + ')"/></linearGradient>';
    }).join("") +
      '<linearGradient id="hg-line" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style="stop-color:var(--g1)"/><stop offset=".5" style="stop-color:var(--g3)"/><stop offset="1" style="stop-color:var(--g4)"/></linearGradient></defs>';
    var lines = '<g fill="none" stroke="url(#hg-line)" stroke-width="2" stroke-dasharray="3 7" stroke-linecap="round" opacity=".8">' +
      '<path d="M112 98C150 120 170 130 190 150"/><path d="M470 88C440 110 420 125 400 148"/>' +
      '<path d="M104 292C150 280 170 262 190 250"/><path d="M470 270C440 262 420 256 400 248"/>' +
      '<path d="M300 352V318"/></g>';
    var win = '<g>' +
      '<rect x="150" y="110" width="280" height="206" rx="20" style="fill:var(--surface);stroke:var(--line)" stroke-width="1.5"/>' +
      '<circle cx="176" cy="134" r="5" style="fill:var(--g3)"/><circle cx="194" cy="134" r="5" style="fill:var(--g4)"/><circle cx="212" cy="134" r="5" style="fill:var(--g1)"/>' +
      '<rect x="248" y="158" width="162" height="50" rx="14" style="fill:var(--accent)"/>' +
      '<rect x="262" y="172" width="120" height="7" rx="3.5" fill="#fff" opacity=".9"/><rect x="262" y="187" width="84" height="7" rx="3.5" fill="#fff" opacity=".6"/>' +
      '<rect x="170" y="222" width="190" height="62" rx="14" style="fill:var(--surface-2)"/>' +
      '<rect x="184" y="236" width="150" height="7" rx="3.5" style="fill:var(--ink-soft)" opacity=".55"/><rect x="184" y="251" width="120" height="7" rx="3.5" style="fill:var(--ink-soft)" opacity=".4"/><rect x="184" y="266" width="86" height="7" rx="3.5" style="fill:var(--ink-soft)" opacity=".3"/>' +
      '<path d="M386 224l5 11 11 5-11 5-5 11-5-11-11-5 11-5z" style="fill:var(--g4)"/>' +
      '</g>';
    return '<svg class="hero-art" viewBox="0 0 580 400" role="img" aria-label="Ilustración: un chat con Copilot conectado con Outlook, Teams, Excel, Word y PowerPoint">' + defs +
      '<ellipse cx="300" cy="210" rx="270" ry="180" style="fill:var(--accent-soft)" opacity=".6"/>' + lines +
      tile("Outlook", 40, 62) + tile("Teams", 470, 52) + tile("Excel", 32, 250) + tile("Word", 478, 232) + tile("PowerPoint", 264, 326) + win + '</svg>';
  }


  /* Diapositivas del carrusel de la portada: ilustraciones propias (800 x 240), con el mismo formato que el banner de las guías */
  var INK = "#1d2030";
  function bar(x, y, w, o, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="9" rx="4.5" fill="' + (c || INK) + '" opacity="' + (o || .3) + '"/>'; }
  function panel() { return '<rect x="430" y="34" width="330" height="172" rx="18" fill="#fff" opacity=".97"/>'; }
  function banner(a, b) {
    return '<div class="cover hero-ilustra" style="background:linear-gradient(120deg,var(' + a + '),var(' + b + '))"><svg viewBox="0 0 800 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">';
  }
  /* Tarjeta con una muestra del trabajo en cada aplicación */
  function docMock(app) {
    var s = panel(), i, r, k;
    if (app === "Excel") {
      s += '<rect x="450" y="54" width="290" height="26" rx="6" fill="var(--g3)"/>';
      for (r = 0; r < 4; r++) s += '<rect x="450" y="' + (84 + r * 28) + '" width="290" height="24" fill="' + (r % 2 ? '#f3f4f9' : '#fff') + '" stroke="#e2e5ee"/>';
      s += '<path d="M547 54V176M643 54V176" stroke="#e2e5ee"/>';
      s += bar(462, 63, 60, .9, "#fff") + bar(560, 63, 50, .9, "#fff") + bar(656, 63, 50, .9, "#fff");
      for (r = 0; r < 4; r++) s += bar(462, 92 + r * 28, 56, .35) + bar(560, 92 + r * 28, 46, .25) + bar(656, 92 + r * 28, 40 + (r * 7) % 20, .25);
      return s;
    }
    if (app === "Word") {
      s += '<rect x="452" y="56" width="120" height="12" rx="4" fill="var(--g2)"/>';
      var w = [286, 270, 286, 214, 250, 180];
      for (i = 0; i < w.length; i++) s += bar(452, 82 + i * 17, w[i], .25);
      return s;
    }
    if (app === "Outlook") {
      for (k = 0; k < 4; k++) {
        var y = 60 + k * 34;
        s += '<circle cx="468" cy="' + (y + 5) + '" r="11" fill="var(--g1)" opacity="' + (1 - k * .15) + '"/>' +
          bar(492, y, 150 - k * 12, .45) + bar(492, y + 14, 110, .18) + bar(690, y, 42, .2);
        if (k < 3) s += '<path d="M452 ' + (y + 26) + 'H738" stroke="#e2e5ee"/>';
      }
      return s;
    }
    if (app === "Teams") {
      s += '<rect x="452" y="56" width="190" height="44" rx="14" fill="var(--g2)"/>' + bar(468, 72, 150, .95, "#fff") + bar(468, 85, 100, .7, "#fff");
      s += '<rect x="560" y="112" width="178" height="44" rx="14" fill="#eef0f6"/>' + bar(576, 128, 140, .4) + bar(576, 141, 96, .25);
      s += '<circle cx="468" cy="182" r="4" fill="var(--g3)"/><circle cx="482" cy="182" r="4" fill="var(--g3)" opacity=".7"/><circle cx="496" cy="182" r="4" fill="var(--g3)" opacity=".4"/>';
      return s;
    }
    if (app === "PowerPoint") {
      s += '<rect x="452" y="56" width="286" height="120" rx="8" fill="#f3f4f9"/>';
      var h = [40, 70, 52, 90, 62];
      for (i = 0; i < 5; i++) s += '<rect x="' + (474 + i * 50) + '" y="' + (166 - h[i]) + '" width="28" height="' + h[i] + '" rx="4" fill="' + (i === 3 ? 'var(--g4)' : 'var(--g3)') + '" opacity=".85"/>';
      return s;
    }
    s += '<rect x="452" y="56" width="180" height="42" rx="14" fill="#eef0f6"/>' + bar(468, 72, 140, .35) + bar(468, 85, 100, .22);
    s += '<rect x="580" y="112" width="160" height="42" rx="14" fill="var(--accent)"/>' + bar(596, 128, 120, .9, "#fff") + bar(596, 141, 80, .6, "#fff");
    return s;
  }
  /* Guías: el icono grande de la aplicación y una muestra de su trabajo */
  function guia(app) {
    var g = GRAD[app] || GRAD.Chat;
    return banner(g[0], g[1]) +
      '<circle cx="150" cy="120" r="92" fill="#fff" opacity=".08"/>' +
      '<g transform="translate(70 52) scale(4.6)">' + glyph(app, "#fff") + '</g>' +
      docMock(app) + '</svg></div>';
  }
  /* Prompts: las aplicaciones de la biblioteca y una tarjeta con huecos para rellenar */
  function prompt() {
    var apps = ["Outlook", "Teams", "Excel", "Word", "PowerPoint"], s = '';
    apps.forEach(function (a, i) {
      s += '<g transform="translate(' + (30 + i * 72) + ' 84)"><rect width="60" height="60" rx="16" fill="#fff" opacity=".2"/>' +
        '<g transform="translate(14 14) scale(1.1)">' + glyph(a, "#fff") + '</g></g>';
    });
    s += '<text x="30" y="178" fill="#fff" opacity=".9" font-size="16" font-family="sans-serif">Un prompt, un hueco por rellenar</text>';
    s += panel() + bar(452, 56, 160, .8);
    s += bar(452, 80, 290, .25) + bar(452, 96, 230, .25);
    s += '<rect x="452" y="114" width="100" height="26" rx="13" fill="#f3f4f9" stroke="var(--g3)" stroke-width="2" stroke-dasharray="5 4"/>' + bar(468, 122, 66, .4);
    s += '<rect x="562" y="114" width="108" height="26" rx="13" fill="#f3f4f9" stroke="var(--g3)" stroke-width="2" stroke-dasharray="5 4"/>' + bar(578, 122, 74, .4);
    s += '<rect x="452" y="150" width="130" height="26" rx="13" fill="#f3f4f9" stroke="var(--g3)" stroke-width="2" stroke-dasharray="5 4"/>' + bar(468, 158, 98, .4);
    s += '<rect x="640" y="166" width="100" height="24" rx="12" fill="var(--g3)"/>' + bar(656, 173, 68, .95, "#fff");
    return banner("--g2", "--g3") + s + '</svg></div>';
  }
  /* Novedades: los tres estados posibles del mes (disponible, desplegando, anunciado) */
  function novedades() {
    var s = '<circle cx="160" cy="120" r="84" fill="#fff" opacity=".16"/>';
    s += '<rect x="110" y="138" width="22" height="40" rx="6" fill="#fff" opacity=".7"/><rect x="142" y="112" width="22" height="66" rx="6" fill="#fff" opacity=".85"/><rect x="174" y="82" width="22" height="96" rx="6" fill="#fff"/>';
    s += panel();
    var rows = [
      { t: "Disponible", f: "var(--g3)", w: "#fff", y: 58 },
      { t: "Desplegando", f: "var(--g4)", w: "#fff", y: 108 },
      { t: "Anunciado", f: "#e4e7f0", w: INK, y: 158 }
    ];
    rows.forEach(function (r) {
      s += '<rect x="452" y="' + r.y + '" width="108" height="24" rx="12" fill="' + r.f + '"/>' + bar(468, r.y + 7, 76, .95, r.w);
      s += bar(576, r.y + 7, 140, .25);
    });
    return banner("--g2", "--g4") + s + '</svg></div>';
  }

  window.ART = { icon: icon, cover: cover, hero: hero, guia: guia, prompt: prompt, novedades: novedades };
})();
