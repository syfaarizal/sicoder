// Screenshot kartu hasil quiz (lulus dan belum lulus).
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { answerKey } = require('./quiz-bank.cjs');

const BASE = 'http://localhost:3000';
const OUT = path.resolve('shots/quiz-redesign');
const PACK = 'python-variabel';
const KEY = 'sicoder:quiz:v1';

const KEY_ANSWER = answerKey()[PACK];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const p = await browser.newPage({ viewport: { width: 1280, height: 1100 } });
  const errors = [];
  p.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push('console: ' + m.message);
  });

  await p.goto(BASE + '/quiz/' + PACK, { waitUntil: 'networkidle' });
  await p.waitForTimeout(800);

  // Mulai percobaan dulu supaya attempt tersimpan di localStorage.
  await p.getByRole('button', { name: 'Mulai quiz' }).click();
  await p.waitForTimeout(600);

  const attempt = JSON.parse(await p.evaluate((key) => localStorage.getItem(key) || '{}', KEY))
    .attempts?.[PACK];

  /** Seed jawaban: `right` soal pertama dijawab benar, sisanya salah. */
  async function seed(right) {
    await p.evaluate(
      ({ key, packId, attempt, answers, right }) => {
        const prev = JSON.parse(localStorage.getItem(key) || '{}');
        const ans = {};
        attempt.forEach((q, i) => {
          ans[q] = i < right ? answers[q] : (answers[q] + 1) % 4;
        });
        localStorage.setItem(
          key,
          JSON.stringify({
            answers: { ...prev.answers, [packId]: ans },
            attempts: { ...prev.attempts, [packId]: attempt },
          }),
        );
      },
      { key: KEY, packId: PACK, attempt, answers: KEY_ANSWER, right },
    );
    await p.reload({ waitUntil: 'networkidle' });
    await p.waitForTimeout(700);
  }

  // 8 dari 10 benar -> lulus
  await seed(8);
  await p.screenshot({ path: path.join(OUT, 'quiz-lulus.png'), fullPage: true });

  // 5 dari 10 benar -> belum lulus
  await seed(5);
  await p.screenshot({ path: path.join(OUT, 'quiz-belum-lulus.png'), fullPage: true });

  console.log('--- ERRORS ---');
  console.log([...new Set(errors)].join('\n') || '(tidak ada)');
  await browser.close();
})();
