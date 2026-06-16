// ──────────────────────────────────────────────────
// Scoring, Stars, and Distractor Generation
// ──────────────────────────────────────────────────

import { shuffleArray } from './shuffle.js';

/**
 * Calculate XP earned for a correct answer.
 * @param {number} attemptNumber - Which attempt (1, 2, or 3)
 * @param {number} hintsUsed - Number of hints the student used
 * @param {number} streak - Current correct-answer streak
 */
export function calcXP(attemptNumber, hintsUsed, streak) {
  const base = attemptNumber === 1 ? 10 : hintsUsed > 0 ? 5 : 7;
  const streakBonus = streak >= 5 ? 5 : 0;
  return base + streakBonus;
}

/**
 * Calculate star rating for a world (10 questions).
 */
export function calcStars(correct, total = 10) {
  if (correct >= 9) return 3;   // Gold: ≥90%
  if (correct >= 7) return 2;   // Silver: ≥70%
  if (correct >= 6) return 1;   // Bronze: ≥60% (world unlock gate)
  return 0;                      // Try again
}

/**
 * Check if a world score is sufficient to unlock the next world.
 */
export function canUnlockWorld(worldScore) {
  return worldScore !== null && worldScore >= 6;
}

/**
 * Calculate total stars across all worlds.
 */
export function calcTotalStars(worldScores) {
  return worldScores.reduce((sum, ws) => sum + (ws !== null ? calcStars(ws) : 0), 0);
}

/**
 * Generate plausible MCQ distractors for a numeric correct answer.
 * Uses common multiplication error offsets (missed carry, double-carry, digit slips).
 */
export function generateDistractors(correct, { min = 0, max = 9000, count = 3 } = {}) {
  const distractors = new Set();

  // Plausible error offsets
  const offsets = [-100, -10, -2, -1, 1, 2, 10, 100];
  shuffleArray(offsets).forEach(offset => {
    const d = correct + offset;
    if (d >= min && d <= max && d !== correct && distractors.size < count) {
      distractors.add(d);
    }
  });

  // Fallback: fill remaining with slightly off values
  let fallback = 3;
  while (distractors.size < count) {
    const d = correct + fallback * 7;
    if (d >= min && d <= max && d !== correct) distractors.add(d);
    fallback++;
    if (fallback > 50) break;
  }

  return shuffleArray([correct, ...Array.from(distractors)]);
}
