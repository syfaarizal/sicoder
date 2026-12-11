'use client';
import Link from 'next/link';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import LandingNavbar from '@/components/landing/LandingNavbar';
import LessonView from '@/components/LessonView';
import ModuleShell from '@/components/ui/ModuleShell';
import Progress from '@/components/ui/Progress';
import RichText from '@/components/RichText';
import {
  getLesson,
  groupsOf,
  lessonNo,
  lessons,
  searchLessons,
  type Lang,
  type Lesson,
} from '@/lib/content';
import { MODULES, UPCOMING_MODULES } from '@/lib/modules';
import { useVisitedLessons } from '@/lib/progress';
import { useSettings } from '@/lib/usePersistent';

export default function MateriPage() {
  const [settings] = useSettings();
  const { ids: visited, markVisited } = useVisitedLessons();
  const [lang, setLang] = useState<Lang>('web');
  const [q, setQ] = useState('');
  const [id, setId] = useState<string | null>(null);
  const articleRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'python' || paramLang === 'web') setLang(paramLang);
    const lesson = params.get('lesson');
    if (lesson) setId(lesson);
  }, []);

  const all = lessons.filter((l) => l.lang === lang);
  const list = searchLessons(lang, q);
  const picked = getLesson(id);
  const current: Lesson | null = picked && picked.lang === lang ? picked : null;

  useEffect(() => {
    if (current) markVisited(current.id);
  }, [current?.id, markVisited]);

  useLayoutEffect(() => {
    if (!current) return;
    articleRef.current?.scrollTo({ top: 0 });
    window.scrollTo({ top: 0 });
  }, [current?.id]);

  const pos = current ? all.indexOf(current) : -1;
  const prev = pos > 0 ? all[pos - 1] : null;
  const next = pos >= 0 && pos < all.length - 1 ? all[pos + 1] : null;
  const groups = groupsOf(lang);
  const searching = q.trim().length > 0;

  const open = (l: Lesson) => {
    setId(l.id);
  };

  const moduleProgress = (l: Lang) => {
    const mod = lessons.filter((x) => x.lang === l);
    const done = mod.filter((x) => visited.includes(x.id)).length;
    return { done, total: mod.length, pct: mod.length ? (done / mod.length) * 100 : 0 };
  };

  // ---------- Mode baca: satu topik ----------
  if (current) {
    const currentGroupIndex = groups.indexOf(current.group);
    const nextGroup = groups[currentGroupIndex + 1] ?? null;
    const nextGroupLesson = nextGroup
      ? lessons.find((l) => l.lang === lang && l.group === nextGroup)
      : null;

    return (
      <div className="mx-shell">
        <LandingNavbar />
        <div className="mx-wrap mx-cols">
          <nav className="mx-side" aria-label="Daftar bab">
            <Link href={`/modul/${lang}`}>{MODULES[lang].name}</Link>
            <ol className="mx-bab" style={{ marginTop: 12, padding: 0, listStyle: 'none' }}>
              {groups.map((g) => (
                <li key={g}>
                  <button
                    type="button"
                    className="mx-bab-item"
                    style={{ width: '100%', border: 0, background: 'none' }}
                    aria-current={current.group === g}
                    onClick={() => {
                      const first = lessons.find((l) => l.lang === lang && l.group === g);
                      if (first) open(first);
                    }}
                  >
                    {g}
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          <main className="mx-article" ref={articleRef}>
            <h1>
              <RichText text={current.title} />
            </h1>
            <LessonView
              key={current.id}
              lesson={current}
              settings={settings}
              hideTitle
              footer={
                <>
                  <div className="mx-card">
                    <h3 className="mx-h3">Sudah paham?</h3>
                    <p className="mx-muted">
                      Uji lewat <Link href="/quiz">quiz</Link> atau{' '}
                      <Link href="/challenge">challenge</Link> modul ini.
                    </p>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {prev && (
                      <button className="mx-btn mx-btn-ghost" onClick={() => open(prev)}>
                        ← {lessonNo(prev)}. {prev.title}
                      </button>
                    )}
                    {next && (
                      <button className="mx-btn mx-btn-ghost" onClick={() => open(next)}>
                        {lessonNo(next)}. {next.title} →
                      </button>
                    )}
                    <Link className="mx-btn" href={`/workspace/${lang}?lesson=${current.id}`}>
                      Buka di code editor
                    </Link>
                  </div>
                </>
              }
            />
            {nextGroupLesson && (
              <button
                className="mx-btn"
                style={{ alignSelf: 'flex-end' }}
                onClick={() => open(nextGroupLesson)}
              >
                Lanjut: {nextGroup}
              </button>
            )}
          </main>
        </div>
      </div>
    );
  }

  // ---------- Mode katalog ----------
  return (
    <ModuleShell>
      <section className="mx-banner">
        <div className="mx-banner-body">
          <h1>Pilih jalurmu, langsung ngoding.</h1>
          <p className="mx-muted mx-muted-lg">
            2 modul, lengkap dengan roadmap, quiz, dan challenge.
          </p>
        </div>
        <Link className="mx-btn" href="/roadmap">
          Lihat roadmap
        </Link>
      </section>

      <div className="mx-grid">
        {(['python', 'web'] as Lang[]).map((l) => {
          const meta = MODULES[l];
          const { done, total, pct } = moduleProgress(l);
          return (
            <article className="mx-card mx-card-pad" key={l}>
              <pre className="mx-code">{meta.preview}</pre>
              <h2 className="mx-h2">{meta.name}</h2>
              <p className="mx-muted">{meta.tagline}</p>
              <Progress value={pct} />
              <span className="mx-muted">
                {done} dari {total} pelajaran sudah dibaca
              </span>
              <Link className="mx-btn" href={`/modul/${l}`}>
                {pct > 0 ? 'Lanjutkan' : 'Mulai'}
              </Link>
            </article>
          );
        })}
      </div>

      <h2 className="mx-h2">Modul berikutnya</h2>
      <div className="mx-grid mx-grid-md">
        {UPCOMING_MODULES.map((m) => (
          <article className="mx-card" key={m.name}>
            <span className="mx-kicker" style={{ fontSize: 26, fontWeight: 700 }}>
              {m.glyph}
            </span>
            <h3 className="mx-h3">{m.name}</h3>
            <span className="mx-muted">Segera hadir</span>
          </article>
        ))}
      </div>

      <h2 className="mx-h2">Semua materi</h2>
      <div className="mx-card">
        <div className="mx-chips" style={{ marginBottom: 16 }}>
          {(['web', 'python'] as Lang[]).map((l) => (
            <button
              key={l}
              type="button"
              className="mx-chip"
              aria-pressed={lang === l}
              onClick={() => {
                setLang(l);
                setQ('');
              }}
            >
              {l === 'web' ? 'Web' : 'Python'}
            </button>
          ))}
          <input
            className="inp"
            style={{ maxWidth: 260 }}
            type="search"
            placeholder="Cari materi, mis. padding"
            aria-label="Cari materi"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>

        {searching ? (
          list.length === 0 ? (
            <p className="mx-muted">Belum nemu materi buat &quot;{q}&quot;. Coba kata lain.</p>
          ) : (
            <div className="mx-grid">
              {list.map((l) => (
                <button
                  key={l.id}
                  className="mx-card mx-card-row"
                  style={{ textAlign: 'left', cursor: 'pointer' }}
                  onClick={() => open(l)}
                >
                  <span className="no">{lessonNo(l)}.</span>
                  <span>
                    <b style={{ display: 'block' }}>
                      <RichText text={l.title} />
                    </b>
                    <small className="mx-muted">
                      <RichText text={l.desc} />
                    </small>
                  </span>
                </button>
              ))}
            </div>
          )
        ) : (
          groups.map((g) => (
            <section key={g} style={{ marginBottom: 24 }}>
              <h3 className="mx-h3" style={{ color: 'var(--ac)' }}>
                {g}
              </h3>
              <div className="mx-grid">
                {all
                  .filter((l) => l.group === g)
                  .map((l) => (
                    <button
                      key={l.id}
                      className="mx-card mx-card-row"
                      style={{ textAlign: 'left', cursor: 'pointer' }}
                      onClick={() => open(l)}
                    >
                      <span className="no">{lessonNo(l)}.</span>
                      <span>
                        <b style={{ display: 'block' }}>
                          <RichText text={l.title} />
                        </b>
                        <small className="mx-muted">
                          <RichText text={l.desc} />
                        </small>
                      </span>
                    </button>
                  ))}
              </div>
            </section>
          ))
        )}
      </div>
    </ModuleShell>
  );
}
