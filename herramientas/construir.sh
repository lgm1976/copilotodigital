#!/usr/bin/env bash
# Construye el sitio completo en _site/ (o en la carpeta de OUT) y lo comprueba.
# Uso, desde cualquier sitio: bash herramientas/construir.sh
# Falla (código distinto de 0) si check.js encuentra cualquier problema: entonces no se publica nada.
set -euo pipefail
cd "$(dirname "$0")/.."
export OUT="${OUT:-$PWD/_site}"
export BASE="${BASE:-https://copilotodigital.es}"
rm -rf "$OUT"
node herramientas/build.js
cp -rn recursos/. "$OUT"/          # imágenes, iconos, CNAME y páginas que no genera build.js
# Imágenes subidas como base64 (el conector de GitHub no sube binarios): se decodifican al construir
for f in "$OUT"/revista/*.jpg.b64; do [ -e "$f" ] && base64 -d "$f" > "${f%.b64}" && rm "$f"; done
python3 herramientas/aplicar-cabecera.py "$OUT"
python3 herramientas/aplicar-analitica.py "$OUT"
node herramientas/check.js | tee "$OUT/../check.log"
LOG="$OUT/../check.log"
fallo=0
grep -q '^estructura ok' "$LOG" || { echo "FALLO: falta 'estructura ok'"; fallo=1; }
grep -Eq '^links [0-9]+ bad 0' "$LOG" || { echo "FALLO: hay enlaces rotos"; fallo=1; }
if grep -Eq 'ESTRUCTURA FALLA|HASH|MISSING|nometa|pages\.dev|ERROR' "$LOG"; then echo "FALLO: check.js ha encontrado errores"; fallo=1; fi
rm -f "$LOG"
exit $fallo
