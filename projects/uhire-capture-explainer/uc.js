/* Uhire Capture explainer, internal. 1920 x 1080, 30 fps.
   Deterministic timeline: await window.renderFrame(f) draws frame f into #c.
   Scenes 1 to 3 and 8 to 9 are motion graphics; scenes 4 to 7 play the screen recording (assets/clips, cut by footage.py)
   inside a browser frame, with zooms, click rings, callouts, the step pill and captions on top.
   Brand: #02706B, #79CBC1, #D3EEEA, #FFFFFF; dark scenes #03181A, #052326, #0A3A38, glow #0FA396. Arial only.
   0 px corners on panels and frames, 16 px on buttons and pills. Easing cubic-bezier(0.22, 1, 0.36, 1). */

const W = 1920, H = 1080, FPS = 30;
const SC = TIMING.scenes, TOTAL = SC[SC.length - 1];
const TOTAL_FRAMES = Math.round(TOTAL * FPS);
const C = { accent: '#02706B', second: '#79CBC1', soft: '#D3EEEA', white: '#FFFFFF',
            d0: '#03181A', d1: '#052326', d2: '#0A3A38', glow: '#0FA396' };
const FONT = 'Arial, "Liberation Sans", Helvetica, sans-serif';
const font = (px, bold) => `${bold ? 'bold ' : ''}${px}px ${FONT}`;

/* ---------- easing and timing ---------- */
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const bez = (() => {               // cubic-bezier(0.22, 1, 0.36, 1)
  const x1 = 0.22, y1 = 1, x2 = 0.36, y2 = 1;
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx, cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const X = t => ((ax * t + bx) * t + cx) * t, Y = t => ((ay * t + by) * t + cy) * t, dX = t => (3 * ax * t + 2 * bx) * t + cx;
  return x => { x = clamp(x); let t = x; for (let i = 0; i < 8; i++) { const d = dX(t); if (Math.abs(d) < 1e-6) break; t -= (X(t) - x) / d; } return Y(clamp(t)); };
})();
const E = (t, a, d) => bez((t - a) / d);                    // eased 0 to 1 from time a over d seconds
const IN = (t, a, b, d = 0.25) => Math.min(E(t, a, d), 1 - E(t, b - d, d));   // in at a, out ending at b
const MICRO = 0.15, STD = 0.25, LARGE = 0.4;
const words = TIMING.words;
const wordT = (line, k) => words.filter(w => w.l === line)[k].t;   // absolute time of the k-th word of VO line

/* ---------- canvas ---------- */
const cv = document.getElementById('c'); const X = cv.getContext('2d');
const off = document.createElement('canvas'); off.width = W; off.height = H; const offX = off.getContext('2d');

/* ---------- images ---------- */
const imgCache = new Map();
function loadImg(src) {
  if (imgCache.has(src)) return imgCache.get(src);
  const im = new Image(); const p = new Promise((res, rej) => { im.onload = () => im.decode().then(() => res(im), () => res(im)); im.onerror = rej; });
  im.src = src; const e = { im, p }; imgCache.set(src, e);
  if (imgCache.size > 80) { const k = imgCache.keys().next().value; if (!k.startsWith('assets/brand')) imgCache.delete(k); }
  return e;
}
const BRAND = { logoLight: 'assets/brand/logo_light_t.png', logoDark: 'assets/brand/logo_dark_t.png', iconLight: 'assets/brand/icon_light.png', iconDark: 'assets/brand/icon_dark.png' };

/* ---------- footage ---------- */
// same segments as footage.py: start time in the recording and crop top (2880 x 1800 recording, 1584 px tall crop, scaled to 2200 wide)
const SEG = { P1: [2.6, 216], P2: [12.0, 172], R1: [19.8, 172], R2: [58.4, 172], R3: [76.2, 172], C1: [42.2, 172], V1: [106.6, 172], SV: [68.8, 172], K1: [77.4, 172] };
const SEGN = { P1: 210, P2: 221, R1: 204, R2: 108, R3: 186, C1: 432, V1: 152, SV: 168, K1: 165 };
const CW = 2200, CH = 1210, K = 2200 / 2880;
const URL = { P1: 'portal.uhire.in', P2: 'resdex.naukri.com', R1: 'resdex.naukri.com', R2: 'resdex.naukri.com', R3: 'resdex.naukri.com',
              C1: 'resdex.naukri.com', V1: 'resdex.naukri.com', SV: 'resdex.naukri.com', K1: 'resdex.naukri.com' };
const clipSrc = (n, t) => { const i = clamp(Math.round((t - SEG[n][0]) * FPS) + 1, 1, SEGN[n]); return `assets/clips/${n}/${String(i).padStart(4, '0')}.jpg`; };
const toClip = (n, x, y) => [x * K, (y - SEG[n][1]) * K];     // recording px to clip px
const keyed = (keys, t) => {                                    // piecewise linear time map [[local, src], ...]
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) return lerp(keys[i - 1][1], keys[i][1], (t - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0]));
  return keys[keys.length - 1][1];
};

