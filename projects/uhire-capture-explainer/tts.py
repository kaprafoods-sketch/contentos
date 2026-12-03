"""Generates the voiceover, one file per scene, word timings come from align.py.
Voice: Kokoro v1.0 (open weights, Apache 2.0), voice hm_omega, run locally. Placeholder until an
ElevenLabs take replaces it (ElevenLabs credits ran out on 3 Dec 2026). Product names are spelled
phonetically for the voice only (SAY); captions and screen text use the real spelling (LINES).
Writes build/vo_<n>.wav.
Usage: python3 tts.py"""
import soundfile as sf
from kokoro_onnx import Kokoro
from lines import LINES

VOICE, SPEED = 'hm_omega', 1.0
SAY = lambda t: t.replace('Resdex', 'Rez-dex')

k = Kokoro('build/kokoro/kokoro-v1.0.onnx', 'build/kokoro/voices-v1.0.bin')
for i, text in enumerate(LINES):
    s, sr = k.create(SAY(text), voice=VOICE, speed=SPEED, lang='en-us')
    sf.write(f'build/vo_{i}.wav', s, sr)
    print(i, f'{len(s) / sr:.2f}s')
