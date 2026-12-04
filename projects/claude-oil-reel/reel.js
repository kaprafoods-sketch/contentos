// Deterministic 10 s timeline. render(t) is a pure function of time (seconds), so any frame can be drawn on its own.
const DUR = 10, FPS = 30;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, p) => a + (b - a) * p;
const outC = p => 1 - Math.pow(1 - p, 3), outQ = p => 1 - Math.pow(1 - p, 5);
const inC = p => p * p * p, ioC = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;

const T = {
  type1: [0.5, 1.6], press: 1.65, grow: [1.85, 2.5],
  s1: [2.5, 4.0], swap1: 4.25, type2: [4.3, 4.68], s2: [4.75, 6.0],
  swap2: 6.2, type3: [6.25, 6.63], bars: 6.65, s3: [7.5, 8.05],
  out: 8.25, collapse: [8.3, 8.78], end: [8.3, 9.0], ph: 8.72,
};
const PROMPTS = ['Turn my notes into a launch plan', 'Write an email validator', 'Which channel grew fastest?'];
const PILL0 = { x: 96, y: 900, w: 888, h: 136, r: 68 }, CARD = { x: 96, y: 712, w: 888, h: 860, r: 46 }, PILL1 = { x: 96, y: 1112, w: 888, h: 136, r: 68 };
const BTN = { x: 820, y: 68, s: 96 }, DOT = 18;

// ---- build content ----
const CODE = [
  ['k', 'function'], ['', ' isValidEmail(value)'], ['', ' {'], 0,
  ['k', '  const'], ['', ' re ='], ['', ' /^\\S+@\\S+\\.\\S+$/;'], 0,
  ['k', '  return'], ['', ' re.test('], ['', 'value.trim());'], 0, ['', '}'], 0, 0,
  ['', 'isValidEmail('], ['', '"ana@northwind.co")'], 0, ['c', '// true'],
];
const p1 = $('#p1'), p2 = $('#p2'), p3 = $('#p3');
CODE.forEach(tok => { if (!tok) { p2.appendChild(document.createTextNode('\n')); return; } const e = document.createElement('span'); e.className = 'w ' + tok[0]; e.textContent = tok[1]; p2.appendChild(e); });
function wrapWords(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(n => {
    if (n.parentNode.classList.contains('n')) { n.parentNode.classList.add('w'); return; }
    const f = document.createDocumentFragment();
    n.textContent.split(/(\s+)/).forEach(part => {
      if (!part) return;
      if (/^\s+$/.test(part)) { f.appendChild(document.createTextNode(part)); return; }
      const e = document.createElement('span'); e.className = 'w'; e.textContent = part; f.appendChild(e);
    });
    n.parentNode.replaceChild(f, n);
  });
}
wrapWords(p1); wrapWords($('#concl'));

const surf = $('#surf'), dot = $('#dot'), word = $('#word'), by = $('#by');
const verbs = $$('#verbs span'), prompts = $$('#prompts > div'), rows = $$('.row');
const VERB_T = [[0, T.grow[0] + .05], [T.grow[0] + .1, T.swap1 + .05], [T.swap1 + .1, T.swap2], [T.swap2 + .05, T.out]];
let W1 = [], W2 = [], W3 = [], BARS = [], START = [], wordW = 0;

function measure() {
  // lay the surface out as the full card with no transforms, then record where every word sits inside it
  Object.assign(surf.style, { left: CARD.x + 'px', top: CARD.y + 'px', width: CARD.w + 'px', height: CARD.h + 'px' });
  const o = surf.getBoundingClientRect();
  const rel = e => { const r = e.getClientRects(); const b = r[r.length - 1]; return { x: b.right - o.left + 16, y: b.top - o.top + b.height / 2 }; };
  W1 = $$('#p1 .w').map(rel); W2 = $$('#p2 .w').map(rel); W3 = $$('#concl .w').map(rel);
  BARS = rows.map(r => { const b = r.querySelector('.bar').getBoundingClientRect(); return { x: b.left - o.left, y: b.top - o.top + b.height / 2, w: b.width }; });
  START = [p1, p2, p3].map(p => { const b = p.getBoundingClientRect(); return { x: b.left - o.left + 9, y: b.top - o.top + 44 }; });
  wordW = word.getBoundingClientRect().width;
}

