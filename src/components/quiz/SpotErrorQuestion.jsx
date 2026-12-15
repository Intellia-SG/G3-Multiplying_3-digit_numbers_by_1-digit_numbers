import React from 'react';

export default function SpotErrorQuestion({ question, onAnswer, disabled, selectedAnswer }) {
  const showWrongHighlight = disabled && !question.isCorrectSolution;

  return (
    <div className="w-full flex flex-col items-center gap-3">
      <p className="font-display font-black text-white text-base sm:text-lg md:text-xl max-w-2xl text-center leading-snug mt-1">
        {question.objectEmoji || '🔍'} {question.questionText}
      </p>

      <div className="worked-solution w-full max-w-md">
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
          {question.characterName}'s work:
        </div>
        <div>
          {question.multiplicand} × {question.multiplier} ={' '}
          <span className={showWrongHighlight ? 'wrong-digit' : ''}>
            {question.shownSolution.toLocaleString()}
          </span>
        </div>
        {disabled && !question.isCorrectSolution && (
          <div style={{ fontSize: '0.85rem', color: '#86efac', marginTop: '6px' }}>
            Correct answer: {question.product.toLocaleString()}
          </div>
        )}
      </div>

      <div className="options-grid mt-1">
        {question.options.map((opt, i) => {
          const isSelected = selectedAnswer === opt;
          const isCorrect = opt === question.correctAnswer;
          let cls = 'option-btn';
          if (disabled && isCorrect) cls += ' correct';
          else if (disabled && isSelected && !isCorrect) cls += ' wrong';
          else if (isSelected) cls += ' selected';
          else if (disabled) cls += ' disabled';

          return (
            <button key={i} className={cls} onClick={() => onAnswer(opt)} disabled={disabled}>
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}
