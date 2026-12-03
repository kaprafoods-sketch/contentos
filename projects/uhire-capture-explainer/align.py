"""Word timings for each VO line: faster-whisper word timestamps, aligned to the written script letter by letter,
so the timings carry the real spelling even where the recogniser hears 'U-Hire' or 'Rizdex'.
Reads build/vo_<n>.wav, writes build/vo_<n>_words.json ([{w, s, e}] in seconds). Usage: python3 align.py"""
import difflib, json, re, subprocess, numpy as np
from faster_whisper import WhisperModel
from lines import LINES

norm = lambda w: re.sub(r'[^a-z0-9]', '', w.lower())
wm = WhisperModel('small.en', device='cpu', compute_type='int8')
for i, text in enumerate(LINES):
    a16 = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'build/vo_{i}.wav', '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'],
                                       capture_output=True, check=True).stdout, np.float32)
    seg, _ = wm.transcribe(a16, beam_size=5, word_timestamps=True)
    heard = [w for sg in seg for w in sg.words]
    # heard letters with a time each (linear inside a word)
    hs, ht = '', []
    for h in heard:
        n = norm(h.word)
        for j, c in enumerate(n): hs += c; ht.append(h.start + (h.end - h.start) * (j + 0.5) / len(n))
    written = text.split()
    ws, owner = '', []
    for k, w in enumerate(written):
        for c in norm(w): ws += c; owner.append(k)
    t = [None] * len(ws)
    for blk in difflib.SequenceMatcher(None, ws, hs, autojunk=False).get_matching_blocks():
        for q in range(blk.size): t[blk.a + q] = ht[blk.b + q]
    known = [q for q in range(len(ws)) if t[q] is not None]
    t = np.interp(range(len(ws)), known, [t[q] for q in known])   # fill gaps between matched letters
    words = []
    for k, w in enumerate(written):
        qs = [q for q in range(len(ws)) if owner[q] == k]
        words.append({'w': w, 's': round(float(t[qs[0]]) - 0.04, 3), 'e': round(float(t[qs[-1]]) + 0.04, 3)})
    json.dump(words, open(f'build/vo_{i}_words.json', 'w'))
    print(i, f'{len(known)}/{len(ws)} letters matched', ' '.join(f"{w['w']}@{w['s']:.2f}" for w in words[:5]), '...')
