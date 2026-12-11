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

  window.ART = { icon: icon, cover: cover, hero: hero };
})();
