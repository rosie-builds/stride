import puppeteer from 'puppeteer-core';
import fs from 'fs';

const BASE = 'http://localhost:4000/stride';
const pages = ['/', '/shop', '/product/air-pulse-2', '/saved', '/bag', '/profile'];
const viewports = [
  { name: 'm390', width: 390, height: 844, dsf: 2 },
  { name: 'd1440', width: 1440, height: 900, dsf: 1 },
];

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none'],
});

const report = {};
try {

for (const vp of viewports) {
  for (const path of pages) {
    const page = await browser.newPage();
    await page.setViewport({ width: vp.width, height: vp.height, deviceScaleFactor: vp.dsf, isMobile: vp.width < 500, hasTouch: vp.width < 500 });
    const consoleErrors = [];
    const pageErrors = [];
    const failed = [];
    page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
    page.on('pageerror', (e) => pageErrors.push(String(e)));
    page.on('requestfailed', (r) => failed.push(`${r.url()} :: ${r.failure()?.errorText}`));
    await page.goto(BASE + path, { waitUntil: 'networkidle0', timeout: 30000 });
    await new Promise((r) => setTimeout(r, 450));

    const metrics = await page.evaluate(() => {
      const doc = document.documentElement;
      const vw = window.innerWidth;
      const offenders = [];
      document.querySelectorAll('body *').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.width === 0 && r.height === 0) return;
        if (r.right > vw + 1.5 || r.left < -1.5) {
          const cs = getComputedStyle(el);
          if (cs.position === 'fixed' && r.width <= vw + 1.5) return;
          offenders.push({ tag: el.tagName.toLowerCase(), cls: (el.className || '').toString().slice(0, 60), left: Math.round(r.left), right: Math.round(r.right) });
        }
      });
      const imgs = [...document.images].map((i) => ({ src: i.getAttribute('src'), ok: i.complete && i.naturalWidth > 0, w: i.naturalWidth }));
      const scrollers = [...document.querySelectorAll('.cardScroller, .chipRow')].map((s) => ({ cls: s.className, scrollW: s.scrollWidth, clientW: s.clientWidth }));
      return {
        scrollWidth: doc.scrollWidth,
        clientWidth: doc.clientWidth,
        innerWidth: vw,
        docHeight: doc.scrollHeight,
        offenders: offenders.slice(0, 12),
        offenderCount: offenders.length,
        brokenImages: imgs.filter((i) => !i.ok),
        imageCount: imgs.length,
        scrollers,
      };
    });

    const file = `/downloads/shots/${vp.name}${path.replace(/\//g, '_') || '_home'}.png`;
    await page.screenshot({ path: file, fullPage: true });
    report[`${vp.name} ${path}`] = { ...metrics, consoleErrors, pageErrors, failed, shot: file };
    await page.close();
  }
}

