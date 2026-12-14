'use client';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import ModuleShell from '@/components/ui/ModuleShell';
import {
  DIFFICULTIES,
  DIFFICULTY_LABEL,
  QUIZ_PASS_PCT,
  attemptSize,
  pickAttempt,
  resultOf,
  type QuizPack,
  type QuizQuestion,
} from '@/lib/quiz';
import { useQuiz } from '@/lib/useQuiz';

type Phase = 'intro' | 'play' | 'result';

function Crumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="mx-crumb" aria-label="Breadcrumb">
      {items.map((item, i) => (
        <span key={item.label}>
          {i > 0 && <span aria-hidden> › </span>}
          {item.href ? (
            <Link href={item.href}>{item.label}</Link>
          ) : (
            <span aria-current="page">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export default function QuizRunner({ pack }: { pack: QuizPack }) {
  const { ready, answers, attempts, answer, startAttempt } = useQuiz();
  const [phase, setPhase] = useState<Phase>('intro');
  const [cursor, setCursor] = useState(0);
  const synced = useRef(false);

  const attemptIds = attempts[pack.id];
  const mine = answers[pack.id] ?? {};

  const questions = useMemo(() => {
    const byId = new Map(pack.questions.map((q) => [q.id, q]));
    return (attemptIds ?? []).flatMap((id) => {
      const q = byId.get(id);
      return q ? [q] : [];
    });
  }, [attemptIds, pack]);

  const done = questions.length > 0 && questions.every((q) => mine[q.id] !== undefined);
  const firstOpen = Math.max(
    0,
    questions.findIndex((q) => mine[q.id] === undefined),
  );

  // Setelah data lokal terbaca, buka hasil kalau percobaan terakhir sudah selesai.
  useEffect(() => {
    if (!ready || synced.current) return;
    synced.current = true;
    if (done) setPhase('result');
  }, [ready, done]);

  function begin(ids: string[]) {
    startAttempt(pack.id, ids);
    setCursor(0);
    setPhase('play');
  }

  function primary() {
    if (done) return setPhase('result');
    if (questions.length > 0) {
      setCursor(firstOpen);
      return setPhase('play');
    }
    begin(pickAttempt(pack));
  }

  const crumb = [
    { label: 'Quiz', href: '/quiz' },
    { label: pack.title, href: phase === 'intro' ? undefined : `/quiz/${pack.id}` },
    ...(phase === 'intro' ? [] : [{ label: phase === 'play' ? 'Mengerjakan' : 'Hasil' }]),
  ];

  if (!ready) {
    return (
      <ModuleShell wrap="mx-quiz-wrap">
        <Crumb items={crumb} />
        <h1 className="mx-quiz-title">{pack.title}</h1>
      </ModuleShell>
    );
  }

  return (
    <ModuleShell wrap="mx-quiz-wrap">
      <Crumb items={crumb} />
      {phase === 'intro' && (
        <Intro
          pack={pack}
          hasAttempt={questions.length > 0}
          done={done}
          onPrimary={primary}
          onFresh={() => begin(pickAttempt(pack))}
        />
      )}
      {phase === 'play' && questions.length > 0 && (
        <Play
          questions={questions}
          chosen={mine}
          cursor={cursor}
          onAnswer={(q, choice) => answer(pack.id, q.id, choice)}
          onNext={() =>
            cursor + 1 < questions.length ? setCursor(cursor + 1) : setPhase('result')
          }
        />
      )}
      {phase === 'result' && questions.length > 0 && (
        <Result
          pack={pack}
          ids={questions.map((q) => q.id)}
          chosen={mine}
          onRetry={begin}
          onIntro={() => setPhase('intro')}
        />
      )}
    </ModuleShell>
  );
}

function Intro({
  pack,
  hasAttempt,
  done,
  onPrimary,
  onFresh,
}: {
  pack: QuizPack;
  hasAttempt: boolean;
  done: boolean;
  onPrimary: () => void;
  onFresh: () => void;
}) {
  const size = attemptSize(pack);
  return (
    <>
      <h1 className="mx-quiz-title">
        {pack.title === 'Mastery Quiz' ? 'Mastery Quiz' : `Quiz ${pack.title}`}
      </h1>
      <p className="mx-quiz-lead">
        {pack.lesson ? (
          <>
            Cek yang sudah kamu pelajari di pelajaran{' '}
            <Link href={pack.lesson.href}>{pack.lesson.title}</Link>.{' '}
          </>
        ) : (
          'Soal dari semua topik. '
        )}
        Setiap soal menjelaskan jawabannya, jadi jawaban yang salah pun tetap mengajarkan sesuatu.
      </p>
      <div className="mx-card mx-card-pad">
        <div className="mx-intro-meta">
          <span>≡ {size} soal, acak tiap percobaan</span>
          <span>◷ Sekitar {Math.round(size * 0.8)} menit</span>
          <span>✓ Umpan balik langsung</span>
        </div>
        <div className="mx-btn-row">
          <button type="button" className="mx-btn" onClick={onPrimary}>
            {done ? 'Lihat hasil' : hasAttempt ? 'Lanjutkan quiz' : 'Mulai quiz'}
          </button>
          {(done || hasAttempt) && (
            <button type="button" className="mx-btn mx-btn-ghost" onClick={onFresh}>
              Mulai dari awal
            </button>
          )}
        </div>
      </div>
      {pack.covers.length > 0 && (
        <>
          <h2 className="mx-h2">Yang dibahas</h2>
          <ul className="mx-covers">
            {pack.covers.map((c) => (
              <li key={c.label}>
                <Link href={c.href}>{c.label}</Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

function Play({
  questions,
  chosen,
  cursor,
  onAnswer,
  onNext,
}: {
  questions: QuizQuestion[];
  chosen: Record<string, number>;
  cursor: number;
  onAnswer: (q: QuizQuestion, choice: number) => void;
  onNext: () => void;
}) {
  const q = questions[cursor];
  const picked = chosen[q.id];
  const locked = picked !== undefined;
  const correctCount = questions.filter((x) => chosen[x.id] === x.answer).length;
  const last = cursor + 1 === questions.length;

  return (
    <>
      <div className="mx-q-meta">
        <span>
          Soal {cursor + 1} dari {questions.length}
        </span>
        <span>Benar {correctCount}</span>
      </div>
      <div className="mx-steps" aria-hidden>
        {questions.map((x, i) => {
          const done = chosen[x.id] !== undefined;
          return (
            <span
              key={x.id}
              className="mx-step"
              data-done={done}
              data-correct={done ? chosen[x.id] === x.answer : undefined}
              data-current={i === cursor}
            />
          );
        })}
      </div>
      <span className="mx-kicker">
        {q.kind} · {DIFFICULTY_LABEL[q.difficulty]}
      </span>
      <h1 className="mx-q-title">{q.prompt}</h1>
      {q.code && <pre className="mx-code">{q.code}</pre>}
      <div className="mx-q-options" role="group" aria-label="Pilihan jawaban">
        {q.options.map((opt, i) => {
          const state = !locked
            ? undefined
            : i === q.answer
              ? 'correct'
              : i === picked
                ? 'wrong'
                : undefined;
          return (
            <button
              key={opt}
              type="button"
              className="mx-option"
              data-state={state}
              disabled={locked}
              aria-pressed={i === picked}
              onClick={() => onAnswer(q, i)}
            >
              <span>{opt}</span>
              <span className="mx-option-flag">
                {state === 'correct' ? '✓ Benar' : state === 'wrong' ? '✗ Jawabanmu' : ''}
              </span>
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {locked && (
          <div className="mx-card mx-explain" data-correct={picked === q.answer}>
            <h3 className="mx-h3">{picked === q.answer ? 'Tepat!' : 'Belum tepat'}</h3>
            <p className="mx-muted">{q.explanation}</p>
            {q.review && <Link href={q.review.href}>Baca bagian {q.review.label}</Link>}
          </div>
        )}
      </div>
      <div className="mx-btn-row mx-btn-row-end">
        <button type="button" className="mx-btn" disabled={!locked} onClick={onNext}>
          {last ? 'Lihat hasil' : 'Soal berikutnya'}
        </button>
      </div>
    </>
  );
}

function Result({
  pack,
  ids,
  chosen,
  onRetry,
  onIntro,
}: {
  pack: QuizPack;
  ids: string[];
  chosen: Record<string, number>;
  onRetry: (ids: string[]) => void;
  onIntro: () => void;
}) {
  const r = resultOf(pack, chosen, ids);
  const wrongIds = r.questions.filter((x) => !x.correct).map((x) => x.question.id);
  return (
    <>
      <h1 className="mx-quiz-title">Hasil Quiz</h1>
      <div className="mx-card mx-card-pad mx-quiz-result" data-pass={r.passed}>
        <div className="mx-result-head">
          <div
            className="mx-ring"
            style={{ '--p': r.pct } as CSSProperties}
            role="img"
            aria-label={`Skor ${r.pct} persen`}
          >
            <span>{r.pct}%</span>
          </div>
          <div>
            <h2 className="mx-h2">
              {r.correct} dari {r.total} benar
            </h2>
            <p className="mx-muted">
              {r.passed
                ? 'Kamu lulus. Lanjut ke pelajaran berikutnya atau coba soal baru.'
                : `Belum mencapai batas lulus ${QUIZ_PASS_PCT}%. Baca ulang bagian di bawah, lalu coba lagi.`}
            </p>
          </div>
        </div>

        <div className="mx-card mx-inset">
          <h3 className="mx-h3">Per tingkat kesulitan</h3>
          {DIFFICULTIES.filter((d) => r.byDifficulty[d].total > 0).map((d) => {
            const { correct, total } = r.byDifficulty[d];
            return (
              <div className="mx-diff-row" key={d} data-level={d}>
                <span>{DIFFICULTY_LABEL[d]}</span>
                <div className="mx-progress">
                  <i style={{ width: `${(correct / total) * 100}%` }} />
                </div>
                <b>
                  {correct}/{total}
                </b>
              </div>
            );
          })}
        </div>

        {r.review.length > 0 && (
          <div className="mx-card mx-review">
            <h3 className="mx-h3">Bagian yang perlu diulang</h3>
            <ul>
              {r.review.map((x) => (
                <li key={x.label}>
                  <Link href={x.href}>{x.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mx-btn-row">
          {wrongIds.length > 0 && (
            <button type="button" className="mx-btn" onClick={() => onRetry(wrongIds)}>
              Ulangi yang salah ({wrongIds.length})
            </button>
          )}
          <button
            type="button"
            className="mx-btn mx-btn-ghost"
            onClick={() => onRetry(pickAttempt(pack))}
          >
            Soal baru
          </button>
          {pack.lesson ? (
            <Link className="mx-btn mx-btn-ghost" href={pack.lesson.href}>
              Tinjau pelajaran
            </Link>
          ) : (
            <button type="button" className="mx-btn mx-btn-ghost" onClick={onIntro}>
              Kembali ke intro
            </button>
          )}
        </div>

        <h2 className="mx-h3">Jawabanmu</h2>
        <ol className="mx-answers">
          {r.questions.map(({ question, correct }) => (
            <li key={question.id} className="mx-answer-row">
              <span
                className="mx-answer-dot"
                data-ok={correct}
                aria-label={correct ? 'Benar' : 'Salah'}
              >
                {correct ? '✓' : '✗'}
              </span>
              <span className="mx-answer-text">{question.prompt}</span>
              <span className="mx-answer-kind">{question.kind}</span>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
