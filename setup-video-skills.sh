#!/usr/bin/env bash
# Instala las skills de edición de vídeo para Claude Code:
#   HyperFrames, FFmpeg skill, Claude Shorts y OpenMontage.
# Requisitos previos: Node.js 18+, Python 3.10+, FFmpeg 6.1+, git, make, rsync, jq.
# Uso: bash setup-video-skills.sh   (instala los repos en ~/video-tools)
set -euo pipefail

TOOLS_DIR="${TOOLS_DIR:-$HOME/video-tools}"
mkdir -p "$TOOLS_DIR"

for cmd in rsync jq make; do
    command -v "$cmd" >/dev/null || { command -v apt-get >/dev/null && { apt-get install -y "$cmd" >/dev/null 2>&1 || { apt-get update -qq >/dev/null 2>&1 && apt-get install -y "$cmd" >/dev/null 2>&1; }; } || true; }
done
for cmd in node npm python3 ffmpeg git make rsync jq; do
    command -v "$cmd" >/dev/null || { echo "Falta '$cmd': instálalo primero."; exit 1; }
done

echo "==> 1/4 HyperFrames"
npx -y hyperframes skills update

echo "==> 2/4 FFmpeg skill"
npx -y ffmpeg-skill
npx -y ffmpeg-skill doctor

echo "==> 3/4 Claude Shorts"
[ -d "$TOOLS_DIR/claude-shorts" ] || git clone https://github.com/AgriciDaniel/claude-shorts.git "$TOOLS_DIR/claude-shorts"
(cd "$TOOLS_DIR/claude-shorts" && bash setup.sh && bash install.sh)
# Arreglo 1: install.sh copia la skill sin node_modules; preflight.sh los exige ahí.
(cd "$HOME/.claude/skills/shorts/remotion" && npm install)
# Arreglo 2: PyAV 16+ rompe faster-whisper 1.2.1 ("unexpected keyword argument 'metadata_errors'").
VENV="$HOME/.shorts-skill"; [ -d "$HOME/.video-skill" ] && VENV="$HOME/.video-skill"
"$VENV/bin/pip" install "av<16"

echo "==> 4/4 OpenMontage"
[ -d "$TOOLS_DIR/OpenMontage" ] || git clone https://github.com/calesthio/OpenMontage.git "$TOOLS_DIR/OpenMontage"
(cd "$TOOLS_DIR/OpenMontage" && make setup)

echo ""
echo "Listo. Reinicia Claude Code para que cargue las skills nuevas."
echo "OpenMontage: añade tus API keys en $TOOLS_DIR/OpenMontage/.env para proveedores en la nube."
