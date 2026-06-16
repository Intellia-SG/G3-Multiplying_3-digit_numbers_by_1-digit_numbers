import React from 'react';
import { Play } from 'lucide-react';
import Orbit from './shared/Orbit';

export default function IntroScreen({ onStart }) {
  return (
    <div className="intro-screen">
      <div className="intro-badge">🌍</div>
      
      <h1 className="intro-title">Multiply & Explore</h1>
      <p className="intro-subtitle">
        Join Orbit on a world tour! Learn to multiply 3-digit numbers by 1-digit numbers
        by packing cookies, building toys, and making origami.
      </p>

      <div className="intro-phase-preview">
        <div className="intro-phase-item">
          <span className="intro-phase-icon">📦</span>
          <span className="intro-phase-label">Wonder</span>
        </div>
        <div className="intro-phase-item">
          <span className="intro-phase-icon">📖</span>
          <span className="intro-phase-label">Story</span>
        </div>
        <div className="intro-phase-item">
          <span className="intro-phase-icon">🧪</span>
          <span className="intro-phase-label">Simulate</span>
        </div>
        <div className="intro-phase-item">
          <span className="intro-phase-icon">🎮</span>
          <span className="intro-phase-label">Play</span>
        </div>
      </div>

      <Orbit mood="happy" size="lg" />

      <button className="btn btn-primary btn-lg" onClick={onStart} style={{ marginTop: '24px' }}>
        <Play size={24} />
        Start Journey
      </button>
    </div>
  );
}
