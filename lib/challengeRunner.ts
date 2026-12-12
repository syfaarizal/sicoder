import { runPython } from './pyRunner';
import { buildSrcDoc } from './runner';
import type { ChallengeTest } from './challenges';

/** Satu baris hasil test. */
export interface TestResult {
  label: string;
  /** Nilai yang benar-benar didapat program. */
  actual: string;
  ok: boolean;
  /** Alasan kalau test gagal karena error, bukan karena nilai beda. */
  error?: string;
}

const MARK = '__SICODER_RESULT__';

/** Harness Python: evaluating tiap ekspresi test lalu mencetak hasilnya sebagai JSON. */
function pythonHarness(tests: ChallengeTest[]): string {
  const payload = JSON.stringify(
    tests.map((t) => ({ label: t.label, expr: t.expr, expect: t.expect })),
  );
  return `
import json as _json
__sc_results = []
for __sc_t in _json.loads(r'''${payload}'''):
    try:
        __sc_v = eval(__sc_t["expr"])
        __sc_actual = str(__sc_v)
        __sc_ok = (__sc_actual == __sc_t["expect"])
        __sc_err = ""
    except Exception as __sc_e:
        __sc_actual = ""
        __sc_ok = False
        __sc_err = type(__sc_e).__name__ + ": " + str(__sc_e)
    __sc_results.append({"label": __sc_t["label"], "actual": __sc_actual, "ok": __sc_ok, "error": __sc_err})
print("\\n${MARK}" + _json.dumps(__sc_results))
`;
}

/** Harness JS: dijalankan di iframe setelah halaman selesai dimuat, hasilnya dikirim ke parent. */
function webHarness(tests: ChallengeTest[]): string {
  const payload = JSON.stringify(
    tests.map((t) => ({ label: t.label, expr: t.expr, expect: t.expect, before: t.before ?? '' })),
  );
  return `
(function () {
  function __sc_run() {
    var __sc_tests = ${payload};
    var __sc_results = [];
    for (var i = 0; i < __sc_tests.length; i++) {
      var t = __sc_tests[i];
      var actual = '';
      var ok = false;
      var err = '';
      try {
        if (t.before) eval(t.before);
        actual = String(eval(t.expr));
        ok = actual === t.expect;
      } catch (e) {
        err = (e && e.name ? e.name : 'Error') + ': ' + (e && e.message ? e.message : String(e));
      }
      __sc_results.push({ label: t.label, actual: actual, ok: ok, error: err });
    }
    parent.postMessage({ __sicoder: true, results: __sc_results }, '*');
  }
  if (document.readyState === 'complete') __sc_run();
  else window.addEventListener('load', __sc_run);
})();
`;
}

export interface PythonRun {
  output: string;
  error?: string;
}

/** Jalankan kode Python dan kembalikan seluruh output stdout/stderr. */
export function runPythonCode(code: string, timeoutMs = 60000): Promise<PythonRun> {
  return new Promise((resolve) => {
    let output = '';
    let error = '';
    const timer = setTimeout(() => {
      resolve({ output, error: error || 'Program berjalan terlalu lama, jadi dihentikan.' });
    }, timeoutMs);
    runPython(code, {
      out: (text, kind) => {
        if (kind === 'e') error += text;
        else output += text;
      },
      done: (code) => {
        clearTimeout(timer);
        resolve({ output, error: code === 0 ? '' : error || 'Program berhenti dengan error.' });
      },
    });
  });
}

/** Jalankan test Python: kode user dijalankan, lalu tiap ekspresi test dievaluasi. */
export async function runPythonTests(
  code: string,
  tests: ChallengeTest[],
): Promise<TestResult[]> {
  const run = await runPythonCode(code + pythonHarness(tests));
  const at = run.output.indexOf(MARK);
  if (at < 0) {
    // Kode user gagal sebelum harness selesai, jadi semua test dianggap gagal.
    const reason = run.error || 'Program berhenti sebelum semua test selesai.';
    return tests.map((t) => ({ label: t.label, actual: '', ok: false, error: reason }));
  }
  const raw = run.output.slice(at + MARK.length).trim();
  const end = raw.lastIndexOf(']');
  try {
    return JSON.parse(end > 0 ? raw.slice(0, end + 1) : raw) as TestResult[];
  } catch {
    return tests.map((t) => ({
      label: t.label,
      actual: '',
      ok: false,
      error: 'Hasil test tidak bisa dibaca.',
    }));
  }
}

/** Bangun iframe yang menjalankan kode user lalu mengirim hasil test ke parent. */
export function buildTestFrame(
  files: { html?: string; css?: string; js?: string },
  tests: ChallengeTest[],
): string {
  const html = files.html ?? '';
  const css = files.css ?? '';
  const js = files.js ?? '';
  const end = '</' + 'script>';
  return (
    '<!doctype html><html><head><meta charset="utf-8"><style>' +
    css.split('</style').join('<\\/style') +
    '</style></head><body>' +
    html +
    '<script>' +
    js.split('</script').join('<\\/script') +
    end +
    '<script>' +
    webHarness(tests) +
    end +
    '</body></html>'
  );
}

/** Preview biasa (tanpa test) untuk tombol Run pada challenge Web. */
export function buildPreviewFrame(files: { html?: string; css?: string; js?: string }): string {
  return buildSrcDoc({ html: files.html ?? '', css: files.css ?? '', js: files.js ?? '' });
}
