'use client';
import { useEffect, useRef, useState } from 'react';
import type { MateriExercise } from '@/lib/materi';
import type { Lang } from '@/lib/content';
import { buildTestFrame, runPythonTests, type TestResult } from '@/lib/challengeRunner';
import { usePyRun } from './usePyRun';
import Text from './Text';

/**
 * Satu latihan di akhir bab. Kode ditulis di kolom teks, dijalankan, lalu hasilnya
 * dicek. Dua cara cek:
 * - punya `tests` (ekspresi): pakai harness, sama seperti di halaman challenge;
 * - punya `expect` (pola output): output program dibaca dan dicocokkan dengan regex.
 */
export default function Exercise({
  exercise,
  lang,
  index,
}: {
  exercise: MateriExercise;
  lang: Lang;
  index: number;
}) {
  const isWeb = lang === 'web';
  const files = exercise.files ?? [
    { label: 'main.py', lang: 'py' as const, code: exercise.starter },
  ];
  const [code, setCode] = useState<Record<string, string>>(() =>
    Object.fromEntries(files.map((f) => [f.label, f.code])),
  );
  const [tab, setTab] = useState(0);
  const [ran, setRan] = useState(false);
  const [ok, setOk] = useState<boolean | null>(null);
  const [hintOpen, setHintOpen] = useState(false);
  const [results, setResults] = useState<TestResult[] | null>(null);
  const [testRun, setTestRun] = useState(0);
  const testFrame = useRef<HTMLIFrameElement>(null);
  const py = usePyRun();

  const file = files[tab];
  const testDoc = isWeb
    ? buildTestFrame(
        {
          html: code['index.html'] ?? '',
          css: code['style.css'] ?? '',
          js: code['script.js'] ?? '',
        },
        exercise.tests ?? [],
      )
    : '';

  // Hasil test Web dikirim dari iframe lewat postMessage.
  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.source !== testFrame.current?.contentWindow) return;
      const d = e.data;
      if (!d?.__sicoder) return;
      const res = d.results as TestResult[];
      setResults(res);
      setOk(res.every((r) => r.ok));
      setRan(true);
    };
    addEventListener('message', onMsg);
    return () => removeEventListener('message', onMsg);
  }, []);

  const run = async () => {
    if (py.busy) return;
    setRan(true);
    setOk(null);
    setResults(null);

    if (isWeb) {
      // iframe baru supaya test dijalankan ulang walau kodenya sama.
      setTestRun((n) => n + 1);
      return;
    }

    const source = code['main.py'] ?? exercise.starter;
    if (exercise.tests?.length) {
      const res = await runPythonTests(source, exercise.tests);
      setResults(res);
      setOk(res.every((r) => r.ok));
      return;
    }
    const text = await py.run(source);
    const checks = exercise.expect ?? [];
    setOk(checks.length === 0 ? true : checks.every((re) => new RegExp(re, 'm').test(text)));
  };

  const passed = results?.filter((r) => r.ok).length ?? 0;

  return (
    <div className="mt-card mt-exercise">
      <div className="mt-exercise-title">
        <span className="mt-kicker">Latihan {index + 1}</span>
        <h3 className="mt-h3">{exercise.title}</h3>
      </div>
      <p className="mt-p mt-muted">{exercise.desc}</p>

      {files.length > 1 && (
        <div className="mt-code-tabs" role="tablist" aria-label="File kode latihan">
          {files.map((f, i) => (
            <button
              key={f.label}
              type="button"
              role="tab"
              className="mt-code-tab"
              aria-selected={i === tab}
              onClick={() => setTab(i)}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}

      <textarea
        className="mt-code-edit"
        value={code[file?.label ?? 'main.py'] ?? ''}
        spellCheck={false}
        aria-label={`Kode latihan ${exercise.title}`}
        onChange={(e) => setCode((c) => ({ ...c, [file.label]: e.target.value }))}
      />

      <div className="mt-exercise-actions">
        <button type="button" className="mt-btn" onClick={run} disabled={py.busy}>
          {py.busy ? 'Jalan…' : 'Run'}
        </button>
        {exercise.hint && (
          <button
            type="button"
            className="mt-btn mt-btn-ghost"
            onClick={() => setHintOpen((v) => !v)}
          >
            {hintOpen ? 'Tutup hint' : 'Lihat hint'}
          </button>
        )}
        {exercise.solution && (
          <button
            type="button"
            className="mt-btn mt-btn-ghost"
            onClick={() => setCode({ ...code, 'main.py': exercise.solution! })}
          >
            Lihat jawaban
          </button>
        )}
      </div>

      {hintOpen && exercise.hint && (
        <div className="mt-hint">
          <Text text={exercise.hint} />
        </div>
      )}

      {py.asking && (
        <form
          className="mt-input-row"
          onSubmit={(e) => {
            e.preventDefault();
            py.submit();
          }}
        >
          <span className="mt-muted">Program minta masukan:</span>
          <input
            value={py.answer}
            autoFocus
            onChange={(e) => py.setAnswer(e.target.value)}
            aria-label="Jawaban untuk program"
          />
          <button type="submit" className="mt-btn mt-btn-sm">
            Kirim
          </button>
        </form>
      )}

      {ran && !results && (
        <pre className="mt-out">
          {py.out.map((s, i) => (
            <span key={i} className={s.k === 'e' ? 'mt-out-err' : s.k === 'd' ? 'mt-out-dim' : ''}>
              {s.t}
            </span>
          ))}
        </pre>
      )}

      {results && (
        <div className="mt-card mt-tests">
          <span className="mt-kicker">
            {passed} dari {results.length} test lolos
          </span>
          {results.map((r, i) => (
            <div className="mt-test-row" key={i}>
              <span className="mt-test-expr">{r.label}</span>
              {!r.ok && r.actual !== '' && <span className="mt-muted">hasil: {r.actual}</span>}
              <span className="mt-test-status" data-pass={r.ok}>
                {r.ok ? '✓ Lolos' : '✗ Gagal'}
              </span>
            </div>
          ))}
          {!ok && (
            <p className="mt-muted">
              {results.find((r) => !r.ok)?.error ||
                'Nilai yang dihasilkan belum sama dengan yang diharapkan.'}
            </p>
          )}
        </div>
      )}

      {ok === true && <div className="mt-ok">Oke! Kerenya udah bener.</div>}
      {ok === false && (
        <div className="mt-hint">
          {results
            ? 'Belum tepat. Lihat test yang gagal di atas, lalu perbaiki kodemu.'
            : 'Belum tepat. Baca lagi Output di atas, lalu perbaiki kodemu.'}
        </div>
      )}

      {/* iframe tersembunyi: menjalankan test Web lalu mengirim hasilnya ke parent. */}
      {isWeb && (
        <iframe
          key={testRun}
          ref={testFrame}
          title="Pemeriksa test"
          sandbox="allow-scripts"
          srcDoc={testDoc}
          className="h-0 w-0 border-0"
        />
      )}
    </div>
  );
}