/* browser frame: about 78 % of the canvas, white, 1 px soft border, soft shadow */
const FR = { x: 170, y: 118, w: 1580, bar: 36 }; FR.h = Math.round(FR.w * CH / CW); FR.cy = FR.y + FR.bar;

/* ---------- walkthrough scenes (4 to 7): shots, zooms, clicks, callouts ----------
   times are seconds from the scene start; x, y are recording pixels (2880 x 1800). */
const STEPS = {
  4: { step: 1,
    shots: [{ n: 'P1', a: 0, b: 7.7, keys: [[0, 2.7], [3.9, 3.8], [5.7, 4.6], [6.6, 5.9], [7.7, 7.6]] },
            { n: 'P2', a: 7.7, b: 99, keys: [[7.7, 12.6], [10.3, 15.0], [12.2, 17.3]] }],
    zooms: [{ n: 'P1', a: 3.3, b: 5.9, x: 2160, y: 700, s: 1.45 }, { n: 'P1', a: 5.9, b: 7.7, x: 1440, y: 1000, s: 1.3 }, { n: 'P2', a: 8.2, b: 11.8, x: 520, y: 650, s: 1.6 }],
    clicks: [{ n: 'P1', t: 3.9, x: 2356, y: 268 }, { n: 'P1', t: 5.7, x: 2448, y: 808 }, { n: 'P1', t: 6.55, x: 1440, y: 1296 },
             { n: 'P2', t: 10.3, x: 469, y: 715 }],
    callouts: [{ a: 1.2, b: 3.2, text: 'Once per browser' },
               { n: 'P1', a: 4.0, b: 5.8, text: 'Profile menu, Pair Extension', x: 2448, y: 808, dx: -330, dy: 120 },
               { n: 'P2', a: 8.6, b: 11.7, text: 'Code works once, expires in 5 minutes', x: 700, y: 605, dx: 300, dy: -120 }] },
  5: { step: 2,
    shots: [{ n: 'R1', a: 0, b: 8.3, keys: [[0, 20.2], [2.0, 22.15], [4.6, 22.5], [6.3, 22.9], [8.3, 24.4]] },
            { n: 'R2', a: 8.3, b: 10.9, keys: [[8.3, 59.0], [10.9, 61.6]] },
            { n: 'R3', a: 10.9, b: 99, keys: [[10.9, 76.4], [16.4, 81.9]] }],
    zooms: [{ n: 'R1', a: 3.6, b: 8.1, x: 520, y: 760, s: 1.4 }, { n: 'R2', a: 8.5, b: 10.8, x: 600, y: 1300, s: 1.5 },
            { n: 'R3', a: 11.3, b: 16.2, x: 920, y: 860, s: 1.3 }],
    clicks: [],
    callouts: [{ n: 'R1', a: 5.4, b: 7.3, text: 'Fetches the attached CV itself', x: 470, y: 928, dx: 420, dy: -70 },
               { n: 'R2', a: 8.9, b: 10.8, text: 'from page / from CV on every field', x: 409, y: 1181, dx: 430, dy: -90 },
               { n: 'R3', a: 12.0, b: 16.1, text: 'You click this. We never do.', x: 1382, y: 1094, dx: 120, dy: 150 }] },
  6: { step: 3,
    shots: [{ n: 'C1', a: 0, b: 11.2, keys: [[0, 43.4], [8.6, 50.6], [9.9, 51.6], [11.2, 52.6]] },
            { n: 'V1', a: 11.2, b: 99, keys: [[11.2, 107.0], [18.0, 111.2]] }],
    zooms: [{ n: 'C1', a: 1.1, b: 11.0, x: 640, y: 640, s: 1.4 }, { n: 'V1', a: 11.8, b: 17.6, x: 560, y: 700, s: 1.5 }],
    clicks: [{ n: 'C1', t: 9.9, x: 645, y: 407 }],
    callouts: [{ n: 'C1', a: 3.2, b: 7.4, text: 'CV and page disagree: you see both', x: 900, y: 560, dx: 330, dy: 120 },
               { n: 'C1', a: 8.0, b: 10.9, text: 'Page more current? Use page value', x: 645, y: 407, dx: 360, dy: 150 },
               { n: 'V1', a: 12.4, b: 17.5, text: 'Confirm the fixed and variable split on the call', x: 880, y: 590, dx: 260, dy: 170 }] },
  7: { step: 4,
    shots: [{ n: 'SV', a: 0, b: 4.2, keys: [[0, 69.4], [2.7, 71.3], [4.2, 72.8]] },
            { n: 'K1', a: 4.2, b: 99, keys: [[4.2, 77.6], [8.7, 82.75], [15.3, 82.75]] }],
    zooms: [{ n: 'SV', a: 1.6, b: 4.0, x: 560, y: 1450, s: 1.45 }, { n: 'K1', a: 4.5, b: 9.6, x: 560, y: 1430, s: 1.45 },
            { n: 'K1', a: 10.2, b: 14.9, x: 560, y: 1620, s: 1.5 }],
    clicks: [{ n: 'SV', t: 2.7, x: 470, y: 1662 }, { n: 'K1', t: 8.7, x: 370, y: 1380 }],
    callouts: [{ n: 'SV', a: 1.8, b: 2.9, text: 'Only you save', x: 470, y: 1662, dx: 430, dy: -110 },
               { n: 'SV', a: 3.0, b: 4.1, text: 'Required fields are checked first', x: 470, y: 1662, dx: 430, dy: -110 },
               { n: 'K1', a: 4.8, b: 8.2, text: 'Already in Uhire: it will not save again', x: 330, y: 1380, dx: 430, dy: -130 },
               { n: 'K1', a: 10.5, b: 14.8, text: 'Full profile, for our knowledge base', x: 470, y: 1734, dx: 430, dy: -120 }] },
};