const revealAt = (n, [a, b]) => i => a + (b - a) * i / Math.max(1, n - 1);
const VALS = rows.map(r => +r.querySelector('.v').dataset.v), VMAX = Math.max(...VALS);
const barP = (t, i) => outQ(seg(t, T.bars + i * .14, T.bars + i * .14 + .6));

function cursorRaw(t) {
  const last = (W, win) => { const at = revealAt(W.length, win); let k = -1; for (let i = 0; i < W.length; i++) if (t >= at(i)) k = i; return k; };
  if (t < T.swap1 + .12) { const k = last(W1, T.s1); return k < 0 ? START[0] : W1[k]; }
  if (t < T.swap2 + .12) { const k = last(W2, T.s2); return k < 0 ? START[1] : W2[k]; }
  const k = last(W3, T.s3);
  if (k >= 0) return W3[k];
  const i = clamp(Math.floor((t - T.bars) / .14), 0, 3), b = BARS[i];
  return { x: b.x + b.w * (VALS[i] / VMAX) * barP(t, i) + 18, y: b.y };
}
const JUMPS = [T.swap1 + .12, T.swap2 + .12, T.s3[0]];
function cursor(t) { // glide across the three big jumps, snap word to word inside a stream
  const c = cursorRaw(t);
  for (const j of JUMPS) if (t >= j && t < j + .26) { const a = cursorRaw(j - .001), p = outC(seg(t, j, j + .26)); return { x: lerp(a.x, c.x, p), y: lerp(a.y, c.y, p) }; }
  return c;
}

