"""Music bed, sound design and final mix, all synthesised locally (no samples, no licence exposure).
Inputs: build/vo.wav (vo.py), build/cues.json (`node render.js cues build/cues.json`), timing.js.
Output: build/mix.wav (48 kHz stereo). Loudness is normalised at mux time in render_all.sh.
Usage: python3 audio.py"""
import json, re, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, fftconvolve

T = json.loads(re.search(r'const TIMING = (.*);', open('timing.js').read()).group(1))
SC = T['scenes']; DUR = SC[-1]
SR = 48000; N = int(SR * DUR)
rng = np.random.default_rng(7)
t_all = np.arange(N) / SR
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def bp(x, a, b, o=2): return sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x)
def ir(seed, sec=2.4, decay=2.6):
    r = np.random.default_rng(seed); n = int(sec * SR); t = np.arange(n) / SR
    return r.standard_normal(n) * np.exp(-t * decay) * 0.02
def place(buf, sig, t0, pan=0.5, g=1.0):
    i = int(t0 * SR)
    if i >= N or i + len(sig) <= 0: return
    a = max(0, -i); j = min(N, i + len(sig))
    buf[0, max(i, 0):j] += sig[a:a + j - max(i, 0)] * g * np.sqrt(1 - pan)
    buf[1, max(i, 0):j] += sig[a:a + j - max(i, 0)] * g * np.sqrt(pan)

# ---------------- music: calm, warm, 96 bpm, A major colour ----------------
music = np.zeros((2, N))
beat = 60 / 96; bar = 4 * beat
prog = [[45, 57, 61, 64, 68], [42, 57, 61, 64, 69], [50, 57, 62, 66, 69], [52, 56, 59, 64, 66]]  # Amaj7 F#m7 Dmaj7 E6add9
def pad(m, d):
    t = np.arange(int(d * SR)) / SR; f = hz(m)
    s = sum(np.sin(2 * np.pi * f * k * (1 + det) * t + det * 900) / k ** 1.4 for k in (1, 2, 3) for det in (-0.003, 0, 0.003))
    return s * np.minimum(1, t / 1.5) * np.clip((d - t) / 1.5, 0, 1)
def pluck(m, d=1.2):
    t = np.arange(int(d * SR)) / SR; f = hz(m)
    s = np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 10)
    return s * (1 - np.exp(-t * 400)) * np.exp(-t * 3.6)
def sub(m, d):
    t = np.arange(int(d * SR)) / SR
    return np.sin(2 * np.pi * hz(m) * t) * np.minimum(1, t / 0.06) * np.exp(-t * 1.0)
def kick():
    t = np.arange(int(0.25 * SR)) / SR
    return np.sin(2 * np.pi * 55 * t * (1 + 1.2 * np.exp(-t * 40))) * np.exp(-t * 16)
LIFT, OUT = SC[2], SC[8]           # lift when the product appears, resolve at the outro
nb = int(np.ceil(DUR / bar)) + 1
for b in range(nb):
    t0 = b * bar
    ch = [45, 57, 61, 64, 69] if t0 >= OUT + 2 * bar else prog[b % 4]   # final bars rest on A
    lifted = t0 >= LIFT - 0.1
    for m in ch[1:]:
        place(music, lp(pad(m, bar + 1.5), 2200), t0, pan=rng.uniform(.3, .7), g=0.018)
    place(music, sub(ch[0] - 12, bar), t0, g=0.10)
    if lifted and t0 < DUR - bar:
        for k, step in enumerate([0, 1.5, 2, 3, 3.5] if b % 2 else [0, 1, 2.5, 3]):
            place(music, pluck(ch[1 + (k * 2) % 4] + 12), t0 + step * beat + rng.uniform(0, .01), pan=rng.uniform(.25, .75), g=0.04 * rng.uniform(.75, 1))
        for k in range(4):
            place(music, kick(), t0 + k * beat, g=0.05 if k % 2 == 0 else 0.03)
            n = int(0.03 * SR); s = hp(rng.standard_normal(n), 7000) * np.exp(-np.arange(n) / SR * 140)
            place(music, s, t0 + (k + 0.5) * beat, pan=0.6, g=0.01)
for c in range(2):
    music[c] = lp(0.75 * music[c] + fftconvolve(music[c], ir(c + 1))[:N], 7000)