function activeShots(sc, lt) {
  const S = STEPS[sc]; const out = [];
  S.shots.forEach((s, i) => {
    if (lt >= s.a && lt < s.b) out.push({ s, alpha: 1 });
    else if (i > 0 && lt >= s.a - 0.25 && lt < s.a) {}              // next shot fades in over the current one (below)
  });
  const cur = out[0]; const idx = S.shots.indexOf(cur && cur.s);
  if (cur && idx > 0 && lt < cur.s.a + 0.25) out.unshift({ s: S.shots[idx - 1], alpha: 1, under: true }), cur.alpha = E(lt, cur.s.a, 0.25);
  return out;
}
function zoomState(sc, lt, n) {
  const S = STEPS[sc];
  for (const z of S.zooms) {
    if (z.n !== n) continue;
    const p = Math.min(E(lt, z.a, LARGE), 1 - E(lt, z.b - LARGE, LARGE));
    if (p > 0) { const [x, y] = toClip(n, z.x, z.y); return { p, x, y, s: z.s }; }
  }
  return { p: 0, x: CW / 2, y: CH / 2, s: 1 };
}
function viewXform(z) {   // clip px to canvas px for the current zoom
  const s0 = FR.w / CW; const s = s0 * lerp(1, z.s, z.p);
  let cx = lerp(CW / 2, z.x, z.p), cy = lerp(CH / 2, z.y, z.p);
  const hw = FR.w / 2 / s, hh = FR.h / 2 / s;
  cx = clamp(cx, hw, CW - hw); cy = clamp(cy, hh, CH - hh);
  return { s, ox: FR.x + FR.w / 2 - cx * s, oy: FR.cy + FR.h / 2 - cy * s };
}
const toCanvas = (n, x, y, v) => { const [a, b] = toClip(n, x, y); return [v.ox + a * v.s, v.oy + b * v.s]; };

/* ---------- drawing helpers ---------- */
function rr(x, y, w, h, r) { X.beginPath(); X.roundRect(x, y, w, h, r); }
function textW(t, f) { X.font = f; return X.measureText(t).width; }
function pill(x, y, text, opts = {}) {      // x, y = left, vertical centre
  const f = font(opts.size || 24, true); const pw = 20, h = (opts.size || 24) + 24;
  const w = textW(text, f) + pw * 2;
  rr(x, y - h / 2, w, h, 16); X.fillStyle = opts.fill || C.accent; X.fill();
  X.fillStyle = opts.color || C.white; X.font = f; X.textBaseline = 'middle'; X.textAlign = 'left'; X.fillText(text, x + pw, y + 1);
  return w;
}
function drawImg(key, x, y, h, alpha = 1) {
  const e = imgCache.get(BRAND[key]); if (!e) return 0; const im = e.im; const w = im.width * h / im.height;
  X.globalAlpha = alpha; X.drawImage(im, x, y, w, h); X.globalAlpha = 1; return w;
}
function clickRing(x, y, t) {               // teal ring, scale 0.6 to 1.4, fades over 300 ms
  const p = t / 0.3; if (p < 0 || p > 1) return;
  X.strokeStyle = C.accent; X.lineWidth = 2; X.globalAlpha = 1 - p;
  X.beginPath(); X.arc(x, y, 30 * lerp(0.6, 1.4, p), 0, Math.PI * 2); X.stroke();
  X.globalAlpha = (1 - p) * 0.25; X.fillStyle = C.accent; X.beginPath(); X.arc(x, y, 30 * lerp(0.6, 1.4, p), 0, Math.PI * 2); X.fill();
  X.globalAlpha = 1;
}
function callout(c, lt, v) {
  const a = IN(lt, c.a, c.b, STD); if (a <= 0) return;
  const slide = (1 - E(lt, c.a, STD)) * 8;
  if (c.x === undefined) {                   // label only, top left of the frame
    X.globalAlpha = a; pill(FR.x + 24, FR.cy + 40 + slide, c.text); X.globalAlpha = 1; return;
  }
  const [tx, ty] = toCanvas(c.n, c.x, c.y, v);
  const f = font(24, true); const w = textW(c.text, f) + 40;
  let px = clamp(tx + c.dx - (c.dx < 0 ? w : 0), FR.x + 16, FR.x + FR.w - w - 16), py = clamp(ty + c.dy, FR.cy + 40, FR.cy + FR.h - 40);
  X.globalAlpha = a;
  // leader line from the pill edge to the target, with a small dot on the target
  const ex = tx < px ? px : (tx > px + w ? px + w : tx), ey = py;
  X.strokeStyle = C.second; X.lineWidth = 1.5; X.beginPath(); X.moveTo(ex, ey); X.lineTo(tx, ty); X.stroke();
  X.fillStyle = C.accent; X.beginPath(); X.arc(tx, ty, 5, 0, Math.PI * 2); X.fill();
  X.strokeStyle = C.white; X.lineWidth = 2; X.stroke();
  pill(px, py + slide, c.text);
  X.globalAlpha = 1;
}

