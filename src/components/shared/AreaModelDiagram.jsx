import React from 'react';
import { getPartialProducts } from '../../utils/multiplyEngine';

/**
 * Area model diagram showing a 3-strip split of H, T, O.
 */
export default function AreaModelDiagram({ multiplicand, multiplier, showSum = false }) {
  const pp = getPartialProducts(multiplicand, multiplier);

  return (
    <div className="area-model-container">
      <div style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
        {multiplicand} = {pp.hundreds.value} + {pp.tens.value} + {pp.ones.value}
      </div>

      <div className="area-model-strips">
        <div className="area-strip hundreds">
          <div className="area-strip-header">Hundreds</div>
          <div className="area-strip-value">{pp.hundreds.value}</div>
          <div className="area-strip-calc">{pp.hundreds.value} × {multiplier}</div>
          <div className="area-strip-value" style={{ fontSize: '1.1rem', color: 'var(--block-hundreds)' }}>
            = {pp.hundreds.partial}
          </div>
        </div>

        <div className="area-strip tens">
          <div className="area-strip-header">Tens</div>
          <div className="area-strip-value">{pp.tens.value}</div>
          <div className="area-strip-calc">{pp.tens.value} × {multiplier}</div>
          <div className="area-strip-value" style={{ fontSize: '1.1rem', color: 'var(--block-tens)' }}>
            = {pp.tens.partial}
          </div>
        </div>

        <div className="area-strip ones">
          <div className="area-strip-header">Ones</div>
          <div className="area-strip-value">{pp.ones.value}</div>
          <div className="area-strip-calc">{pp.ones.value} × {multiplier}</div>
          <div className="area-strip-value" style={{ fontSize: '1.1rem', color: 'var(--block-ones)' }}>
            = {pp.ones.partial}
          </div>
        </div>
      </div>

      {showSum && (
        <div className="area-sum-bar">
          <span>{pp.hundreds.partial}</span>
          <span className="area-sum-plus">+</span>
          <span>{pp.tens.partial}</span>
          <span className="area-sum-plus">+</span>
          <span>{pp.ones.partial}</span>
          <span className="area-sum-equals">= {pp.total}</span>
        </div>
      )}

      <div style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
        × {multiplier}
      </div>
    </div>
  );
}