function render(t) {
  // surface: pill -> card -> pill, one element the whole way
  const g = outQ(seg(t, ...T.grow)), c = ioC(seg(t, ...T.collapse));
  const A = c > 0 ? CARD : PILL0, B = c > 0 ? PILL1 : CARD, p = c > 0 ? c : g;
  const open = c > 0 ? 1 - c : g;
  const ent = outC(seg(t, .15, .6));
  Object.assign(surf.style, {
    left: lerp(A.x, B.x, p) + 'px', top: lerp(A.y, B.y, p) + 'px', width: lerp(A.w, B.w, p) + 'px', height: lerp(A.h, B.h, p) + 'px',
    borderRadius: lerp(A.r, B.r, p) + 'px', opacity: ent, transform: `scale(${lerp(.96, 1, ent)})`,
  });

  // headline
  const he = outC(seg(t, 0, .45)), e = ioC(seg(t, ...T.end)), sc = lerp(1, 1.34, e);
  word.style.opacity = he;
  word.style.transform = `translate(${lerp(0, 540 - wordW * 1.34 / 2 - 96, e)}px, ${lerp(28 * (1 - he), 690 - 236, e)}px) scale(${sc})`;
  by.style.opacity = seg(t, 9.0, 9.35);
  verbs.forEach((v, i) => {
    const [a, x] = VERB_T[i];
    const inn = i === 0 ? outC(seg(t, .08, .53)) : outC(seg(t, a, a + .34)), out = inC(seg(t, x, x + .2));
    v.style.opacity = inn * (1 - out);
    v.style.transform = `translateY(${lerp(i === 0 ? 28 : 80, 0, inn) - 56 * out}px)`;
  });

  // prompt row
  $('#prompts').style.top = lerp(38, 56, open) + 'px';
  const tw = [T.type1, T.type2, T.type3], px = [T.swap1, T.swap2, T.out];
  const mix = Math.round(lerp(31, 119, open)) + ',' + Math.round(lerp(28, 113, open)) + ',' + Math.round(lerp(24, 106, open));
  PROMPTS.forEach((s, i) => {
    const n = Math.round(s.length * seg(t, ...tw[i])), out = inC(seg(t, px[i], px[i] + .16));
    const caret = i === 0 ? (t < T.grow[0] && (n < s.length || ((t - tw[0][1]) % .6) < .36 || t > T.press)) : (n > 0 && n < s.length);
    prompts[i].innerHTML = s.slice(0, n).replace(/ /g, '&nbsp;') + (caret ? '<span class="caret"></span>' : '');
    prompts[i].style.color = `rgb(${mix})`;
    prompts[i].style.opacity = (t >= tw[i][0] || i === 0 ? 1 : 0) * (1 - out);
    prompts[i].style.transform = `translateY(${-14 * out}px)`;
  });
  const ph = seg(t, T.ph, T.ph + .3), blink = ((t - T.ph) % .9) < .5;
  prompts[3].innerHTML = `<span class="caret" style="margin:0 10px 0 0;opacity:${blink ? 1 : 0}"></span>Ask anything`;
  prompts[3].style.color = 'rgb(119,113,106)'; prompts[3].style.opacity = ph;

  // panes
  const paneVis = (el, a, x) => { const out = inC(seg(t, x, x + .18)); el.style.opacity = (t >= a ? 1 : 0) * (1 - out); el.style.transform = `translateY(${-18 * out}px)`; };
  paneVis(p1, T.grow[0], T.swap1); paneVis(p2, T.swap1 + .1, T.swap2); paneVis(p3, T.swap2 + .1, T.out);
  const show = (sel, win) => { const els = $$(sel), at = revealAt(els.length, win); els.forEach((el, i) => el.style.opacity = seg(t, at(i), at(i) + .12)); };
  show('#p1 .w', T.s1); show('#p2 .w', T.s2); show('#concl .w', T.s3);
  rows.forEach((r, i) => {
    const b = barP(t, i);
    r.style.opacity = seg(t, T.bars + i * .14 - .05, T.bars + i * .14 + .15);
    r.querySelector('i').style.transform = `scaleX(${Math.max(.001, VALS[i] / VMAX * b)})`;
    r.querySelector('.v').textContent = '+' + (VALS[i] * b).toFixed(1) + '%';
  });
  $('.cap').style.opacity = seg(t, T.bars + .5, T.bars + .8);

  // the send button shrinks into the streaming cursor and grows back at the end
  const cu = cursor(t), d = open;
  const press = 1 - .1 * Math.sin(Math.PI * seg(t, T.press, T.press + .2));
  const size = lerp(BTN.s, DOT, d) * press;
  const pulse = d > .99 ? 1 + .12 * Math.sin(t * 9) : 1; // "working" state while it streams
  Object.assign(dot.style, {
    width: size + 'px', height: size + 'px',
    left: lerp(BTN.x, cu.x, d) - size / 2 + 'px', top: lerp(BTN.y, cu.y, d) - size / 2 + 'px',
    transform: `scale(${pulse})`,
  });
  dot.firstElementChild.style.opacity = clamp(1 - d * 3);
  dot.firstElementChild.style.transform = `scale(${clamp(1 - d * 1.5, .2, 1)})`;
}

window.cues = () => ({
  dur: DUR,
  keys: PROMPTS.flatMap((s, i) => { const [a, b] = [T.type1, T.type2, T.type3][i]; return [...s].map((_, k) => a + (b - a) * k / s.length); }),
  send: T.press, grow: T.grow[0], swaps: [T.swap1, T.swap2], streams: [T.s1, T.s2, T.s3], bars: [0, 1, 2, 3].map(i => T.bars + i * .14),
  collapse: T.collapse[0], end: T.end[1],
});
window.ready = document.fonts.load('216px "Instrument Serif"').then(() => document.fonts.ready).then(() => { measure(); render(+new URLSearchParams(location.search).get('t') || 0); });
