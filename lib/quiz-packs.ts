import type { QuizPack } from './quiz';
import { PYTHON_PACKS } from './quiz-packs-python';
import { WEB_PACKS } from './quiz-packs-web';

/**
 * Bank soal. Tambah paket baru dengan menambah entri di `lib/quiz-packs-python.ts`
 * atau `lib/quiz-packs-web.ts`, lalu daftarkan topiknya di `lib/topics.ts`.
 */
export const QUIZ_PACKS: QuizPack[] = [...PYTHON_PACKS, ...WEB_PACKS];
