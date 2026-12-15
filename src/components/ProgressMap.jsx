import React from 'react';
import '../styles/ProgressMap.css';
import { useAudio } from '../utils/audio';

export function BgSymbols() {
  const symbols = [
    { text: '124 × 4', top: '12%', left: '7%', size: '30px' },
    { text: '496', top: '24%', left: '84%', size: '36px' },
    { text: '213 × 3', top: '72%', left: '12%', size: '28px' },
    { text: '639', top: '80%', left: '76%', size: '38px' },
    { text: '146 × 6', top: '44%', left: '90%', size: '26px' },
    { text: 'H | T | O', top: '18%', left: '46%', size: '26px' },
    { text: '×', top: '62%', left: '52%', size: '34px' },
    { text: '876', top: '86%', left: '38%', size: '32px' },
  ];

  return (
    <div className="floating-bg-container" aria-hidden="true">
      {symbols.map((s, idx) => (
        <span
          key={idx}
          className="floating-bg-item"
          style={{
            top: s.top,
            left: s.left,
            fontSize: s.size,
            animationDelay: `${idx * 2.2}s`,
          }}
        >
          {s.text}
        </span>
      ))}
    </div>
  );
}

const PHASES = [
  { key: 'wonder',   num: '01', icon: '🔍', label: 'Wonder'   },
  { key: 'story',    num: '02', icon: '📖', label: 'Story'    },
  { key: 'simulate', num: '03', icon: '🧪', label: 'Simulate' },
  { key: 'play',     num: '04', icon: '🎮', label: 'Play'     },
  { key: 'reflect',  num: '05', icon: '📝', label: 'Reflect'  },
];

export default function ProgressMap({ currentPhase, phasesComplete = {}, onHome, onGoPhase }) {
  const { isAudioEnabled, toggleAudio } = useAudio();

  return (
    <header className="app-header">
      <button className="home-btn" onClick={onHome} aria-label="Home">
        <span className="home-icon">🏠</span>
        <span className="home-text">Home</span>
      </button>

      <div className="header-progress">
        <nav className="progress-bar-nav" role="navigation" aria-label="Learning journey phases">
          <div className="progress-bar-pill">
            {PHASES.map((p, i) => {
              const isActive = currentPhase === p.key;
              const isCompleted = !!phasesComplete[p.key];

              return (
                <React.Fragment key={p.key}>
                  <div
                    className={`step-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                    onClick={() => onGoPhase && onGoPhase(p.key)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Go to ${p.label} phase`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onGoPhase && onGoPhase(p.key);
                      }
                    }}
                  >
                    <span className={`step-circle ${isCompleted && !isActive ? 'circle-done' : isActive ? 'circle-active' : 'circle-idle'}`}>
                      {isCompleted && !isActive ? '✓' : p.num}
                    </span>
                    <span className="step-label">
                      <span className="step-label-icon">{p.icon}</span> {p.label}
                    </span>
                  </div>
                  {i < PHASES.length - 1 && <span className="step-divider">—</span>}
                </React.Fragment>
              );
            })}
          </div>

          <button
            className="audio-btn"
            onClick={toggleAudio}
            aria-label={isAudioEnabled ? 'Mute audio' : 'Unmute audio'}
            title={isAudioEnabled ? 'Mute audio' : 'Unmute audio'}
          >
            {isAudioEnabled ? '🔊' : '🔇'}
          </button>
        </nav>
      </div>
    </header>
  );
}
