const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const DIR = path.resolve('shots/ref2');
const OUT = path.resolve('shots/refpng');

const PAGES = [
  ['00-Tentang_SICODER', 'about'],
  ['01-Beranda_SICODER', 'home'],
  ['02-Katalog_Modul', 'katalog'],
  ['03-Ngulik_Python', 'modul-python'],
  ['04-Pelajaran_Input_dan_Konversi', 'pelajaran'],
  ['05-Quiz', 'quiz'],
  ['06-Challenge', 'challenge'],
  ['07-Roadmap', 'roadmap'],
  ['08-Quiz_Input_dan_Konversi', 'quiz-detail'],
  ['09-Challenge_Balik_urutan_kata', 'challenge-detail'],
];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  for (const [file, name] of PAGES) {
    const src = path.join(DIR, `dom-${file}.html`);
    if (!fs.existsSync(src)) {
      console.log('skip', file);
      continue;
    }
    const p = await browser.newPage({ viewport: { width: 1280, height: 1400 } });
    await p.goto('file:///' + src.replace(/\\/g, '/'), { waitUntil: 'load', timeout: 60000 });
    await p.waitForTimeout(1200);
    await p.screenshot({ path: path.join(OUT, `${name}.png`), fullPage: true });
    console.log('shot', name);
    await p.close();
  }
  await browser.close();
})();
