import React from 'react';

/**
 * MCQ question with text-only display (no visual diagram).
 * Used for Missing Factor (Q5), Missing Digit (Q6).
 */
export default function TextMCQQuestion({ question, onAnswer, disabled, selectedAnswer }) {
  return (
    <div>
      <p className="play-question-text">
        {question.objectEmoji || '🔢'} {question.questionText}
      </p>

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
              {typeof opt === 'number' ? opt.toLocaleString() : opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}
