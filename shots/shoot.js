const { chromium } = require('playwright');

const routes = [
  ['home', '/'],
  ['materi', '/materi'],
  ['modul-python', '/modul/python'],
  ['roadmap', '/roadmap'],
  ['quiz', '/quiz'],
  ['challenge', '/challenge'],
];

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`[${page.url()}] ${m.text()}`);
  });
  page.on('pageerror', (e) => errors.push(`[${page.url()}] PAGEERROR ${e.message}`));

  for (const [name, path] of routes) {
    await page.goto('http://localhost:3000' + path, { waitUntil: 'networkidle' });
    await page.waitForTimeout(700);
    await page.screenshot({ path: `shots/v-${name}.png`, fullPage: true });
    console.log('shot', name);
  }
  await browser.close();
  console.log('--- console errors ---');
  console.log(errors.length ? errors.join('\n') : '(none)');
})();
