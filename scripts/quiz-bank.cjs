// Bank soal quiz dibaca langsung dari lib/quiz-packs*.ts (source of truth).
// Dipakai verify_quiz_attempt.cjs untuk mengisi localStorage dengan jawaban benar.
const module_ = require('node:module');

// TS di repo memakai import tanpa ekstensi (mis. './topics'), jadi resolver
// perlu mencoba suffiks .ts juga.
module_.registerHooks({
  resolve(spec, ctx, next) {
    try {
      return next(spec, ctx);
    } catch (err) {
      if (spec.startsWith('.')) return next(spec + '.ts', ctx);
      throw err;
    }
  },
});

const { QUIZ_PACKS } = require('../lib/quiz-packs.ts');

/** Jawaban benar per paket: { [packId]: { [questionId]: indexOpsi } } */
function answerKey() {
  const key = {};
  for (const pack of QUIZ_PACKS) {
    key[pack.id] = Object.fromEntries(pack.questions.map((q) => [q.id, q.answer]));
  }
  return key;
}

/** Jumlah opsi per pertanyaan: { [packId]: { [questionId]: jumlah } } */
function optionCounts() {
  const counts = {};
  for (const pack of QUIZ_PACKS) {
    counts[pack.id] = Object.fromEntries(pack.questions.map((q) => [q.id, q.options.length]));
  }
  return counts;
}

module.exports = { answerKey, optionCounts };
