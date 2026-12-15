import React from 'react';

/**
 * Renders base-ten blocks for a 3-digit number multiplied by `copies`.
 * Accurately renders ALL blocks (including 10+ blocks before regrouping)
 * and clearly displays thousands when regrouped hundreds >= 10.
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
  const newHundreds = totalHundreds + carryToHundreds;
  const regroupedHundreds = newHundreds % 10;
  const carryToThousands = Math.floor(newHundreds / 10);

  const displayTh = showRegroup ? carryToThousands : 0;
  const displayH = showRegroup ? (carryToThousands > 0 ? regroupedHundreds : newHundreds) : totalHundreds;
  const displayT = showRegroup ? regroupedTens : totalTens;
  const displayO = showRegroup ? regroupedOnes : totalOnes;

  const regroupMessages = [];
  if (carryToTens > 0) {
    regroupMessages.push(`${totalOnes} ones → ${carryToTens} ten${carryToTens > 1 ? 's' : ''} + ${regroupedOnes} one${regroupedOnes !== 1 ? 's' : ''}`);
  }
  if (carryToHundreds > 0) {
    regroupMessages.push(`${newTens} tens → ${carryToHundreds} hundred${carryToHundreds > 1 ? 's' : ''} + ${regroupedTens} ten${regroupedTens !== 1 ? 's' : ''}`);
  }
  if (carryToThousands > 0) {
    regroupMessages.push(`${newHundreds} hundreds → ${carryToThousands} thousand${carryToThousands > 1 ? 's' : ''} + ${regroupedHundreds} hundred${regroupedHundreds !== 1 ? 's' : ''}`);
  }

  return (
    <div className="base-ten-container">
      <div className="base-ten-group">
        {/* Thousands (only shown when regrouping creates >= 1000) */}
        {displayTh > 0 && (
          <div className="base-ten-section">
            <div className="base-ten-label">Thousands ({displayTh})</div>
            <div className="base-ten-blocks-row" style={{ maxWidth: '160px' }}>
              {Array.from({ length: displayTh }).map((_, i) => (
                <div className="block-thousand" key={`th-${i}`} title="1,000 cube">
                  1000
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Hundreds */}
        <div className="base-ten-section">
          <div className="base-ten-label">Hundreds ({displayH})</div>
          <div className="base-ten-blocks-row" style={{ maxWidth: '240px' }}>
            {displayH === 0 ? (
              <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>0</span>
            ) : (
              Array.from({ length: displayH }).map((_, i) => (
                <div
                  className={`block-hundred ${!showRegroup && totalHundreds >= 10 && i < Math.floor(totalHundreds / 10) * 10 ? 'regroup-highlight' : ''}`}
                  key={`h-${i}`}
                >
                  {Array.from({ length: 25 }).map((_, c) => (
                    <div className="block-hundred-cell" key={c} />
                  ))}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Tens */}
        <div className="base-ten-section">
          <div className="base-ten-label">Tens ({displayT})</div>
          <div className="base-ten-blocks-row" style={{ maxWidth: '200px' }}>
            {displayT === 0 ? (
              <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>0</span>
            ) : (
              Array.from({ length: displayT }).map((_, i) => (
                <div
                  className={`block-ten ${!showRegroup && totalTens >= 10 && i < Math.floor(totalTens / 10) * 10 ? 'regroup-highlight' : ''}`}
                  key={`t-${i}`}
                />
              ))
            )}
          </div>
        </div>

        {/* Ones */}
        <div className="base-ten-section">
          <div className="base-ten-label">Ones ({displayO})</div>
          <div className="base-ten-blocks-row" style={{ maxWidth: '180px' }}>
            {displayO === 0 ? (
              <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>0</span>
            ) : (
              Array.from({ length: displayO }).map((_, i) => (
                <div
                  className={`block-one ${!showRegroup && totalOnes >= 10 && i < Math.floor(totalOnes / 10) * 10 ? 'regroup-highlight' : ''}`}
                  key={`o-${i}`}
                />
              ))
            )}
          </div>
        </div>
      </div>

      <div className="base-ten-counter">
        {displayTh > 0 && (
          <div className="counter-item">
            <div className="counter-value thousands">{displayTh}</div>
            <div className="counter-label">Thousands</div>
          </div>
        )}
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

      {showRegroup && regroupMessages.length > 0 && (
        <div className="regroup-zone active">
          <div className="regroup-zone-label">
            ✨ Regrouped! {regroupMessages.join('  •  ')}
          </div>
        </div>
      )}
    </div>
  );
}