// interaction test at mobile width
{
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(BASE + '/', { waitUntil: 'networkidle0' });

  // save first trending product
  await page.evaluate(() => document.querySelector('.cardScroller .productCard .heartBtn').click());
  await new Promise((r) => setTimeout(r, 250));
  const savedAfterClick = await page.evaluate(() => JSON.parse(localStorage.getItem('stride.saved.v1') || '[]'));

  // search
  await page.type('.searchBar input', 'pulse');
  await page.keyboard.press('Enter');
  await page.waitForNavigation({ waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 600));
  const searchUrl = page.url();
  const searchResults = await page.evaluate(() => document.querySelectorAll('.productGrid .productCard').length);

  // product add to bag
  await page.goto(BASE + '/product/air-pulse-2', { waitUntil: 'networkidle0' });
  const addDisabled = await page.evaluate(() => document.querySelector('.productActions .btnLime').disabled);
  await page.evaluate(() => document.querySelector('.sizeGrid .sizeBtn:nth-child(3)').scrollIntoView({ block: 'center' }));
  await new Promise((r) => setTimeout(r, 200));
  await page.click('.sizeGrid .sizeBtn:nth-child(3)');
  await new Promise((r) => setTimeout(r, 250));
  const sizeSelected = await page.evaluate(() => !!document.querySelector('.sizeBtn.isActive'));
  await page.evaluate(() => document.querySelector('.productActions .btnLime').scrollIntoView({ block: 'center' }));
  await new Promise((r) => setTimeout(r, 200));
  await page.evaluate(() => document.querySelector('.productActions .btnLime').click());
  await new Promise((r) => setTimeout(r, 300));
  report.debug = { addDisabled, sizeSelected, btnText: await page.evaluate(() => document.querySelector('.productActions .btnLime')?.textContent) };
  const bagAfterAdd = await page.evaluate(() => JSON.parse(localStorage.getItem('stride.bag.v1') || '[]'));
  const badge = await page.evaluate(() => document.querySelector('.navBadge')?.textContent || null);

  // bag page
  await page.goto(BASE + '/bag', { waitUntil: 'networkidle0' });
  const bagLines = await page.evaluate(() => document.querySelectorAll('.bagLine').length);
  const total = await page.evaluate(() => document.querySelector('.summaryRow.total span:last-child')?.textContent);
  let orderText = null;
  if (bagLines > 0) {
    await page.evaluate(() => document.querySelector('.summary .btnLime').scrollIntoView({ block: 'center' }));
  await new Promise((r) => setTimeout(r, 200));
  await page.evaluate(() => document.querySelector('.summary .btnLime').click());
    await new Promise((r) => setTimeout(r, 400));
    orderText = await page.evaluate(() => document.querySelector('.orderDone h1')?.textContent);
  }

  // category filter
  await page.goto(BASE + '/shop?c=hoodies', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 500));
  const hoodieResults = await page.evaluate(() => [...document.querySelectorAll('.productGrid .productName')].map((n) => n.textContent));

  // desktop nav check
  const d = await browser.newPage();
  await d.setViewport({ width: 1440, height: 900 });
  await d.goto(BASE + '/', { waitUntil: 'networkidle0' });
  const desktopNav = await d.evaluate(() => {
    const nav = document.querySelector('.headerNav');
    const bn = document.querySelector('.bottomNav');
    return {
      navVisible: nav ? getComputedStyle(nav).display : 'missing',
      bottomNavVisible: bn ? getComputedStyle(bn).display : 'missing',
      heroH: document.querySelector('.hero')?.getBoundingClientRect().height,
      heroTitle: document.querySelector('.heroTitle')?.getBoundingClientRect().height,
    };
  });

  report.interactions = { savedAfterClick, searchUrl, searchResults, addDisabled, bagAfterAdd, badge, bagLines, total, orderText, hoodieResults, desktopNav, errs };
  await page.close();
  await d.close();
}

} catch (e) { report.crash = String(e); }
await browser.close();
fs.writeFileSync('/downloads/shots/report.json', JSON.stringify(report, null, 2));
for (const [k, v] of Object.entries(report)) {
  if (k === 'interactions' || k === 'debug' || k === 'crash') { console.log(k.toUpperCase(), JSON.stringify(v)); continue; }
  console.log(k, JSON.stringify({ sw: v.scrollWidth, cw: v.clientWidth, off: v.offenderCount, broken: v.brokenImages.length, imgs: v.imageCount, cerr: v.consoleErrors.length, perr: v.pageErrors.length, failed: v.failed.length, h: v.docHeight, scrollers: v.scrollers }));
  if (v.offenders.length) console.log('   offenders', JSON.stringify(v.offenders.slice(0, 6)));
  if (v.consoleErrors.length) console.log('   cerr', JSON.stringify(v.consoleErrors.slice(0, 4)));
  if (v.pageErrors.length) console.log('   perr', JSON.stringify(v.pageErrors.slice(0, 4)));
  if (v.failed.length) console.log('   failed', JSON.stringify(v.failed.slice(0, 4)));
}
