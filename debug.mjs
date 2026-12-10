import puppeteer from 'puppeteer-core';
const BASE = 'http://localhost:4000/stride';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const p = await b.newPage();
await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const msgs = [];
p.on('console', (m) => { if (m.type() === 'error') msgs.push(m.text()); });
p.on('requestfailed', (r) => msgs.push('FAILED ' + r.url()));
await p.goto(BASE + '/', { waitUntil: 'networkidle0' });
const out = await p.evaluate(() => {
  const inScroller = (el) => { let n = el; while (n && n !== document.body) { const cs = getComputedStyle(n); if (cs.overflowX === 'auto' || cs.overflowX === 'scroll') return true; n = n.parentElement; } return false; };
  const vw = window.innerWidth;
  const off = [];
  document.querySelectorAll('body *').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) return;
    if ((r.right > vw + 1 || r.left < -1) && !inScroller(el)) {
      off.push({ tag: el.tagName.toLowerCase(), cls: String(el.className).slice(0, 40), l: Math.round(r.left), r: Math.round(r.right), w: Math.round(r.width) });
    }
  });
  const g = (sel) => { const e = document.querySelector(sel); if (!e) return null; const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return { l: Math.round(r.left), r: Math.round(r.right), w: Math.round(r.width), ml: cs.marginLeft, mr: cs.marginRight, pl: cs.paddingLeft, pr: cs.paddingRight }; };
  return {
    htmlSW: document.documentElement.scrollWidth, bodySW: document.body.scrollWidth, innerW: vw,
    bodyOverflow: getComputedStyle(document.body).overflowX,
    htmlOverflow: getComputedStyle(document.documentElement).overflowX,
    main: g('main'), page: g('.page'), scroller: g('.cardScroller'), hero: g('.hero'), cat: g('.catRow'), header: g('.siteHeader'), bottom: g('.bottomNav'),
    off,
  };
});
console.log(JSON.stringify(out, null, 1));
console.log('console:', msgs);
await b.close();
