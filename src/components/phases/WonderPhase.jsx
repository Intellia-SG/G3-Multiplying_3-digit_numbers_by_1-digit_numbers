import React, { useState, useEffect } from 'react';
import Orbit from '../shared/Orbit';

export default function WonderPhase({ onComplete }) {
  const [step, setStep] = useState(0);

  const steps = [
    {
      text: (
        <>
          Meet <span className="highlight">John</span> from the USA! He runs a cookie factory.
          Each box holds <span className="highlight">124 cookies</span>.
        </>
      ),
      boxes: 1,
      orbitMood: 'happy',
    },
    {
      text: (
        <>
          John needs to fill <span className="highlight">4 boxes</span> for a big order.
          That's 124 cookies… four times!
        </>
      ),
      boxes: 4,
      orbitMood: 'thinking',
    },
    {
      text: (
        <>
          We could add 124 + 124 + 124 + 124… but that's slow!
          <br />
          <span className="highlight">Is there a faster way?</span>
        </>
      ),
      boxes: 4,
      orbitMood: 'thinking',
    },
    {
      text: (
        <>
          Yes! We can <span className="highlight">multiply</span>: 124 × 4.
          <br />
          Let's learn how to multiply big numbers step by step!
        </>
      ),
      boxes: 4,
      orbitMood: 'celebrating',
    },
  ];

  const current = steps[step];
  const isLast = step === steps.length - 1;

  return (
    <div className="wonder-phase">
      <Orbit mood={current.orbitMood} />

      <div className="wonder-scene">
        <div className="wonder-boxes">
          {Array.from({ length: current.boxes }).map((_, i) => (
            <div className="wonder-box" key={i} style={{ animationDelay: `${i * 0.15}s` }}>
              🍪
            </div>
          ))}
        </div>

        {step === 2 && <div className="wonder-question-mark">?</div>}

        <p className="wonder-text">{current.text}</p>
      </div>

      <div className="progress-dots">
        {steps.map((_, i) => (
          <div key={i} className={`progress-dot ${i === step ? 'active' : i < step ? 'completed' : ''}`} />
        ))}
      </div>

      {isLast ? (
        <button className="btn btn-primary" onClick={onComplete}>
          Let's Learn! 🚀
        </button>
      ) : (
        <button className="btn btn-secondary" onClick={() => setStep(s => s + 1)}>
          Next →
        </button>
      )}
    </div>
  );
}
