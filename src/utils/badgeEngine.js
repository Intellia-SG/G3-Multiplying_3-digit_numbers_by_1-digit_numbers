// ──────────────────────────────────────────────────
// Badge Engine — 9 unlockable badges with conditions
// ──────────────────────────────────────────────────

export const BADGES = [
  {
    id: 'wonder_traveller',
    label: '🏅 Wonder Traveller',
    description: 'Complete Wonder + Story phases',
    condition: (s) => s.phaseComplete.wonder && s.phaseComplete.story,
  },
  {
    id: 'box_builder',
    label: '🥈 Box Builder',
    description: 'Complete all 3 Simulation stations',
    condition: (s) => s.simStationsComplete.every(Boolean),
  },
  {
    id: 'multiplication_master',
    label: '🥇 Multiplication Master',
    description: 'Score ≥80% on Play phase',
    condition: (s) => {
      const totalCorrect = s.worldScores.reduce((sum, ws) => sum + (ws || 0), 0);
      return totalCorrect >= 80;
    },
  },
  {
    id: 'perfect_shipment',
    label: '💎 Perfect Shipment',
    description: 'Score 10/10 in any world',
    condition: (s) => s.worldScores.some(ws => ws === 10),
  },
  {
    id: 'streak_star',
    label: '🔥 Streak Star',
    description: 'Achieve a streak of 10',
    condition: (s) => s.maxStreak >= 10,
  },
  {
    id: 'around_the_world',
    label: '🌟 Around the World',
    description: 'Complete all 6 screens',
    condition: (s) => Object.values(s.phaseComplete).every(Boolean),
  },
  {
    id: 'carry_champion',
    label: '🎯 Carry Champion',
    description: '8 regrouping questions correct without hints',
    condition: (s) => (s.regroupCorrectNoHint || 0) >= 8,
  },
  {
    id: 'estimation_expert',
    label: '🧮 Estimation Expert',
    description: '5 estimation questions correct',
    condition: (s) => (s.estimationCorrect || 0) >= 5,
  },
  {
    id: 'full_passport',
    label: '🌍 Full Passport',
    description: 'Earn a passport stamp in all 10 worlds',
    condition: (s) => s.passportStamps.every(Boolean),
  },
];

/**
 * Check which badges should be newly unlocked based on current state.
 * Returns an array of badge IDs that are newly earned.
 */
export function checkBadges(state) {
  return BADGES
    .filter(b => !state.badges.includes(b.id) && b.condition(state))
    .map(b => b.id);
}
