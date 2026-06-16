// ──────────────────────────────────────────────────
// Multiply Engine — Column-by-column multiply/regroup logic
// ──────────────────────────────────────────────────

/**
 * Computes the full column-by-column multiplication trace
 * for a 3-digit × 1-digit problem.
 */
export function multiplyWithTrace(multiplicand, multiplier) {
  const ones = multiplicand % 10;
  const tens = Math.floor((multiplicand % 100) / 10);
  const hundreds = Math.floor(multiplicand / 100);

  const onesProduct = ones * multiplier;
  const onesDigit = onesProduct % 10;
  const onesCarry = Math.floor(onesProduct / 10);

  const tensProduct = tens * multiplier + onesCarry;
  const tensDigit = tensProduct % 10;
  const tensCarry = Math.floor(tensProduct / 10);

  const hundredsProduct = hundreds * multiplier + tensCarry;
  const hundredsDigit = hundredsProduct % 10;
  const hundredsCarry = Math.floor(hundredsProduct / 10);

  const product = multiplicand * multiplier;
  const regroupColumns = [];
  if (onesCarry > 0) regroupColumns.push('ones');
  if (tensCarry > 0) regroupColumns.push('tens');
  if (hundredsCarry > 0) regroupColumns.push('hundreds');

  return {
    product,
    regroupColumns,
    digits: {
      ones: onesDigit,
      tens: tensDigit,
      hundreds: hundredsDigit,
      thousands: hundredsCarry || null,
    },
    carries: {
      tens: onesCarry || null,
      hundreds: tensCarry || null,
      thousands: hundredsCarry || null,
    },
  };
}

/**
 * Generates a 3-digit multiplicand that satisfies a target difficulty band
 * when multiplied by the given multiplier.
 *
 * difficulty 1: no regroup in any column
 * difficulty 2: regroup in exactly one column
 * difficulty 3: regroup in two or three columns
 */
export function generateMultiplicand(difficulty, multiplier) {
  const maxAttempts = 500;
  for (let i = 0; i < maxAttempts; i++) {
    const h = Math.floor(Math.random() * 9) + 1; // 1-9
    const t = Math.floor(Math.random() * 10);     // 0-9
    const o = Math.floor(Math.random() * 10);     // 0-9
    const multiplicand = h * 100 + t * 10 + o;

    const trace = multiplyWithTrace(multiplicand, multiplier);
    const regroupCount = trace.regroupColumns.length;

    if (difficulty === 1 && regroupCount === 0) return multiplicand;
    if (difficulty === 2 && regroupCount === 1) return multiplicand;
    if (difficulty === 3 && regroupCount >= 2) return multiplicand;
  }

  // Fallback values if rejection sampling doesn't find one
  if (difficulty === 1) return 213;
  if (difficulty === 2) return 124;
  return 258;
}

/**
 * Get partial products for area model representation.
 */
export function getPartialProducts(multiplicand, multiplier) {
  const hundreds = Math.floor(multiplicand / 100) * 100;
  const tens = Math.floor((multiplicand % 100) / 10) * 10;
  const ones = multiplicand % 10;

  return {
    hundreds: { value: hundreds, partial: hundreds * multiplier },
    tens: { value: tens, partial: tens * multiplier },
    ones: { value: ones, partial: ones * multiplier },
    total: multiplicand * multiplier,
  };
}
