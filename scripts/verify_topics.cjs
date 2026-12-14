// Verifikasi halaman topik baru + link dari detail modul + Mastery Quiz.
const { chromium } = require('playwright');

const BASE = 'http://localhost:3000';
const TOPICS = [
  ['python', 'variabel-tipe', 'Variabel & Tipe Data'],
  ['python', 'input-konversi', 'Input & Konversi'],
  ['python', 'operator-kondisi', 'If / Else'],
  ['web', 'html', 'HTML'],
  ['web', 'css', 'CSS'],
  ['web', 'javascript', 'JavaScript'],
];

(async () => {
  const browser = await chromium.launch();
  const p = await browser.newPage({ viewport: { width: 1280, height: 1200 } });
  const errors = [];
  p.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push('console: ' + m.text());
  });

  for (const [slug, topic, title] of TOPICS) {
    const res = await p.goto(`${BASE}/modul/${slug}/${topic}`, { waitUntil: 'networkidle' });
    const h1 = (await p.locator('h1').first().textContent())?.trim();
    const items = await p.locator('.mx-topic-item').count();
    const quizLink = await p.locator('a.mx-btn').first().getAttribute('href');
    const crumbs = await p.locator('.mx-crumb').textContent();
    console.log(
      `/modul/${slug}/${topic} -> ${res.status()} | h1="${h1}" | cocok=${h1 === title} | pelajaran=${items} | quiz=${quizLink}`,
    );
    console.log('  crumb:', crumbs.replace(/\s+/g, ' ').trim());
  }

  // Link topik dari halaman detail modul
  await p.goto(`${BASE}/modul/python`, { waitUntil: 'networkidle' });
  const links = await p
    .locator('a[href*="/modul/python/"]')
    .evaluateAll((els) => els.map((e) => e.getAttribute('href')));
  console.log('--- /modul/python link topik:', JSON.stringify(links));

  await p.goto(`${BASE}/modul/web`, { waitUntil: 'networkidle' });
  const linksWeb = await p
    .locator('a[href*="/modul/web/"]')
    .evaluateAll((els) => els.map((e) => e.getAttribute('href')));
  console.log('--- /modul/web link topik:', JSON.stringify(linksWeb));

  // Mastery quiz
  await p.goto(`${BASE}/quiz/mastery`, { waitUntil: 'networkidle' });
  console.log('--- master quiz h1:', (await p.locator('h1').first().textContent())?.trim());
  await p.getByRole('button', { name: 'Mulai quiz' }).click();
  await p.waitForTimeout(600);
  console.log('meta:', (await p.locator('.mx-q-meta').textContent())?.replace(/\s+/g, ' ').trim());
  console.log('opsi:', await p.locator('.mx-option').count());

  console.log('--- ERRORS ---');
  console.log([...new Set(errors)].join('\n') || '(tidak ada)');
  await browser.close();
})();
