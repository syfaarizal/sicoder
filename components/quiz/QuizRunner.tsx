'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import ModuleShell from '@/components/ui/ModuleShell';
import { QUIZ_PASS_PCT, type QuizPack, type QuizQuestion } from '@/lib/quiz';
import { useQuiz } from '@/lib/useQuiz';

const KIND_LABEL: Record<QuizQuestion['kind'], string> = {
  output: 'Tebak output',
  bug: 'Cari bug',
  concept: 'Konsep',
};

export default function QuizRunner({ pack }: { pack: QuizPack }) {
  const { answers, attempts, ready, setAnswer, restart, ensureAttempt } = useQuiz();
  const [index, setIndex] = useState(0);

  const attempt = attempts[pack.id];
  const packAnswers = answers[pack.id] ?? {};

  // Paket yang belum punya percobaan dapat soal acak baru. Menunggu `ready`
  // supaya attempt lama di localStorage tidak tertimpa saat state belum hydrate.
  useEffect(() => {
    if (!ready) return;
    ensureAttempt(pack);
  }, [ready, pack, ensureAttempt]);

  if (!attempt || !attempt.length) {
    return (
      <ModuleShell wrap="mx-main">
        <div style={{ width: '100%', maxWidth: 760, margin: '0 auto' }}>
          <span className="mx-muted">Menyiapkan soal…</span>
        </div>
      </ModuleShell>
    );
  }

  const total = attempt.length;
  const current = Math.min(index, total - 1);

  // `attempt` memetakan posisi tampil -> indeks soal asli.
  const questionIndex = attempt[current];
  const question = pack.questions[questionIndex];
  const picked = packAnswers[questionIndex] ?? null;
  const answered = picked !== null;

  const answeredCount = attempt.filter((q) => packAnswers[q] !== undefined).length;
  const correctCount = attempt.filter((q) => packAnswers[q] === pack.questions[q].answer).length;
  const done = answeredCount === total;
  const pct = total ? Math.round((correctCount / total) * 100) : 0;
  const passed = pct >= QUIZ_PASS_PCT;

  const choose = (i: number) => {
    if (answered) return;
    setAnswer(pack.id, questionIndex, i);
  };

  const next = () => setIndex((i) => Math.min(i + 1, total - 1));

  /** Percobaan baru: jawaban lama dibuang dan soal diacak ulang. */
  const retry = () => {
    restart(pack);
    setIndex(0);
  };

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
            {pack.title} · Soal {current + 1} dari {total}
          </span>
          <span>
            {correctCount} dari {total} benar
          </span>
        </div>

        <div className="mx-steps" aria-hidden="true">
          {attempt.map((qIndex, pos) => (
            <span
              key={qIndex}
              className="mx-step"
              data-done={packAnswers[qIndex] !== undefined}
              data-correct={packAnswers[qIndex] === pack.questions[qIndex].answer}
              data-current={pos === current}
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

        {done ? (
          <div className="mx-card mx-quiz-result" data-pass={passed}>
            <span className="mx-kicker">Hasil</span>
            <h3 className="mx-h3">{passed ? 'Lulus!' : 'Belum lulus'}</h3>
            <p className="mx-muted">
              {correctCount} dari {total} soal benar ({pct}%).{' '}
              {passed
                ? 'Kerja bagus, lanjutkan ke topik berikutnya.'
                : `Butuh ${QUIZ_PASS_PCT}% untuk lulus — coba lagi dengan soal baru.`}
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
              <button type="button" className="mx-btn mx-btn-ghost" onClick={retry}>
                Ulangi dengan soal baru
              </button>
              <Link className="mx-btn" href="/quiz">
                Lihat semua quiz
              </Link>
            </div>
          </div>
        ) : (
          <div
            style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', alignItems: 'center' }}
          >
            {answeredCount > 0 && (
              <button type="button" className="mx-btn mx-btn-ghost" onClick={retry}>
                Ulangi dengan soal baru
              </button>
            )}
            {current > 0 && (
              <button type="button" className="mx-btn mx-btn-ghost" onClick={() => setIndex(0)}>
                Kembali ke awal
              </button>
            )}
            {current === total - 1 ? (
              <button type="button" className="mx-btn" disabled>
                Jawab dulu
              </button>
            ) : (
              <button type="button" className="mx-btn" disabled={!answered} onClick={next}>
                Soal berikutnya
              </button>
            )}
          </div>
        )}
      </div>
    </ModuleShell>
  );
}
