import React from 'react';
import ComputeQuestion from './ComputeQuestion';
import TextMCQQuestion from './TextMCQQuestion';
import WordProblemQuestion from './WordProblemQuestion';
import EstimateQuestion from './EstimateQuestion';
import SpotErrorQuestion from './SpotErrorQuestion';
import PartialProductQuestion from './PartialProductQuestion';

/**
 * Polymorphic dispatcher: routes to the correct question component based on type.
 */
export default function QuestionRenderer({ question, onAnswer, disabled, selectedAnswer }) {
  const props = { question, onAnswer, disabled, selectedAnswer };

  switch (question.type) {
    case 'compute_no_regroup':
    case 'compute_ones_regroup':
    case 'compute_tens_regroup':
    case 'compute_full_regroup':
      return <ComputeQuestion {...props} />;

    case 'missing_factor':
    case 'missing_digit':
      return <TextMCQQuestion {...props} />;

    case 'word_problem_groups':
      return <WordProblemQuestion {...props} />;

    case 'estimate_then_exact':
      return <EstimateQuestion {...props} />;

    case 'spot_the_error':
      return <SpotErrorQuestion {...props} />;

    case 'partial_product_match':
      return <PartialProductQuestion {...props} />;

    default:
      return <TextMCQQuestion {...props} />;
  }
}
