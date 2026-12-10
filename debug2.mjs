import puppeteer from 'puppeteer-core';
const BASE = 'http://localhost:4000/stride';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const p = await b.newPage();
const logs = [];
p.on('console', (m) => logs.push(m.type() + ': ' + m.text()));
p.on('pageerror', (e) => logs.push('PAGEERROR ' + e));
await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await p.goto(BASE + '/product/air-pulse-2', { waitUntil: 'networkidle0' });
console.log('before size:', await p.evaluate(() => {
  const btn = document.querySelector('.productActions .btnLime');
  return { exists: !!btn, disabled: btn?.disabled, html: document.querySelector('.productActions')?.innerHTML.slice(0, 200) };
}));
await p.click('.sizeGrid .sizeBtn:nth-child(3)');
await new Promise(r => setTimeout(r, 400));
console.log('after size:', await p.evaluate(() => {
  const btn = document.querySelector('.productActions .btnLime');
  return { disabled: btn?.disabled, activeSize: document.querySelector('.sizeBtn.isActive')?.textContent };
}));
const box = await p.evaluate(() => { const r = document.querySelector('.productActions .btnLime').getBoundingClientRect(); return {x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height), inView: r.top>=0 && r.bottom<=window.innerHeight}; });
console.log('btn box', JSON.stringify(box));
await p.evaluate(() => document.querySelector('.productActions .btnLime').click());
await new Promise(r => setTimeout(r, 500));
console.log('after add:', await p.evaluate(() => ({
  ls: localStorage.getItem('stride.bag.v1'),
  text: document.querySelector('.productActions .btnLime')?.textContent,
  badge: document.querySelector('.navBadge')?.textContent,
})));
await p.goto(BASE + '/bag', { waitUntil: 'networkidle0' });
await new Promise(r => setTimeout(r, 400));
console.log('bag page:', await p.evaluate(() => ({ lines: document.querySelectorAll('.bagLine').length, total: document.querySelector('.summaryRow.total span:last-child')?.textContent, ls: localStorage.getItem('stride.bag.v1') })));
console.log('logs', logs.slice(0, 10));
await b.close();
