import type { Lang } from './content';
import { QUIZ_PACKS } from './quiz-packs';

/** Jumlah soal dalam satu percobaan. */
export const QUIZ_ATTEMPT_SIZE = 10;
/** Nilai minimal (%) untuk lulus. */
export const QUIZ_PASS_PCT = 70;

export type Difficulty = 'mudah' | 'sedang' | 'sulit';
export const DIFFICULTIES: Difficulty[] = ['mudah', 'sedang', 'sulit'];
export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  mudah: 'Mudah',
  sedang: 'Sedang',
  sulit: 'Sulit',
};

export interface QuizQuestion {
  /** Unik di dalam satu paket. */
  id: string;
  /** Label tipe soal, mis. "Tebak output", "Pilihan ganda", "Cari bug". */
  kind: string;
  difficulty: Difficulty;
  prompt: string;
  /** Kode opsional yang ditampilkan di bawah pertanyaan. */
  code?: string;
  options: string[];
  /** Indeks jawaban benar di `options`. */
  answer: number;
  explanation: string;
  /** Bagian pelajaran yang perlu dibaca ulang kalau salah. */
  review?: { label: string; href: string };
}

export interface QuizPack {
  id: string;
  title: string;
  lang: Lang;
  /** Pelajaran asal quiz ini. */
  lesson?: { title: string; href: string };
  /** Topik yang dibahas, untuk bagian "Yang dibahas". */
  covers: { label: string; href: string }[];
  questions: QuizQuestion[];
}

export const MASTERY_ID = 'mastery';

export function packsOf(lang: Lang): QuizPack[] {
  return QUIZ_PACKS.filter((pack) => pack.lang === lang);
}

/** Paket campuran dari semua topik. Id soal diberi awalan agar tetap unik. */
export function masteryPack(): QuizPack {
  return {
    id: MASTERY_ID,
    title: 'Mastery Quiz',
    lang: 'python',
    covers: QUIZ_PACKS.flatMap((p) => p.covers).slice(0, 8),
    questions: QUIZ_PACKS.flatMap((p) => p.questions.map((q) => ({ ...q, id: `${p.id}:${q.id}` }))),
  };
}

export function findPack(id: string): QuizPack | undefined {
  return id === MASTERY_ID ? masteryPack() : QUIZ_PACKS.find((p) => p.id === id);
}

export function attemptSize(pack: QuizPack): number {
  return Math.min(QUIZ_ATTEMPT_SIZE, pack.questions.length);
}

/** Ambil soal acak untuk satu percobaan baru. */
export function pickAttempt(pack: QuizPack): string[] {
  const ids = pack.questions.map((q) => q.id);
  for (let i = ids.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  return ids.slice(0, attemptSize(pack));
}

export type PackAnswers = Record<string, number>;

export interface Score {
  answered: number;
  correct: number;
  total: number;
  pct: number;
  passed: boolean;
}

export function scoreOf(pack: QuizPack, answers: PackAnswers, attempt?: string[]): Score {
  const ids = attempt ?? [];
  const byId = new Map(pack.questions.map((q) => [q.id, q]));
  let answered = 0;
  let correct = 0;
  for (const id of ids) {
    const choice = answers[id];
    if (choice === undefined) continue;
    answered += 1;
    if (byId.get(id)?.answer === choice) correct += 1;
  }
  const total = ids.length;
  const pct = total ? Math.round((correct / total) * 100) : 0;
  return { answered, correct, total, pct, passed: pct >= QUIZ_PASS_PCT };
}

export interface QuizResult extends Score {
  questions: { question: QuizQuestion; correct: boolean }[];
  byDifficulty: Record<Difficulty, { correct: number; total: number }>;
  review: { label: string; href: string }[];
}

export function resultOf(pack: QuizPack, answers: PackAnswers, attempt: string[]): QuizResult {
  const byId = new Map(pack.questions.map((q) => [q.id, q]));
  const questions = attempt.flatMap((id) => {
    const question = byId.get(id);
    return question ? [{ question, correct: answers[id] === question.answer }] : [];
  });
  const byDifficulty: QuizResult['byDifficulty'] = {
    mudah: { correct: 0, total: 0 },
    sedang: { correct: 0, total: 0 },
    sulit: { correct: 0, total: 0 },
  };
  const review = new Map<string, { label: string; href: string }>();
  for (const { question, correct } of questions) {
    byDifficulty[question.difficulty].total += 1;
    if (correct) byDifficulty[question.difficulty].correct += 1;
    else if (question.review) review.set(question.review.label, question.review);
  }
  return {
    ...scoreOf(pack, answers, attempt),
    questions,
    byDifficulty,
    review: [...review.values()],
  };
}
