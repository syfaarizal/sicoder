import { lessons, groupsOf, type Lang } from './content';
import { GOALS } from './content-python';
import { CHALLENGE_TASKS } from './challenges';
import { TOPICS } from './topics';
import { QUIZ_PACKS } from './quiz-packs';
import { QUIZ_ATTEMPT_SIZE } from './quiz';
import { customBabs } from './materi-content';

/** Satu file di dalam kartu kode. */
export interface CodeFile {
  label: string;
  lang: 'py' | 'html' | 'css' | 'js';
  code: string;
}

export interface CodeCardData {
  files: CodeFile[];
  /** Contoh output yang tampil sebelum kode dijalankan (isi kartu di mockup). */
  sample?: string;
}

/**
 * Isi satu bab: paragraf, kartu kode, tips, tabel, dsb.
 * Penanda dalam teks: {{kode}} -> kode, **tebal** -> tebal.
 * Sel tabel: "~" di awal berarti teks redup, "`" di awal berarti ditulis sebagai kode.
 */
export type MateriBlock =
  | { k: 'p'; text: string }
  | { k: 'code'; card: CodeCardData }
  | { k: 'tip'; text: string; label?: string }
  | { k: 'note'; text: string; label?: string }
  | { k: 'table'; head: string[]; rows: string[][] };

export interface MateriSection {
  id: string;
  title: string;
  blocks: MateriBlock[];
}

export interface MateriExercise {
  id: string;
  title: string;
  desc: string;
  /** Kode awal yang dibuka pengguna (Python). */
  starter: string;
  /** File yang bisa diedit (Web: html/css/js). Kalau kosong, pakai starter sebagai main.py. */
  files?: CodeFile[];
  hint?: string;
  /** Kode jawaban (tombol "Lihat jawaban"). */
  solution?: string;
  /** Regex yang harus muncul di output. */
  expect?: string[];
  /** Test berbasis ekspresi (challenge yang sudah punya). */
  tests?: { label: string; expr: string; expect: string; before?: string }[];
}

export interface MateriBab {
  id: string;
  lang: Lang;
  title: string;
  /** Bagian breadcrumb setelah nama modul. */
  crumb: string;
  /** Perkiraan lama baca, dalam menit. */
  minutes: number;
  intro: string[];
  sections: MateriSection[];
  exercises: MateriExercise[];
  summary: string[];
  quiz?: { pack: string; title: string; href: string; count: number; minutes: number };
  next?: { id: string; title: string; desc: string; href: string };
  /** Peta lesson id ke id section, supaya link lesson lama mendarat di bagian yang tepat. */
  anchors: Record<string, string>;
}

export const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Daftar bab per modul, sesuai urutan kategori di lib/content.ts. */
export function babsOf(lang: Lang): { id: string; title: string }[] {
  return groupsOf(lang).map((g) => ({ id: slug(g), title: g }));
}

export const lessonsOf = (lang: Lang, group: string) =>
  lessons.filter((l) => l.lang === lang && l.group === group);

/**
 * Tahapan di dalam modul, dipakai sebagai bagian breadcrumb ("Materi › Modul › Tahap › Bab").
 * Python dan Web punya tahap yang berbeda.
 */
const CRUMB: Record<Lang, Record<string, string>> = {
  python: {
    'Dasar Python': 'Dasar',
    'Input dan Konversi': 'Dasar',
    'Operator dan Kondisi': 'Dasar',
    Perulangan: 'Lanjutan',
    'Koleksi Data': 'Lanjutan',
    Fungsi: 'Lanjutan',
    'Menangani Error': 'Lanjutan',
    Module: 'Lanjutan',
    'Trik Praktis': 'Lanjutan',
    'Proyek Kecil': 'Proyek',
  },
  web: {
    'HTML Dasar': 'HTML',
    'HTML Lanjutan': 'HTML',
    'CSS Dasar': 'CSS',
    'Kotak (Box Model)': 'CSS',
    Layout: 'CSS',
    'Efek dan Animasi': 'CSS',
    'JavaScript Dasar': 'JavaScript',
    'Alur Program': 'JavaScript',
    'Fungsi dan Data': 'JavaScript',
    'Interaksi Halaman': 'JavaScript',
  },
};

/** Latihan bab dari challenge yang lesson-nya ada di dalam bab ini. */
function exercisesOf(lang: Lang, group: string): MateriExercise[] {
  const ids = new Set(lessonsOf(lang, group).map((l) => l.id));
  return CHALLENGE_TASKS.filter((c) => c.lang === lang && ids.has(c.lessonId)).map((c) => {
    const files: CodeFile[] = [];
    if (c.files.py !== undefined) files.push({ label: 'main.py', lang: 'py', code: c.files.py });
    if (c.files.html !== undefined)
      files.push({ label: 'index.html', lang: 'html', code: c.files.html });
    if (c.files.css !== undefined)
      files.push({ label: 'style.css', lang: 'css', code: c.files.css });
    if (c.files.js !== undefined) files.push({ label: 'script.js', lang: 'js', code: c.files.js });
    return {
      id: c.id,
      title: c.title,
      desc: c.statement,
      starter: c.files.py ?? c.files.js ?? '',
      files: files.length ? files : undefined,
      hint: c.hint,
      tests: c.tests,
    };
  });
}

