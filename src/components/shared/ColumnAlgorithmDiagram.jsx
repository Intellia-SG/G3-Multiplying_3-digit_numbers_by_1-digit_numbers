import React from 'react';
import { multiplyWithTrace } from '../../utils/multiplyEngine';

/**
 * Column Algorithm visual for standard vertical multiplication.
 */
export default function ColumnAlgorithmDiagram({ multiplicand, multiplier, showCarries = false, showResult = false, activeColumn = null }) {
  const trace = multiplyWithTrace(multiplicand, multiplier);
  const product = trace.product;

  const mDigits = String(multiplicand).padStart(3, ' ').split('');
  const pDigits = showResult ? String(product).padStart(4, ' ').split('') : ['_', '_', '_', '_'];

  return (
    <div className="column-algo-container">
      <div className="column-algo-grid">
        {/* Carry row */}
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

        {/* Multiplicand row */}
        <div className="column-algo-cell" />
        <div className="column-algo-cell" />
        <div className={`column-algo-cell ${activeColumn === 'hundreds' ? 'active' : ''}`}>{mDigits[0]}</div>
        <div className={`column-algo-cell ${activeColumn === 'tens' ? 'active' : ''}`}>{mDigits[1]}</div>
        <div className={`column-algo-cell ${activeColumn === 'ones' ? 'active' : ''}`}>{mDigits[2]}</div>

        {/* Multiplier row */}
        <div className="column-algo-cell column-algo-operator">×</div>
        <div className="column-algo-cell" />
        <div className="column-algo-cell" />
        <div className="column-algo-cell" />
        <div className="column-algo-cell">{multiplier}</div>

        {/* Line */}
        <div className="column-algo-line" />

        {/* Product row */}
        {pDigits.map((d, i) => (
          <div key={i} className={`column-algo-cell ${showResult ? 'filled' : 'input-cell'}`}>
            {d === ' ' ? '' : d}
          </div>
        ))}
        <div className="column-algo-cell" />
      </div>
    </div>
  );
}
