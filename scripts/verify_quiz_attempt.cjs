// Verifikasi alur quiz: attempt soal segar, ambang lulus 70%, warna badge.
const { chromium } = require('playwright');
const fs = require('fs');

const BASE = 'http://localhost:3000';
const PACK = 'python-variabel';

// Kunci jawaban diambil dari lib/quiz.ts: urutan `answer:` sama dengan urutan soal.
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

// Jumlah opsi tiap soal, buat memilih jawaban yang pasti salah.
function optionCounts() {
  const src = fs.readFileSync('lib/quiz.ts', 'utf8');
  const counts = [];
  let i = 0;
  while (true) {
    const at = src.indexOf('options: [', i);
    if (at === -1) break;
    const end = src.indexOf(']', at);
    const body = src.slice(at + 10, end);
    counts.push((body.match(/'/g) || []).length / 2);
    i = end + 1;
  }
  return counts;
}

const KEY = answerKey();
const OPTS = optionCounts();

/** Tulis jawaban untuk satu paket ke localStorage. */
async function seed(page, packId, attempt, build) {
  const ans = {};
  attempt.forEach((q, i) => {
    ans[q] = build(q, i);
  });
  await page.evaluate(
    ({ packId, ans }) => localStorage.setItem('sicoder:quiz', JSON.stringify({ [packId]: ans })),
    { packId, ans },
  );
}

async function attemptOf(page, packId) {
  const all = JSON.parse(
    await page.evaluate(() => localStorage.getItem('sicoder:quiz:attempt') || '{}'),
  );
  return all[packId];
}

(async () => {
  const browser = await chromium.launch();
  const p = await browser.newPage({ viewport: { width: 1280, height: 1400 } });
  const errors = [];
  p.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push('console: ' + m.text());
  });

  // --- 1) Attempt pertama dibuat otomatis ---
  await p.goto(BASE + '/quiz/' + PACK, { waitUntil: 'networkidle' });
  await p.waitForTimeout(800);
  const a1 = await attemptOf(p, PACK);
  console.log('attempt 1:', JSON.stringify(a1), 'jumlah:', a1.length);
  console.log('bank soal:', KEY[PACK].length, 'soal');

  // --- 2) Semua jawaban benar -> Lulus ---
  await seed(p, PACK, a1, (q) => KEY[PACK][q]);
  await p.reload({ waitUntil: 'networkidle' });
  await p.waitForTimeout(700);
  console.log('--- semua benar ---');
  console.log('judul:', await p.locator('.mx-quiz-result h3').textContent());
  console.log('teks :', (await p.locator('.mx-quiz-result p').textContent()).trim());
  console.log('data-pass:', await p.locator('.mx-quiz-result').getAttribute('data-pass'));

  // --- 3) Ulangi dengan soal baru ---
  const before = a1.join(',');
  await p.getByRole('button', { name: 'Ulangi dengan soal baru' }).click();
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
    (id) => Object.keys(JSON.parse(localStorage.getItem('sicoder:quiz') || '{}')[id] || {}).length,
    PACK,
  );
  console.log('jawaban lama dibuang?', cleared === 0);
  console.log('opsi terkunci setelah ulang?', await p.locator('.mx-option').first().isDisabled());

  // --- 4) 7 dari 10 benar -> tepat di ambang, harus lulus ---
  await seed(p, PACK, a2, (q, i) => (i < 7 ? KEY[PACK][q] : (KEY[PACK][q] + 1) % OPTS[q]));
  await p.reload({ waitUntil: 'networkidle' });
  await p.waitForTimeout(700);
  console.log('--- 7/10 benar (70%) ---');
  console.log('judul:', await p.locator('.mx-quiz-result h3').textContent());
  console.log('teks :', (await p.locator('.mx-quiz-result p').textContent()).trim());
  console.log('data-pass:', await p.locator('.mx-quiz-result').getAttribute('data-pass'));

  // --- 5) 6 dari 10 benar -> belum lulus ---
  await seed(p, PACK, a2, (q, i) => (i < 6 ? KEY[PACK][q] : (KEY[PACK][q] + 1) % OPTS[q]));
  await p.reload({ waitUntil: 'networkidle' });
  await p.waitForTimeout(700);
  console.log('--- 6/10 benar (60%) ---');
  console.log('judul:', await p.locator('.mx-quiz-result h3').textContent());
  console.log('teks :', (await p.locator('.mx-quiz-result p').textContent()).trim());
  console.log('data-pass:', await p.locator('.mx-quiz-result').getAttribute('data-pass'));

  // --- 6) Badge di daftar ikut warna ambang ---
  await p.goto(BASE + '/quiz', { waitUntil: 'networkidle' });
  await p.waitForTimeout(700);
  const badge = p.locator('.mx-quiz-score').first();
  console.log('--- daftar ---');
  console.log('badge teks:', await badge.textContent());
  console.log('badge data-pass:', await badge.getAttribute('data-pass'));
  console.log('warna badge:', await badge.evaluate((el) => getComputedStyle(el).color));

  // --- 7) Migrasi data versi lama (jawaban tanpa daftar soal) ---
  await p.evaluate(
    ({ key }) => {
      localStorage.removeItem('sicoder:quiz:attempt');
      localStorage.setItem('sicoder:quiz', JSON.stringify({ 'web-js': { 0: key[0], 1: key[1] } }));
    },
    { key: KEY['web-js'] },
  );
  await p.goto(BASE + '/quiz', { waitUntil: 'networkidle' });
  await p.waitForTimeout(800);
  const legacyAttempt = await attemptOf(p, 'web-js');
  console.log('--- migrasi ---');
  console.log('attempt hasil migrasi:', JSON.stringify(legacyAttempt));
  const legacyBadge = p
    .locator('.mx-quiz-row', { hasText: 'JavaScript' })
    .locator('.mx-quiz-progress, .mx-quiz-score');
  console.log('badge baris lama:', await legacyBadge.first().textContent());

  console.log('--- ERRORS ---');
  console.log([...new Set(errors)].join('\n') || '(tidak ada)');
  await browser.close();
})();
