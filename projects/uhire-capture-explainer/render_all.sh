#!/bin/bash
# Rebuilds the Uhire Capture explainer into deliverables/uhire-capture-explainer.
# Internal only: the footage shows real candidate data. Do not share outside Uhire.
# Needs Node 22 + Playwright Chromium, ffmpeg, Python with numpy, scipy, kokoro-onnx, faster-whisper.
# Steps before this: python3 footage.py (frames from the recording), python3 tts.py, python3 align.py
set -e
cd "$(dirname "$0")"
export NODE_PATH=${NODE_PATH:-/opt/node22/lib/node_modules}
OUT=../../deliverables/uhire-capture-explainer
mkdir -p build "$OUT"
python3 vo.py
python3 captions.py "$OUT/uhire-capture-explainer.srt"
node render.js cues build/cues.json
python3 audio.py
F=$(node -e "console.log(Math.round($(python3 -c "import json,re;print(json.loads(re.search(r'const TIMING = (.*);',open('timing.js').read()).group(1))['scenes'][-1])")*30))")
C=$(( (F + 3) / 4 ))
for i in 0 1 2 3; do E=$(( (i+1)*C )); [ $E -gt $F ] && E=$F; node render.js video build/chunk$i.mp4 $((i*C)) $E > build/chunk$i.log 2>&1 & done
wait
printf "file 'chunk%d.mp4'\n" 0 1 2 3 > build/chunks.txt
ffmpeg -y -v error -f concat -safe 0 -i build/chunks.txt -i build/mix.wav -map 0:v -map 1:a -c:v copy \
  -af loudnorm=I=-16:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart \
  "$OUT/uhire-capture-explainer.mp4"
ffmpeg -y -v error -i build/vo.wav -af loudnorm=I=-16:TP=-1.5 -ar 48000 "$OUT/uhire-capture-explainer-vo.wav"
