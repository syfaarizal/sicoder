'use client';
import Link from 'next/link';
import ModuleShell from '@/components/ui/ModuleShell';
import { QUIZ_SECTIONS } from '@/lib/modules';
import { packsOf, scoreOf, QUIZ_ATTEMPT_SIZE } from '@/lib/quiz';
import { useQuiz } from '@/lib/useQuiz';

export default function QuizView() {
  const { answers, attempts } = useQuiz();

  const sections = QUIZ_SECTIONS.map((section) => ({
    ...section,
    packs: packsOf(section.lang),
  })).filter((section) => section.packs.length > 0);

  // Nomor topik berjalan terus antar bagian, seperti di mockup.
  const offsets = sections.map((_, i) =>
    sections.slice(0, i).reduce((sum, s) => sum + s.packs.length, 0),
  );

  return (
    <ModuleShell wrap="mx-quiz-wrap">
      <h1 className="mx-quiz-title">Quiz</h1>
      <p className="mx-quiz-lead">
        Satu quiz untuk setiap pelajaran: tebak output, cari bug, susun baris, atau tulis kode.
        Setiap jawaban dijelaskan, dan tiap percobaan memakai soal yang segar.
      </p>
      <span className="mx-quiz-note">Skor tersimpan di browser ini · lulus di 70%</span>

      <Link className="mx-mastery" href="/quiz/mastery">
        <span>
          <b>Mastery Quiz</b>
          <span className="mx-mastery-muted">
            Soal dari semua topik, dengan level dan jumlah yang kamu pilih.
          </span>
        </span>
        <span className="mx-mastery-chevron">›</span>
      </Link>

      {sections.map((section, index) => (
        <section className="mx-quiz-section" data-accent={section.accent} key={section.id}>
          <h2>
            <span className="mx-kicker mx-quiz-kicker">Bagian {index + 1}</span>
            {section.title}
          </h2>
          <div className="mx-card mx-quiz-list">
            {section.packs.map((pack, packIndex) => {
              const attempt = attempts[pack.id];
              const { answered, pct, passed } = scoreOf(pack, answers[pack.id] ?? {}, attempt);
              const total = attempt?.length ?? 0;
              const count = Math.min(QUIZ_ATTEMPT_SIZE, pack.questions.length);
              return (
                <Link className="mx-quiz-row" href={`/quiz/${pack.id}`} key={pack.id}>
                  <span className="mx-quiz-no">{offsets[index] + packIndex + 1}</span>
                  <span className="mx-quiz-row-title">
                    <b>{pack.title}</b>
                    <span className="mx-quiz-muted">
                      {count} soal, sekitar {Math.round(count * 0.8)} menit
                    </span>
                  </span>
                  {answered > 0 &&
                    (answered < total ? (
                      <span className="mx-quiz-progress">
                        {answered}/{total}
                      </span>
                    ) : (
                      <span className="mx-quiz-score" data-pass={passed}>
                        {pct}%
                      </span>
                    ))}
                  <span className="mx-quiz-chevron">›</span>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </ModuleShell>
  );
}
