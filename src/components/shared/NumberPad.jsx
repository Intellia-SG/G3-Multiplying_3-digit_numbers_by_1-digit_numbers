import React from 'react';
import { Delete, Check } from 'lucide-react';

/**
 * Large, tap-friendly number pad for entering digits.
 */
export default function NumberPad({ onDigit, onBackspace, onSubmit, disabled = false }) {
  return (
    <div className="number-pad">
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(d => (
        <button
          key={d}
          className="number-pad-btn"
          onClick={() => onDigit(d)}
          disabled={disabled}
        >
          {d}
        </button>
      ))}
      <button className="number-pad-btn backspace" onClick={onBackspace} disabled={disabled}>
        <Delete size={20} />
      </button>
      <button className="number-pad-btn submit" onClick={onSubmit} disabled={disabled}>
        <Check size={20} />
      </button>
    </div>
  );
}