/* ---------- scene 4 to 7: walkthrough ---------- */
function walkthrough(sc, lt) {
  const S = STEPS[sc];
  X.fillStyle = C.soft; X.fillRect(0, 0, W, H);
  // frame shadow and chrome
  X.save(); X.shadowColor = 'rgba(3,24,26,0.16)'; X.shadowBlur = 40; X.shadowOffsetY = 12;
  X.fillStyle = C.white; X.fillRect(FR.x, FR.y, FR.w, FR.h + FR.bar); X.restore();
  X.strokeStyle = C.soft; X.lineWidth = 1; X.strokeRect(FR.x + 0.5, FR.y + 0.5, FR.w - 1, FR.h + FR.bar - 1);
  for (let i = 0; i < 3; i++) { X.fillStyle = C.soft; X.beginPath(); X.arc(FR.x + 22 + i * 20, FR.y + FR.bar / 2, 6, 0, Math.PI * 2); X.fill(); }
  const shots = activeShots(sc, lt); const top = shots[shots.length - 1];
  const url = URL[top.s.n];
  rr(FR.x + FR.w / 2 - 210, FR.y + 7, 420, 22, 16); X.fillStyle = C.soft; X.fill();
  X.fillStyle = C.accent; X.font = font(15); X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(url, FR.x + FR.w / 2, FR.y + FR.bar / 2 + 1);
  // footage
  let v = null;
  X.save(); X.beginPath(); X.rect(FR.x, FR.cy, FR.w, FR.h); X.clip();
  for (const sh of shots) {
    const st = keyed(sh.s.keys, lt); const e = imgCache.get(clipSrc(sh.s.n, st));
    const z = zoomState(sc, lt, sh.s.n); const vv = viewXform(z);
    if (e) { X.globalAlpha = sh.alpha; X.drawImage(e.im, vv.ox, vv.oy, CW * vv.s, CH * vv.s); X.globalAlpha = 1; }
    if (!sh.under) v = vv;
  }
  // click rings
  for (const c of S.clicks) if (c.n === top.s.n) { const [x, y] = toCanvas(c.n, c.x, c.y, v); clickRing(x, y, lt - c.t); }
  X.restore();
  for (const c of S.callouts) if (c.n === undefined || c.n === top.s.n) callout(c, lt, v);
  // logo icon top left (40 px) and step pill top right
  drawImg('iconLight', 40, 40, 40);
  X.font = font(22, true); const label = `Step ${S.step} of 4`; const pw = textW(label, font(22, true)) + 40;
  pill(W - 40 - pw, 60, label, { size: 22 });
  return v;
}
/* where captions should sit: top while a zoom is on the lower part of the frame */
function captionTop(sc, lt) {
  if (!STEPS[sc]) return false;
  const shots = activeShots(sc, lt); const n = shots[shots.length - 1].s.n; const z = zoomState(sc, lt, n);
  return z.p > 0.05 && z.y > CH * 0.45;
}

