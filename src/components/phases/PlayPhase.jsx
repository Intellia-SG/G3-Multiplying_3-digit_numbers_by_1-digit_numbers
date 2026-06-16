import React, { useState, useMemo, useCallback } from 'react';
import { QUESTION_BANK } from '../../data/questionBank';
import { WORLD_CONFIG } from '../../data/worldConfig';
import { shuffleArray } from '../../utils/shuffle';
import { calcXP, calcStars, canUnlockWorld } from '../../utils/scoring';
import QuestionRenderer from '../quiz/QuestionRenderer';
import HintOverlay from '../quiz/HintOverlay';
import FeedbackOverlay from '../shared/FeedbackOverlay';

export default function PlayPhase({ state, dispatch, onComplete }) {
  // Shuffle questions once per session by world
  const questionsByWorld = useMemo(() => {
    const byWorld = Array.from({ length: 10 }, () => []);
    QUESTION_BANK.forEach(q => {
      if (q.world >= 0 && q.world <= 9) byWorld[q.world].push(q);
    });
    // Spread remaining questions across worlds to ensure 10 per world
    const allShuffled = shuffleArray([...QUESTION_BANK]);
    return byWorld.map((wqs, wi) => {
      if (wqs.length >= 10) return shuffleArray(wqs).slice(0, 10);
      // Fill from shuffled bank
      const fill = allShuffled.filter(q => !wqs.includes(q)).slice(0, 10 - wqs.length);
      return shuffleArray([...wqs, ...fill]).slice(0, 10);
    });
  }, []);

  const [currentWorld, setCurrentWorld] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [worldCorrect, setWorldCorrect] = useState(0);
  const [showWorldSummary, setShowWorldSummary] = useState(false);

  const worldQuestions = questionsByWorld[currentWorld] || [];
  const currentQuestion = worldQuestions[questionIndex];
  const worldConfig = WORLD_CONFIG[currentWorld];

  const currentHint = attempts === 1 ? currentQuestion?.hint1 :
    attempts >= 2 ? currentQuestion?.hint2 : null;

  const handleAnswer = useCallback((answer) => {
    setSelectedAnswer(answer);
    const correct = answer === currentQuestion.correctAnswer;
    setIsCorrect(correct);

    if (correct) {
      const xp = calcXP(attempts + 1, attempts > 0 ? 1 : 0, state?.currentStreak || 0);
      dispatch({ type: 'ADD_XP', payload: xp });
      dispatch({ type: 'UPDATE_STREAK', payload: true });
      setWorldCorrect(c => c + 1);

      // Track specific question types for badges
      if (currentQuestion.regroupColumns?.length > 0 && attempts === 0) {
        dispatch({ type: 'RECORD_SPECIFIC_CORRECT', payload: { type: 'regroup' } });
      }
      if (currentQuestion.type === 'estimate_then_exact') {
        dispatch({ type: 'RECORD_SPECIFIC_CORRECT', payload: { type: 'estimate' } });
      }

      setTimeout(() => setShowFeedback(true), 500);
    } else {
      setAttempts(a => a + 1);
      dispatch({ type: 'UPDATE_STREAK', payload: false });

      if (attempts >= 2) {
        // Show explanation after 3 fails
        setTimeout(() => setShowFeedback(true), 500);
      } else {
        setTimeout(() => setSelectedAnswer(null), 800);
      }
    }
  }, [currentQuestion, attempts, state, dispatch]);

  const handleContinue = () => {
    setShowFeedback(false);
    setSelectedAnswer(null);
    setAttempts(0);

    if (questionIndex < worldQuestions.length - 1) {
      setQuestionIndex(qi => qi + 1);
    } else {
      // World finished
      dispatch({ type: 'UPDATE_WORLD_SCORE', payload: { worldId: currentWorld, score: worldCorrect + (isCorrect ? 0 : 0) } });
      if (canUnlockWorld(worldCorrect)) {
        dispatch({ type: 'EARN_STAMP', payload: currentWorld });
      }
      setShowWorldSummary(true);
    }
  };

  const handleNextWorld = () => {
    if (currentWorld < 9 && state.worldUnlocked[currentWorld + 1]) {
      setCurrentWorld(cw => cw + 1);
      setQuestionIndex(0);
      setWorldCorrect(0);
      setShowWorldSummary(false);
    } else {
      onComplete();
    }
  };

  if (showWorldSummary) {
    const stars = calcStars(worldCorrect);
    const passed = canUnlockWorld(worldCorrect);
    return (
      <div className="play-phase">
        <div className="play-question-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '8px' }}>{worldConfig.emoji}</div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--gold)', marginBottom: '12px' }}>
            {worldConfig.country} Complete!
          </h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>
            {worldConfig.character}'s {worldConfig.business}
          </p>

          <div style={{ fontSize: '1.2rem', marginBottom: '12px' }}>
            Score: <strong>{worldCorrect}/10</strong>
          </div>

          <div style={{ fontSize: '2rem', marginBottom: '16px' }}>
            {Array.from({ length: 3 }).map((_, i) => (
              <span key={i} style={{ color: i < stars ? 'var(--gold)' : 'rgba(255,255,255,0.2)' }}>⭐</span>
            ))}
          </div>

          {passed ? (
            <>
              <div style={{ color: 'var(--green-light)', fontWeight: 700, marginBottom: '16px' }}>
                🎉 Passport stamped! Next country unlocked!
              </div>
              {currentWorld < 9 ? (
                <button className="btn btn-primary" onClick={handleNextWorld}>
                  Next Country →
                </button>
              ) : (
                <button className="btn btn-primary" onClick={onComplete}>
                  Finish World Tour! 🌍
                </button>
              )}
            </>
          ) : (
            <>
              <div style={{ color: 'var(--red-light)', marginBottom: '16px' }}>
                You need at least 6/10 to unlock the next country. Try again!
              </div>
              <button className="btn btn-secondary" onClick={() => {
                setQuestionIndex(0);
                setWorldCorrect(0);
                setShowWorldSummary(false);
              }}>
                Retry {worldConfig.country}
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  if (!currentQuestion) return null;

  return (
    <div className="play-phase">
      {/* World Map Scroll */}
      <div className="world-map">
        {WORLD_CONFIG.map((w, i) => (
          <div
            key={i}
            className={`world-card ${i === currentWorld ? 'active' : ''} ${state.worldScores[i] !== null ? 'completed' : ''} ${!state.worldUnlocked[i] ? 'locked' : ''}`}
            onClick={() => {
              if (state.worldUnlocked[i] && i !== currentWorld) {
                setCurrentWorld(i);
                setQuestionIndex(0);
                setWorldCorrect(0);
                setAttempts(0);
                setSelectedAnswer(null);
              }
            }}
          >
            {state.worldUnlocked[i] ? (
              <>
                <div className="world-card-flag">{w.emoji}</div>
                <div className="world-card-name">{w.country}</div>
                <div className="world-card-stars">
                  {[0, 1, 2].map(s => (
                    <span key={s} className={`world-card-star ${state.worldScores[i] !== null && s < calcStars(state.worldScores[i]) ? 'earned' : ''}`}>⭐</span>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="world-card-lock">🔒</div>
                <div className="world-card-name">{w.country}</div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Stats bar */}
      <div className="stats-bar">
        <div className="stat-item">
          <span className="stat-icon">⭐</span>
          <span className="stat-value">{state.xp} XP</span>
        </div>
        <div className="stat-item">
          <span className="stat-icon">🔥</span>
          <span className="stat-value">{state.currentStreak}</span>
        </div>
        <div className="stat-item">
          <span className="stat-icon">📍</span>
          <span>{questionIndex + 1}/{worldQuestions.length}</span>
        </div>
      </div>

      {/* Question card */}
      <div className="play-question-card">
        <div className="play-header">
          <div className="play-world-label">
            {worldConfig.emoji} {worldConfig.country} — {worldConfig.character}
          </div>
          <div className="play-progress-text">
            Question {questionIndex + 1} of {worldQuestions.length}
          </div>
        </div>

        <QuestionRenderer
          question={currentQuestion}
          onAnswer={handleAnswer}
          disabled={showFeedback || (isCorrect && selectedAnswer !== null)}
          selectedAnswer={selectedAnswer}
        />

        {currentHint && !isCorrect && (
          <HintOverlay hintNumber={attempts} hintText={currentHint} />
        )}
      </div>

      {showFeedback && (
        <FeedbackOverlay
          isCorrect={isCorrect}
          xpEarned={isCorrect ? calcXP(attempts + 1, attempts > 0 ? 1 : 0, state.currentStreak) : 0}
          message={isCorrect ? 'Great multiplication!' : "Let's see the correct answer."}
          hint={!isCorrect && attempts < 3 ? currentHint : null}
          explanation={!isCorrect || attempts > 0 ? currentQuestion.explanation : null}
          onContinue={handleContinue}
        />
      )}
    </div>
  );
}
