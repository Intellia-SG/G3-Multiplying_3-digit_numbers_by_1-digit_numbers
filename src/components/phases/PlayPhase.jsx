import React, { useState, useMemo, useEffect, useRef } from 'react';
import '../../styles/PlayPhase.css';
import { BgSymbols } from '../ProgressMap.jsx';
import { QUESTION_BANK } from '../../data/questionBank';
import { WORLD_CONFIG } from '../../data/worldConfig';
import { shuffleArray } from '../../utils/shuffle';
import { calcXP, calcStars, calcTotalStars, canUnlockWorld } from '../../utils/scoring';
import { useAudio } from '../../utils/audio';
import { playWorldNarrations, playFeedbackNarrations } from '../../utils/narration';
import QuestionRenderer from '../quiz/QuestionRenderer';

export default function PlayPhase({ state, dispatch, onComplete }) {
  const { playSequence } = useAudio();

  const questionsByWorld = useMemo(() => {
    const byWorld = Array.from({ length: 10 }, () => []);
    QUESTION_BANK.forEach(q => {
      if (q.world >= 0 && q.world <= 9) byWorld[q.world].push(q);
    });
    const allShuffled = shuffleArray([...QUESTION_BANK]);
    return byWorld.map((wqs) => {
      if (wqs.length >= 10) return shuffleArray(wqs).slice(0, 10);
      const fill = allShuffled.filter(q => !wqs.includes(q)).slice(0, 10 - wqs.length);
      return shuffleArray([...wqs, ...fill]).slice(0, 10);
    });
  }, []);

  const [view, setView] = useState('worlds'); // 'worlds' | 'quiz'
  const [currentWorld, setCurrentWorld] = useState(0);
  const [qIndex, setQIndex] = useState(0);
  const [lives, setLives] = useState(3);
  const [streak, setStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [popupState, setPopupState] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [lastWorldBanner, setLastWorldBanner] = useState(null);

  const timerRef = useRef(null);
  const worldQuestions = questionsByWorld[currentWorld] || [];
  const currentQuestion = worldQuestions[qIndex];
  const worldConfig = WORLD_CONFIG[currentWorld];

  const totalStars = calcTotalStars(state.worldScores);
  const allWorldsCompleted = state.worldScores.every(s => s !== null && s >= 6);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  // Play country welcome narration when entering a quiz world
  useEffect(() => {
    if (view === 'quiz' && playWorldNarrations[currentWorld]) {
      return playSequence([playWorldNarrations[currentWorld]]);
    }
  }, [view, currentWorld]); // eslint-disable-line react-hooks/exhaustive-deps

  const startWorld = (worldId) => {
    if (!state.worldUnlocked[worldId]) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    setCurrentWorld(worldId);
    setQIndex(0);
    setLives(3);
    setStreak(0);
    setCorrectCount(0);
    setSelectedAnswer(null);
    setPopupState(null);
    setShowHint(false);
    setLastWorldBanner(null);
    setView('quiz');
  };

  const restartQuiz = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setQIndex(0);
    setLives(3);
    setStreak(0);
    setCorrectCount(0);
    setSelectedAnswer(null);
    setPopupState(null);
    setShowHint(false);
  };

  const finishWorld = (finalCorrectCount) => {
    const stars = calcStars(finalCorrectCount);
    const passed = canUnlockWorld(finalCorrectCount);
    dispatch({ type: 'UPDATE_WORLD_SCORE', payload: { worldId: currentWorld, score: finalCorrectCount } });
    if (passed) {
      dispatch({ type: 'EARN_STAMP', payload: currentWorld });
    }
    setLastWorldBanner({
      country: worldConfig.country,
      emoji: worldConfig.emoji,
      score: finalCorrectCount,
      stars,
      passed,
    });
    setView('worlds');
  };

  const advanceAfterPopup = (updatedLives, updatedCorrectCount) => {
    setPopupState(null);
    if (updatedLives <= 0) {
      playSequence([playFeedbackNarrations.outOfHearts]);
      return;
    }
    if (qIndex < worldQuestions.length - 1) {
      setQIndex(i => i + 1);
      setSelectedAnswer(null);
      setShowHint(false);
    } else {
      finishWorld(updatedCorrectCount);
    }
  };

  const handleAnswer = (opt) => {
    if (!currentQuestion || selectedAnswer !== null || lives <= 0 || popupState !== null) return;

    setSelectedAnswer(opt);
    const isCorrect = opt === currentQuestion.correctAnswer;

    let updatedLives = lives;
    let updatedCorrectCount = correctCount;

    if (isCorrect) {
      updatedCorrectCount = correctCount + 1;
      setCorrectCount(updatedCorrectCount);
      setStreak(s => s + 1);

      const xp = calcXP(1, showHint ? 1 : 0, state?.currentStreak || 0);
      dispatch({ type: 'ADD_XP', payload: xp });
      dispatch({ type: 'UPDATE_STREAK', payload: true });

      if (currentQuestion.regroupColumns?.length > 0 && !showHint) {
        dispatch({ type: 'RECORD_SPECIFIC_CORRECT', payload: { type: 'regroup' } });
      }
      if (currentQuestion.type === 'estimate_then_exact') {
        dispatch({ type: 'RECORD_SPECIFIC_CORRECT', payload: { type: 'estimate' } });
      }

      playSequence([playFeedbackNarrations.correct]);
      setPopupState({
        type: 'correct',
        title: 'Correct! 🎉',
        text: currentQuestion.explanation,
      });
    } else {
      updatedLives = lives - 1;
      setLives(updatedLives);
      setStreak(0);
      dispatch({ type: 'UPDATE_STREAK', payload: false });

      playSequence([playFeedbackNarrations.incorrect]);
      setPopupState({
        type: 'incorrect',
        title: 'Not quite!',
        text: `Solution: ${currentQuestion.explanation}`,
      });
    }

    timerRef.current = setTimeout(() => {
      advanceAfterPopup(updatedLives, updatedCorrectCount);
    }, 1200);
  };

  // ── 1. WORLD SELECT GRID (Matches Reference PracticeWorldSelect) ──
  if (view === 'worlds') {
    return (
      <div className="play-map-wrap select-none">
        <BgSymbols />

        <div className="play-map-card glass-card fade-in-up">
          <div className="phase-band phase-band--play mb-1" />

          <div className="w-full flex items-center justify-between flex-wrap gap-2 px-1">
            <div>
              <h2 className="text-lg sm:text-2xl font-display font-black text-emerald-300 m-0 leading-tight">
                Multiplication Game Worlds
              </h2>
              <span className="text-xs sm:text-sm font-bold text-slate-300">
                10 Themed Countries · Need 6/10 Correct to Unlock Next Country
              </span>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <div className="bg-[#10072a] border border-emerald-400/40 rounded-full px-3 sm:px-4 py-1 flex items-center gap-1.5 shadow">
                <span className="text-amber-400 text-sm sm:text-base">⭐</span>
                <span className="font-display font-black text-white text-xs sm:text-sm">
                  {totalStars} / 30
                </span>
              </div>

              {allWorldsCompleted && (
                <button
                  onClick={onComplete}
                  className="btn btn-primary btn-sm animate-bounce"
                >
                  Go to Reflect 📝
                </button>
              )}
            </div>
          </div>

          {lastWorldBanner && (
            <div className={`w-full rounded-xl px-4 py-2 text-center font-bold text-xs sm:text-sm border ${
              lastWorldBanner.passed
                ? 'bg-emerald-950/60 border-emerald-400/50 text-emerald-200'
                : 'bg-rose-950/60 border-rose-400/50 text-rose-200'
            }`}>
              {lastWorldBanner.emoji} <strong>{lastWorldBanner.country}</strong>: {lastWorldBanner.score}/10 ({lastWorldBanner.stars}★) —{' '}
              {lastWorldBanner.passed
                ? 'Passport stamped & next country unlocked!'
                : 'Score 6/10 or higher to unlock the next country.'}
            </div>
          )}

          {/* 10 Worlds Grid (Compact Single-Viewport Fit) */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-3 w-full my-auto">
            {WORLD_CONFIG.map((w, idx) => {
              const isUnlocked = state.worldUnlocked[idx];
              const score = state.worldScores[idx];
              const stars = score !== null ? calcStars(score) : 0;

              return (
                <div
                  key={w.id}
                  onClick={() => isUnlocked && startWorld(idx)}
                  className={`p-2.5 sm:p-3 rounded-2xl border-2 flex flex-col items-center justify-between text-center transition-all duration-200 min-h-[105px] sm:min-h-[120px] ${
                    isUnlocked
                      ? 'bg-[#14082c]/95 border-emerald-400/40 hover:border-emerald-300 hover:scale-[1.03] cursor-pointer shadow-lg'
                      : 'bg-[#100724]/40 border-white/10 opacity-50 cursor-not-allowed'
                  }`}
                >
                  <div className="w-full flex items-center justify-between text-xs font-black text-slate-300">
                    <span className="bg-white/10 px-1.5 py-0.5 rounded">W{idx + 1}</span>
                    <span className="text-emerald-300 font-mono text-[11px]">
                      {score !== null ? `${score}/10` : w.character}
                    </span>
                  </div>

                  <span className="text-3xl sm:text-4xl my-0.5 drop-shadow">
                    {isUnlocked ? w.emoji : '🔒'}
                  </span>

                  <span className="font-display font-black text-white text-xs sm:text-sm leading-tight line-clamp-1">
                    {w.country}
                  </span>

                  <div className="mt-0.5">
                    {isUnlocked ? (
                      stars > 0 ? (
                        <span className="text-amber-400 text-xs sm:text-sm font-black tracking-wider">
                          {'★'.repeat(stars)}{'☆'.repeat(3 - stars)}
                        </span>
                      ) : (
                        <span className="text-emerald-400 text-xs font-black">Play →</span>
                      )
                    ) : (
                      <span className="text-slate-400 text-[10px] font-bold">Locked</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ── 2. PRACTICE QUIZ VIEW (Matches Reference PracticeQuiz with Hearts & 1s Popup) ──
  if (!currentQuestion) return null;
  const isGameOver = lives <= 0;
  const progressPercent = Math.round(((qIndex + 1) / worldQuestions.length) * 100);

  return (
    <div className="play-wrap select-none">
      <BgSymbols />

      {/* Center Animated Pop-up Overlay (Emerald / Rose matching Reference) */}
      {popupState && !isGameOver && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 fade-in-up"
          onClick={() => {
            if (timerRef.current) clearTimeout(timerRef.current);
            advanceAfterPopup(lives, correctCount);
          }}
        >
          <div className={`w-80 sm:w-96 rounded-2xl p-5 shadow-2xl flex flex-col items-center text-center border-2 border-white/20 scale-105 transition-all ${
            popupState.type === 'correct'
              ? 'bg-gradient-to-b from-emerald-600 to-green-800 text-white shadow-[0_0_40px_rgba(52,211,153,0.5)]'
              : 'bg-gradient-to-b from-rose-600 to-red-800 text-white shadow-[0_0_40px_rgba(244,63,94,0.5)]'
          }`}>
            <span className="text-5xl mb-2 drop-shadow animate-bounce">
              {popupState.type === 'correct' ? '🎉' : '🥺'}
            </span>
            <h3 className="font-display font-black text-2xl text-white mb-1">
              {popupState.title}
            </h3>
            <p className="font-bold text-sm text-slate-100 leading-relaxed">
              {popupState.text}
            </p>
          </div>
        </div>
      )}

      <div className="w-full max-w-3xl flex flex-col items-center fade-in-up">
        {/* Top HUD Compact Bar */}
        <div className="play-top-bar">
          <div className="play-topic-compact">
            <button
              onClick={() => {
                if (timerRef.current) clearTimeout(timerRef.current);
                setView('worlds');
              }}
              className="topic-mini-btn"
            >
              ← Worlds
            </button>
            <span className="topic-name">
              <span>{worldConfig.emoji}</span> {worldConfig.country}
            </span>
          </div>

          <div className="play-hud-compact">
            <div className="hud-pill-mini">
              ⭐ {correctCount * 10}
            </div>
            <div className="flex items-center gap-1" aria-label={`${lives} hearts remaining`}>
              {[1, 2, 3].map(h => (
                <span key={h} className="text-base sm:text-lg">
                  {h <= lives ? '❤️' : '🖤'}
                </span>
              ))}
            </div>
            <div className="hud-pill-mini">
              🔥 {streak}x
            </div>
            <div className="hud-pill-mini q-num">
              Q {qIndex + 1}/{worldQuestions.length}
            </div>
          </div>
        </div>

        {/* Progress Line */}
        <div className="play-progress-line">
          <div className="play-progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>

        {/* Game Over Screen */}
        {isGameOver ? (
          <div className="w-full glass-card p-6 flex flex-col items-center justify-center text-center gap-3 fade-in-up my-auto">
            <span className="text-5xl drop-shadow">🥺</span>
            <h3 className="font-display font-black text-rose-400 text-2xl">Out of Hearts!</h3>
            <p className="font-bold text-slate-200 text-sm max-w-md leading-relaxed">
              Orbit says: "No worries! Let's practice some more. Try again to master {worldConfig.country}!"
            </p>
            <div className="flex items-center gap-3 mt-1">
              <button onClick={restartQuiz} className="btn btn-primary btn-sm">
                🔁 Retry World
              </button>
              <button onClick={() => setView('worlds')} className="btn btn-outline btn-sm">
                🚪 Quit World
              </button>
            </div>
          </div>
        ) : (
          /* Main Question Card */
          <div className="w-full glass-card p-4 sm:p-5 flex flex-col items-center gap-2.5 relative mt-2">
            <div className="bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 font-display font-black text-xs px-4 py-1 rounded-full shadow absolute -top-3 uppercase tracking-wider">
              ✦ {worldConfig.business}
            </div>

            <QuestionRenderer
              question={currentQuestion}
              onAnswer={handleAnswer}
              disabled={selectedAnswer !== null || popupState !== null}
              selectedAnswer={selectedAnswer}
            />

            <div className="w-full flex flex-col items-center gap-1.5 mt-1">
              {!showHint ? (
                <button
                  type="button"
                  onClick={() => setShowHint(true)}
                  disabled={selectedAnswer !== null}
                  className="text-xs font-display font-bold text-amber-300 hover:text-amber-200 opacity-85"
                >
                  💡 Need a hint?
                </button>
              ) : (
                <div className="hint-bar">
                  <div className="hint-label">💡 Hint</div>
                  <div>{currentQuestion.hint1}</div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
