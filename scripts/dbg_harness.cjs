const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const p = await browser.newPage();
  const msgs = [];
  p.on('console', (m) => msgs.push('[' + m.type() + '] ' + m.text()));
  p.on('pageerror', (e) => msgs.push('pageerror: ' + e.message));

  await p.setContent('<html><body></body></html>');
  const out = await p.evaluate(() => {
    const js = 'function salam(nama) {\n  return `Halo, ${nama}!`;\n}\n';
    const tests = [{ label: 't1', expr: 'String(salam("Sico"))', expect: 'Halo, Sico!', before: '' }];
    // Replika harness yang dipakai lib/challengeRunner.ts
    const payload = JSON.stringify(tests);
    const harness = `
(function () {
  function __sc_run() {
    var __sc_tests = ${payload};
    var __sc_results = [];
    for (var i = 0; i < __sc_tests.length; i++) {
      var t = __sc_tests[i];
      var actual = ''; var ok = false; var err = '';
      try {
        if (t.before) eval(t.before);
        actual = String(eval(t.expr));
        ok = actual === t.expect;
      } catch (e) {
        err = (e && e.name ? e.name : 'Error') + ': ' + (e && e.message ? e.message : String(e));
      }
      __sc_results.push({ label: t.label, actual: actual, ok: ok, error: err });
    }
    window.__res = __sc_results;
  }
  if (document.readyState === 'complete') __sc_run();
  else window.addEventListener('load', __sc_run);
})();
`;
    const el = document.createElement('script');
    el.textContent = js;
    document.body.appendChild(el);
    const el2 = document.createElement('script');
    el2.textContent = harness;
    document.body.appendChild(el2);
    return new Promise((res) => {
      setTimeout(() => res({ res: window.__res, salamType: typeof window.salam }), 500);
    });
  });
  console.log(JSON.stringify(out, null, 2));
  console.log(msgs.join('\n'));
  await browser.close();
})();
