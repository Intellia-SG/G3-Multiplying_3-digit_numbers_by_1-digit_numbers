import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useAudio } from '../utils/audio';

// Helper component for the 5-phase dot tracker in the top bar
export default function ProgressMap({ currentPhase, phasesComplete }) {
  const { isAudioEnabled, toggleAudio } = useAudio();
  
  const phases = [
    { id: 'wonder', label: 'Wonder' },
    { id: 'story', label: 'Story' },
    { id: 'simulate', label: 'Simulate' },
    { id: 'play', label: 'Play' },
    { id: 'reflect', label: 'Reflect' }
  ];

  // Find index of current phase to determine active state
  const currentIndex = phases.findIndex(p => p.id === currentPhase);

  return (
    <>
      <button className="audio-toggle-btn" onClick={toggleAudio} title="Toggle Audio" aria-label="Toggle Audio">
        {isAudioEnabled ? <Volume2 size={24} /> : <VolumeX size={24} />}
      </button>

      <div className="journey-bar">
        {phases.map((phase, index) => {
          const isComplete = phasesComplete[phase.id];
          const isActive = phase.id === currentPhase;
          const isPast = index < currentIndex || isComplete;
          const num = `0${index + 1}`;

          return (
            <React.Fragment key={phase.id}>
              <div className={`journey-step ${isActive ? 'active' : ''} ${isComplete && !isActive ? 'completed' : ''}`}>
                <div className="journey-step-dot">{isComplete && !isActive ? '✓' : num}</div>
                <div className="journey-step-label">{phase.label}</div>
              </div>
              {index < phases.length - 1 && (
                <div className={`journey-connector ${isPast ? 'filled' : ''}`} />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </>
  );
}
