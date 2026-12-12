import type { CSSProperties } from 'react';
import Link from 'next/link';
import AdSlot from '../components/landing/AdSlot';
import { BackgroundDecor } from '../components/landing/Decor';
import HeroIllustration from '../components/landing/HeroIllustration';
import LandingNavbar from '../components/landing/LandingNavbar';
import MateriMenu from '../components/landing/MateriMenu';
import {
  ArrowIcon,
  ArrowUpRightIcon,
  CodeIcon,
  LaptopIcon,
  PlayIcon,
  PythonIcon,
} from '../components/landing/icons';

const envs = [
  {
    id: 'web',
    name: 'Bikin Web',
    desc: 'Ngulik HTML, CSS, dan JavaScript sambil lihat hasil web kamu langsung.',
  },
  {
    id: 'python',
    name: 'Ngulik Python',
    desc: 'Kenalan sama Python, cobain kodenya, dan lihat hasilnya di terminal.',
  },
];

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

const langkah = [
  { no: '1', title: 'Roadmap', desc: 'Tahu mulai dari mana.', href: '/roadmap' },
  { no: '2', title: 'Materi', desc: 'Contoh yang bisa diubah.', href: '/materi' },
  { no: '3', title: 'Quiz', desc: 'Cek pemahaman.', href: '/quiz' },
  { no: '4', title: 'Challenge', desc: 'Tulis kode sendiri.', href: '/challenge' },
];

export default function Home() {
  return (
    <div className="lp">
      <BackgroundDecor />
      <LandingNavbar />

      <div className="lp-stage">
        <AdSlot side="left" slot="home-left" />

        <main className="lp-main">
          <section className="lp-hero">
            <div className="lp-hero-copy">
              <p className="lp-pill lp-rise" style={delay(0)}>
                <i />
                {'// NGODING PERTAMA KAMU MULAI DI SINI'}
              </p>
              <h1 className="lp-title lp-rise" style={delay(80)}>
                Belajar coding? <span>Yuk, coba</span>
              </h1>
              <p className="lp-intro lp-rise" style={delay(160)}>
                Mau bikin web atau ngulik Python? Pilih aja, tulis kode, terus lihat hasilnya langsung.
                Ada materinya juga, lengkap dengan analogi yang gampang dibayangin. Kalau error,
                santai—kita belajar bareng.
              </p>
              <div className="lp-actions lp-rise" style={delay(240)}>
                <a className="lp-btn" href="#jalur">
                  <PlayIcon className="lp-play" />
                  Mulai Belajar Sekarang <ArrowIcon />
                </a>
                <MateriMenu variant="hero" label="Lihat Semua Materi" />
              </div>
            </div>

            <div className="lp-art">
              <HeroIllustration />
            </div>
          </section>

          <section id="jalur" className="lp-tracks" aria-labelledby="track-title">
            <div className="lp-track-head">
              <div>
                <p className="lp-kicker">PILIH YANG PENGEN KAMU COBA</p>
                <h2 id="track-title">
                  Mau ngulik apa<span>?</span>
                </h2>
              </div>
              <span className="lp-track-line" />
              <span className="lp-track-count">2 Pilihan</span>
            </div>

            <div className="lp-cards">
              {envs.map((e, index) => {
                const Glyph = e.id === 'web' ? CodeIcon : PythonIcon;
                const Mark = e.id === 'web' ? LaptopIcon : PythonIcon;
                return (
                  <article
                    key={e.id}
                    className={`lp-card lp-card-${e.id} lp-rise`}
                    style={delay(360 + index * 120)}
                  >
                    <div className="lp-card-top">
                      <span className="lp-card-index">JALUR 0{index + 1}</span>
                      <span className="lp-glyph">
                        <Glyph />
                      </span>
                    </div>
                    <h3>{e.name}</h3>
                    <p>{e.desc}</p>
                    <div className="lp-card-actions">
                      <Link className="lp-btn lp-btn-sm" href={'/workspace/' + e.id}>
                        Mulai ngoding <ArrowUpRightIcon />
                      </Link>
                      <Link className="lp-card-link" href={'/materi?lang=' + e.id}>
                        Belajar dulu <ArrowIcon />
                      </Link>
                    </div>
                    <Mark className="lp-card-mark" />
                  </article>
                );
              })}
            </div>
          </section>

          <section className="lp-steps-sec" aria-labelledby="cara-title">
            <h2 id="cara-title" className="lp-steps-title">
              Cara belajarnya
            </h2>
            <div className="lp-cards lp-steps">
              {langkah.map((l, index) => (
                <Link
                  key={l.no}
                  href={l.href}
                  className="lp-card lp-step lp-rise"
                  style={delay(480 + index * 90)}
                >
                  <span className="lp-step-no">{l.no}</span>
                  <h3>{l.title}</h3>
                  <p>{l.desc}</p>
                </Link>
              ))}
            </div>
          </section>

          <p className="lp-note">
            <span aria-hidden="true">[i]</span> Kode kamu tersimpan di browser ini. Hapus data browser,
            kodenya ikut ke-reset.
          </p>
        </main>

        <AdSlot side="right" slot="home-right" />
      </div>
    </div>
  );
}
