import React from 'react';
import ColumnAlgorithmDiagram from '../shared/ColumnAlgorithmDiagram';

/**
 * Generic MCQ compute question — used by Q1-Q4.
 * Shows a column algorithm visual and 4 MCQ options.
 */
export default function ComputeQuestion({ question, onAnswer, disabled, selectedAnswer }) {
  return (
    <div>
      <p className="play-question-text">
        {question.objectEmoji} {question.questionText}
      </p>

      <div className="story-visual-area" style={{ marginBottom: '20px' }}>
        <ColumnAlgorithmDiagram
          multiplicand={question.multiplicand}
          multiplier={question.multiplier}
          showCarries={false}
          showResult={false}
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
