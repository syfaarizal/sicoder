'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import CodeEditor from '@/components/CodeEditor';
import ModuleShell from '@/components/ui/ModuleShell';
import type { ChallengeTask } from '@/lib/challenges';
import {
  buildPreviewFrame,
  buildTestFrame,
  runPythonCode,
  runPythonTests,
  type TestResult,
} from '@/lib/challengeRunner';
import { usePersistent, useSettings } from '@/lib/usePersistent';

interface Files {
  py: string;
  html: string;
  css: string;
  js: string;
}

const WEB_TABS = [
  { id: 'html', label: 'index.html' },
  { id: 'css', label: 'style.css' },
  { id: 'js', label: 'script.js' },
] as const;

export default function ChallengeRunner({ task }: { task: ChallengeTask }) {
  const [settings] = useSettings();
  const initial: Files = {
    py: task.files.py ?? '',
    html: task.files.html ?? '',
    css: task.files.css ?? '',
    js: task.files.js ?? '',
  };
  const [files, setFiles] = usePersistent<Files>(`sicoder:challenge:${task.id}`, initial);
  const [tab, setTab] = useState<(typeof WEB_TABS)[number]['id']>('html');
  const [results, setResults] = useState<TestResult[] | null>(null);
  const [running, setRunning] = useState(false);
  const [output, setOutput] = useState('');
  const [preview, setPreview] = useState('');
  const [hintOpen, setHintOpen] = useState(false);
  const [testDoc, setTestDoc] = useState('');
  const [testRun, setTestRun] = useState(0);
  const testFrame = useRef<HTMLIFrameElement>(null);
  const previewFrame = useRef<HTMLIFrameElement>(null);

  const isWeb = task.lang === 'web';

  // Hasil test Web dikirim dari iframe lewat postMessage.
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.source !== testFrame.current?.contentWindow) return;
      const data = e.data;
      if (!data || !data.__sicoder) return;
      setResults(data.results as TestResult[]);
      setRunning(false);
    };
    addEventListener('message', onMessage);
    return () => removeEventListener('message', onMessage);
  }, []);

  const setFile = (key: keyof Files, value: string) => setFiles((f) => ({ ...f, [key]: value }));

  const runCode = async () => {
    if (running) return;
    setRunning(true);
    setResults(null);
    if (isWeb) {
      setPreview(buildPreviewFrame(files));
      setRunning(false);
      return;
    }
    const res = await runPythonCode(files.py);
    setOutput(res.error ? res.output + '\n' + res.error : res.output);
    setRunning(false);
  };

  const submit = async () => {
    if (running) return;
    setRunning(true);
    setResults(null);
    if (isWeb) {
      // iframe baru supaya test dijalankan ulang walau kodenya sama.
      setTestDoc(buildTestFrame(files, task.tests));
      setTestRun((n) => n + 1);
      return;
    }
    const res = await runPythonTests(files.py, task.tests);
    setResults(res);
    setRunning(false);
  };

  const reset = () => {
    if (!confirm('Kembalikan kode ke semula?')) return;
    setFiles(initial);
    setResults(null);
    setOutput('');
    setPreview('');
  };

  const passed = results?.filter((r) => r.ok).length ?? 0;
  const allPassed = results !== null && passed === task.tests.length;
  // Bintang: penuh kalau semua test lolos tanpa membuka hint.
  const stars = allPassed ? (hintOpen ? 2 : 3) : results ? 1 : 0;

  // Tandai challenge selesai supaya kartu progres di daftar ikut terisi.
  useEffect(() => {
    if (!allPassed) return;
    try {
      const key = 'sicoder:challenge:solved';
      const prev = JSON.parse(localStorage.getItem(key) || '{}');
      if (prev[task.id]) return;
      localStorage.setItem(key, JSON.stringify({ ...prev, [task.id]: true }));
    } catch {}
  }, [allPassed, task.id]);

  const editorValue = isWeb ? files[tab] : files.py;

  return (
    <ModuleShell wrap="mx-main">
      <Link href="/challenge">← Semua challenge</Link>

      <div className="mx-pane-split">
        <section className="mx-card mx-pane-side">
          <span className="mx-kicker">
            {task.level} · {task.xp} XP · {task.tags.join(', ')}
          </span>
          <h1 className="mx-h2" style={{ fontSize: 28 }}>
            {task.title}
          </h1>
          <p className="mx-muted" style={{ lineHeight: 1.7 }}>
            {task.statement}
          </p>

          {task.example && (
            <>
              <h3 className="mx-h3">Contoh</h3>
              <pre className="mx-code-inline">
                {task.example.call}
                {'\n# '}
                {task.example.result}
              </pre>
            </>
          )}

          <details
            className="mx-acc"
            open={hintOpen}
            onToggle={(e) => setHintOpen(e.currentTarget.open)}
          >
            <summary>Lihat hint (bintang berkurang)</summary>
            <p className="mx-muted" style={{ marginTop: 8 }}>
              {task.hint}
            </p>
          </details>
        </section>

        <section className="mx-pane-main">
          <div className="mx-muted">
            {isWeb ? WEB_TABS.find((t) => t.id === tab)?.label : 'main.py'}
          </div>

          {isWeb && (
            <div className="mx-chips">
              {WEB_TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className="mx-chip"
                  aria-pressed={tab === t.id}
                  onClick={() => setTab(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          )}

          <div
            style={{
              border: '1px solid var(--line)',
              borderRadius: 10,
              overflow: 'hidden',
              height: 260,
              background: 'var(--cbg)',
            }}
          >
            <CodeEditor
              key={isWeb ? tab : 'py'}
              lang={isWeb ? (tab === 'html' ? 'html' : tab === 'css' ? 'css' : 'js') : 'py'}
              value={editorValue}
              label={isWeb ? 'Kode challenge' : 'Kode Python'}
              settings={settings}
              onChange={(v) => setFile(isWeb ? tab : 'py', v)}
              onRun={runCode}
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button
              type="button"
              className="mx-btn mx-btn-ghost"
              onClick={runCode}
              disabled={running}
            >
              Run
            </button>
            <button type="button" className="mx-btn" onClick={submit} disabled={running}>
              Submit
            </button>
            <button type="button" className="mx-btn mx-btn-ghost" onClick={reset}>
              Reset
            </button>
          </div>

          {output && (
            <pre className="mx-code-inline" style={{ maxHeight: 160, overflow: 'auto' }}>
              {output.trim()}
            </pre>
          )}

          {preview && (
            <iframe
              key={preview}
              ref={previewFrame}
              title="Pratinjau hasil"
              sandbox="allow-scripts allow-forms allow-modals"
              srcDoc={preview}
              style={{
                width: '100%',
                height: 200,
                border: '1px solid var(--line)',
                borderRadius: 10,
              }}
            />
          )}

          {/* iframe tersembunyi: menjalankan test Web lalu mengirim hasilnya ke parent. */}
          <iframe
            key={testRun}
            ref={testFrame}
            title="Pemeriksa test"
            sandbox="allow-scripts"
            srcDoc={testDoc}
            className="h-0 w-0 border-0"
          />

          {results && (
            <div className="mx-card" style={{ gap: 0 }}>
              <h3 className="mx-h3" style={{ marginBottom: 8 }}>
                Hasil test: {passed} dari {task.tests.length} lolos
              </h3>
              {results.map((r, i) => (
                <div className="mx-test-row" key={i}>
                  <span className="mx-test-expr">{r.label}</span>
                  {!r.ok && r.actual !== '' && <span className="mx-muted">hasil: {r.actual}</span>}
                  <span className="mx-test-status" data-pass={r.ok}>
                    {r.ok ? '✓ Lolos' : '✗ Gagal'}
                  </span>
                </div>
              ))}
              {!allPassed && (
                <p className="mx-muted" style={{ marginTop: 8 }}>
                  {results.find((r) => !r.ok)?.error ||
                    'Nilai yang dihasilkan belum sama dengan yang diharapkan.'}
                </p>
              )}
              {allPassed && (
                <p className="mx-muted" style={{ marginTop: 8 }}>
                  {'⭐'.repeat(stars)} — Semua test lolos. Simpan progressmu di browser ini.
                </p>
              )}
            </div>
          )}
        </section>
      </div>
    </ModuleShell>
  );
}
