'use client';
import { useEffect, useRef, useState } from 'react';
import type { CodeCardData } from '@/lib/materi';
import type { Lang } from '@/lib/content';
import { buildSrcDoc } from '@/lib/runner';
import CodeBody from './CodeBody';
import { usePyRun } from './usePyRun';

const LANG_LABEL: Record<string, string> = {
  py: 'Python',
  html: 'HTML',
  css: 'CSS',
  js: 'JavaScript',
};

/** Kode terbaru untuk file dengan ekstensi tertentu (mis. ".py"). */
function edited(files: CodeCardData['files'], code: Record<string, string>, ext: string) {
  const f = files.find((x) => x.label.endsWith(ext));
  return f ? (code[f.label] ?? '') : '';
}

/** Kartu kode di dalam artikel: kode bisa dijalankan, dan program boleh minta input. */
export default function CodeCard({ card, lang }: { card: CodeCardData; lang: Lang }) {
  const [tab, setTab] = useState(0);
  const [code, setCode] = useState<Record<string, string>>(() =>
    Object.fromEntries(card.files.map((f) => [f.label, f.code])),
  );
  const [editing, setEditing] = useState(false);
  const [console_, setConsole] = useState<string[]>([]);
  const [runId, setRunId] = useState(0);
  const frame = useRef<HTMLIFrameElement>(null);
  const py = usePyRun();

  const isWeb = lang === 'web';
  const file = card.files[tab];
  if (!file) return null;

  // Web: console dari iframe sandbox dilaporkan ke parent lewat postMessage.
  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow) return;
      const d = e.data;
      if (d?.sl) setConsole((c) => [...c, (d.sl as [string, string])[1]]);
      else if (d?.sp) setConsole((c) => [...c, '⚠ ' + (d.sp as { m: string }).m]);
    };
    addEventListener('message', onMsg);
    return () => removeEventListener('message', onMsg);
  }, []);

  const run = () => {
    if (isWeb) {
      setConsole([]);
      // iframe baru tiap Run, supaya kode yang sama tetap dijalankan lagi.
      setRunId((n) => n + 1);
      return;
    }
    py.run(code[file.label] ?? '');
  };

  const webSrc = isWeb
    ? buildSrcDoc({
        html: edited(card.files, code, '.html'),
        css: edited(card.files, code, '.css'),
        js: edited(card.files, code, '.js'),
      })
    : '';

  return (
    <div className="mt-code-card">
      <div className="mt-code-head">
        {card.files.length > 1 ? (
          <div className="mt-code-tabs" role="tablist" aria-label="File kode">
            {card.files.map((f, i) => (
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
        ) : (
          <span className="mt-code-file">{file.label}</span>
        )}
        <span className="mt-muted">{LANG_LABEL[file.lang] ?? file.lang}</span>
      </div>

      {editing ? (
        <textarea
          className="mt-code-edit"
          value={code[file.label] ?? ''}
          spellCheck={false}
          aria-label={`Kode ${file.label}`}
          onChange={(e) => setCode((c) => ({ ...c, [file.label]: e.target.value }))}
        />
      ) : (
        <CodeBody code={code[file.label] ?? ''} lang={file.lang} />
      )}

      <div className="mt-out-head">
        <span>{isWeb ? 'Konsol' : 'Output'}</span>
        <span style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className="mt-btn mt-btn-sm mt-btn-ghost"
            onClick={() => setEditing((v) => !v)}
          >
            {editing ? 'Selesai' : 'Ubah'}
          </button>
          <button type="button" className="mt-btn mt-btn-sm" onClick={run} disabled={py.busy}>
            {py.busy ? 'Jalan…' : 'Run'}
          </button>
        </span>
      </div>

      {isWeb && runId > 0 && (
        <iframe
          key={runId}
          ref={frame}
          title="Hasil kode"
          sandbox="allow-scripts allow-forms allow-modals"
          srcDoc={webSrc}
          style={{ width: '100%', height: 180, border: 0, borderTop: '1px solid var(--line)' }}
        />
      )}

      <pre className="mt-out">
        {isWeb
          ? console_.map((t, i) => <span key={i}>{t + '\n'}</span>)
          : py.out.map((s, i) => (
              <span
                key={i}
                className={s.k === 'e' ? 'mt-out-err' : s.k === 'd' ? 'mt-out-dim' : ''}
              >
                {s.t}
              </span>
            ))}
        {!isWeb && py.out.length === 0 && card.sample && (
          <span className="mt-out-dim">{card.sample}</span>
        )}
        {isWeb && console_.length === 0 && card.sample && (
          <span className="mt-out-dim">{card.sample}</span>
        )}
        {!isWeb && py.out.length === 0 && !card.sample && !py.busy && (
          <span className="mt-out-dim">Tekan Run untuk melihat hasilnya.</span>
        )}
        {isWeb && console_.length === 0 && !card.sample && runId === 0 && (
          <span className="mt-out-dim">Tekan Run untuk menjalankan kodenya.</span>
        )}
      </pre>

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
    </div>
  );
}
