'use client';
import Link from 'next/link';
import { useState } from 'react';
import ModuleShell from '@/components/ui/ModuleShell';
import { type QuizPack, type QuizQuestion } from '@/lib/quiz';
import { usePersistent } from '@/lib/usePersistent';

const KIND_LABEL: Record<QuizQuestion['kind'], string> = {
  output: 'Tebak output',
  bug: 'Cari bug',
  concept: 'Konsep',
};

/** Jawaban tersimpan per paket: indeks soal -> pilihan yang dipilih. */
type QuizState = Record<string, Record<string, number>>;

export default function QuizRunner({ pack }: { pack: QuizPack }) {
  const [state, setState] = usePersistent<QuizState>('sicoder:quiz', {});
  const [index, setIndex] = useState(0);

  const answers = state[pack.id] ?? {};
  const question = pack.questions[index];
  const total = pack.questions.length;
  // Jawaban terakhir untuk soal ini; null kalau belum dijawab.
  const picked = answers[index] ?? null;
  const answered = picked !== null;

  const answeredCount = Object.keys(answers).length;
  const correctCount = pack.questions.reduce(
    (n, q, i) => (answers[i] === q.answer ? n + 1 : n),
    0,
  );

  const choose = (i: number) => {
    if (answered) return;
    setState((s) => ({
      ...s,
      [pack.id]: { ...(s[pack.id] ?? {}), [index]: i },
    }));
  };

  const next = () => setIndex((i) => Math.min(i + 1, total - 1));

  const restart = () => setIndex(0);

  return (
    <ModuleShell wrap="mx-main">
      <Link href="/quiz">← Semua quiz</Link>

      <div
        style={{
          width: '100%',
          maxWidth: 760,
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}
      >
        <div className="mx-muted" style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>
            {pack.title} · Soal {index + 1} dari {total}
          </span>
          <span>
            Skor {correctCount}/{answeredCount}
          </span>
        </div>

        <div className="mx-steps" aria-hidden="true">
          {pack.questions.map((q, i) => (
            <span
              key={i}
              className="mx-step"
              data-done={answers[i] !== undefined}
              data-correct={answers[i] === q.answer}
            />
          ))}
        </div>

        <span className="mx-kicker">{KIND_LABEL[question.kind]}</span>
        <h1 className="mx-h2" style={{ fontSize: 28 }}>
          {question.prompt}
        </h1>

        {question.code && <pre className="mx-code-inline">{question.code}</pre>}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {question.options.map((opt, i) => {
            let state: 'correct' | 'wrong' | undefined;
            if (answered) {
              if (i === question.answer) state = 'correct';
              else if (i === picked) state = 'wrong';
            }
            return (
              <button
                key={i}
                type="button"
                className="mx-option"
                data-state={state}
                disabled={answered}
                onClick={() => choose(i)}
              >
                <span>{opt}</span>
                <span className="mx-option-flag">
                  {state === 'correct' ? '✓ Benar' : state === 'wrong' ? '✗ Jawabanmu' : ''}
                </span>
              </button>
            );
          })}
        </div>

        {answered && (
          <div className="mx-card" style={{ borderColor: 'var(--ok-line)' }}>
            <h3 className="mx-h3">Penjelasan</h3>
            <p className="mx-muted">{question.explain}</p>
          </div>
        )}

        <div
          style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', alignItems: 'center' }}
        >
          {index > 0 && (
            <button type="button" className="mx-btn mx-btn-ghost" onClick={restart}>
              Ulang dari awal
            </button>
          )}
          {index === total - 1 ? (
            answered ? (
              <Link className="mx-btn" href="/quiz">
                Selesai — Lihat skor
              </Link>
            ) : (
              <button type="button" className="mx-btn" disabled>
                Jawab dulu
              </button>
            )
          ) : (
            <button type="button" className="mx-btn" disabled={!answered} onClick={next}>
              Soal berikutnya
            </button>
          )}
        </div>
      </div>
    </ModuleShell>
  );
}
