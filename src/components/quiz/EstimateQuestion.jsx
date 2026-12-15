import React from 'react';

export default function EstimateQuestion({ question, onAnswer, disabled, selectedAnswer }) {
  const rounded = Math.round(question.multiplicand / 100) * 100;
  const estimate = rounded * question.multiplier;

  return (
    <div className="w-full flex flex-col items-center gap-3">
      <p className="font-display font-black text-white text-base sm:text-lg md:text-xl max-w-2xl text-center leading-snug mt-1">
        {question.objectEmoji} {question.questionText}
      </p>

      <div className="estimate-steps">
        <div className="estimate-step">
          <div className="estimate-step-num">1</div>
          <div className="estimate-step-text">
            Round {question.multiplicand} to nearest hundred → <strong>{rounded}</strong>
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
              {opt.toLocaleString()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
