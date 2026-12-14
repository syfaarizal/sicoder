const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = 'http://localhost:3000';
const OUT = path.resolve('shots/verify');

const ROUTES = [
  '/',
  '/materi',
  '/roadmap',
  '/quiz',
  '/quiz/python-variabel',
  '/quiz/web-js',
  '/challenge',
  '/challenge/c-sum',
  '/challenge/c-todo',
  '/about',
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

  for (const r of ROUTES) {
    const resp = await p.goto(BASE + r, { waitUntil: 'networkidle', timeout: 60000 }).catch((e) => {
      errors.push(`goto ${r}: ${e.message}`);
      return null;
    });
    const status = resp ? resp.status() : 0;
    const name = r === '/' ? 'home' : r.replace(/\//g, '_').slice(1);
    await p.screenshot({ path: path.join(OUT, `${name}.png`), fullPage: true });
    const h1 = await p
      .locator('h1')
      .first()
      .textContent()
      .catch(() => null);
    console.log(`${r} -> ${status} | h1="${(h1 || '').trim().slice(0, 50)}"`);
  }

  // Interaksi: quiz menjawab satu soal.
  await p.goto(BASE + '/quiz/python-variabel', { waitUntil: 'networkidle' });
  await p.waitForTimeout(600);
  // Halaman quiz buka di fase intro; mulai dulu sebelum opsi soal muncul.
  const mulai = p.getByRole('button', { name: /Mulai quiz|Lanjutkan quiz|Lihat hasil/ });
  if (await mulai.count()) {
    await mulai.first().click();
    await p.waitForTimeout(500);
  }
  const opts = p.locator('.mx-option');
  const nOpts = await opts.count();
  if (nOpts > 0) {
    await opts.first().click();
    await p.waitForTimeout(300);
    const nextDisabled = await p
      .locator('button', { hasText: 'Soal berikutnya' })
      .first()
      .isDisabled();
    console.log(`quiz: ${nOpts} opsi, tombol "Soal berikutnya" disabled=${nextDisabled}`);
    await p.screenshot({ path: path.join(OUT, 'quiz-answered.png'), fullPage: true });
  } else {
    console.log('quiz: TIDAK ADA .mx-option');
  }

  // Interaksi: challenge Python, isi kode lalu Submit.
  await p.goto(BASE + '/challenge/c-sum', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1500);
  const ta = p.locator('.cm-content').first();
  if (await ta.count()) {
    await ta.click();
    await p.keyboard.press('Control+A');
    await p.keyboard.type('def jumlah(a, b):\n    return a + b\n');
    await p.waitForTimeout(300);
    await p.locator('button', { hasText: 'Submit' }).first().click();
    await p.waitForTimeout(25000);
    const rows = await p.locator('.mx-test-row').count();
    const passed = await p.locator('.mx-test-status[data-pass="true"]').count();
    console.log(`challenge python: ${rows} baris test, ${passed} lolos`);
    await p.screenshot({ path: path.join(OUT, 'challenge-python-submitted.png'), fullPage: true });
  } else {
    console.log('challenge: editor .cm-content tidak ditemukan');
  }

  // Interaksi: challenge Web.
  await p.goto(BASE + '/challenge/c-hello', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1500);
  await p.locator('.mx-chip', { hasText: 'script.js' }).first().click();
  await p.waitForTimeout(500);
  const ta2 = p.locator('.cm-content').first();
  if (await ta2.count()) {
    await ta2.click();
    await p.keyboard.press('Control+A');
    await p.keyboard.type('function salam(nama) { return "Halo, " + nama + "!"; }');
    await p.waitForTimeout(300);
    await p.locator('button', { hasText: 'Submit' }).first().click();
    await p.waitForTimeout(4000);
    const rows = await p.locator('.mx-test-row').count();
    const passed = await p.locator('.mx-test-status[data-pass="true"]').count();
    console.log(`challenge web: ${rows} baris test, ${passed} lolos`);
    await p.screenshot({ path: path.join(OUT, 'challenge-web-submitted.png'), fullPage: true });
  } else {
    console.log('challenge web: editor tidak ditemukan');
  }

  // Navbar: link About dari beranda.
  await p.goto(BASE + '/', { waitUntil: 'networkidle' });
  await p.locator('a.lp-link', { hasText: 'About' }).first().click();
  await p.waitForTimeout(1500);
  console.log('navbar About ->', p.url(), '| h1=', await p.locator('h1').first().textContent());

  console.log('--- ERRORS ---');
  console.log([...new Set(errors)].join('\n') || '(tidak ada)');
  await browser.close();
})();
