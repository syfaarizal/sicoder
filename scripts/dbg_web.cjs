const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const p = await browser.newPage({ viewport: { width: 1280, height: 1400 } });
  const errs = [];
  p.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
  p.on('console', (m) => errs.push('[' + m.type() + '] ' + m.text()));

  await p.goto('http://localhost:3000/challenge/c-hello', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1500);
  await p.locator('.cm-content').first().click();
  await p.keyboard.press('Control+A');
  await p.keyboard.type('function salam(nama) {\n  return `Halo, ${nama}!`;\n}\n');
  await p.waitForTimeout(300);
  await p.locator('button', { hasText: 'Submit' }).first().click();
  await p.waitForTimeout(4000);

  const rows = await p.locator('.mx-test-row').allTextContents();
  console.log('ROWS:', JSON.stringify(rows, null, 2));
  const msg = await p.locator('.mx-card p').allTextContents();
  console.log('MSG:', JSON.stringify(msg.filter((t) => t.trim()), null, 2));
  console.log('CONSOLE:', errs.join('\n'));
  await browser.close();
})();
