import Link from 'next/link';
import { notFound } from 'next/navigation';
import ModuleShell from '@/components/ui/ModuleShell';
import { groupsOf, lessons, type Lang } from '@/lib/content';
import { MODULES } from '@/lib/modules';
import { TOPICS } from '@/lib/topics';

export const metadata = { title: 'Detail modul | SICODER' };

const LANGS: Lang[] = ['python', 'web'];

export function generateStaticParams() {
  return LANGS.map((slug) => ({ slug }));
}

export default async function ModulePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!LANGS.includes(slug as Lang)) notFound();
  const lang = slug as Lang;
  const meta = MODULES[lang];
  const groups = groupsOf(lang);
  const all = lessons.filter((l) => l.lang === lang);
  const firstLesson = all[0];
  const langTopics = TOPICS.filter((t) => t.lang === lang);

  return (
    <ModuleShell>
      <section className="mx-banner">
        <div className="mx-banner-body">
          <Link href="/roadmap">Roadmap {lang === 'python' ? 'Python' : 'Web'}: langkah 1</Link>
          <h1>{meta.name}</h1>
          <p className="mx-muted">
            {meta.tagline} Belajar lewat contoh yang bisa langsung dijalankan.
          </p>
          {firstLesson && (
            <Link className="mx-btn" href={`/materi?lang=${lang}&lesson=${firstLesson.id}`}>
              Mulai pelajaran 1
            </Link>
          )}
        </div>
        <div className="mx-video" data-picture-slot="">
          Video pengantar
        </div>
      </section>

      <div className="mx-grid mx-grid-sm">
        <div className="mx-card" style={{ gap: 2 }}>
          <b className="mx-h2">{all.length}</b>
          <span className="mx-muted">pelajaran</span>
        </div>
        <div className="mx-card" style={{ gap: 2 }}>
          <b className="mx-h2">{meta.level}</b>
          <span className="mx-muted">level</span>
        </div>
        <div className="mx-card" style={{ gap: 2 }}>
          <b className="mx-h2">{groups.length}</b>
          <span className="mx-muted">bab</span>
        </div>
        <div className="mx-card" style={{ gap: 2 }}>
          <b className="mx-h2">{meta.price}</b>
          <span className="mx-muted">tanpa daftar</span>
        </div>
      </div>

      <h2 className="mx-h2">Yang bakal kamu pelajari</h2>
      <div className="mx-grid">
        {meta.outcomes.map((o) => (
          <div className="mx-card mx-check" key={o}>
            <span>✓</span>
            <span>{o}</span>
          </div>
        ))}
      </div>

      <h2 className="mx-h2">Isi modul</h2>
      <div className="mx-bab">
        {groups.map((group, index) => {
          const groupLessons = all.filter((l) => l.group === group);
          const first = groupLessons[0];
          return (
            <details className="mx-acc" key={group} open={index === 0}>
              <summary>
                <span className="no">{index + 1}</span>
                {group}
              </summary>
              <p className="mx-muted" style={{ marginTop: 8 }}>
                {groupLessons
                  .slice(0, 3)
                  .map((l) => l.title)
                  .join(', ')}
                {groupLessons.length > 3 ? ', dan lainnya' : ''}
              </p>
              {first && (
                <Link href={`/materi?lang=${lang}&lesson=${first.id}`}>Buka pelajaran</Link>
              )}
            </details>
          );
        })}
      </div>

      <h2 className="mx-h2">Topik dan quiz</h2>
      <div className="mx-grid mx-grid-sm">
        {langTopics.map((topic) => (
          <Link
            className="mx-card mx-card-row mx-topic-item"
            href={`/modul/${lang}/${topic.slug}`}
            key={topic.slug}
          >
            <span className="no">{topic.lessons.length}</span>
            <span className="t">
              <b>{topic.title}</b>
              <span className="mx-muted"> · {topic.lessons.length} pelajaran</span>
            </span>
          </Link>
        ))}
      </div>

      <div className="mx-card">
        <h3 className="mx-h3">Ujian akhir modul</h3>
        <p className="mx-muted">Nilai minimal 70% untuk dapat badge.</p>
        <Link className="mx-btn mx-btn-ghost" href="/quiz/mastery">
          Kerjakan Mastery Quiz
        </Link>
      </div>
    </ModuleShell>
  );
}
