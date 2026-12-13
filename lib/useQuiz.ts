'use client';
import { useCallback, useEffect } from 'react';
import { pickQuestions, QUIZ_ATTEMPT_SIZE, QUIZ_PACKS, type QuizPack } from '@/lib/quiz';
import { usePersistent } from '@/lib/usePersistent';

/** Jawaban per paket: indeks soal asli -> pilihan yang dipilih. */
export type QuizAnswers = Record<string, Record<string, number>>;

/** Soal yang dipakai tiap percobaan, sebagai indeks soal asli. */
export type QuizAttempts = Record<string, number[]>;

export function randomSeed() {
  return Math.floor(Math.random() * 2147483647);
}

/**
 * State quiz bersama: jawaban per paket dan daftar soal yang dipakai di
 * percobaan berjalan. Keduanya disimpan di localStorage supaya skor tetap
 * ada setelah halaman dimuat ulang.
 */
export function useQuiz() {
  const [answers, setAnswers, answersReady] = usePersistent<QuizAnswers>('sicoder:quiz', {});
  const [attempts, setAttempts, attemptsReady] = usePersistent<QuizAttempts>(
    'sicoder:quiz:attempt',
    {},
  );
  const ready = answersReady && attemptsReady;

  const setAnswer = useCallback(
    (packId: string, qIndex: number, option: number) => {
      setAnswers((s) => ({
        ...s,
        [packId]: { ...(s[packId] ?? {}), [qIndex]: option },
      }));
    },
    [setAnswers],
  );

  /** Attempt baru: jawaban lama dibuang dan soal diacak ulang. */
  const restart = useCallback(
    (pack: QuizPack) => {
      setAnswers((s) => ({ ...s, [pack.id]: {} }));
      setAttempts((a) => ({
        ...a,
        [pack.id]: pickQuestions(pack.questions.length, QUIZ_ATTEMPT_SIZE, randomSeed()),
      }));
    },
    [setAnswers, setAttempts],
  );

  /**
   * Pastikan paket punya daftar soal. Paket yang belum pernah dibuka dapat
   * soal acak baru.
   */
  const ensureAttempt = useCallback(
    (pack: QuizPack) => {
      setAttempts((a) => {
        if (a[pack.id]) return a;
        return {
          ...a,
          [pack.id]: pickQuestions(pack.questions.length, QUIZ_ATTEMPT_SIZE, randomSeed()),
        };
      });
    },
    [setAttempts],
  );

  // Migrasi data versi lama: jawaban tersimpan tanpa daftar soal. Soal lama
  // dipakai lagi supaya progres yang sudah ada tidak hilang.
  useEffect(() => {
    if (!ready) return;
    setAttempts((a) => {
      let changed = false;
      const next = { ...a };
      for (const pack of QUIZ_PACKS) {
        if (next[pack.id]) continue;
        if (!Object.keys(answers[pack.id] ?? {}).length) continue;
        const size = Math.min(QUIZ_ATTEMPT_SIZE, pack.questions.length);
        next[pack.id] = Array.from({ length: size }, (_, i) => i);
        changed = true;
      }
      return changed ? next : a;
    });
  }, [ready, answers, setAttempts]);

  return {
    answers,
    attempts,
    ready,
    setAnswer,
    restart,
    ensureAttempt,
  };
}
