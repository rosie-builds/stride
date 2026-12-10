import puppeteer from 'puppeteer-core';
const BASE = 'http://localhost:4000/stride';
const routes = ['/', '/shop', '/shop?c=hoodies', '/product/air-pulse-2', '/product/crew-socks', '/saved', '/bag', '/profile', '/nope'];
const widths = [390, 768, 1440];
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage'] });
let bad = 0;
for (const w of widths) {
  for (const r of routes) {
    const p = await browser.newPage();
    await p.setViewport({ width: w, height: 900, deviceScaleFactor: 1, isMobile: w < 500, hasTouch: w < 500 });
    const cerr = [], perr = [], failed = [];
    p.on('console', (m) => { if (m.type() === 'error') cerr.push(m.text()); });
    p.on('pageerror', (e) => perr.push(String(e)));
    p.on('requestfailed', (x) => failed.push(x.url()));
    const resp = await p.goto(BASE + r, { waitUntil: 'networkidle0' });
    await new Promise((res) => setTimeout(res, 300));
    await p.evaluate(async () => {
      const h = document.body.scrollHeight;
      for (let y = 0; y < h; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
      window.scrollTo(0, 0);
    });
    await new Promise((res) => setTimeout(res, 600));
    const out = await p.evaluate(() => {
      const inScroller = (el) => { let n = el; while (n && n !== document.body) { const cs = getComputedStyle(n); if (cs.overflowX === 'auto' || cs.overflowX === 'scroll') return true; n = n.parentElement; } return false; };
      const vw = document.documentElement.clientWidth;
      const off = [];
      document.querySelectorAll('body *').forEach((el) => {
        const b = el.getBoundingClientRect();
        if (b.width === 0 && b.height === 0) return;
        if ((b.right > vw + 1 || b.left < -1) && !inScroller(el)) off.push(el.tagName + '.' + String(el.className).slice(0, 30));
      });
      const broken = [...document.images].filter((i) => !(i.complete && i.naturalWidth > 0)).map((i) => i.getAttribute('src'));
      return { sw: document.documentElement.scrollWidth, cw: vw, off: off.slice(0, 5), nOff: off.length, broken, imgs: document.images.length };
    });
    const status = resp?.status();
    const expect404 = r === '/nope';
    const cerrEff = expect404 ? [] : cerr;
    const ok = out.sw <= out.cw + 1 && out.nOff === 0 && out.broken.length === 0 && cerrEff.length === 0 && perr.length === 0 && failed.length === 0 && (status === 200 || status === 304 || (expect404 && status === 404));
    if (!ok) { bad++; console.log('FAIL', w, r, JSON.stringify({ status, ...out, cerr: cerrEff, perr, failed })); }
    await p.close();
  }
}
console.log(bad === 0 ? 'ALL PASS: ' + routes.length * widths.length + ' route/width combos' : bad + ' failures');
await browser.close();
