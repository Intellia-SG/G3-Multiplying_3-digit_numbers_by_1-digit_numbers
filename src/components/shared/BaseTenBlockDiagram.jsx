import React from 'react';

/**
 * Renders base-ten blocks for a 3-digit number.
 * Shows hundreds (amber squares), tens (teal rods), ones (coral cubes).
 */
export default function BaseTenBlockDiagram({ multiplicand, copies = 1, showRegroup = false }) {
  const hundreds = Math.floor(multiplicand / 100);
  const tens = Math.floor((multiplicand % 100) / 10);
  const ones = multiplicand % 10;

  const totalOnes = ones * copies;
  const totalTens = tens * copies;
  const totalHundreds = hundreds * copies;

  // After regrouping
  const regroupedOnes = totalOnes % 10;
  const carryToTens = Math.floor(totalOnes / 10);
  const newTens = totalTens + carryToTens;
  const regroupedTens = newTens % 10;
  const carryToHundreds = Math.floor(newTens / 10);
  const regroupedHundreds = totalHundreds + carryToHundreds;

  const displayH = showRegroup ? regroupedHundreds : totalHundreds;
  const displayT = showRegroup ? regroupedTens : totalTens;
  const displayO = showRegroup ? regroupedOnes : totalOnes;

  return (
    <div className="base-ten-container">
      <div className="base-ten-group">
        {/* Hundreds */}
        <div className="base-ten-section">
          <div className="base-ten-label">Hundreds</div>
          <div className="base-ten-blocks-row">
            {Array.from({ length: Math.min(displayH, 9) }).map((_, i) => (
              <div className="block-hundred" key={`h-${i}`}>
                {Array.from({ length: 25 }).map((_, c) => (
                  <div className="block-hundred-cell" key={c} />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Tens */}
        <div className="base-ten-section">
          <div className="base-ten-label">Tens</div>
          <div className="base-ten-blocks-row">
            {Array.from({ length: Math.min(displayT, 9) }).map((_, i) => (
              <div className="block-ten" key={`t-${i}`} />
            ))}
          </div>
        </div>

        {/* Ones */}
        <div className="base-ten-section">
          <div className="base-ten-label">Ones</div>
          <div className="base-ten-blocks-row">
            {Array.from({ length: Math.min(displayO, 9) }).map((_, i) => (
              <div className="block-one" key={`o-${i}`} />
            ))}
          </div>
        </div>
      </div>

      <div className="base-ten-counter">
        <div className="counter-item">
          <div className="counter-value hundreds">{displayH}</div>
          <div className="counter-label">Hundreds</div>
        </div>
        <div className="counter-item">
          <div className="counter-value tens">{displayT}</div>
          <div className="counter-label">Tens</div>
        </div>
        <div className="counter-item">
          <div className="counter-value ones">{displayO}</div>
          <div className="counter-label">Ones</div>
        </div>
      </div>

      {showRegroup && carryToTens > 0 && (
        <div className="regroup-zone active">
          <div className="regroup-zone-label">
            ✨ Regrouped! {totalOnes} ones → {carryToTens} ten(s) and {regroupedOnes} one(s)
          </div>
        </div>
      )}
    </div>
  );
}
