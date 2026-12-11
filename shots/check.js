const { chromium } = require('playwright');

const BASE = 'http://localhost:3000';
const pages = [
  ['landing', '/'],
  ['katalog', '/materi'],
  ['modul-python', '/modul/python'],
  ['quiz', '/quiz'],
  ['challenge', '/challenge'],
  ['roadmap', '/roadmap'],
  ['pembahasan', '/materi?lang=python&lesson=p-variabel'],
];

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const errors = [];
  for (const [name, path] of pages) {
    const p = await ctx.newPage();
    p.on('console', (m) => {
      if (m.type() === 'error') errors.push(`[${name}] console: ${m.text()}`);
    });
    p.on('pageerror', (e) => errors.push(`[${name}] pageerror: ${e.message}`));
    await p.goto(BASE + path, { waitUntil: 'networkidle' });
    await p.waitForTimeout(600);
    await p.screenshot({ path: `shots/${name}.png`, fullPage: true });
    const h1 = await p.locator('h1').first().textContent().catch(() => null);
    console.log(`${name.padEnd(14)} h1=${JSON.stringify((h1 || '').trim().slice(0, 50))}`);
    await p.close();
  }
  console.log('\n--- errors ---');
  console.log(errors.length ? errors.join('\n') : 'none');
  await browser.close();
})();
