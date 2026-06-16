import React from 'react';

/**
 * Spot the Error question (Q9).
 * Shows a "worked solution" and asks which column (if any) has a mistake.
 */
export default function SpotErrorQuestion({ question, onAnswer, disabled, selectedAnswer }) {
  return (
    <div>
      <p className="play-question-text">
        {question.objectEmoji || '🔍'} {question.questionText}
      </p>

      <div className="worked-solution">
        <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
          {question.characterName}'s work:
        </div>
        <div>
          {question.multiplicand} × {question.multiplier} = {' '}
          <span className={question.isCorrectSolution ? '' : 'wrong-digit'}>
            {question.shownSolution.toLocaleString()}
          </span>
        </div>
        {!question.isCorrectSolution && (
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            (Correct answer: {question.product.toLocaleString()})
          </div>
        )}
      </div>

      <div className="play-options">
        {question.options.map((opt, i) => {
          const isSelected = selectedAnswer === opt;
          const isCorrect = opt === question.correctAnswer;
          let className = 'play-option-btn';
          if (disabled && isCorrect) className += ' correct';
          else if (disabled && isSelected && !isCorrect) className += ' incorrect';
          else if (isSelected) className += ' selected';

          return (
            <button
              key={i}
              className={className}
              onClick={() => onAnswer(opt)}
              disabled={disabled}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}
