'use client';
import Link from 'next/link';
import ModuleShell from '@/components/ui/ModuleShell';
import Progress from '@/components/ui/Progress';
import { groupsOf, lessons } from '@/lib/content';
import { QUIZ_SECTIONS } from '@/lib/modules';
import { groupProgress, useVisitedLessons } from '@/lib/progress';

export default function QuizView() {
  const { ids: visited } = useVisitedLessons();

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

      <p className="mx-muted">
        Bank soal belum tersedia. Kartu di bawah menunjuk ke bab materi, dan bar progresnya
        mengikuti topik yang sudah kamu baca.
      </p>

      {QUIZ_SECTIONS.map((section) => (
        <section key={section.id}>
          <h2 className="mx-h2">{section.title}</h2>
          <div className="mx-grid">
            {groupsOf(section.lang).map((group, index) => {
              const groupLessons = lessons.filter(
                (l) => l.lang === section.lang && l.group === group,
              );
              const { done, total, pct } = groupProgress(groupLessons, visited);
              const first = groupLessons[0];
              return (
                <article className="mx-card" key={group}>
                  <span className="mx-kicker">Quiz {index + 1}</span>
                  <h3 className="mx-h3">{group}</h3>
                  <span className="mx-muted">
                    {total} topik, sekitar {total * 2} menit
                  </span>
                  <Progress value={pct} />
                  <span className="mx-muted">
                    {done} dari {total} topik sudah dibaca
                  </span>
                  {first && (
                    <Link href={`/materi?lang=${section.lang}&lesson=${first.id}`}>
                      {pct > 0 ? 'Lanjut bab ini' : 'Mulai bab ini'}
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </ModuleShell>
  );
}
