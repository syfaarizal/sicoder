import Link from 'next/link';
import ModuleShell from '@/components/ui/ModuleShell';
import { groupsOf, lessons, type Lang } from '@/lib/content';
import { MODULES, ROADMAP_TRACKS } from '@/lib/modules';

export const metadata = { title: 'Roadmap belajar | SICODER' };

/** Link ke materi pertama dalam sebuah bab. */
const firstLessonOf = (lang: Lang, group: string) =>
  lessons.find((l) => l.lang === lang && l.group === group)?.id ?? '';

export default function RoadmapPage() {
  const pythonGroups = groupsOf('python');
  const doneCount = 2;

  return (
    <ModuleShell>
      <h1 className="mx-title">Roadmap belajar</h1>

      <div className="mx-grid">
        {ROADMAP_TRACKS.map((t) => (
          <article className="mx-card" key={t.id}>
            <h3 className="mx-h3">{t.name}</h3>
            <p className="mx-muted">{t.steps.join(' → ')}</p>
            <Link href={t.id === 'builder' ? '/roadmap' : `/modul/${t.id}`}>Lihat roadmap</Link>
          </article>
        ))}
      </div>

      <h2 className="mx-h2">Roadmap modul: {MODULES.python.name}</h2>
      <ol className="mx-timeline">
        {pythonGroups.map((group, i) => {
          const id = firstLessonOf('python', group);
          const done = i < doneCount;
          return (
            <li key={group}>
              <div className="mx-timeline-rail">
                <span className={`mx-timeline-dot${done ? ' is-done' : ''}`}>{i + 1}</span>
                <span className="mx-timeline-line" />
              </div>
              <div className="mx-card mx-timeline-body">
                <h3 className="mx-h3">{group}</h3>
                <p className="mx-muted">
                  {lessons.filter((l) => l.lang === 'python' && l.group === group).length} topik
                </p>
                <Link href={`/materi?lang=python&lesson=${id}`}>Buka pelajaran</Link>
              </div>
            </li>
          );
        })}
      </ol>
    </ModuleShell>
  );
}
