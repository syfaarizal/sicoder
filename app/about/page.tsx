import Link from 'next/link';
import { BackgroundDecor } from '@/components/landing/Decor';
import LandingNavbar from '@/components/landing/LandingNavbar';
import { ArrowIcon } from '@/components/landing/icons';

export const metadata = {
  title: 'Tentang SICODER',
  description:
    'SICODER adalah platform belajar coding di browser: materi, latihan, dan playground di satu tempat.',
};

const NILAI = [
  { title: 'Praktik dulu', desc: 'Setiap konsep punya contoh yang bisa dijalankan.' },
  { title: 'Bahasa gampang', desc: 'Bahasa Indonesia, tanpa asumsi sudah paham.' },
  { title: 'Arah jelas', desc: 'Setiap modul punya roadmap.' },
  { title: 'Tanpa ribet', desc: 'Tanpa install dan tanpa akun.' },
];

const TAWARKAN = [
  { title: 'Modul Python & Web', desc: 'Bahasa Python dan web, 8 modul lain menyusul.' },
  { title: 'Playground', desc: 'Web dan Python langsung di browser.' },
  { title: 'Quiz & Challenge', desc: 'Latihan dengan umpan balik.' },
  { title: 'Progres lokal', desc: 'Tersimpan di browser kamu.' },
];

const FAQ = [
  {
    q: 'Perlu install sesuatu?',
    a: 'Nggak. Cukup buka browser.',
  },
  {
    q: 'Kode saya disimpan di mana?',
    a: 'Di browser ini saja. Kalau data browser dihapus, kodenya ikut hilang.',
  },
  {
    q: 'Harus mulai dari mana?',
    a: 'Pilih modul, lalu ikuti roadmap-nya.',
  },
];

export default function AboutPage() {
  return (
    <div className="lp">
      <BackgroundDecor />
      <LandingNavbar />

      <main className="ab-main">
        <section className="ab-hero">
          <span className="ab-kicker">Belajar dengan mencoba</span>
          <h1>Tentang SICODER</h1>
          <p>Platform belajar coding di browser: materi, latihan, dan playground di satu tempat.</p>
        </section>

        <section className="ab-sec">
          <h2>Misi kami</h2>
          <p>
            Membuat belajar coding gampang dimulai. Baca penjelasannya, ubah contohnya, jalankan,
            dan lihat sendiri apa yang berubah, tanpa harus nyiapin apa-apa dulu.
          </p>
        </section>

        <section className="ab-sec">
          <h2>Cerita kami</h2>
          <p>
            Belajar coding sering mentok bahkan sebelum mulai: bingung harus dari mana, ribet
            nyiapin editor, dan materinya kepisah dari tempat buat nyobanya.
          </p>
          <p>
            SICODER dibuat buat nyatuin semuanya. Ini bukan pengganti VS Code, tapi tempat memahami
            kode sebelum bikin yang lebih besar.
          </p>
        </section>

        <section className="ab-sec">
          <h2>Pembuatnya</h2>
          <div className="ab-card ab-card-wide">
            <h3>LIBR</h3>
            <p>Di balik desain dan pengembangan SICODER.</p>
          </div>
        </section>

        <section className="ab-sec">
          <h2>Nilai inti</h2>
          <div className="ab-grid">
            {NILAI.map((n) => (
              <div className="ab-card" key={n.title}>
                <h3>{n.title}</h3>
                <p>{n.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="ab-sec">
          <h2>Yang kami tawarkan</h2>
          <div className="ab-grid">
            {TAWARKAN.map((n) => (
              <div className="ab-card" key={n.title}>
                <h3>{n.title}</h3>
                <p>{n.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="ab-sec">
          <h2>Sering ditanyakan</h2>
          {FAQ.map((f) => (
            <details className="ab-card ab-faq" key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </section>

        <section className="ab-cta">
          <h2>Siap mulai ngoding?</h2>
          <Link className="lp-btn" href="/materi">
            Lihat semua modul <ArrowIcon />
          </Link>
        </section>
      </main>
    </div>
  );
}
