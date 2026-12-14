const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = 'http://localhost:3000';
const OUT = path.resolve('shots/verify');

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 1400 } });
  const p = await ctx.newPage();
  const errors = [];
  p.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push('console: ' + m.text());
  });

  await p.goto(BASE + '/quiz', { waitUntil: 'networkidle' });
  await p.waitForTimeout(600);

  // seed some answers so "sudah dijawab" state renders
  await p.evaluate((key) => {
    localStorage.setItem(
      key,
      JSON.stringify({
        answers: {
          'python-variabel': {
            q1: 1,
            q2: 1,
            q3: 0,
            q4: 2,
            q5: 1,
            q6: 0,
            q7: 1,
            q8: 1,
            q9: 1,
            q10: 0,
          },
          'web-css': { q1: 1 },
        },
        attempts: {
          'python-variabel': ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8', 'q9', 'q10'],
          'web-css': ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8', 'q9', 'q10'],
        },
      }),
    );
  }, 'sicoder:quiz:v1');
  await p.reload({ waitUntil: 'networkidle' });
  await p.waitForTimeout(800);

  // inspect each section: accent attr + resolved --q-ac + badge color
  const info = await p.evaluate(() => {
    const out = [];
    document.querySelectorAll('.mx-quiz-section').forEach((s) => {
      const badge = s.querySelector('.mx-quiz-no');
      const sec = getComputedStyle(s);
      const b = badge ? getComputedStyle(badge) : null;
      out.push({
        accent: s.getAttribute('data-accent'),
        title: s.querySelector('h2')?.textContent?.trim(),
        qac: sec.getPropertyValue('--q-ac').trim(),
        badgeColor: b ? b.color : null,
        badgeBg: b ? b.backgroundColor : null,
      });
    });
    return out;
  });
  console.log('SECTIONS:');
  console.log(JSON.stringify(info, null, 2));

  // text of the time estimate line
  const times = await p.locator('.mx-quiz-muted').allTextContents();
  console.log('TIME TEXT:', JSON.stringify(times));

  // .mx-quiz-list padding sanity (should be 0 from .mx-card.mx-quiz-list)
  const listPad = await p.evaluate(() => {
    const el = document.querySelector('.mx-quiz-list');
    if (!el) return null;
    const c = getComputedStyle(el);
    return { padding: c.padding, gap: c.gap, overflow: c.overflow };
  });
  console.log('LIST STYLE:', JSON.stringify(listPad));

  // row click navigates into a quiz
  await p.locator('.mx-quiz-row').first().click();
  await p.waitForTimeout(1500);
  console.log('CLICK ->', p.url());

  await p.goBack({ waitUntil: 'networkidle' });
  await p.waitForTimeout(500);
  await p.screenshot({ path: path.join(OUT, 'quiz-accent.png'), fullPage: true });

  // mobile
  await p.setViewportSize({ width: 390, height: 900 });
  await p.waitForTimeout(400);
  await p.screenshot({ path: path.join(OUT, 'quiz-accent-mobile.png'), fullPage: true });

  console.log('--- ERRORS ---');
  console.log([...new Set(errors)].join('\n') || '(tidak ada)');
  await browser.close();
})();
