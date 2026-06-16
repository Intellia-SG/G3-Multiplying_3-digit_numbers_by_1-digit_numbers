// ──────────────────────────────────────────────────
// Fisher-Yates Shuffle & Session Question Generator
// ──────────────────────────────────────────────────

/**
 * Fisher-Yates (Knuth) shuffle — returns a new shuffled array.
 */
export function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Generate a 100-question session from the question bank.
 * Picks 10 from each type (shuffled), then shuffles the combined set.
 */
export function generateSessionQuestions(bank) {
  const byType = {};
  bank.forEach(q => {
    if (!byType[q.type]) byType[q.type] = [];
    byType[q.type].push(q);
  });

  const selected = Object.values(byType).flatMap(qs => shuffleArray(qs).slice(0, 10));
  return shuffleArray(selected);
}
