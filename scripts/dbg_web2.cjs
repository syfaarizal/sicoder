const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const p = await browser.newPage({ viewport: { width: 1280, height: 1400 } });

  await p.goto('http://localhost:3000/challenge/c-hello', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1500);
  await p.locator('.cm-content').first().click();
  await p.keyboard.press('Control+A');
  await p.keyboard.type('function salam(nama) {\n  return `Halo, ${nama}!`;\n}\n');
  await p.waitForTimeout(500);
  const code = await p.locator('.cm-content').first().innerText();
  console.log('EDITOR CONTENT:\n' + JSON.stringify(code));

  // Cek apa yang terjadi di iframe test.
  const out = await p.evaluate(() => {
    const f = document.querySelector('iframe[title="Pemeriksa test"]');
    return { hasFrame: !!f, srcdocLen: f ? f.srcdoc.length : 0, srcdoc: f ? f.srcdoc : '' };
  });
  console.log('FRAME:', out.hasFrame, out.srcdocLen);
  console.log(out.srcdoc.slice(0, 1500));
  await browser.close();
})();
