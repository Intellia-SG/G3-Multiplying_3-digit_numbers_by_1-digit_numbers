import React from 'react';
import AreaModelDiagram from '../shared/AreaModelDiagram';

/**
 * Partial Product Match question (Q10).
 * Shows area model and asks for the total from partial products.
 */
export default function PartialProductQuestion({ question, onAnswer, disabled, selectedAnswer }) {
  return (
    <div>
      <p className="play-question-text">
        {question.objectEmoji} {question.questionText}
      </p>

      <div className="story-visual-area" style={{ marginBottom: '20px' }}>
        <AreaModelDiagram
          multiplicand={question.multiplicand}
          multiplier={question.multiplier}
          showSum={true}
        />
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
              {opt.toLocaleString()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
