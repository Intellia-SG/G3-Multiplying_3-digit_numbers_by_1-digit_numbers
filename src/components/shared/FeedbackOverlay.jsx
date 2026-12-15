import React from 'react';

/**
 * Full-screen feedback overlay for correct/incorrect answers.
 */
export default function FeedbackOverlay({
  isCorrect,
  xpEarned,
  message,
  hint,
  explanation,
  buttonText,
  onContinue,
}) {
  return (
    <div className="feedback-overlay" onClick={onContinue}>
      <div
        className={`feedback-card ${isCorrect ? 'correct' : 'incorrect'}`}
        onClick={e => e.stopPropagation()}
      >
        <div className="feedback-icon">
          {isCorrect ? '🎉' : '💡'}
        </div>

        <div className={`feedback-title ${isCorrect ? 'correct' : 'incorrect'}`}>
          {isCorrect ? 'Correct!' : 'Not quite!'}
        </div>

        {message && <div className="feedback-message">{message}</div>}

        {isCorrect && xpEarned > 0 && (
          <div className="feedback-xp">
            +{xpEarned} XP ⭐
          </div>
        )}

        {hint && (
          <div className="feedback-hint">
            <div className="hint-label">💡 Hint</div>
            {hint}
          </div>
        )}

        {explanation && (
          <div className="feedback-explanation">
            <div className="hint-label">📖 Explanation</div>
            {explanation}
          </div>
        )}

        <button
          className={`btn ${isCorrect ? 'btn-green' : 'btn-secondary'}`}
          onClick={onContinue}
          style={{ marginTop: '16px', width: '100%' }}
        >
          {buttonText || 'Continue →'}
        </button>
      </div>
    </div>
  );
}
