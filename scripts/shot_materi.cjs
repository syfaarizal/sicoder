// Screenshot bab materi untuk cek tampilan: bab custom, bab generik, bab web.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 1400 } });
  for (const [name, url] of [
    ['materi-bab', '/materi?lang=python&bab=input-dan-konversi'],
    ['materi-generik', '/materi?lang=python&bab=operator-dan-kondisi'],
    ['materi-web', '/materi?lang=web&bab=interaksi-halaman'],
  ]) {
    await p.goto('http://localhost:3000' + url, { waitUntil: 'networkidle' });
    await p.waitForTimeout(1500);
    await p.screenshot({ path: 'shots/impl/' + name + '.png' });
    await p.evaluate(() => window.scrollTo(0, 1600));
    await p.waitForTimeout(600);
    await p.screenshot({ path: 'shots/impl/' + name + '-scroll.png' });
  }
  await b.close();
  console.log('ok');
})();
