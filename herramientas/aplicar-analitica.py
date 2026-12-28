# Inserta Google Analytics 4 con Consent Mode v2 y banner de cookies en todas las páginas HTML.
# Uso: python3 aplicar-analitica.py /ruta/al/sitio
# Ejecutar después de build.js y de aplicar-cabecera.py, antes de empaquetar el ZIP.
# Es idempotente: si una página ya tiene el bloque, no lo duplica.
import glob
import os
import sys

RAIZ = sys.argv[1]
ID = 'G-9B4WMWT45J'
CLAVE = 'consent-cookies'

MARCA_HEAD = '<!-- analitica:head -->'
MARCA_BODY = '<!-- analitica:body -->'

BLOQUE_HEAD = f'''{MARCA_HEAD}
<script async src="https://www.googletagmanager.com/gtag/js?id={ID}"></script>
<script>
window.dataLayer = window.dataLayer || [];
function gtag(){{dataLayer.push(arguments);}}
gtag('consent', 'default', {{
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  wait_for_update: 500
}});
(function(){{
  var c = null;
  try {{ c = localStorage.getItem('{CLAVE}'); }} catch(e) {{}}
  if (c === 'accepted') gtag('consent', 'update', {{analytics_storage: 'granted'}});
}})();
gtag('js', new Date());
gtag('config', '{ID}');
</script>
{MARCA_HEAD}'''

BLOQUE_BODY = f'''{MARCA_BODY}
<style>
#consent-banner {{position:fixed;left:0;right:0;bottom:0;z-index:9999;background:#1f1f2e;color:#fff;padding:16px 20px;font:15px/1.5 system-ui,sans-serif;box-shadow:0 -4px 16px rgba(0,0,0,.2)}}
#consent-banner[hidden] {{display:none}}
#consent-banner .cb-wrap {{max-width:1100px;margin:0 auto;display:flex;gap:16px;align-items:center;flex-wrap:wrap;justify-content:space-between}}
#consent-banner p {{margin:0;flex:1 1 420px}}
#consent-banner a {{color:#c9c2ff}}
#consent-banner .cb-btns {{display:flex;gap:10px}}
#consent-banner button {{border:0;border-radius:8px;padding:10px 16px;font:inherit;cursor:pointer}}
#consent-accept {{background:#4f3fe0;color:#fff}}
#consent-reject {{background:transparent;color:#fff;border:1px solid #fff}}
</style>
<div id="consent-banner" hidden role="dialog" aria-label="Aviso de cookies">
  <div class="cb-wrap">
    <p>Usamos cookies de análisis (Google Analytics) para medir las visitas al sitio. Solo se activan si las aceptas. <a href="/legal/">Más información</a></p>
    <div class="cb-btns">
      <button id="consent-reject" type="button">Rechazar</button>
      <button id="consent-accept" type="button">Aceptar</button>
    </div>
  </div>
</div>
<script>
(function(){{
  var b = document.getElementById('consent-banner');
  var c = null;
  try {{ c = localStorage.getItem('{CLAVE}'); }} catch(e) {{}}
  if (!c) b.hidden = false;
  function guardar(v){{
    try {{ localStorage.setItem('{CLAVE}', v); }} catch(e) {{}}
    gtag('consent', 'update', {{analytics_storage: v === 'accepted' ? 'granted' : 'denied'}});
    b.hidden = true;
  }}
  document.getElementById('consent-accept').onclick = function(){{ guardar('accepted'); }};
  document.getElementById('consent-reject').onclick = function(){{ guardar('rejected'); }};
}})();
</script>
{MARCA_BODY}'''

BLOQUE_EVENTOS = '''
<script>
(function(){
  function iman(){ return location.pathname.indexOf('descarga') !== -1 ? 'extracto' : 'prompts'; }
  document.addEventListener('click', function(e){
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || typeof gtag !== 'function') return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('payhip.com') !== -1) {
      var prod = 'desconocido';
      var m = /[?&]link=([A-Za-z0-9]+)/.exec(href); if (m) prod = m[1];
      else { var b = /payhip\.com\/b\/([A-Za-z0-9]+)/.exec(href); if (b) prod = b[1]; }
      gtag('event', 'clic_payhip', { producto: prod, pagina: location.pathname });
    } else if (href.indexOf('docs.google.com/forms') !== -1) {
      gtag('event', 'registro_iman', { iman: iman(), pagina: location.pathname });
    }
  }, true);
  document.addEventListener('submit', function(){
    if (typeof gtag === 'function') gtag('event', 'registro_iman', { iman: iman(), pagina: location.pathname });
  }, true);
})();
</script>
'''
_i = BLOQUE_BODY.rfind(MARCA_BODY)
BLOQUE_BODY = BLOQUE_BODY[:_i] + BLOQUE_EVENTOS + '\n' + BLOQUE_BODY[_i:]

n = 0
for ruta in glob.glob(os.path.join(RAIZ, '**', '*.html'), recursive=True):
    with open(ruta, encoding='utf-8') as f:
        s = f.read()
    if MARCA_HEAD in s:
        continue
    if '</head>' not in s or '</body>' not in s:
        print('SIN ESTRUCTURA HTML:', os.path.relpath(ruta, RAIZ))
        continue
    nuevo = s.replace('</head>', BLOQUE_HEAD + '\n</head>', 1)
    nuevo = nuevo.replace('</body>', BLOQUE_BODY + '\n</body>', 1)
    with open(ruta, 'w', encoding='utf-8') as f:
        f.write(nuevo)
    n += 1
print('Páginas con analítica y consentimiento:', n)
