import React, { useEffect } from 'react';
import '../styles/IntroScreen.css';
import { BgSymbols } from './ProgressMap.jsx';
import { useAudio } from '../utils/audio';
import { introPhaseNarration } from '../utils/narration';

export default function IntroScreen({ onStart }) {
  const { playSequence } = useAudio();

  useEffect(() => {
    return playSequence(introPhaseNarration);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="intro-wrap select-none fade-in-up">
      <BgSymbols />

      <div className="intro-top-badge">
        ✨ Interactive Math Lab · 3-Digit × 1-Digit
      </div>

      <h1 className="intro-title">
        <span className="text-white">Multiply &amp; </span>
        <span className="text-orange">Explore</span>
      </h1>

      <div className="intro-mascot-row">
        <div className="intro-mascot-circle" aria-label="Orbit Mascot">
          🤖
        </div>
        <div className="intro-speech-bubble">
          Ready to multiply big numbers around the world? 🎉
        </div>
      </div>

      <p className="intro-desc">
        Join Orbit on a global world tour to pack, split, and calculate 3-digit × 1-digit products — using{' '}
        <span className="text-yellow">base-ten blocks</span>, <span className="text-yellow">area models</span>, and the{' '}
        <span className="text-yellow">column algorithm</span>!
      </p>

      <div className="journey-card">
        <div className="journey-card-title">YOUR LEARNING JOURNEY</div>
        <div className="journey-steps-container">
          <div className="journey-row">
            <div className="journey-step-item">
              <div className="journey-icon-circle" style={{ borderColor: 'rgba(192, 132, 252, 0.7)', background: 'rgba(93, 33, 145, 0.4)' }}>
                🔍
              </div>
              <div className="journey-text-col">
                <span className="journey-item-title">Wonder</span>
                <span className="journey-item-desc">Spark curiosity</span>
              </div>
            </div>

            <span className="journey-arrow">→</span>

            <div className="journey-step-item">
              <div className="journey-icon-circle" style={{ borderColor: 'rgba(251, 146, 60, 0.7)', background: 'rgba(154, 52, 18, 0.4)' }}>
                📖
              </div>
              <div className="journey-text-col">
                <span className="journey-item-title">Story</span>
                <span className="journey-item-desc">Hear the tale</span>
              </div>
            </div>

            <span className="journey-arrow">→</span>

            <div className="journey-step-item">
              <div className="journey-icon-circle" style={{ borderColor: 'rgba(56, 189, 248, 0.7)', background: 'rgba(12, 74, 110, 0.4)' }}>
                🧪
              </div>
              <div className="journey-text-col">
                <span className="journey-item-title">Simulate</span>
                <span className="journey-item-desc">Real-world labs</span>
              </div>
            </div>

            <span className="journey-arrow">→</span>

            <div className="journey-step-item">
              <div className="journey-icon-circle" style={{ borderColor: 'rgba(74, 222, 128, 0.7)', background: 'rgba(20, 83, 45, 0.4)' }}>
                🎮
              </div>
              <div className="journey-text-col">
                <span className="journey-item-title">Play</span>
                <span className="journey-item-desc">World tour quiz</span>
              </div>
            </div>

            <span className="journey-arrow">→</span>

            <div className="journey-step-item">
              <div className="journey-icon-circle" style={{ borderColor: 'rgba(129, 140, 248, 0.7)', background: 'rgba(49, 46, 129, 0.4)' }}>
                📝
              </div>
              <div className="journey-text-col">
                <span className="journey-item-title">Reflect</span>
                <span className="journey-item-desc">What did you learn?</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="intro-ctas">
        <button onClick={onStart} className="btn btn-primary intro-cta-main">
          🚀 Begin Your Journey!
        </button>
      </div>

      <div className="intro-bottom-cards">
        <div className="bottom-card">
          <span className="bottom-card-icon">🧱</span>
          <div className="bottom-card-text">
            <span>3 CPA Strategies</span>
            <span className="bottom-card-sub">Blocks, Area &amp; Column</span>
          </div>
        </div>

        <div className="bottom-card">
          <span className="bottom-card-icon">🧪</span>
          <div className="bottom-card-text">
            <span>Simulations</span>
            <span className="bottom-card-sub">Factory &amp; studio labs</span>
          </div>
        </div>

        <div className="bottom-card">
          <span className="bottom-card-icon">🏆</span>
          <div className="bottom-card-text">
            <span>10 Countries</span>
            <span className="bottom-card-sub">XP, stamps &amp; badges</span>
          </div>
        </div>
      </div>
    </div>
  );
}
