import React from 'react';

/**
 * Estimate then Exact question (Q8).
 * Shows the estimation step, then asks for exact product.
 */
export default function EstimateQuestion({ question, onAnswer, disabled, selectedAnswer }) {
  const rounded = Math.round(question.multiplicand / 100) * 100;
  const estimate = rounded * question.multiplier;

  return (
    <div>
      <p className="play-question-text">
        {question.objectEmoji} {question.questionText}
      </p>

      <div className="estimate-steps">
        <div className="estimate-step">
          <div className="estimate-step-num">1</div>
          <div className="estimate-step-text">
            Round {question.multiplicand} to the nearest hundred → <strong>{rounded}</strong>
          </div>
        </div>
        <div className="estimate-step">
          <div className="estimate-step-num">2</div>
          <div className="estimate-step-text">
            Estimate: {rounded} × {question.multiplier} = <strong>{estimate.toLocaleString()}</strong>
          </div>
        </div>
        <div className="estimate-step">
          <div className="estimate-step-num">3</div>
          <div className="estimate-step-text">
            Now find the <strong>exact</strong> product:
          </div>
        </div>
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
