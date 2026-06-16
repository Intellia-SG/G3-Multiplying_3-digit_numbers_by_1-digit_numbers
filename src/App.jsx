import React, { useReducer, useEffect, useCallback, useState } from 'react';
import ProgressMap from './components/ProgressMap';
import IntroScreen from './components/IntroScreen';
import WonderPhase from './components/phases/WonderPhase';
import StoryPhase from './components/phases/StoryPhase';
import SimulatePhase from './components/phases/SimulatePhase';
import PlayPhase from './components/phases/PlayPhase';
import ReflectPhase from './components/phases/ReflectPhase';
import { checkBadges, BADGES } from './utils/badgeEngine';

const PHASES = ['intro', 'wonder', 'story', 'simulate', 'play', 'reflect'];

const initialState = {
  currentPhase: 'intro',
  phaseComplete: {
    wonder: false,
    story: false,
    simulate: false,
    play: false,
    reflect: false,
  },
  simStationsComplete: [false, false, false],
  worldScores: Array(10).fill(null), // 0-10 or null
  worldUnlocked: [true, ...Array(9).fill(false)],
  currentStreak: 0,
  maxStreak: 0,
  xp: 0,
  badges: [],
  passportStamps: Array(10).fill(false),
  regroupCorrectNoHint: 0,
  estimationCorrect: 0,
};

const ACTIONS = {
  SET_PHASE: 'SET_PHASE',
  COMPLETE_PHASE: 'COMPLETE_PHASE',
  COMPLETE_SIM_STATION: 'COMPLETE_SIM_STATION',
  UPDATE_WORLD_SCORE: 'UPDATE_WORLD_SCORE',
  ADD_XP: 'ADD_XP',
  UPDATE_STREAK: 'UPDATE_STREAK',
  UNLOCK_BADGES: 'UNLOCK_BADGES',
  EARN_STAMP: 'EARN_STAMP',
  RECORD_SPECIFIC_CORRECT: 'RECORD_SPECIFIC_CORRECT', // For tracking estimation/regrouping
  LOAD_STATE: 'LOAD_STATE',
  RESET: 'RESET'
};

function appReducer(state, action) {
  let newState = state;
  switch (action.type) {
    case ACTIONS.SET_PHASE:
      newState = { ...state, currentPhase: action.payload };
      break;
    case ACTIONS.COMPLETE_PHASE: {
      const { phase, nextPhase } = action.payload;
      newState = {
        ...state,
        phaseComplete: { ...state.phaseComplete, [phase]: true },
        currentPhase: nextPhase || state.currentPhase
      };
      break;
    }
    case ACTIONS.COMPLETE_SIM_STATION: {
      const newSims = [...state.simStationsComplete];
      newSims[action.payload] = true;
      newState = { ...state, simStationsComplete: newSims };
      break;
    }
    case ACTIONS.UPDATE_WORLD_SCORE: {
      const { worldId, score } = action.payload;
      const newScores = [...state.worldScores];
      // Keep highest score
      newScores[worldId] = Math.max(score, newScores[worldId] || 0);
      
      const newUnlocked = [...state.worldUnlocked];
      if (score >= 6 && worldId < 9) {
        newUnlocked[worldId + 1] = true;
      }
      newState = { ...state, worldScores: newScores, worldUnlocked: newUnlocked };
      break;
    }
    case ACTIONS.ADD_XP:
      newState = { ...state, xp: state.xp + action.payload };
      break;
    case ACTIONS.UPDATE_STREAK: {
      const newStreak = action.payload ? state.currentStreak + 1 : 0;
      newState = { 
        ...state, 
        currentStreak: newStreak,
        maxStreak: Math.max(state.maxStreak, newStreak)
      };
      break;
    }
    case ACTIONS.UNLOCK_BADGES:
      newState = { ...state, badges: [...state.badges, ...action.payload] };
      break;
    case ACTIONS.EARN_STAMP: {
      const newStamps = [...state.passportStamps];
      newStamps[action.payload] = true;
      newState = { ...state, passportStamps: newStamps };
      break;
    }
    case ACTIONS.RECORD_SPECIFIC_CORRECT: {
      const { type } = action.payload;
      if (type === 'regroup') {
        newState = { ...state, regroupCorrectNoHint: state.regroupCorrectNoHint + 1 };
      } else if (type === 'estimate') {
        newState = { ...state, estimationCorrect: state.estimationCorrect + 1 };
      }
      break;
    }
    case ACTIONS.LOAD_STATE:
      newState = { ...initialState, ...action.payload };
      break;
    case ACTIONS.RESET:
      return initialState;
    default:
      return state;
  }

  // Auto-check badges after every state update (except LOAD/RESET)
  if (action.type !== ACTIONS.LOAD_STATE && action.type !== ACTIONS.RESET) {
    const newBadges = checkBadges(newState);
    if (newBadges.length > 0) {
      newState = { ...newState, badges: [...newState.badges, ...newBadges] };
      // Dispatch event to show toast
      setTimeout(() => window.dispatchEvent(new CustomEvent('BADGE_UNLOCKED', { detail: newBadges })), 0);
    }
  }

  return newState;
}

