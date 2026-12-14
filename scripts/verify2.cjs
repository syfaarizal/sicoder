const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = 'http://localhost:3000';
const OUT = path.resolve('shots/verify');

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const p = await browser.newPage({ viewport: { width: 1280, height: 1400 } });
  const errs = [];
  p.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
  p.on('console', (m) => {
    if (m.type() === 'error') errs.push('console: ' + m.text());
  });

  // Challenge DOM: isi <ul id="daftar"> lalu submit.
  await p.goto(BASE + '/challenge/c-todo', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1500);
  await p.locator('.mx-chip', { hasText: 'script.js' }).first().click();
  await p.waitForTimeout(500);
  await p.locator('.cm-content').first().click();
  await p.keyboard.press('Control+A');
  await p.keyboard.type(
    'function buatDaftar(tugas) { var ul = document.querySelector("#daftar"); ul.innerHTML = ""; for (var i = 0; i < tugas.length; i++) { var li = document.createElement("li"); li.textContent = tugas[i]; ul.appendChild(li); } }',
  );
  await p.waitForTimeout(300);
  await p.locator('button', { hasText: 'Submit' }).first().click();
  await p.waitForTimeout(4000);
  const rows = await p.locator('.mx-test-row').count();
  const passed = await p.locator('.mx-test-status[data-pass="true"]').count();
  console.log(`challenge DOM: ${rows} baris test, ${passed} lolos`);
  await p.screenshot({ path: path.join(OUT, 'challenge-dom-submitted.png'), fullPage: true });

  // Tombol Run pada challenge Web -> pratinjau.
  await p.goto(BASE + '/challenge/c-hello', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1200);
  await p.locator('button', { hasText: 'Run' }).first().click();
  await p.waitForTimeout(1200);
  const previews = await p.locator('iframe[title="Pratinjau hasil"]').count();
  console.log('tombol Run (web): pratinjau =', previews);

  // Daftar challenge: cek challenge yang selesai ditandai.
  await p.goto(BASE + '/challenge', { waitUntil: 'networkidle' });
  await p.waitForTimeout(800);
  const rowsText = await p.locator('table.mx-table tbody tr').allTextContents();
  console.log('baris daftar challenge:', rowsText.length);
  const marks = await p.locator('table.mx-table tbody tr td:first-child').allTextContents();
  console.log('status:', JSON.stringify(marks));
  await p.screenshot({ path: path.join(OUT, 'challenge-list.png'), fullPage: true });

  // Halaman about: cek section & FAQ.
  await p.goto(BASE + '/about', { waitUntil: 'networkidle' });
  const h2 = await p.locator('h2').allTextContents();
  console.log('about h2:', JSON.stringify(h2));
  const faq = await p.locator('details.ab-faq').count();
  console.log('about FAQ:', faq);
  await p.screenshot({ path: path.join(OUT, 'about-full.png'), fullPage: true });

  // Quiz: lanjut ke soal berikutnya dan cek skor.
  await p.goto(BASE + '/quiz/web-css', { waitUntil: 'networkidle' });
  await p.waitForTimeout(600);
  const mulai = p.getByRole('button', { name: /Mulai quiz|Lanjutkan quiz|Lihat hasil/ });
  if (await mulai.count()) {
    await mulai.first().click();
    await p.waitForTimeout(500);
  }
  const opts = p.locator('.mx-option');
  console.log('opsi quiz web-css:', await opts.count());
  await opts.first().click();
  await p.waitForTimeout(300);
  await p.locator('button', { hasText: 'Soal berikutnya' }).first().click();
  await p.waitForTimeout(500);
  const step = await p.locator('.mx-step').count();
  const done = await p.locator('.mx-step[data-done="true"]').count();
  console.log(`quiz langkah: ${step} total, ${done} selesai`);
  await p.screenshot({ path: path.join(OUT, 'quiz-step2.png'), fullPage: true });

  console.log('--- ERRORS ---');
  console.log([...new Set(errs)].join('\n') || '(tidak ada)');
  await browser.close();
})();
