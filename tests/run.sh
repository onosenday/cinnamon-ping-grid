#!/usr/bin/env bash
# Ejecuta los tests: lógica con cjs, traducciones con msgfmt y validación JSON.
set -euo pipefail
cd "$(dirname "$0")/.."
D="ping-grid@onosenday/files/ping-grid@onosenday"

# St y Clutter de Cinnamon/Muffin no están en la ruta estándar de GObject Introspection
LIBS="/usr/lib/$(gcc -print-multiarch 2>/dev/null || echo x86_64-linux-gnu)"
export GI_TYPELIB_PATH="$LIBS/cinnamon:$LIBS/muffin${GI_TYPELIB_PATH:+:$GI_TYPELIB_PATH}"
export LD_LIBRARY_PATH="$LIBS/cinnamon:$LIBS/muffin${LD_LIBRARY_PATH:+:$LD_LIBRARY_PATH}"
cjs tests/test_logic.js

for po in "$D"/po/*.po; do
    msgfmt -c -o /dev/null "$po"
done
echo "po OK"

for j in ping-grid@onosenday/info.json "$D"/metadata.json "$D"/settings-schema.json; do
    python3 -m json.tool "$j" >/dev/null
done
echo "json OK"
