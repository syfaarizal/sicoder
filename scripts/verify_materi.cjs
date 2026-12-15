// Verifikasi halaman baca bab materi: layout 3 kolom, kartu kode jalan, input() Ditangkap,
// latihan dicek outputnya, daftar bab bisa dinavigasi.
const { chromium } = require('playwright');

const BASE = 'http://localhost:3000';
const BAB = '/materi?lang=python&bab=input-dan-konversi';

const problems = [];
function check(cond, msg) {
  if (!cond) problems.push(msg);
  console.log((cond ? 'OK  ' : 'FAIL') + ' ' + msg);
}

/** Tunggu sampai output kartu berubah (mis. selesai atau minta input). */
async function waitOutput(page, card, timeout = 60000) {
  const start = Date.now();
  let last = '';
  while (Date.now() - start < timeout) {
    const out = await card.locator('.mt-out').innerText();
    last = out;
    if (await card.locator('.mt-input-row').count()) return { out, asking: true };
    // Prompt program bisa muncul sebelum React sempat merender kolom masukan,
    // jadi tunggu sebentar sebelum menyimpulkan program selesai.
    if (out.trim() && !/Memuat runtime Python\.\.\.$/.test(out.trim())) {
      await page.waitForTimeout(400);
      if (await card.locator('.mt-input-row').count()) return { out, asking: true };
      return { out, asking: false };
    }
    await page.waitForTimeout(500);
  }
  return { out: last, asking: false };
}

