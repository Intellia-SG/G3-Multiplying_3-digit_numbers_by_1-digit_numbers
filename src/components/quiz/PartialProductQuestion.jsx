import React from 'react';
import AreaModelDiagram from '../shared/AreaModelDiagram';

export default function PartialProductQuestion({ question, onAnswer, disabled, selectedAnswer }) {
  return (
    <div className="w-full flex flex-col items-center gap-3">
      <p className="font-display font-black text-white text-base sm:text-lg md:text-xl max-w-2xl text-center leading-snug mt-1">
        {question.objectEmoji} {question.questionText}
      </p>

      <div className="glass-panel w-full flex justify-center">
        <AreaModelDiagram
          multiplicand={question.multiplicand}
          multiplier={question.multiplier}
          showSum={false}
        />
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
