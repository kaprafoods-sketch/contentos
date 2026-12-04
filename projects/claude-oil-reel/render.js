// Usage:
//   node render.js video <out.mp4> [startFrame] [endFrame]   silent video
//   node render.js stills <prefix> t1,t2,...                 PNG stills (seconds) for review
//   node render.js cues <out.json>                           audio cue times
const http = require('http'), fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const { chromium } = require('playwright');
const [mode, out, a, b] = process.argv.slice(2);
const root = __dirname, FPS = 30, DUR = 10;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.ttf': 'font/ttf' };
const server = http.createServer((q, r) => {
  const f = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); r.end(d); });
}).listen(0, async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  page.on('pageerror', e => console.log('pageerror:', e.message));
  await page.goto(`http://localhost:${server.address().port}/index.html`);
  await page.evaluate(() => window.ready);
  const done = async () => { await browser.close(); server.close(); };
  const shot = async t => { await page.evaluate(t => render(t), t); return page.locator('#stage').screenshot({ type: 'png' }); };
  if (mode === 'cues') { fs.writeFileSync(out, JSON.stringify(await page.evaluate(() => window.cues()))); return done(); }
  if (mode === 'stills') {
    for (const t of a.split(',')) fs.writeFileSync(`${out}_${(+t).toFixed(2)}.png`, await shot(+t));
    return done();
  }
  const f0 = +(a || 0), f1 = +(b || DUR * FPS);
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '14', '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let f = f0; f < f1; f++) { if (!ff.stdin.write(await shot(f / FPS))) await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  await done();
});
