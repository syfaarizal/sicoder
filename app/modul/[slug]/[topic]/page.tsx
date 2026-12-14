import Link from 'next/link';
import { notFound } from 'next/navigation';
import ModuleShell from '@/components/ui/ModuleShell';
import RichText from '@/components/RichText';
import { lessons, type Lang } from '@/lib/content';
import { MODULES } from '@/lib/modules';
import { TOPICS, topicOf } from '@/lib/topics';
import { findPack } from '@/lib/quiz';

const LANGS: Lang[] = ['python', 'web'];

export function generateStaticParams() {
  return TOPICS.map((topic) => ({ slug: topic.lang, topic: topic.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; topic: string }>;
}) {
  const { slug, topic } = await params;
  const found = LANGS.includes(slug as Lang) ? topicOf(slug as Lang, topic) : undefined;
  return { title: (found ? found.title : 'Topik') + ' | SICODER' };
}

export default async function TopicPage({
  params,
}: {
  params: Promise<{ slug: string; topic: string }>;
}) {
  const { slug, topic: topicSlug } = await params;
  if (!LANGS.includes(slug as Lang)) notFound();
  const lang = slug as Lang;

  const topic = topicOf(lang, topicSlug);
  if (!topic) notFound();

  const pack = findPack(topic.pack);
  const items = topic.lessons.flatMap((id) => {
    const lesson = lessons.find((l) => l.id === id);
    return lesson ? [lesson] : [];
  });

  return (
    <ModuleShell>
      <nav className="mx-crumb" aria-label="Breadcrumb">
        <span>
          <Link href="/materi">Modul</Link>
        </span>
        <span aria-hidden> › </span>
        <span>
          <Link href={`/modul/${lang}`}>{MODULES[lang].name}</Link>
        </span>
        <span aria-hidden> › </span>
        <span aria-current="page">{topic.title}</span>
      </nav>

      <section className="mx-banner">
        <div className="mx-banner-body">
          <span className="mx-kicker">Topik {lang === 'python' ? 'Python' : 'Web'}</span>
          <h1>{topic.title}</h1>
          <p className="mx-muted">
            {items.length} pelajaran di topik ini. Baca dulu materinya, lalu uji dengan quiz.
          </p>
          {pack && (
            <Link className="mx-btn" href={`/quiz/${pack.id}`}>
              Uji dengan quiz
            </Link>
          )}
        </div>
      </section>

      <h2 className="mx-h2">Pelajaran di topik ini</h2>
      <div className="mx-grid mx-grid-sm">
        {items.map((lesson, index) => (
          <Link
            className="mx-card mx-card-row mx-topic-item"
            href={`/materi?lang=${lang}&lesson=${lesson.id}`}
            key={lesson.id}
          >
            <span className="no">{index + 1}</span>
            <span className="t">
              <RichText text={lesson.title} />
              <span className="mx-muted"> · {lesson.desc}</span>
            </span>
          </Link>
        ))}
      </div>
    </ModuleShell>
  );
}
