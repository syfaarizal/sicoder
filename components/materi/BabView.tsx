'use client';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import LandingNavbar from '@/components/landing/LandingNavbar';
import { MODULES } from '@/lib/modules';
import { useVisitedLessons } from '@/lib/progress';
import { babOf, babsOf, type MateriBab } from '@/lib/materi';
import Blocks from './Blocks';
import Exercise from './Exercise';
import Text from './Text';

/** Daftar bab di sisi kiri, dengan centang untuk bab yang sudah dibaca. */
function BabList({ lang, current }: { lang: MateriBab['lang']; current: string }) {
  const { ids: visited, markVisited } = useVisitedLessons();
  const all = babsOf(lang);
  // Progres dihitung dari pelajaran di dalam bab, bukan dari daftar bab,
  // supaya sama dengan penanda "sudah dibaca" di halaman katalog.
  const done = all.filter((b) => {
    const bab = babOf(lang, b.id);
    const ids = bab ? Object.keys(bab.anchors) : [];
    return ids.length > 0 && ids.every((id) => visited.includes(id));
  }).length;

  return (
    <>
      <div className="mt-progress">
        <span className="mt-progress-label">
          {done} dari {all.length} bab dibaca
        </span>
        <div className="mt-bar">
          <i style={{ width: `${all.length ? (done / all.length) * 100 : 0}%` }} />
        </div>
      </div>
      <ul className="mt-bab-list">
        {all.map((b) => {
          const bab = babOf(lang, b.id);
          const ids = bab ? Object.keys(bab.anchors) : [];
          const read = ids.length > 0 && ids.every((id) => visited.includes(id));
          return (
            <li key={b.id}>
              <Link
                className="mt-bab-item"
                href={`/materi?lang=${lang}&bab=${b.id}`}
                aria-current={b.id === current ? 'page' : undefined}
              >
                <span className="mt-bab-check">{read ? '✓' : ''}</span>
                <span>{b.title}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}

/** Daftar isi bab di sisi kanan, ikut menandai bagian yang sedang dibaca. */
function Toc({ bab }: { bab: MateriBab }) {
  const [active, setActive] = useState(bab.sections[0]?.id ?? '');
  useEffect(() => {
    const onScroll = () => {
      let cur = bab.sections[0]?.id ?? '';
      for (const s of bab.sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= 120) cur = s.id;
      }
      setActive(cur);
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, [bab]);

  return (
    <nav className="mt-toc-wrap" aria-label="Isi bab ini">
      <span className="mt-toc-title">Isi bab ini</span>
      <ul className="mt-toc">
        {bab.sections.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined}>
              {s.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Halaman baca satu bab: daftar bab di kiri, isi di tengah, daftar isi di kanan. */
export default function BabView({ bab, anchor }: { bab: MateriBab; anchor?: string }) {
  const lang = bab.lang;
  const { ids: visited, markVisited } = useVisitedLessons();
  const babs = useMemo(() => babsOf(lang), [lang]);

  // Pelajaran di dalam bab ini dianggap sudah dibaca begitu bab dibuka.
  useEffect(() => {
    Object.keys(bab.anchors).forEach((id) => {
      if (!visited.includes(id)) markVisited(id);
    });
  }, [bab, visited, markVisited]);

  // Buka langsung ke bagian yang dituju kalau link lama menyertakan anchors.
  useEffect(() => {
    if (!anchor) return;
    const el = document.getElementById(anchor);
    if (el) el.scrollIntoView({ block: 'start' });
  }, [anchor]);

  return (
    <div className="mx-shell">
      <LandingNavbar />
      <div className="mx-wrap mt-cols">
        <aside className="mt-side">
          <Link className="mt-back" href={`/modul/${lang}`}>
            ← {MODULES[lang].name}
          </Link>
          <BabList lang={lang} current={bab.id} />
        </aside>

        <main className="mt-article">
          <nav className="mt-crumb" aria-label="Breadcrumb">
            <Link href="/materi">Materi</Link> <span aria-hidden>›</span>{' '}
            <Link href={`/modul/${lang}`}>{MODULES[lang].name}</Link> <span aria-hidden>›</span>{' '}
            {bab.crumb && (
              <>
                <span>{bab.crumb}</span> <span aria-hidden>›</span>{' '}
              </>
            )}
            <span aria-current="page">{bab.title}</span>
          </nav>

          <h1 className="mt-title">{bab.title}</h1>
          <div className="mt-meta">
            <span>{bab.minutes} menit baca</span>
            <span>{bab.sections.length} bagian</span>
            {bab.exercises.length > 0 && <span>{bab.exercises.length} latihan</span>}
          </div>

          {bab.intro.map((p, i) => (
            <p key={i} className="mt-p">
              <Text text={p} />
            </p>
          ))}

          {bab.sections.map((s) => (
            <section key={s.id}>
              <h2 className="mt-h2" id={s.id}>
                {s.title}
              </h2>
              <Blocks blocks={s.blocks} lang={lang} />
            </section>
          ))}

          {bab.exercises.length > 0 && (
            <>
              <h2 className="mt-h2" id="latihan">
                Latihan
              </h2>
              <div className="mt-grid">
                {bab.exercises.map((e, i) => (
                  <Exercise key={e.id} exercise={e} lang={lang} index={i} />
                ))}
              </div>
            </>
          )}

          {bab.summary.length > 0 && (
            <>
              <h2 className="mt-h2" id="ringkasan">
                Ringkasan
              </h2>
              <ul className="mt-list">
                {bab.summary.map((s, i) => (
                  <li key={i}>
                    <Text text={s} />
                  </li>
                ))}
              </ul>
            </>
          )}

          {bab.quiz && (
            <div className="mt-card mt-card-accent">
              <h3 className="mt-h3">{bab.quiz.title}</h3>
              <p className="mt-muted">
                {bab.quiz.count} soal, sekitar {bab.quiz.minutes} menit. Nilai di atas 70% berarti
                kamu paham bab ini.
              </p>
              <Link className="mt-btn" href={bab.quiz.href}>
                Mulai quiz
              </Link>
            </div>
          )}

          {bab.next && (
            <Link className="mt-card mt-card-link" href={bab.next.href}>
              <span className="mt-kicker">Bab berikutnya</span>
              <h3 className="mt-h3">{bab.next.title}</h3>
              <p className="mt-muted">{bab.next.desc}</p>
            </Link>
          )}

          <div className="mt-sticky">
            <span className="mt-muted">Sudah paham bab ini? Coba latihan di atas dulu ya.</span>
            <div className="mt-sticky-actions">
              {bab.quiz && (
                <Link className="mt-btn mt-btn-mid" href={bab.quiz.href}>
                  Uji dengan quiz
                </Link>
              )}
              <Link className="mt-btn mt-btn-mid mt-btn-ghost" href={`/modul/${lang}`}>
                Lihat semua bab
              </Link>
            </div>
          </div>
        </main>

        <aside className="mt-aside">
          <Toc bab={bab} />
          <div className="mt-feedback">
            <span className="mt-muted">Bantu kami membaik: bab ini.</span>
            <div className="mt-pills">
              {['Mudah', 'Lumayan', 'Susah'].map((t) => (
                <button key={t} type="button" className="mt-pill" aria-pressed="false">
                  {t}
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
