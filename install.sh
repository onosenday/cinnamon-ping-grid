#!/usr/bin/env bash
# Instala el desklet enlazando la carpeta del repo en ~/.local/share/cinnamon/desklets.
# Uso: ./install.sh            (instala o deja el enlace como está)
#      ./install.sh --uninstall (quita solo el enlace, no toca el repo)
set -euo pipefail

UUID="ping-grid@onosenday"
SRC="$(cd "$(dirname "$0")" && pwd)/$UUID/files/$UUID"
LOCALE_DIR="$HOME/.local/share/locale"
DEST_DIR="$HOME/.local/share/cinnamon/desklets"
DEST="$DEST_DIR/$UUID"

if [[ "${1:-}" == "--uninstall" ]]; then
    if [[ -L "$DEST" ]]; then
        rm "$DEST"
        echo "Enlace eliminado: $DEST"
    else
        echo "No hay enlace en $DEST (no se toca nada)"
    fi
    exit 0
fi

mkdir -p "$DEST_DIR"
if [[ -e "$DEST" && ! -L "$DEST" ]]; then
    echo "Ya existe $DEST y no es un enlace: muévelo antes de instalar" >&2
    exit 1
fi
ln -sfn "$SRC" "$DEST"
echo "Instalado: $DEST -> $SRC"

# Compila las traducciones como hace el instalador de Spices
for po in "$SRC"/po/*.po; do
    [[ -e "$po" ]] || continue
    lang="$(basename "$po" .po)"
    mkdir -p "$LOCALE_DIR/$lang/LC_MESSAGES"
    msgfmt -c "$po" -o "$LOCALE_DIR/$lang/LC_MESSAGES/$UUID.mo"
    echo "Traducción: $lang"
done
echo "Añádelo desde Desklets (cinnamon-settings desklets) o recarga si ya estaba: Alt+F2, r"
