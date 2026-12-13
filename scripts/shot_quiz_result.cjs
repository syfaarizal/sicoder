// Screenshot kartu hasil quiz (lulus dan belum lulus).
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = 'http://localhost:3000';
const OUT = path.resolve('shots/quiz-redesign');

function answerKey() {
  const src = fs.readFileSync('lib/quiz.ts', 'utf8');
  const packs = {};
  let cur = null;
  for (const line of src.split('\n')) {
    const id = line.match(/^\s{4}id: '([a-z-]+)',/);
    if (id) {
      cur = id[1];
      packs[cur] = [];
      continue;
    }
    const ans = line.match(/^\s+answer: (\d+),/);
    if (ans && cur) packs[cur].push(Number(ans[1]));
  }
  return packs;
}

const KEY = answerKey();

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const p = await browser.newPage({ viewport: { width: 1280, height: 1100 } });
  const errors = [];
  p.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push('console: ' + m.text());
  });

  await p.goto(BASE + '/quiz/python-variabel', { waitUntil: 'networkidle' });
  await p.waitForTimeout(800);

  const attempt = JSON.parse(
    await p.evaluate(() => localStorage.getItem('sicoder:quiz:attempt') || '{}'),
  )['python-variabel'];

  // 8 dari 10 benar -> lulus
  await p.evaluate(
    ({ attempt, key }) => {
      const ans = {};
      attempt.forEach((q, i) => {
        ans[q] = i < 8 ? key[q] : (key[q] + 1) % 4;
      });
      localStorage.setItem('sicoder:quiz', JSON.stringify({ 'python-variabel': ans }));
    },
    { attempt, key: KEY['python-variabel'] },
  );
  await p.reload({ waitUntil: 'networkidle' });
  await p.waitForTimeout(700);
  await p.screenshot({ path: path.join(OUT, 'quiz-lulus.png'), fullPage: true });

  // 5 dari 10 benar -> belum lulus
  await p.evaluate(
    ({ attempt, key }) => {
      const ans = {};
      attempt.forEach((q, i) => {
        ans[q] = i < 5 ? key[q] : (key[q] + 1) % 4;
      });
      localStorage.setItem('sicoder:quiz', JSON.stringify({ 'python-variabel': ans }));
    },
    { attempt, key: KEY['python-variabel'] },
  );
  await p.reload({ waitUntil: 'networkidle' });
  await p.waitForTimeout(700);
  await p.screenshot({ path: path.join(OUT, 'quiz-belum-lulus.png'), fullPage: true });

  console.log('--- ERRORS ---');
  console.log([...new Set(errors)].join('\n') || '(tidak ada)');
  await browser.close();
})();
