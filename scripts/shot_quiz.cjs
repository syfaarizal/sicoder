const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = 'http://localhost:3000';
const OUT = path.resolve('shots/quiz-redesign');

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

  await p.goto(BASE + '/quiz', { waitUntil: 'domcontentloaded' });
  // isi skor supaya baris percent terlihat
  await p.evaluate(() => {
    localStorage.setItem(
      'sicoder:quiz:v1',
      JSON.stringify({
        attempts: {
          'python-variabel': ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8', 'q9', 'q10'],
          'web-css': ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8', 'q9', 'q10'],
        },
        answers: {
          'python-variabel': {
            q1: 1,
            q2: 1,
            q3: 0,
            q4: 2,
            q5: 1,
            q6: 0,
            q7: 1,
            q8: 1,
            q9: 1,
            q10: 0,
          },
          'web-css': { q1: 1 },
        },
      }),
    );
  });
  await p.reload({ waitUntil: 'networkidle' });
  await p.waitForTimeout(800);
  await p.screenshot({ path: path.join(OUT, 'quiz.png'), fullPage: true });

  // mobile
  await p.setViewportSize({ width: 390, height: 900 });
  await p.waitForTimeout(400);
  await p.screenshot({ path: path.join(OUT, 'quiz-mobile.png'), fullPage: true });

  // baris quiz masih bisa dibuka
  await p.setViewportSize({ width: 1280, height: 1400 });
  await p.locator('.mx-quiz-row').first().click();
  await p.waitForTimeout(1200);
  console.log('klik baris ->', p.url());

  console.log('--- ERRORS ---');
  console.log([...new Set(errors)].join('\n') || '(tidak ada)');
  await browser.close();
})();