export default function App() {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const [badgeToast, setBadgeToast] = useState(null);

  // Load state from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('intellia_grade3_mult3x1_state');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        dispatch({ type: ACTIONS.LOAD_STATE, payload: parsed });
      } catch (e) {
        console.error("Failed to load session", e);
      }
    }
  }, []);

  // Save state to localStorage on every change
  useEffect(() => {
    localStorage.setItem('intellia_grade3_mult3x1_state', JSON.stringify(state));
  }, [state]);

  // Badge toast listener
  useEffect(() => {
    const handleBadge = (e) => {
      const ids = e.detail;
      if (ids.length > 0) {
        const badge = BADGES.find(b => b.id === ids[0]);
        if (badge) {
          setBadgeToast(badge.label);
          setTimeout(() => setBadgeToast(null), 4000);
        }
      }
    };
    window.addEventListener('BADGE_UNLOCKED', handleBadge);
    return () => window.removeEventListener('BADGE_UNLOCKED', handleBadge);
  }, []);

  // Phase completion handlers
  const completePhase = useCallback((phase) => {
    const currentIndex = PHASES.indexOf(phase);
    let nextPhase = phase;
    if (currentIndex > 0 && currentIndex < PHASES.length - 1) {
      nextPhase = PHASES[currentIndex + 1];
    } else if (phase === 'reflect') {
      nextPhase = 'intro';
    }
    dispatch({ type: ACTIONS.COMPLETE_PHASE, payload: { phase, nextPhase } });
  }, []);

  const handleSimStationComplete = useCallback((stationIndex) => {
    dispatch({ type: ACTIONS.COMPLETE_SIM_STATION, payload: stationIndex });
  }, []);

  // Background floating numbers
  const FloatingNumbers = () => (
    <div className="floating-numbers">
      {[124, 496, 213, 639, 146, 876, 258, 1806].map((num, i) => (
        <div 
          key={i} 
          className="floating-number" 
          style={{ 
            left: `${10 + (i * 12)}%`, 
            animationDelay: `${i * -2.5}s`,
            animationDuration: `${18 + (i % 3) * 4}s`
          }}
        >
          {num}
        </div>
      ))}
    </div>
  );

  return (
    <div className="app-container">
      <FloatingNumbers />
      
      {state.currentPhase !== 'intro' && (
        <ProgressMap 
          currentPhase={state.currentPhase} 
          phasesComplete={state.phaseComplete} 
        />
      )}

      {state.currentPhase !== 'intro' && (
        <button 
          className="home-btn"
          onClick={() => dispatch({ type: ACTIONS.SET_PHASE, payload: 'intro' })}
        >
          <span>🏠</span> Home
        </button>
      )}

      {/* Phase Routing */}
      {state.currentPhase === 'intro' && (
        <IntroScreen onStart={() => dispatch({ type: ACTIONS.SET_PHASE, payload: 'wonder' })} />
      )}
      {state.currentPhase === 'wonder' && (
        <WonderPhase onComplete={() => completePhase('wonder')} />
      )}
      {state.currentPhase === 'story' && (
        <StoryPhase onComplete={() => completePhase('story')} />
      )}
      {state.currentPhase === 'simulate' && (
        <SimulatePhase 
          simStationsComplete={state.simStationsComplete}
          onStationComplete={handleSimStationComplete}
          onComplete={() => completePhase('simulate')} 
        />
      )}
      {state.currentPhase === 'play' && (
        <PlayPhase 
          state={state} 
          dispatch={dispatch} 
          onComplete={() => completePhase('play')} 
        />
      )}
      {state.currentPhase === 'reflect' && (
        <ReflectPhase 
          state={state} 
          onComplete={() => completePhase('reflect')} 
        />
      )}

      {/* Badge Toast */}
      {badgeToast && (
        <div className="badge-toast">
          🏅 Badge Unlocked: {badgeToast}
        </div>
      )}
    </div>
  );
}