/* ---------- motion graphic scenes ---------- */
const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
const PARTICLES = Array.from({ length: 70 }, () => ({ x: rnd() * W, y: rnd() * H, r: 1 + rnd() * 2.2, v: 6 + rnd() * 14, a: 0.15 + rnd() * 0.35 }));
function darkBg(t) {
  X.fillStyle = C.d0; X.fillRect(0, 0, W, H);
  const g = X.createRadialGradient(W / 2, H * 0.55, 50, W / 2, H * 0.55, 900); g.addColorStop(0, C.d2); g.addColorStop(1, 'rgba(3,24,26,0)');
  X.fillStyle = g; X.fillRect(0, 0, W, H);
  for (const p of PARTICLES) { X.globalAlpha = p.a; X.fillStyle = C.glow; X.beginPath(); X.arc(p.x, (p.y - p.v * t + H) % H, p.r, 0, Math.PI * 2); X.fill(); }
  X.globalAlpha = 1;
}
function scene1(lt, t) {               // hook, dark
  darkBg(t);
  drawImg('logoDark', W / 2 - 96, 150, 61, E(lt, 0.1, LARGE));
  const ws = ['Unlocked', 'a', 'profile?', 'Stop', 'retyping', 'it.'];
  const t0 = [0.5, 0.75, 0.9, 3.4, 3.7, 4.0];     // second phrase lands with "Retyping"
  X.font = font(88, true); X.textBaseline = 'alphabetic';
  const line1 = ws.slice(0, 3).join(' '), line2 = ws.slice(3).join(' ');
  [[line1, ws.slice(0, 3), t0.slice(0, 3), 500], [line2, ws.slice(3), t0.slice(3), 620]].forEach(([line, ww, tt, y]) => {
    let x = W / 2 - textW(line, font(88, true)) / 2;
    ww.forEach((w, i) => { const a = E(lt, tt[i], STD); X.globalAlpha = a; X.fillStyle = i >= 0 && y === 620 ? C.second : C.white;
      X.font = font(88, true); X.textAlign = 'left'; X.fillText(w, x, y + (1 - a) * 8); x += textW(w + ' ', font(88, true)); });
  });
  X.globalAlpha = 1;
}
/* fictional sample candidate for the schematic panels (not a real person) */
const SAMPLE = [['Name', 'Ritika Menon'], ['Experience', '5 years'], ['Notice period', '30 days'], ['Skills', 'SQL, Python, Tableau'],
                ['Education', 'B.Tech, NIT Trichy'], ['Current CTC', '18 LPA'], ['Location', 'Bengaluru']];
