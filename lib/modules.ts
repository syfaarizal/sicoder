import type { Lang } from './content';

/** Metadata modul yang dipakai bersama oleh layar katalog, detail, quiz, dan roadmap. */
export interface ModuleMeta {
  slug: Lang;
  name: string;
  tagline: string;
  level: string;
  price: string;
  /** "Yang bakal kamu pelajari" — kemampuan utama modul. */
  outcomes: string[];
  /** Cuplikan kode yang ditampilkan di kartu katalog. */
  preview: string;
}

export const MODULES: Record<Lang, ModuleMeta> = {
  python: {
    slug: 'python',
    name: 'Ngulik Python',
    tagline: 'Dari print() sampai proyek kecil.',
    level: 'Pemula',
    price: 'Gratis',
    outcomes: [
      'Bikin program yang menerima input',
      'Mengolah list dan dictionary',
      'Memecah kode jadi fungsi',
      'Membaca dan menangani error',
    ],
    preview: '>>> nama = "Sico"\n>>> print("Halo", nama)\nHalo Sico',
  },
  web: {
    slug: 'web',
    name: 'Pengembangan Web',
    tagline: 'HTML, CSS, dan JavaScript dari nol.',
    level: 'Pemula',
    price: 'Gratis',
    outcomes: [
      'Menyusun halaman HTML yang valid',
      'Mengatur layout pakai CSS',
      'Menambahkan interaksi dengan JavaScript',
      'Merancang tampilan yang rapi di layar kecil',
    ],
    preview: '<button>\n  Klik aku\n</button>',
  },
};

/** Modul yang masih direncanakan — ditampilkan sebagai kartu "Segera hadir". */
export const UPCOMING_MODULES = [
  { glyph: 'if/for', name: 'Logika & Algoritma' },
  { glyph: 'SELECT', name: 'Database & SQL' },
  { glyph: 'git', name: 'Git & GitHub' },
  { glyph: 'flex', name: 'Tailwind CSS' },
  { glyph: '<App/>', name: 'React Dasar' },
  { glyph: 'df', name: 'Analisis Data' },
  { glyph: '8px', name: 'UI/UX Developer' },
  { glyph: 'AI>', name: 'AI & Prompting' },
];

/** Section quiz: tiap track punya beberapa bab, satu bab = satu paket soal. */
export interface QuizSection {
  id: string;
  title: string;
  lang: Lang;
  /** Warna aksen badge nomor, mengikuti mockup "Daftar quiz". */
  accent: 'rose' | 'amber' | 'green';
}

export const QUIZ_SECTIONS: QuizSection[] = [
  { id: 'dasar-python', title: 'Dasar Python', lang: 'python', accent: 'rose' },
  { id: 'dasar-web', title: 'Dasar Web', lang: 'web', accent: 'green' },
];

export interface RoadmapTrack {
  id: string;
  name: string;
  steps: string[];
}

/** Tiga jalur belajar jangka panjang. */
export const ROADMAP_TRACKS: RoadmapTrack[] = [
  { id: 'python', name: 'Python Developer', steps: ['Python', 'Logika', 'SQL', 'Analisis Data'] },
  { id: 'web', name: 'Web Developer', steps: ['Web', 'Tailwind', 'Git', 'React'] },
  { id: 'builder', name: 'Product Builder', steps: ['UI/UX', 'Web', 'AI & Prompting'] },
];
