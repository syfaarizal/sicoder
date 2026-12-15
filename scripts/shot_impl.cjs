const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = 'http://localhost:3000';
const OUT = path.resolve('shots/impl');

const ROUTES = [
  ['/', 'home'],
  ['/materi', 'katalog'],
  ['/modul/python', 'modul-python'],
  ['/roadmap', 'roadmap'],
  ['/quiz', 'quiz'],
  ['/quiz/python-variabel', 'quiz-detail'],
  ['/challenge', 'challenge'],
  ['/challenge/c-todo', 'challenge-detail'],
  ['/about', 'about'],
];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 1400 } });
  const p = await ctx.newPage();
  const errors = [];
  p.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push('console: ' + m.text());
  });

  for (const [r, name] of ROUTES) {
    const resp = await p.goto(BASE + r, { waitUntil: 'networkidle', timeout: 60000 }).catch((e) => {
      errors.push(`goto ${r}: ${e.message}`);
      return null;
    });
    await p.waitForTimeout(1200);
    const status = resp ? resp.status() : 0;
    const h1 = await p
      .locator('h1')
      .first()
      .textContent()
      .catch(() => null);
    await p.screenshot({ path: path.join(OUT, `${name}.png`), fullPage: true });
    console.log(`${r} -> ${status} | h1="${(h1 || '').trim().slice(0, 60)}"`);
  }

  console.log('--- ERRORS ---');
  console.log([...new Set(errors)].join('\n') || '(tidak ada)');
  await browser.close();
})();
