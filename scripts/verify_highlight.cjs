// Verifikasi pewarnaan kode di halaman materi: token berwarna seperti di playground
// (tema One Dark), teks kode tetap utuh, dan semua bahasa ikut diberi warna.
const { chromium } = require('playwright');
const fs = require('fs');

const BASE = 'http://localhost:3000';
const PAGES = [
  { name: 'katalog', url: '/materi?lang=python', sel: '.mx-code.mt-preview' },
  { name: 'bab python', url: '/materi?lang=python&bab=input-dan-konversi', sel: '.mt-code-body' },
  { name: 'bab web', url: '/materi?lang=web&bab=html-dasar', sel: '.mt-code-body' },
];

const problems = [];
function check(cond, msg) {
  if (!cond) problems.push(msg);
  console.log((cond ? 'OK  ' : 'FAIL') + ' ' + msg);
}

/** Kumpulkan kelas token + warna hasil hitung di browser. */
async function tokensOf(page, sel) {
  return page.$$eval(`${sel} span[class*="mt-tok"]`, (els) => {
    const map = {};
    for (const el of els) {
      const k = el.className;
      map[k] = map[k] || { count: 0, color: getComputedStyle(el).color };
      map[k].count++;
    }
    return map;
  });
}

(async () => {
  fs.mkdirSync('shots', { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 1200 } });
  page.on('pageerror', (e) => problems.push('pageerror: ' + e.message));
  page.on('console', (m) => {
    if (m.type() === 'error') problems.push('console error: ' + m.text());
  });

  for (const p of PAGES) {
    await page.goto(BASE + p.url, { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);

    const n = await page.locator(p.sel).count();
    check(n > 0, `${p.name}: ada blok kode (${p.sel})`);

    const map = await tokensOf(page, p.sel);
    const kinds = Object.keys(map);
    check(kinds.length > 0, `${p.name}: ada token berwarna (${kinds.length} kelas)`);

    // Warna harus benar-benar berbeda, bukan hitam-putih polos.
    const colors = new Set(Object.values(map).map((v) => v.color));
    check(colors.size > 1, `${p.name}: ada lebih dari satu warna (${[...colors].join(', ')})`);

    // Semua token harus punya class yang dikenal.
    const known = new Set([
      'mt-tok-kw',
      'mt-tok-name',
      'mt-tok-fn',
      'mt-tok-const',
      'mt-tok-def',
      'mt-tok-type',
      'mt-tok-op',
      'mt-tok-meta',
      'mt-tok-strong',
      'mt-tok-em',
      'mt-tok-strike',
      'mt-tok-link',
      'mt-tok-head',
      'mt-tok-atom',
      'mt-tok-str',
      'mt-tok-invalid',
      'mt-tok-prompt',
    ]);
    const bad = kinds.filter((k) => !known.has(k));
    check(
      bad.length === 0,
      `${p.name}: semua kelas token dikenal${bad.length ? ' -> ' + bad : ''}`,
    );

    // Warna fundamental One Dark harus persis.
    if (map['mt-tok-kw'])
      check(map['mt-tok-kw'].color === 'rgb(198, 120, 221)', `${p.name}: keyword ungu #c678dd`);
    if (map['mt-tok-str'])
      check(map['mt-tok-str'].color === 'rgb(152, 195, 121)', `${p.name}: string hijau #98c379`);
    if (map['mt-tok-meta'])
      check(map['mt-tok-meta'].color === 'rgb(125, 135, 153)', `${p.name}: komentar #7d8799`);

    await page.screenshot({ path: `shots/hl-${p.name.replace(/\s+/g, '-')}.png`, fullPage: false });
  }

  // Teks kode harus utuh: bandingkan dengan isi textarea saat mode ubah.
  await page.goto(BASE + '/materi?lang=python&bab=input-dan-konversi', {
    waitUntil: 'networkidle',
  });
  const card = page.locator('.mt-code-card').first();
  const before = await card.locator('.mt-code-body').innerText();
  await card.locator('.mt-out-head button').filter({ hasText: 'Ubah' }).click();
  const edited = await card.locator('textarea.mt-code-edit').inputValue();
  check(before === edited, 'teks kode tetap utuh setelah di-highlight');
  check(!/&lt;|&amp;/.test(before), 'tidak ada entri HTML yang bocor ke teks');

  // Setiap file di kartu multi-file harus punya warna sendiri.
  await page.goto(BASE + '/materi?lang=web&bab=html-dasar', { waitUntil: 'networkidle' });
  const tabs = await page.locator('.mt-code-tab').allTextContents();
  check(tabs.length > 0, `kartu web punya tab file (${tabs.join(', ')})`);
  for (const tab of tabs) {
    await page.locator('.mt-code-tab', { hasText: tab.trim() }).first().click();
    await page.waitForTimeout(250);
    const m = await tokensOf(page, '.mt-code-body');
    const kinds = Object.keys(m);
    check(kinds.length > 0, `file ${tab.trim()}: punya token berwarna (${kinds.length} kelas)`);
  }

  await browser.close();
  console.log(
    '\n' +
      (problems.length ? problems.length + ' MASALAH:\n- ' + problems.join('\n- ') : 'SEMUA OK'),
  );
  process.exit(problems.length ? 1 : 0);
})();
