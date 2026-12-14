import type { Lang } from './content';

/**
 * Topik = satu bab materi. Topik jadi sumber tunggal untuk halaman topik,
 * link "Yang dibahas" di paket soal, dan link "Baca bagian" tiap soal.
 */
export interface Topic {
  slug: string;
  lang: Lang;
  title: string;
  /** Id pelajaran di lib/content.ts yang dibahas topik ini. */
  lessons: string[];
  /** Paket soal yang menguji topik ini. */
  pack: string;
}

export const TOPICS: Topic[] = [
  {
    slug: 'variabel-tipe',
    lang: 'python',
    title: 'Variabel & Tipe Data',
    lessons: ['p-variabel', 'p-tipe'],
    pack: 'python-variabel',
  },
  {
    slug: 'input-konversi',
    lang: 'python',
    title: 'Input & Konversi',
    lessons: ['p-input', 'p-konversi'],
    pack: 'python-input',
  },
  {
    slug: 'operator-kondisi',
    lang: 'python',
    title: 'If / Else',
    lessons: ['p-banding', 'p-logika', 'p-kondisi'],
    pack: 'python-if-else',
  },
  {
    slug: 'html',
    lang: 'web',
    title: 'HTML',
    lessons: [
      'w-struktur',
      'w-teks',
      'w-daftar',
      'w-link',
      'w-form',
      'w-div',
      'w-tabel',
      'w-semantik',
      'w-atribut',
      'w-form-input',
      'w-button-submit',
      'w-audio-video',
    ],
    pack: 'web-html',
  },
  {
    slug: 'css',
    lang: 'web',
    title: 'CSS',
    lessons: [
      'w-selector',
      'w-warna',
      'w-font',
      'w-unit',
      'w-specificity',
      'w-css-variabel',
      'w-padding',
      'w-margin',
      'w-border',
      'w-size',
      'w-overflow',
      'w-display',
      'w-flex',
      'w-flex-lanjut',
      'w-grid',
      'w-position',
      'w-responsive',
    ],
    pack: 'web-css',
  },
  {
    slug: 'javascript',
    lang: 'web',
    title: 'JavaScript',
    lessons: [
      'w-log',
      'w-variabel',
      'w-tipe',
      'w-io',
      'w-banding',
      'w-logika',
      'w-if',
      'w-loop',
      'w-error',
      'w-fungsi',
      'w-parameter',
      'w-return',
      'w-scope',
      'w-array',
      'w-array-lanjut',
      'w-object',
      'w-dom',
      'w-dom-select',
      'w-dom-manipulasi',
      'w-event',
      'w-event-lanjut',
    ],
    pack: 'web-js',
  },
];

export const topicOf = (lang: Lang, slug: string) =>
  TOPICS.find((topic) => topic.lang === lang && topic.slug === slug);

/** Halaman materi untuk satu pelajaran, dipakai untuk link cover dan review. */
export const lessonHref = (lang: Lang, lessonId: string) =>
  `/materi?lang=${lang}&lesson=${lessonId}`;