const PL = { x: 160, y: 290, w: 740, h: 620 }, PR = { x: 1020, y: 290, w: 740, h: 620 };
function panel(p, title, sub, alpha = 1) {
  X.globalAlpha = alpha;
  X.save(); X.shadowColor = 'rgba(3,24,26,0.10)'; X.shadowBlur = 30; X.shadowOffsetY = 8; X.fillStyle = C.white; X.fillRect(p.x, p.y, p.w, p.h); X.restore();
  X.fillStyle = C.accent; X.fillRect(p.x, p.y, p.w, 64);
  X.fillStyle = C.white; X.font = font(26, true); X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillText(title, p.x + 28, p.y + 33);
  X.font = font(18); X.fillStyle = C.soft; X.textAlign = 'right'; X.fillText(sub, p.x + p.w - 28, p.y + 33);
  X.globalAlpha = 1;
}
const rowY = (p, i) => p.y + 118 + i * 72;
function profileRows(p, alpha = 1, lifted = []) {
  X.globalAlpha = alpha;
  SAMPLE.forEach(([k, v], i) => {
    X.font = font(24); X.fillStyle = C.accent; X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillText(k, p.x + 28, rowY(p, i));
    X.font = font(26, true); X.fillStyle = C.d0; X.globalAlpha = alpha * (lifted[i] ? 0.35 : 1); X.fillText(v, p.x + 230, rowY(p, i)); X.globalAlpha = alpha;
  });
  X.globalAlpha = 1;
}
function formRows(p, vals, alpha = 1, mark = -1) {
  X.globalAlpha = alpha;
  SAMPLE.forEach(([k], i) => {
    X.font = font(24); X.fillStyle = C.accent; X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillText(k, p.x + 28, rowY(p, i));
    X.strokeStyle = i === mark ? C.accent : C.second; X.lineWidth = i === mark ? 2 : 1; X.strokeRect(p.x + 220.5, rowY(p, i) - 24.5, p.w - 250, 49);
    if (vals[i]) { X.font = font(26); X.fillStyle = C.d0; X.fillText(vals[i], p.x + 236, rowY(p, i) + 1); }
  });
  X.globalAlpha = 1;
}
function scene2(lt) {                  // the problem, light, split screen, a cursor copying by hand
  X.fillStyle = C.soft; X.fillRect(0, 0, W, H);
  X.fillStyle = C.accent; X.font = font(56, true); X.textAlign = 'center'; X.textBaseline = 'alphabetic';
  X.globalAlpha = E(lt, 0.2, STD); X.fillText('25+ fields. Typed by hand. Every time.', W / 2, 200 + (1 - E(lt, 0.2, STD)) * 8); X.globalAlpha = 1;
  panel(PL, 'Naukri profile', 'Resdex'); panel(PR, 'Uhire portal', 'New candidate');
  profileRows(PL);
  // typing: each field takes 1.05 s, one field gets a typo (Bengalru) that is marked
  const vals = [], per = 1.05, start = 0.9; let cursor = null, mark = -1;
  SAMPLE.forEach(([, v], i) => {
    const a = start + i * per; const shown = v.replace('Bengaluru', 'Bengalru');
    if (lt >= a) { const n = Math.floor(clamp((lt - a) / (per * 0.7)) * shown.length); vals[i] = shown.slice(0, n);
      if (lt < a + per) { mark = i; cursor = [PR.x + 236 + textW(vals[i], font(26)) + 2, rowY(PR, i)]; } }
  });
  formRows(PR, vals, 1, mark);
  if (cursor && Math.floor(lt * 3) % 2 === 0) { X.fillStyle = C.accent; X.fillRect(cursor[0], cursor[1] - 14, 2, 28); }
  // typo marker on Location, after it is typed
  const ty = start + 6 * per + per * 0.75;
  if (lt > ty) { const a = E(lt, ty, STD); const y = rowY(PR, 6) + 16; const x0 = PR.x + 236, x1 = x0 + textW('Bengalru', font(26));
    X.globalAlpha = a; X.strokeStyle = C.accent; X.lineWidth = 2; X.beginPath();
    for (let x = x0; x <= x1; x += 4) X.lineTo(x, y + ((x - x0) / 4 % 2 ? 3 : 0)); X.stroke();
    pill(x1 + 20, rowY(PR, 6), 'Typo', { size: 18 }); X.globalAlpha = 1; }
  // counter: 1 field ... 25 fields
  const n = lt < start ? 0 : Math.min(25, lt < start + 7 * per ? Math.floor((lt - start) / per) + 1 : 7 + Math.floor((lt - start - 7 * per) / 0.09));
  if (n > 0) { const label = `${n} field${n > 1 ? 's' : ''}`; const w = textW(label, font(24, true)) + 40; pill(PR.x + PR.w - w, PR.y - 36, label); }
}
function scene3(lt) {                  // introduce Uhire Capture, the data flow
  X.fillStyle = C.soft; X.fillRect(0, 0, W, H);
  // lockup: icon + name, scales in centred, then moves up
  const up = E(lt, 2.3, LARGE), sIn = E(lt, 0.2, LARGE);
  const sc = lerp(1.25, 0.8, up) * lerp(0.92, 1, sIn), y = lerp(H / 2, 150, up);
  X.save(); X.translate(W / 2, y); X.scale(sc, sc); X.globalAlpha = sIn;
  const ih = 84; const nm = 'Uhire Capture'; const tw = textW(nm, font(76, true)); const iw = 90 * ih / 104; const tot = iw + 28 + tw;
  drawImg('iconLight', -tot / 2, -ih / 2 - 4, ih, sIn);
  X.fillStyle = C.accent; X.font = font(76, true); X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillText(nm, -tot / 2 + iw + 28, 2);
  X.restore(); X.globalAlpha = 1;
  const sub = E(lt, 2.9, STD); X.globalAlpha = sub; X.fillStyle = C.d0; X.font = font(30); X.textAlign = 'center'; X.textBaseline = 'middle';
  X.fillText('Naukri to portal, without retyping.', W / 2, 228 + (1 - sub) * 8); X.globalAlpha = 1;
  const pin = E(lt, 2.6, LARGE); if (pin <= 0) return;
  const off = (1 - pin) * 40;
  const L = { ...PL, x: PL.x - off }, R = { ...PR, x: PR.x + off };
  panel(L, 'Naukri profile', 'Resdex', pin); panel(R, 'Uhire portal', 'New candidate', pin);
  // chips fly one by one from the profile to the form (the one signature motion)
  const vals = [], lifted = []; const chips = [0, 1, 2, 3, 4, 5, 6]; const t0 = 3.9, gap = 0.62, fly = 0.7;
  const flying = [];
  chips.forEach(i => { const a = t0 + i * gap; if (lt >= a) lifted[i] = true; if (lt >= a + fly) vals[i] = SAMPLE[i][1]; else if (lt >= a) flying.push([i, (lt - a) / fly]); });
  profileRows(L, pin, lifted); formRows(R, vals, pin);
  for (const [i, p] of flying) {
    const e = bez(p); const v = SAMPLE[i][1]; const w = textW(v, font(24, true)) + 32;
    const x0 = L.x + 230, y0 = rowY(L, i), x1 = R.x + 228, y1 = rowY(R, i);
    const x = lerp(x0, x1, e), y = lerp(y0, y1, e) - Math.sin(e * Math.PI) * 70;
    X.save(); X.shadowColor = 'rgba(3,24,26,0.18)'; X.shadowBlur = 16; X.shadowOffsetY = 6;
    rr(x, y - 22, w, 44, 16); X.fillStyle = C.accent; X.fill(); X.restore();
    X.fillStyle = C.white; X.font = font(24, true); X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillText(v, x + 16, y + 1);
  }
}
function iconGlyph(kind, x, y, s, col) {    // simple line icons, 2 px strokes
  X.strokeStyle = col; X.lineWidth = 3; X.lineCap = 'round'; X.lineJoin = 'round'; X.beginPath();
  if (kind === 'phone') { rr(x - s * 0.32, y - s * 0.5, s * 0.64, s, 8); X.stroke(); X.beginPath(); X.moveTo(x - 6, y + s * 0.36); X.lineTo(x + 6, y + s * 0.36); }
  if (kind === 'save') { X.moveTo(x - s * 0.5, y); X.lineTo(x - s * 0.5, y + s * 0.45); X.lineTo(x + s * 0.5, y + s * 0.45); X.lineTo(x + s * 0.5, y);
    X.moveTo(x, y - s * 0.5); X.lineTo(x, y + s * 0.15); X.moveTo(x - s * 0.25, y - s * 0.1); X.lineTo(x, y + s * 0.15); X.lineTo(x + s * 0.25, y - s * 0.1); }
  if (kind === 'dup') { X.rect(x - s * 0.45, y - s * 0.3, s * 0.6, s * 0.75); X.rect(x - s * 0.15, y - s * 0.5, s * 0.6, s * 0.75); }
  if (kind === 'pair') { X.arc(x - s * 0.18, y, s * 0.26, Math.PI * 0.25, Math.PI * 1.75); X.moveTo(x + s * 0.18 + s * 0.26 * Math.cos(Math.PI * 1.25), y + s * 0.26 * Math.sin(Math.PI * 1.25));
    X.arc(x + s * 0.18, y, s * 0.26, Math.PI * 1.25, Math.PI * 0.75); X.moveTo(x - s * 0.2, y); X.lineTo(x + s * 0.2, y); }
  if (kind === 'read') { X.rect(x - s * 0.36, y - s * 0.5, s * 0.72, s); X.moveTo(x - s * 0.2, y - s * 0.2); X.lineTo(x + s * 0.2, y - s * 0.2);
    X.moveTo(x - s * 0.2, y); X.lineTo(x + s * 0.2, y); X.moveTo(x - s * 0.2, y + s * 0.2); X.lineTo(x + s * 0.08, y + s * 0.2); }
  if (kind === 'check') { X.moveTo(x - s * 0.4, y); X.lineTo(x - s * 0.1, y + s * 0.3); X.lineTo(x + s * 0.45, y - s * 0.35); }
  X.stroke(); X.lineCap = 'butt';
}
function scene8(lt, t) {               // what it never does, dark
  darkBg(t);
  X.fillStyle = C.second; X.font = font(30, true); X.textAlign = 'left'; X.textBaseline = 'middle';
  X.globalAlpha = E(lt, 0.2, STD); X.fillText('So you know the limits', 420, 300); X.globalAlpha = 1;
  const items = [['phone', 'Never clicks View phone number for you', 1.5], ['save', 'Never saves until you click Save to Uhire', 3.9], ['dup', 'Never creates a duplicate', 7.0]];
  items.forEach(([k, txt, at], i) => {
    const a0 = 0.7 + at - 0.25; const a = E(lt, a0, STD); if (a <= 0) return; const y = 420 + i * 130 + (1 - a) * 8;
    X.globalAlpha = a; X.strokeStyle = C.d2; X.lineWidth = 2; X.strokeRect(420, y - 40, 80, 80);
    iconGlyph(k, 460, y, 44, C.white);
    const sp = E(lt, a0 + 0.25, STD); X.strokeStyle = C.glow; X.lineWidth = 4; X.beginPath(); X.moveTo(426, y + 34); X.lineTo(lerp(426, 494, sp), lerp(y + 34, y - 34, sp)); X.stroke();
    X.fillStyle = C.white; X.font = font(44, true); X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillText(txt, 540, y + 2);
    X.globalAlpha = 1;
  });
}
function scene9(lt) {                  // outro, light
  X.fillStyle = C.white; X.fillRect(0, 0, W, H);
  X.fillStyle = C.soft; X.fillRect(0, H - 300, W, 300);
  const items = [['pair', 'Pair'], ['read', 'Read'], ['check', 'Check'], ['save', 'Save']]; const at = [0.7, 1.1, 1.4, 1.7];
  const xs = [510, 810, 1110, 1410], y = 380;
  const lineP = E(lt, 0.6, 1.4); X.strokeStyle = C.accent; X.lineWidth = 3; X.beginPath(); X.moveTo(xs[0], y); X.lineTo(lerp(xs[0], xs[3], lineP), y); X.stroke();
  items.forEach(([k, label], i) => { const a = E(lt, at[i], STD); if (a <= 0) return; X.globalAlpha = a;
    X.fillStyle = C.white; X.fillRect(xs[i] - 60, y - 60, 120, 120); X.strokeStyle = C.accent; X.lineWidth = 2; X.strokeRect(xs[i] - 60, y - 60, 120, 120);
    iconGlyph(k, xs[i], y, 52, C.accent);
    X.fillStyle = C.accent; X.font = font(36, true); X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(label + '.', xs[i], y + 110 + (1 - a) * 8);
    X.globalAlpha = 1; });
  const l = E(lt, 4.6, LARGE); if (l > 0) { const h = 92; drawImg('logoLight', W / 2 - 408 * h / 182 / 2, 690 + (1 - l) * 8, h, l); }
  const q = E(lt, 5.4, STD); if (q > 0) { X.globalAlpha = q; X.fillStyle = C.d0; X.font = font(28); X.textAlign = 'center'; X.textBaseline = 'middle';
    X.fillText('Wrong field? Tell Jatin.', W / 2, 860); X.globalAlpha = 1; }
}

