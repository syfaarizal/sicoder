'use client';
import { useCallback, useEffect, useSyncExternalStore } from 'react';
import type { PackAnswers } from './quiz';

const KEY = 'sicoder:quiz:v1';
const LEGACY_KEY = 'sicoder:quiz';
const LEGACY_ATTEMPT_KEY = 'sicoder:quiz:attempt';

interface QuizState {
  /** packId -> (questionId -> indeks jawaban) */
  answers: Record<string, PackAnswers>;
  /** packId -> id soal pada percobaan yang sedang berjalan */
  attempts: Record<string, string[]>;
}

const EMPTY: QuizState = { answers: {}, attempts: {} };
const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cached: QuizState = EMPTY;

function read(): QuizState {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return cached;
  }
  if (raw === cachedRaw) return cached;
  cachedRaw = raw;
  try {
    const parsed = raw ? (JSON.parse(raw) as Partial<QuizState>) : {};
    cached = { answers: parsed.answers ?? {}, attempts: parsed.attempts ?? {} };
  } catch {
    cached = EMPTY;
  }
  return cached;
}

function write(next: QuizState) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Penyimpanan penuh atau diblokir: tetap simpan di memori untuk sesi ini.
    cachedRaw = null;
    cached = next;
  }
  listeners.forEach((fn) => fn());
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  window.addEventListener('storage', fn);
  return () => {
    listeners.delete(fn);
    window.removeEventListener('storage', fn);
  };
}

/**
 * Pindahkan data versi lama (indeks soal) ke format baru (id soal).
 * Urutan soal di bank lama dan baru sama, jadi indeks i -> "q{i+1}".
 */
function migrateLegacy() {
  try {
    if (window.localStorage.getItem(KEY)) return;
    const rawAnswers = window.localStorage.getItem(LEGACY_KEY);
    const rawAttempts = window.localStorage.getItem(LEGACY_ATTEMPT_KEY);
    if (!rawAnswers && !rawAttempts) return;

    const legacyAnswers = rawAnswers
      ? (JSON.parse(rawAnswers) as Record<string, Record<string, number>>)
      : {};
    const legacyAttempts = rawAttempts ? (JSON.parse(rawAttempts) as Record<string, number[]>) : {};

    const answers: QuizState['answers'] = {};
    for (const [packId, entries] of Object.entries(legacyAnswers ?? {})) {
      const converted: Record<string, number> = {};
      for (const [index, choice] of Object.entries(entries ?? {})) {
        converted[`q${Number(index) + 1}`] = choice;
      }
      answers[packId] = converted;
    }

    const attempts: QuizState['attempts'] = {};
    for (const [packId, indices] of Object.entries(legacyAttempts ?? {})) {
      attempts[packId] = (indices ?? []).map((index) => `q${index + 1}`);
    }

    window.localStorage.removeItem(LEGACY_KEY);
    window.localStorage.removeItem(LEGACY_ATTEMPT_KEY);
    write({ answers, attempts });
  } catch {
    // Data lama rusak: biarkan saja, user mulai dari nol.
  }
}

const noopSubscribe = () => () => {};

export function useQuiz() {
  const state = useSyncExternalStore(subscribe, read, () => EMPTY);
  // false saat render di server dan saat hidrasi pertama.
  const ready = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );

  useEffect(() => {
    migrateLegacy();
  }, []);

  const answer = useCallback((packId: string, questionId: string, choice: number) => {
    const s = read();
    write({
      ...s,
      answers: { ...s.answers, [packId]: { ...s.answers[packId], [questionId]: choice } },
    });
  }, []);

  /** Mulai percobaan baru: simpan daftar soal dan hapus jawaban lama paket ini. */
  const startAttempt = useCallback((packId: string, ids: string[]) => {
    const s = read();
    write({
      answers: { ...s.answers, [packId]: {} },
      attempts: { ...s.attempts, [packId]: ids },
    });
  }, []);

  return { ready, answers: state.answers, attempts: state.attempts, answer, startAttempt };
}
