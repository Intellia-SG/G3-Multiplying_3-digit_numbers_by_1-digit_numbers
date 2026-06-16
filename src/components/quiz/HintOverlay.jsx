import React from 'react';

/**
 * Hint display bar that appears inside the question card.
 */
export default function HintOverlay({ hintNumber, hintText }) {
  if (!hintText) return null;

  return (
    <div className="hint-bar" style={{ animationName: 'slideInUp', animationDuration: '0.3s' }}>
      <div className="hint-label">💡 Hint {hintNumber}</div>
      <div>{hintText}</div>
    </div>
  );
}