/** Jalankan kode di kartu, lalu jawab prompt input() yang muncul. */
async function runCard(page, card, answers = []) {
  await card.locator('.mt-out-head button').filter({ hasText: 'Run' }).click();
  let asked = false;
  for (const a of answers) {
    await card.locator('.mt-input-row input').waitFor({ timeout: 40000 });
    asked = true;
    await card.locator('.mt-input-row input').fill(a);
    await card.locator('.mt-input-row button').click();
  }
  const res = await waitOutput(page, card);
  return { ...res, asking: asked || res.asking };
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 1200 } });
  page.on('pageerror', (e) => problems.push('pageerror: ' + e.message));
  page.on('console', (m) => {
    if (m.type() === 'error') problems.push('console error: ' + m.text());
  });

  await page.goto(BASE + BAB, { waitUntil: 'networkidle' });

  // --- struktur layout ---
  check(await page.locator('.mt-side').isVisible(), 'sidebar bab tampil');
  check(await page.locator('.mt-article').isVisible(), 'artikel tampil');
  check(await page.locator('.mt-aside').isVisible(), 'daftar isi kanan tampil');
  check(await page.locator('.mt-title').isVisible(), 'judul bab tampil');
  check((await page.locator('.mt-bab-item').count()) > 1, 'daftar bab punya beberapa item');
  check((await page.locator('.mt-toc a').count()) > 0, 'daftar isi punya tautan bagian');

  // --- isi bab custom ---
  const body = await page.locator('.mt-article').innerText();
  check(body.includes('input()'), 'isi bab menyebut input()');
  check((await page.locator('.mt-code-card').count()) > 0, 'ada kartu kode');
  check((await page.locator('.mt-table').count()) > 0, 'ada tabel konversi');

  // --- program yang minta input() harus memunculkan kolom masukan ---
  const askingCard = page.locator('.mt-code-card').filter({ hasText: 'input(' }).first();
  const first = await runCard(page, askingCard, ['5']);
  check(first.asking, 'program yang minta input() memunculkan kolom masukan');
  const out2 = await askingCard.locator('.mt-out').innerText();
  check(
    out2.includes('555'),
    'jawaban input() dipakai program: ' + JSON.stringify(out2.slice(0, 120)),
  );
  check(out2.includes("<class 'str'>"), 'output tipe data sesuai materi');

  // --- latihan: kode salah harus gagal, kode benar harus lolos ---
  const ex = page.locator('.mt-exercise').first();
  check((await ex.count()) > 0, 'ada kartu latihan');
  if ((await ex.count()) > 0) {
    const ta = ex.locator('textarea.mt-code-edit');
    await ta.fill('print("salah")');
    await ex.locator('.mt-exercise-actions button').filter({ hasText: 'Run' }).click();
    await page.waitForTimeout(5000);
    const failText = await ex.locator('.mt-hint').allInnerTexts();
    check(
      failText.some((t) => t.includes('Belum tepat')),
      'kode yang salah belum dianggap lulus',
    );

    await ex.locator('.mt-exercise-actions button').filter({ hasText: 'Lihat jawaban' }).click();
    await ex.locator('.mt-exercise-actions button').filter({ hasText: 'Run' }).click();
    // Jawaban latihan juga minta input, jadi isi nilainya.
    const inputRow = ex.locator('.mt-input-row input');
    await inputRow.waitFor({ timeout: 40000 });
    await inputRow.fill('17');
    await ex.locator('.mt-input-row button').click();
    await page.waitForTimeout(8000);
    const okShown = (await ex.locator('.mt-ok').count()) > 0;
    check(okShown, 'jawaban yang benar dianggap lulus');
  }

  // --- navigasi antar bab lewat sidebar ---
  const babLink = page.locator('.mt-bab-item').nth(1);
  const targetHref = await babLink.getAttribute('href');
  await babLink.click();
  await page.waitForTimeout(1500);
  check(
    page.url().includes(targetHref.split('?')[1].split('&')[0].split('=')[1]),
    'klik daftar bab pindah halaman: ' + page.url(),
  );

  // --- link lama ?lesson= tetap nyasar ke bab yang benar ---
  await page.goto(BASE + '/materi?lang=python&lesson=p-konversi', { waitUntil: 'networkidle' });
  check(
    await page.locator('.mt-title').isVisible(),
    'link lama ?lesson= membuka halaman bab: ' + (await page.locator('.mt-title').innerText()),
  );

  // --- katalog lama masih hidup ---
  await page.goto(BASE + '/materi', { waitUntil: 'networkidle' });
  check((await page.locator('.mx-card').count()) > 0, 'katalog materi lama masih tampil');

  // --- bab generik: ada intro, crumb, dan kartu bab berikutnya ---
  await page.goto(BASE + '/materi?lang=python&bab=operator-dan-kondisi', {
    waitUntil: 'networkidle',
  });
  check(
    (await page.locator('.mt-article .mt-p').count()) > 0,
    'bab generik punya paragraf pembuka',
  );
  check(
    (await page.locator('.mt-card-link .mt-h3').allInnerTexts()).length > 0,
    'bab generik punya kartu bab berikutnya',
  );
  check(
    (await page.locator('.mt-card-accent .mt-h3').allInnerTexts()).length > 0,
    'bab generik punya kartu quiz',
  );

  // --- bab generik: latihan dari challenge dicek test, bukan selalu lulus ---
  const genEx = page.locator('.mt-exercise').first();
  check((await genEx.count()) > 0, 'bab generik punya latihan');
  if ((await genEx.count()) > 0) {
    await genEx.locator('textarea.mt-code-edit').fill('print("ngawur")');
    await genEx.locator('.mt-exercise-actions button').filter({ hasText: 'Run' }).click();
    await page.waitForTimeout(8000);
    check((await genEx.locator('.mt-ok').count()) === 0, 'kode salah di bab generik tidak lulus');
    check((await genEx.locator('.mt-test-row').count()) > 0, 'hasil test ditampilkan');
  }

  // --- bab Web: latihan punya tab file dan bisa jalan ---
  await page.goto(BASE + '/materi?lang=web&bab=interaksi-halaman', { waitUntil: 'networkidle' });
  const webEx = page.locator('.mt-exercise').first();
  check((await webEx.count()) > 0, 'bab web punya latihan');
  if ((await webEx.count()) > 0) {
    check((await webEx.locator('.mt-code-tab').count()) > 1, 'latihan web punya tab file');
    await webEx.locator('.mt-exercise-actions button').filter({ hasText: 'Run' }).click();
    await page.waitForTimeout(6000);
    check((await webEx.locator('.mt-test-row').count()) > 0, 'latihan web menampilkan hasil test');
    check((await webEx.locator('.mt-ok').count()) === 0, 'kode awal(web) belum dianggap lulus');
  }

  await browser.close();

  console.log(
    '\n' + (problems.length ? 'MASALAH:\n- ' + problems.join('\n- ') : 'Semua cek lulus.'),
  );
  process.exit(problems.length ? 1 : 0);
})();