/* ---------- captions ---------- */
const DARK = new Set([0, 7]);
function captions(t, sc) {
  const c = CAPS.find(c => t >= c.a && t < c.b); if (!c) return;
  const a = Math.min(E(t, c.a, MICRO), 1 - E(t, c.b - MICRO, MICRO));
  const f = font(40, true); const lh = 50; const dark = DARK.has(sc);
  const top = captionTop(sc + 1, t - SC[sc]);
  const n = c.lines.length; const boxH = n * lh + 16; const y0 = top ? 24 : H - 64 - boxH;
  X.globalAlpha = a;
  const widths = c.lines.map(l => textW(l, f)); const bw = Math.max(...widths) + 16;
  if (!dark) { X.fillStyle = 'rgba(3,24,26,0.85)'; X.fillRect(W / 2 - bw / 2, y0, bw, boxH); }
  c.lines.forEach((line, i) => {
    // split into runs, colouring UI terms
    const runs = []; let rest = line;
    while (rest.length) { let hit = null;
      for (const term of TERMS) { const k = rest.indexOf(term); if (k >= 0 && (!hit || k < hit[0])) hit = [k, term]; }
      if (!hit) { runs.push([rest, false]); break; }
      if (hit[0] > 0) runs.push([rest.slice(0, hit[0]), false]); runs.push([hit[1], true]); rest = rest.slice(hit[0] + hit[1].length); }
    let x = W / 2 - widths[i] / 2; const y = y0 + 8 + lh * i + lh / 2;
    X.font = f; X.textAlign = 'left'; X.textBaseline = 'middle';
    if (dark) { X.shadowColor = 'rgba(0,0,0,0.6)'; X.shadowBlur = 12; }
    for (const [s, hl] of runs) { X.fillStyle = hl ? C.second : C.white; X.fillText(s, x, y + 1); x += textW(s, f); }
    X.shadowBlur = 0; X.shadowColor = 'transparent';
  });
  X.globalAlpha = 1;
}