/** Bab generik: dibangun dari pelajaran yang ada di dalam kategorinya. */
function genericBab(lang: Lang, group: string): MateriBab {
  const groupLessons = lessonsOf(lang, group);
  const sections: MateriSection[] = groupLessons.map((l) => {
    const blocks: MateriBlock[] = [{ k: 'p', text: l.text }];
    if (l.analogy) blocks.push({ k: 'note', label: 'Analogi:', text: l.analogy });
    l.examples.forEach((ex) => {
      const files: CodeFile[] = [];
      if (ex.snippet.py !== undefined)
        files.push({ label: 'main.py', lang: 'py', code: ex.snippet.py });
      if (ex.snippet.html !== undefined)
        files.push({ label: 'index.html', lang: 'html', code: ex.snippet.html });
      if (ex.snippet.css !== undefined)
        files.push({ label: 'style.css', lang: 'css', code: ex.snippet.css });
      if (ex.snippet.js !== undefined)
        files.push({ label: 'script.js', lang: 'js', code: ex.snippet.js });
      if (files.length) blocks.push({ k: 'code', card: { files } });
      if (ex.note) blocks.push({ k: 'p', text: ex.note });
    });
    if (l.tip) blocks.push({ k: 'tip', text: l.tip });
    return { id: l.id, title: l.title, blocks };
  });

  const words = groupLessons.reduce((n, l) => n + l.text.split(/\s+/).length, 0);
  const summary = groupLessons
    .map((l) => GOALS[l.id])
    .filter(Boolean)
    .map((g) => `Kamu bisa ${g}.`);
  const intro = [
    `Di bab ini kamu masuk ke **${group}**. Ada ${groupLessons.length} pelajaran, semuanya bisa langsung dicoba: tekan **Run** dan lihat hasilnya sendiri.`,
    'Kalau programnya belum jalan, baca lagi errornya pelan-pelan. Error itu bukan tanda kamu pintar, tapi tanda kamu sedang belajar.',
  ];

  return {
    id: slug(group),
    lang,
    title: group,
    crumb: CRUMB[lang]?.[group] ?? 'Dasar',
    minutes: Math.max(3, Math.round(words / 170)),
    intro,
    sections,
    exercises: exercisesOf(lang, group),
    summary,
    anchors: Object.fromEntries(groupLessons.map((l) => [l.id, l.id])),
  };
}

/** Quiz yang cocok dengan isi bab, kalau ada topiknya di lib/topics.ts. */
function quizOf(bab: MateriBab): MateriBab['quiz'] {
  const ids = new Set(Object.keys(bab.anchors));
  const topic = TOPICS.find((t) => t.lang === bab.lang && t.lessons.some((l) => ids.has(l)));
  if (!topic) return undefined;
  const pack = QUIZ_PACKS.find((p) => p.id === topic.pack);
  if (!pack) return undefined;
  const count = Math.min(QUIZ_ATTEMPT_SIZE, pack.questions.length);
  return {
    pack: pack.id,
    title: `Quiz ${topic.title}`,
    href: `/quiz/${pack.id}`,
    count,
    minutes: Math.max(5, Math.round(count * 0.8)),
  };
}

/** Bab lengkap: isi khusus kalau ada, kalau tidak dibangun dari pelajaran. */
export function babOf(lang: Lang, id: string): MateriBab | null {
  const group = groupsOf(lang).find((g) => slug(g) === id);
  if (!group) return null;
  const custom = customBabs[`${lang}:${id}`];
  const bab: MateriBab = custom ?? genericBab(lang, group);
  if (!bab.quiz) bab.quiz = quizOf(bab);
  if (!bab.next) bab.next = nextMeta(lang, bab.id);
  return bab;
}

/** Bab yang memuat sebuah pelajaran (dipakai link lama /materi?lesson=...). */
export function babOfLesson(lang: Lang, lessonId: string): MateriBab | null {
  const l = lessons.find((x) => x.id === lessonId && x.lang === lang);
  if (!l) return null;
  return babOf(lang, slug(l.group));
}

/** Keterangan singkat bab berikutnya, buat kartu "Bab berikutnya" di akhir artikel. */
function nextMeta(lang: Lang, id: string): MateriBab['next'] {
  const list = babsOf(lang);
  const i = list.findIndex((b) => b.id === id);
  if (i < 0 || i + 1 >= list.length) return undefined;
  const nxt = list[i + 1];
  const first = lessons.find((l) => l.lang === lang && slug(l.group) === nxt.id);
  return {
    id: nxt.id,
    title: nxt.title,
    desc: first?.desc ?? 'Lanjut ke bab berikutnya.',
    href: `/materi?lang=${lang}&bab=${nxt.id}`,
  };
}
