const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const SRC = 'C:/Users/syifa/Downloads/SICODER — Redesign Modul (Tema Gelap) (1).html';
const OUT = path.resolve('shots/ref2');

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 1400 } });
  const p = await ctx.newPage();
  const errors = [];
  p.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  await p.goto('file:///' + SRC.replace(/\\/g, '/'), { waitUntil: 'load', timeout: 120000 });
  await p.waitForTimeout(8000);

  const frames = p.frames();
  console.log('frames:', frames.length);

  let i = 0;
  for (const f of frames) {
    const title = await f.title().catch(() => '');
    if (!title || title.includes('Redesign')) continue;
    let html;
    try {
      html = await f.evaluate(() => document.documentElement.outerHTML);
    } catch (e) {
      console.log('fail', i, e.message);
      continue;
    }
    fs.writeFileSync(path.join(OUT, `dom-${String(i).padStart(2, '0')}-${title.replace(/[^\w]+/g, '_').slice(0, 30)}.html`), html);
    console.log(i, title, html.length);
    i++;
  }
  console.log('errors:', errors.join('\n'));
  await browser.close();
})();