music *= np.minimum(1, t_all / 1.5) * np.clip((DUR - t_all) / 3.0, 0, 1)

# ---------------- sound design from the timeline cues ----------------
sfx = np.zeros((2, N))
def whoosh(d=0.6):
    n = int(d * SR); t = np.arange(n) / SR; x = rng.standard_normal(n); env = np.sin(np.pi * t / d) ** 2
    return bp(x, 400, 1800) * env * 0.6 + bp(x, 1800, 5000) * env * np.sin(np.pi * t / d) ** 4 * 0.4
def tone(f, d, k, h=0.3):
    t = np.arange(int(d * SR)) / SR
    return (np.sin(2 * np.pi * f * t) + h * np.sin(2 * np.pi * 2 * f * t)) * (1 - np.exp(-t * 600)) * np.exp(-t * k)
def click(f=3000, d=0.025):
    n = int(d * SR); return bp(rng.standard_normal(n), f * 0.6, min(f * 1.6, 20000)) * np.exp(-np.arange(n) / SR * 260)
def rise(d=1.4):
    t = np.arange(int(d * SR)) / SR; x = rng.standard_normal(len(t))
    return bp(x, 600, 6000) * (t / d) ** 2 * np.clip((d - t) / 0.1, 0, 1)
for c in json.load(open('build/cues.json')):
    k, t0 = c['k'], c['t']
    if k == 'whoosh': place(sfx, whoosh(), t0 - 0.1, pan=0.6, g=0.10)
    elif k == 'tick': place(sfx, tone(2100, 0.08, 80, 0), t0, g=0.035)
    elif k == 'type':
        for i in range(int(c.get('d', 0.6) / 0.07)):
            place(sfx, click(rng.uniform(2500, 4200), 0.015), t0 + i * 0.07 + rng.uniform(0, .02), pan=0.62, g=0.05 * rng.uniform(.5, 1))
    elif k == 'blip': place(sfx, tone(660, 0.3, 14), t0, pan=0.62, g=0.05)
    elif k == 'pop': place(sfx, tone(rng.choice([880, 988, 1109]), 0.18, 26), t0, pan=0.6, g=0.04)
    elif k == 'rise': place(sfx, rise(), t0 - 1.0, g=0.05)
    elif k == 'click': place(sfx, click(2600, 0.03), t0, g=0.14)
    elif k == 'confirm':
        place(sfx, tone(1109, 0.4, 9), t0, g=0.035); place(sfx, tone(1480, 0.5, 8), t0 + 0.09, g=0.035)
    elif k == 'end':
        for i, f in enumerate([880, 1109, 1319]): place(sfx, tone(f, 1.6, 2.6), t0 + i * 0.08, g=0.03)
for c in range(2):
    sfx[c] = 0.85 * sfx[c] + fftconvolve(sfx[c], ir(c + 7, 1.6, 3.5))[:N] * 1.2

# ---------------- voice + ducking ----------------
sr, vo = wavfile.read('build/vo.wav')
vo = (vo.astype(np.float64) / 32768).T if vo.dtype == np.int16 else vo.astype(np.float64).T
if vo.ndim == 1: vo = np.stack([vo, vo])
vo = vo[:, :N] if vo.shape[1] >= N else np.pad(vo, ((0, 0), (0, N - vo.shape[1])))
def smooth(x, win):
    c = np.cumsum(np.pad(x, (win // 2, win - win // 2)))
    return (c[win:] - c[:-win])[:len(x)] / win
env = smooth(np.abs(vo[0]), int(0.25 * SR))
duck = smooth(1 - 0.55 * np.clip(env / (env.max() * 0.25), 0, 1), int(0.35 * SR))
db = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
mix = vo + music * duck * 0.32 + sfx * 1.2
print('rms dB  vo %.1f  music %.1f  sfx %.1f' % (db(vo), db(music * duck * 0.32), db(sfx * 1.2)))
mix = np.tanh(mix * 0.95) / 0.95
mix = mix / np.abs(mix).max() * 10 ** (-1.5 / 20)
wavfile.write('build/mix.wav', SR, (mix.T * 32767).astype(np.int16))
print('mix written', mix.shape, mix.shape[1] / SR, 's')
