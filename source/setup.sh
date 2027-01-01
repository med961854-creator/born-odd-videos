#!/bin/bash
# Usage: bash setup.sh [work folder]   (default /home/user)
# Restores the video workspace and downloads the open-source Kokoro voice.
set -e
SRC="$(cd "$(dirname "$0")" && pwd)"; W="${1:-/home/user}"; mkdir -p "$W/kokoro"
for p in shadow lie octopus countdown wombat long1 coffee photo brain crow jelly text1 text1yt text2 stuck1 stuck2 every1 agent9 stuck3 every2 sorry1 sorry2 sorry3 every3 one1 one2 brand; do mkdir -p "$W/$p"; cp -n "$SRC/$p"/* "$W/$p/"; cp -rn "$SRC/fonts" "$W/$p/"; done
cp -n "$SRC"/*.py "$SRC"/*.js "$W/"
[ "$W" = /home/user ] || grep -rl /home/user "$W" --include=*.py --include=*.js | xargs sed -i "s#/home/user/#$W/#g"
U=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
[ -s "$W/kokoro/model.onnx" ] || curl -fsSL -o "$W/kokoro/model.onnx" $U/kokoro-v1.0.int8.onnx
[ -s "$W/kokoro/voices.bin" ] || curl -fsSL -o "$W/kokoro/voices.bin" $U/voices-v1.0.bin
[ -d "$W/venv" ] || python3 -m venv "$W/venv"
"$W/venv/bin/pip" install -q kokoro-onnx==0.7.0 soundfile==0.14.0 numpy
