# Synthesized sound bed for the reel (no samples). Reads build/cues.json, writes build/mix.wav.
import json, wave, numpy as np
SR = 48000
c = json.load(open('build/cues.json'))
N = int(c['dur'] * SR); mix = np.zeros(N); rng = np.random.default_rng(7)
def add(t, s, g=1.0):
    i = int(t * SR); s = s[:max(0, N - i)]; mix[i:i + len(s)] += g * s
def tone(f, d, a=.004, r=None):
    t = np.arange(int(d * SR)) / SR; r = r or d * .6
    return np.sin(2 * np.pi * f * t) * np.minimum(1, t / a) * np.exp(-t / r)
def click(f=2200, d=.03):
    t = np.arange(int(d * SR)) / SR
    return (np.sin(2 * np.pi * f * t) * .6 + rng.standard_normal(len(t)) * .4) * np.exp(-t / .006)
# warm pad: A major add9, slow swell, lifts a fifth for the end card
t = np.arange(N) / SR
pad = sum(np.sin(2 * np.pi * f * t + p) for f, p in [(110, 0), (164.81, 1), (220, 2), (277.18, .5), (329.63, 1.7), (493.88, .3)])
mix += pad * .035 * np.minimum(1, t / 1.5) * (1 + .15 * np.sin(2 * np.pi * .2 * t))
for k in c['keys']: add(k, click(1800 + rng.uniform(-250, 250)), .16)
add(c['send'], tone(520, .12), .25); add(c['send'] + .05, tone(780, .18), .2)
def whoosh(d, up=True):
    n = int(d * SR); x = rng.standard_normal(n); k = np.linspace(.02, .3, n) if up else np.linspace(.3, .02, n)
    y = np.zeros(n); s = 0
    for i in range(n): s += k[i] * (x[i] - s); y[i] = s
    return y * np.sin(np.pi * np.arange(n) / n) ** 2
add(c['grow'], whoosh(.6), .5); add(c['collapse'], whoosh(.45, False), .45)
for s in c['swaps']: add(s, tone(392, .1), .12)
for a, b in c['streams']:
    for k in np.arange(a, b, .075): add(k, click(3200 + rng.uniform(-400, 400), .02), .05)
for i, b in enumerate(c['bars']): add(b + .1, tone([440, 554.37, 659.25, 880][i], .35), .12)
for f, dt in [(880, 0), (1108.73, .09), (1318.51, .18)]: add(c['end'] - .1 + dt, tone(f, 1.1, r=.45), .16)
mix[-int(.35 * SR):] *= np.linspace(1, 0, int(.35 * SR))
mix = np.tanh(mix * 1.4) * .8
w = wave.open('build/mix.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((mix * 32767).astype('<i2').tobytes()); w.close()
