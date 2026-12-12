'use client';
import Link from 'next/link';
import ModuleShell from '@/components/ui/ModuleShell';
import Progress from '@/components/ui/Progress';
import { packsOf } from '@/lib/quiz';
import { usePersistent } from '@/lib/usePersistent';

type QuizState = Record<string, Record<string, number>>;

export default function QuizView() {
  const [state] = usePersistent<QuizState>('sicoder:quiz', {});

  const scoreOf = (packId: string, total: number) => {
    const answers = state[packId] ?? {};
    const answered = Object.keys(answers).length;
    return { answered, pct: total ? Math.round((answered / total) * 100) : 0 };
  };

  return (
    <ModuleShell>
      <h1 className="mx-title">Quiz</h1>
      <p className="mx-muted mx-muted-lg">
        Tebak output, cari bug, susun baris, atau tulis kode. Lulus di 70%, tiap jawaban dijelaskan.
      </p>

      <section className="mx-banner">
        <div className="mx-banner-body">
          <h2>Mastery Quiz</h2>
          <p className="mx-muted">Soal campuran, level dan jumlahnya kamu pilih.</p>
        </div>
        <Link className="mx-btn" href="/challenge">
          Tantang diri
        </Link>
      </section>

      {(['python', 'web'] as const).map((lang) => (
        <section key={lang}>
          <h2 className="mx-h2">{lang === 'python' ? 'Dasar Python' : 'Dasar Web'}</h2>
          <div className="mx-grid">
            {packsOf(lang).map((pack, index) => {
              const { answered, pct } = scoreOf(pack.id, pack.questions.length);
              return (
                <article className="mx-card" key={pack.id}>
                  <span className="mx-kicker">Quiz {index + 1}</span>
                  <h3 className="mx-h3">{pack.title}</h3>
                  <span className="mx-muted">
                    {pack.questions.length} soal, sekitar {pack.questions.length} menit
                  </span>
                  <Progress value={pct} />
                  <span className="mx-muted">
                    {answered} dari {pack.questions.length} soal sudah dikerjakan
                  </span>
                  <Link href={`/quiz/${pack.id}`}>{pct > 0 ? 'Ulangi' : 'Mulai'}</Link>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </ModuleShell>
  );
}
