// Verifikasi: daftar isi kanan tidak tertutup navbar dan tetap nempel saat digulir,
// serta klik link daftar isi mendarat di bawah navbar.
const { chromium } = require('playwright');

const problems = [];
function check(cond, msg) {
  if (!cond) problems.push(msg);
  console.log((cond ? 'OK  ' : 'FAIL') + ' ' + msg);
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.on('pageerror', (e) => problems.push('pageerror: ' + e.message));
  await page.goto('http://localhost:3000/materi?lang=python&bab=input-dan-konversi', {
    waitUntil: 'networkidle',
  });

  const navBottom = await page.evaluate(
    () => document.querySelector('.lp-nav-wrap').getBoundingClientRect().bottom,
  );

  for (const scroll of [0, 600, 1500, 3000]) {
    await page.evaluate((y) => window.scrollTo(0, y), scroll);
    await page.waitForTimeout(400);
    const box = await page.locator('.mt-toc-wrap').boundingBox();
    const sideBox = await page.locator('.mt-side').boundingBox();
    const linkBoxes = await page.locator('.mt-toc a').evaluateAll((els) =>
      els.map((el) => {
        const b = el.getBoundingClientRect();
        return { top: Math.round(b.top), bottom: Math.round(b.bottom), text: el.textContent };
      }),
    );
    const hidden = linkBoxes.filter((b) => b.bottom <= navBottom);
    check(
      box.y >= navBottom,
      `scroll ${scroll}: daftar isi mulai di bawah navbar (top=${Math.round(box.y)}, nav=${navBottom})`,
    );
    check(
      hidden.length === 0,
      `scroll ${scroll}: semua link daftar isi terlihat penuh (tersembunyi: ${hidden.length})`,
    );
    check(
      sideBox.y >= navBottom,
      `scroll ${scroll}: daftar bab kiri mulai di bawah navbar (top=${Math.round(sideBox.y)})`,
    );
  }

  // Klik link daftar isi -> judul section harus mendarat di bawah navbar.
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  const targetHref = await page.locator('.mt-toc a').nth(2).getAttribute('href');
  await page.locator('.mt-toc a').nth(2).click();
  await page.waitForTimeout(1500);
  const landed = await page.evaluate((href) => {
    const h = document.querySelector(href);
    return { top: Math.round(h.getBoundingClientRect().top), text: h.textContent };
  }, targetHref);
  check(
    landed.top >= navBottom,
    `klik daftar isi: judul section mendarat di bawah navbar (top=${landed.top}, nav=${navBottom}) - "${landed.text}"`,
  );

  // Navigasi ke bagian lain dari daftar isi.
  const targetHref2 = await page.locator('.mt-toc a').nth(1).getAttribute('href');
  await page.locator('.mt-toc a').nth(1).click();
  await page.waitForTimeout(1500);
  const landed2 = await page.evaluate((href) => {
    const h = document.querySelector(href);
    return Math.round(h.getBoundingClientRect().top);
  }, targetHref2);
  check(
    landed2 >= navBottom,
    `klik daftar isi bagian lain juga mendarat di bawah navbar (top=${landed2})`,
  );

  await page.screenshot({ path: 'shots/verify_toc_sticky.png' });
  await browser.close();

  console.log(
    '\n' + (problems.length ? 'MASALAH:\n- ' + problems.join('\n- ') : 'Semua cek lulus.'),
  );
  process.exit(problems.length ? 1 : 0);
})();
