import React from 'react';
import { multiplyWithTrace } from '../../utils/multiplyEngine';

/**
 * Column Algorithm visual for standard vertical multiplication.
 * 5-column grid: [Operator/Spacer] [Thousands] [Hundreds] [Tens] [Ones]
 */
export default function ColumnAlgorithmDiagram({
  multiplicand,
  multiplier,
  showCarries = false,
  showResult = false,
  activeColumn = null,
}) {
  const trace = multiplyWithTrace(multiplicand, multiplier);
  const product = trace.product;

  const mDigits = String(multiplicand).padStart(3, ' ').split('');
  const pDigits = showResult ? String(product).padStart(4, ' ').split('') : ['?', '?', '?', '?'];

  return (
    <div className="column-algo-container">
      <div className="column-algo-grid">
        {/* Carry row: [op spacer] [thousands carry] [hundreds carry] [tens carry] [ones spacer] */}
        <div className="column-algo-cell" />
        {showCarries && trace.carries.thousands ? (
          <div className="column-algo-cell carry-box animated">{trace.carries.thousands}</div>
        ) : <div className="column-algo-cell" />}
        {showCarries && trace.carries.hundreds ? (
          <div className="column-algo-cell carry-box animated">{trace.carries.hundreds}</div>
        ) : <div className="column-algo-cell" />}
        {showCarries && trace.carries.tens ? (
          <div className="column-algo-cell carry-box animated">{trace.carries.tens}</div>
        ) : <div className="column-algo-cell" />}
        <div className="column-algo-cell" />

        {/* Multiplicand row: [op spacer] [thousands spacer] [H] [T] [O] */}
        <div className="column-algo-cell" />
        <div className="column-algo-cell" />
        <div className={`column-algo-cell ${activeColumn === 'hundreds' ? 'active' : ''}`}>{mDigits[0]}</div>
        <div className={`column-algo-cell ${activeColumn === 'tens' ? 'active' : ''}`}>{mDigits[1]}</div>
        <div className={`column-algo-cell ${activeColumn === 'ones' ? 'active' : ''}`}>{mDigits[2]}</div>

        {/* Multiplier row: [×] [spacer] [spacer] [spacer] [multiplier] */}
        <div className="column-algo-cell column-algo-operator">×</div>
        <div className="column-algo-cell" />
        <div className="column-algo-cell" />
        <div className="column-algo-cell" />
        <div className="column-algo-cell">{multiplier}</div>

        {/* Divider line */}
        <div className="column-algo-line" />

        {/* Product row: [op spacer] [Th] [H] [T] [O] */}
        <div className="column-algo-cell" />
        {pDigits.map((d, i) => {
          // Only show thousands cell box if product >= 1000 or not showing result yet
          const isThousandsBlank = i === 0 && showResult && d === ' ';
          if (isThousandsBlank) {
            return <div key={i} className="column-algo-cell" />;
          }
          return (
            <div key={i} className={`column-algo-cell ${showResult ? 'filled' : 'input-cell'}`}>
              {d === ' ' ? '' : d}
            </div>
          );
        })}
      </div>
    </div>
  );
}
