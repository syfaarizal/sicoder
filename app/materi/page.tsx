'use client';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import ModuleShell from '@/components/ui/ModuleShell';
import Progress from '@/components/ui/Progress';
import RichText from '@/components/RichText';
import { groupsOf, lessonNo, lessons, searchLessons, type Lang, type Lesson } from '@/lib/content';
import { MODULES, UPCOMING_MODULES } from '@/lib/modules';
import { useVisitedLessons } from '@/lib/progress';
import { babOf, babOfLesson } from '@/lib/materi';
import BabView from '@/components/materi/BabView';
import CodeBody from '@/components/materi/CodeBody';

export default function MateriPage() {
  console.log(
    'RENDER materi page, search=',
    typeof location !== 'undefined' ? location.search : 'ssr',
  );
  const { ids: visited } = useVisitedLessons();
  const [lang, setLang] = useState<Lang>('web');
  const [q, setQ] = useState('');
  // Mode bab: /materi?lang=python&bab=input-dan-konversi
  const [babId, setBabId] = useState<string | null>(null);
  // Mode pelajaran lama: /materi?lang=python&lesson=p-input -> diarahkan ke babnya.
  const [lessonId, setLessonId] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'python' || paramLang === 'web') setLang(paramLang);
    setBabId(params.get('bab'));
    setLessonId(params.get('lesson'));
  }, []);

  const moduleProgress = (l: Lang) => {
    const mod = lessons.filter((x) => x.lang === l);
    const done = mod.filter((x) => visited.includes(x.id)).length;
    return { done, total: mod.length, pct: mod.length ? (done / mod.length) * 100 : 0 };
  };

  // ---------- Mode baca: satu bab ----------
  const bab = useMemo(() => {
    if (babId) return babOf(lang, babId);
    if (lessonId) return babOfLesson(lang, lessonId);
    return null;
  }, [babId, lessonId, lang]);

  if (bab) {
    const anchor = lessonId ? bab.anchors[lessonId] : undefined;
    return <BabView bab={bab} anchor={anchor} />;
  }

  // ---------- Mode katalog ----------
  const list = searchLessons(lang, q);
  const searching = q.trim().length > 0;
  const groups = groupsOf(lang);

  const open = (l: Lesson) => {
    location.href = `/materi?lang=${lang}&lesson=${l.id}`;
  };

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
              <CodeBody
                className="mx-code mt-preview"
                code={meta.preview}
                lang={l === 'web' ? 'html' : 'py'}
                repl={l === 'python'}
              />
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
                {lessons
                  .filter((l) => l.lang === lang && l.group === g)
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
