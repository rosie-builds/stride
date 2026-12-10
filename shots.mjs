import puppeteer from 'puppeteer-core';
const BASE = 'http://localhost:4000/stride';
const OUT = '/downloads/shots';

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--force-color-profile=srgb'],
});

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// mobile
const m = await browser.newPage();
await m.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await m.goto(BASE + '/', { waitUntil: 'networkidle0' });
await wait(600);
await m.screenshot({ path: `${OUT}/final-mobile-home.png` });
await m.screenshot({ path: `${OUT}/final-mobile-home-full.png`, fullPage: true });

// seed saved + bag
await m.evaluate(() => {
  localStorage.setItem('stride.saved.v1', JSON.stringify(['airflow-270', 'court-00s', 'pulse-lite']));
  localStorage.setItem('stride.bag.v1', JSON.stringify([{ slug: 'air-pulse-2', size: 9, qty: 1 }, { slug: 'court-00s', size: 10, qty: 1 }]));
});
await m.goto(BASE + '/bag', { waitUntil: 'networkidle0' });
await wait(500);
await m.screenshot({ path: `${OUT}/final-mobile-bag.png` });
await m.goto(BASE + '/saved', { waitUntil: 'networkidle0' });
await wait(400);
await m.screenshot({ path: `${OUT}/final-mobile-saved.png` });
await m.goto(BASE + '/shop', { waitUntil: 'networkidle0' });
await wait(500);
await m.screenshot({ path: `${OUT}/final-mobile-shop.png`, fullPage: true });
await m.goto(BASE + '/product/air-pulse-2', { waitUntil: 'networkidle0' });
await wait(400);
await m.evaluate(() => document.querySelector('.sizeGrid .sizeBtn:nth-child(3)').click());
await wait(200);
await m.evaluate(() => window.scrollTo(0, 430));
await wait(300);
await m.screenshot({ path: `${OUT}/final-mobile-product.png` });
await m.close();

// desktop
const d = await browser.newPage();
await d.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await d.goto(BASE + '/', { waitUntil: 'networkidle0' });
await wait(600);
await d.screenshot({ path: `${OUT}/final-desktop-home.png` });
await d.screenshot({ path: `${OUT}/final-desktop-home-full.png`, fullPage: true });
await d.evaluate(() => {
  localStorage.setItem('stride.saved.v1', JSON.stringify(['airflow-270', 'court-00s']));
  localStorage.setItem('stride.bag.v1', JSON.stringify([{ slug: 'air-pulse-2', size: 9, qty: 1 }, { slug: 'court-00s', size: 10, qty: 1 }]));
});
await d.goto(BASE + '/product/air-pulse-2', { waitUntil: 'networkidle0' });
await wait(400);
await d.screenshot({ path: `${OUT}/final-desktop-product.png` });
await d.goto(BASE + '/shop', { waitUntil: 'networkidle0' });
await wait(400);
await d.screenshot({ path: `${OUT}/final-desktop-shop.png` });
await d.close();

await browser.close();
console.log('shots done');
