// Verifikasi alur quiz: attempt soal segar, ambang lulus 70%, warna badge.
const { chromium } = require('playwright');
const { answerKey, optionCounts } = require('./quiz-bank.cjs');

const BASE = 'http://localhost:3000';
const PACK = 'python-variabel';
const KEY = 'sicoder:quiz:v1';

const ANSWERS = answerKey();
const OPTS = optionCounts();

/** Tulis jawaban untuk satu paket ke localStorage (format baru). */
async function seed(page, packId, attempt, build) {
  const ans = {};
  attempt.forEach((q, i) => {
    ans[q] = build(q, i);
  });
  await page.evaluate(
    ({ key, packId, ans, attempt }) => {
      const prev = JSON.parse(localStorage.getItem(key) || '{}');
      localStorage.setItem(
        key,
        JSON.stringify({
          answers: { ...prev.answers, [packId]: ans },
          attempts: { ...prev.attempts, [packId]: attempt },
        }),
      );
    },
    { key: KEY, packId, ans, attempt },
  );
}

async function attemptOf(page, packId) {
  const all = JSON.parse(await page.evaluate((key) => localStorage.getItem(key) || '{}', KEY));
  return all.attempts?.[packId];
}

(async () => {
  const browser = await chromium.launch();
  const p = await browser.newPage({ viewport: { width: 1280, height: 1400 } });
  const errors = [];
  p.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push('console: ' + m.text());
  });

  // --- 1) Attempt pertama dibuat saat tombol "Mulai quiz" ditekan ---
  await p.goto(BASE + '/quiz/' + PACK, { waitUntil: 'networkidle' });
  await p.evaluate((key) => localStorage.removeItem(key), KEY);
  await p.reload({ waitUntil: 'networkidle' });
  await p.getByRole('button', { name: 'Mulai quiz' }).click();
  await p.waitForTimeout(800);
  const a1 = await attemptOf(p, PACK);
  console.log('attempt 1:', JSON.stringify(a1), 'jumlah:', a1?.length);
  console.log('bank soal:', Object.keys(ANSWERS[PACK]).length, 'soal');

  // --- 2) Semua jawaban benar -> Lulus ---
  await seed(p, PACK, a1, (q) => ANSWERS[PACK][q]);
  await p.reload({ waitUntil: 'networkidle' });
  await p.waitForTimeout(700);
  console.log('--- semua benar ---');
  console.log('judul:', await p.locator('.mx-result-head h2').textContent());
  console.log('teks :', (await p.locator('.mx-result-head p').textContent()).trim());
  console.log('data-pass:', await p.locator('.mx-quiz-result').getAttribute('data-pass'));

  // --- 3) Ulangi dengan soal baru ---
  const before = a1.join(',');
  await p.getByRole('button', { name: 'Soal baru' }).click();
  await p.waitForTimeout(800);
  const a2 = await attemptOf(p, PACK);
  console.log('--- ulang ---');
  console.log('attempt 2:', a2.join(','));
  console.log('attempt berubah?', a2.join(',') !== before);
  console.log(
    'soal yang sama dengan attempt 1:',
    a2.filter((x) => a1.includes(x)).length,
    'dari',
    a2.length,
  );
  const cleared = await p.evaluate(
    ({ key, id }) =>
      Object.keys(JSON.parse(localStorage.getItem(key) || '{}').answers?.[id] || {}).length,
    { key: KEY, id: PACK },
  );
  console.log('jawaban lama dibuang?', cleared === 0);
  console.log('opsi terkunci setelah ulang?', await p.locator('.mx-option').first().isDisabled());

  // --- 4) 7 dari 10 benar -> tepat di ambang, harus lulus ---
  await seed(p, PACK, a2, (q, i) =>
    i < 7 ? ANSWERS[PACK][q] : (ANSWERS[PACK][q] + 1) % OPTS[PACK][q],
  );
  await p.reload({ waitUntil: 'networkidle' });
  await p.waitForTimeout(700);
  console.log('--- 7/10 benar (70%) ---');
  console.log('judul:', await p.locator('.mx-result-head h2').textContent());
  console.log('teks :', (await p.locator('.mx-result-head p').textContent()).trim());
  console.log('data-pass:', await p.locator('.mx-quiz-result').getAttribute('data-pass'));

  // --- 5) 6 dari 10 benar -> belum lulus ---
  await seed(p, PACK, a2, (q, i) =>
    i < 6 ? ANSWERS[PACK][q] : (ANSWERS[PACK][q] + 1) % OPTS[PACK][q],
  );
  await p.reload({ waitUntil: 'networkidle' });
  await p.waitForTimeout(700);
  console.log('--- 6/10 benar (60%) ---');
  console.log('judul:', await p.locator('.mx-result-head h2').textContent());
  console.log('teks :', (await p.locator('.mx-result-head p').textContent()).trim());
  console.log('data-pass:', await p.locator('.mx-quiz-result').getAttribute('data-pass'));

  // --- 6) Badge di daftar ikut warna ambang ---
  await p.goto(BASE + '/quiz', { waitUntil: 'networkidle' });
  await p.waitForTimeout(700);
  const badge = p.locator('.mx-quiz-score').first();
  console.log('--- daftar ---');
  console.log('badge teks:', await badge.textContent());
  console.log('badge data-pass:', await badge.getAttribute('data-pass'));
  console.log('warna badge:', await badge.evaluate((el) => getComputedStyle(el).color));

  // --- 7) Migrasi data versi lama (indeks soal) ke format baru ---
  await p.evaluate(
    ({ key }) => {
      localStorage.removeItem(key);
      localStorage.setItem('sicoder:quiz', JSON.stringify({ 'web-js': { 0: 1, 1: 0 } }));
      localStorage.setItem('sicoder:quiz:attempt', JSON.stringify({ 'web-js': [0, 1] }));
    },
    { key: KEY },
  );
  await p.goto(BASE + '/quiz', { waitUntil: 'networkidle' });
  await p.waitForTimeout(800);
  const legacyAttempt = await attemptOf(p, 'web-js');
  console.log('--- migrasi ---');
  console.log('attempt hasil migrasi:', JSON.stringify(legacyAttempt));
  const legacyAnswers = await p.evaluate(
    (key) => JSON.parse(localStorage.getItem(key) || '{}').answers?.['web-js'],
    KEY,
  );
  console.log('jawaban hasil migrasi:', JSON.stringify(legacyAnswers));
  console.log('key lama dihapus?', await p.evaluate(() => !localStorage.getItem('sicoder:quiz')));

  console.log('--- ERRORS ---');
  console.log([...new Set(errors)].join('\n') || '(tidak ada)');
  await browser.close();
})();