/* ---------- frame ---------- */
function sceneAt(t) { let i = 0; while (i < SC.length - 2 && t >= SC[i + 1]) i++; return i; }
function drawScene(i, lt, t) {
  if (i === 0) scene1(lt, t); else if (i === 1) scene2(lt); else if (i === 2) scene3(lt);
  else if (i >= 3 && i <= 6) walkthrough(i + 1, lt); else if (i === 7) scene8(lt, t); else scene9(lt);
}
function neededImages(t) {
  const out = Object.values(BRAND);
  const i = sceneAt(t);
  for (const j of [i - 1, i]) {
    if (j < 3 || j > 6) continue; const lt = t - SC[j];
    if (j === i - 1 && t - SC[i] > LARGE) continue;
    const ltt = j === i - 1 ? SC[i] - SC[j] - 0.001 : lt;
    for (const sh of activeShots(j + 1, ltt)) out.push(clipSrc(sh.s.n, keyed(sh.s.keys, ltt)));
  }
  return out;
}
window.renderFrame = async f => {
  const t = f / FPS;
  await Promise.all(neededImages(t).map(s => loadImg(s).p));
  const i = sceneAt(t), lt = t - SC[i]; const tr = i > 0 && lt < LARGE;
  if (tr) { drawScene(i - 1, SC[i] - SC[i - 1] - 0.001, t); offX.clearRect(0, 0, W, H); offX.drawImage(cv, 0, 0); }
  drawScene(i, lt, t);
  if (tr) { X.globalAlpha = 1 - E(lt, 0, LARGE); X.drawImage(off, 0, 0); X.globalAlpha = 1; }   // 400 ms scene transition
  captions(t, i);
};
/* audio cue list for audio.py */
window.cues = () => {
  const out = [];
  SC.slice(1, -1).forEach(s => out.push({ t: s - 0.15, k: 'whoosh' }));
  [0.5, 0.75, 0.9, 3.4, 3.7, 4.0].forEach(x => out.push({ t: SC[0] + x, k: 'tick' }));
  for (let i = 0; i < 7; i++) out.push({ t: SC[1] + 0.9 + i * 1.05, k: 'type', d: 0.7 });
  out.push({ t: SC[1] + 0.9 + 6 * 1.05 + 0.8, k: 'blip' });
  for (let i = 0; i < 7; i++) out.push({ t: SC[2] + 3.9 + i * 0.62 + 0.7, k: 'pop' });
  out.push({ t: SC[2] + 0.2, k: 'rise' });
  for (const sc of [4, 5, 6, 7]) for (const c of STEPS[sc].clicks) out.push({ t: SC[sc - 1] + c.t, k: 'click' });
  out.push({ t: SC[5] + STEPS[6].clicks[0].t + 0.12, k: 'confirm' });
  [1.5, 3.9, 7.0].forEach(x => out.push({ t: SC[7] + 0.7 + x, k: 'tick' }));
  out.push({ t: SC[8] + 4.6, k: 'end' });
  return out.sort((a, b) => a.t - b.t);
};
window.TOTAL_FRAMES = TOTAL_FRAMES;
window.ready = Promise.all(Object.values(BRAND).map(s => loadImg(s).p)).then(() => document.fonts.ready);
