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
}

export const QUIZ_SECTIONS: QuizSection[] = [
  { id: 'dasar-python', title: 'Dasar Python', lang: 'python' },
  { id: 'dasar-web', title: 'Dasar Web', lang: 'web' },
];

export type ChallengeLevel = 'Pemula' | 'Menengah' | 'Mahir';

export interface Challenge {
  id: string;
  title: string;
  tags: string[];
  level: ChallengeLevel;
  xp: number;
  lang: Lang;
  /** Topik materi yang latihan ini pakai — jadi titik masuk ke editor. */
  lessonId: string;
}

/** Tantangan ngoding yang tersedia di workspace masing-masing track. */
export const CHALLENGES: Challenge[] = [
  {
    id: 'c-sum',
    title: 'Jumlahkan dua angka',
    tags: ['input', 'math'],
    level: 'Pemula',
    xp: 25,
    lang: 'python',
    lessonId: 'p-konversi',
  },
  {
    id: 'c-odd',
    title: 'Ganjil atau genap',
    tags: ['kondisi'],
    level: 'Pemula',
    xp: 25,
    lang: 'python',
    lessonId: 'p-kondisi',
  },
  {
    id: 'c-reverse',
    title: 'Balik urutan kata',
    tags: ['string', 'list'],
    level: 'Pemula',
    xp: 25,
    lang: 'python',
    lessonId: 'p-str-split',
  },
  {
    id: 'c-wordfreq',
    title: 'Hitung frekuensi kata',
    tags: ['dictionary'],
    level: 'Menengah',
    xp: 50,
    lang: 'python',
    lessonId: 'p-dict-method',
  },
  {
    id: 'c-brackets',
    title: 'Cek kurung seimbang',
    tags: ['stack'],
    level: 'Mahir',
    xp: 100,
    lang: 'python',
    lessonId: 'p-scope',
  },
  {
    id: 'c-hello',
    title: 'Cetak salam personal',
    tags: ['string', 'template'],
    level: 'Pemula',
    xp: 25,
    lang: 'web',
    lessonId: 'w-event',
  },
  {
    id: 'c-todo',
    title: 'Daftar tugas interaktif',
    tags: ['DOM', 'event'],
    level: 'Menengah',
    xp: 50,
    lang: 'web',
    lessonId: 'w-dom-manipulasi',
  },
];

/** Jumlah challenge per level, dipakai untuk kartu progres. */
export const CHALLENGE_LEVELS: ChallengeLevel[] = ['Pemula', 'Menengah', 'Mahir'];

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
