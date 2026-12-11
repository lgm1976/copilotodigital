# Aplica la cabecera común (cabecera.html) a todas las páginas HTML del sitio.
# Uso: python3 aplicar-cabecera.py /ruta/al/sitio
import re, os, sys, glob
RAIZ = sys.argv[1]
# La plantilla está en fuente/cabecera.html (o en la ruta de la variable CABECERA).
PLANTILLA = open(os.environ.get('CABECERA') or os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'fuente', 'cabecera.html'), encoding='utf-8').read().strip()
RUTAS = [('inicio', '/'), ('prompts', '/prompts/'), ('guias', '/guias/'), ('aplicaciones', '/aplicaciones/'),
         ('novedades', '/novedades/'), ('revista', '/revista/'), ('suscribirse', '/suscribirse/'), ('sobre', '/sobre/')]

def ruta_de(rel):
    rel = rel.replace(os.sep, '/')
    if rel == 'index.html': return 'inicio'
    for clave, prefijo in RUTAS:
        if clave == 'inicio': continue
        if rel.startswith(prefijo.strip('/') + '/'): return clave
    return None

def cabecera_para(clave):
    h = re.sub(r' aria-current="page"', '', PLANTILLA)
    if clave:
        h = re.sub(r'data-route="%s"' % clave, 'data-route="%s" aria-current="page"' % clave, h)
    return h

n = 0
for ruta in glob.glob(os.path.join(RAIZ, '**', '*.html'), recursive=True):
    rel = os.path.relpath(ruta, RAIZ)
    s = open(ruta, encoding='utf-8').read()
    if not re.search(r'<header class="topbar">.*?</header>', s, re.S):
        print('SIN CABECERA:', rel); continue
    nuevo = re.sub(r'<header class="topbar">.*?</header>', lambda m: cabecera_para(ruta_de(rel)), s, count=1, flags=re.S)
    if nuevo != s:
        open(ruta, 'w', encoding='utf-8').write(nuevo); n += 1
print('Páginas actualizadas:', n)
