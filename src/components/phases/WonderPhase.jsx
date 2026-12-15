import React, { useState, useEffect } from 'react';
import '../../styles/WonderPhase.css';
import { BgSymbols } from '../ProgressMap.jsx';
import { useAudio } from '../../utils/audio';
import { wonderPhaseNarration } from '../../utils/narration';

const STEP_NARRATION_MAP = [
  [0, 1],
  [2, 3],
  [4, 5],
  [6, 7],
];

const STEPS = [
  {
    emoji: '🍪',
    title: 'John Runs a Cookie Factory in the USA!',
    badge: '124 Cookies per Box',
    desc: 'Each shipping box at Liberty Cookie Factory holds exactly 124 chocolate-chip cookies.',
    bubble: '🤖 How many cookies fit into just 1 full shipping box?',
    boxes: 1,
  },
  {
    emoji: '📦',
    title: 'He Needs to Fill 4 Boxes for a Big Order!',
    badge: '124 Cookies × 4 Boxes',
    desc: "A supermarket ordered 4 full boxes. That's 124 cookies… packed four times!",
    bubble: '🤖 Four identical groups of 124 — how do we find the total?',
    boxes: 4,
  },
  {
    emoji: '🤔',
    title: 'We Could Add 124 + 124 + 124 + 124…',
    badge: 'Repeated Addition = Slow',
    desc: "Adding 3-digit numbers over and over takes lots of steps. Is there a faster, smarter way?",
    bubble: '🤖 What if we used place-value multiplication instead?',
    boxes: 4,
  },
  {
    emoji: '🚀',
    title: 'Yes! We Can Multiply: 124 × 4',
    badge: '124 × 4 = ?',
    desc: "Let's learn three powerful strategies — Base-Ten Blocks, Area Models, and the Column Algorithm!",
    bubble: "🤖 Ready to see how 124 × 4 works step by step?",
    boxes: 4,
  },
];

export default function WonderPhase({ onComplete }) {
  const [step, setStep] = useState(0);
  const { playSequence } = useAudio();

  useEffect(() => {
    const indices = STEP_NARRATION_MAP[step];
    if (!indices) return;
    const segs = indices.map(i => wonderPhaseNarration[i]).filter(Boolean);
    return playSequence(segs);
  }, [step]); // eslint-disable-line react-hooks/exhaustive-deps

  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  return (
    <div className="wonder-wrap select-none">
      <BgSymbols />

      <div className="wonder-content fade-in-up" key={step}>
        <div className="wonder-card glass-card">
          <div className="phase-band phase-band--wonder" />

          <div className="wonder-stadium-icon" role="img" aria-label="Wonder icon">
            {current.emoji}
          </div>

          <h2 className="wonder-title">{current.title}</h2>

          <div className="wonder-number-display">
            <div className="wonder-num">{current.badge}</div>
          </div>

          <div className="wonder-boxes-row">
            {Array.from({ length: current.boxes }).map((_, i) => (
              <div className="wonder-box-tile anim-bounce-in" key={i} style={{ animationDelay: `${i * 0.08}s` }}>
                <span>🍪</span>
                <span className="wonder-box-tag">124</span>
              </div>
            ))}
          </div>

          <div className="wonder-question-card">
            <p className="wonder-q">{current.desc}</p>
          </div>

          <div className="wonder-mascot-row">
            <div className="intro-speech-bubble" style={{ fontSize: '0.95rem', padding: '8px 18px', borderRadius: '16px' }}>
              {current.bubble}
            </div>
          </div>

          <div className="wonder-nav-row">
            <button
              onClick={() => setStep(s => Math.max(0, s - 1))}
              disabled={step === 0}
              className="btn btn-outline btn-sm"
            >
              ← Back
            </button>

            <div className="wonder-dots">
              {STEPS.map((_, i) => (
                <div key={i} className={`wonder-dot ${i === step ? 'active' : i < step ? 'done' : ''}`} />
              ))}
            </div>

            {isLast ? (
              <button onClick={onComplete} className="btn btn-primary btn-sm">
                <span>Explore the Story</span>
                <span>→</span>
              </button>
            ) : (
              <button onClick={() => setStep(s => s + 1)} className="btn btn-primary btn-sm">
                <span>Next</span>
                <span>→</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
