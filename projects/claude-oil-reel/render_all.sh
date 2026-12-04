#!/bin/bash
# Rebuilds the reel into deliverables/claude-oil-reel. Needs Node 22 + Playwright Chromium, ffmpeg, Python with numpy.
set -e
cd "$(dirname "$0")"
export NODE_PATH=${NODE_PATH:-/opt/node22/lib/node_modules}
OUT=../../deliverables/claude-oil-reel
mkdir -p build "$OUT"
node render.js cues build/cues.json
python3 audio.py
node render.js video build/v0.mp4 0 100 & node render.js video build/v1.mp4 100 200 & node render.js video build/v2.mp4 200 300 & wait
printf "file '%s'\n" v0.mp4 v1.mp4 v2.mp4 > build/chunks.txt
ffmpeg -y -v error -f concat -safe 0 -i build/chunks.txt -c copy build/silent.mp4
ffmpeg -y -v error -i build/silent.mp4 -i build/mix.wav -map 0:v -map 1:a -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p \
  -af loudnorm=I=-16:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart "$OUT/Claude_oil_ui_reel_9x16.mp4"
