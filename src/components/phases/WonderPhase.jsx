import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Orbit from '../shared/Orbit';
import { useAudio } from '../../utils/audio';
import { wonderPhaseNarration } from '../../utils/narration';

// Map each step (0-3) to which narration indices to play (pairs)
const STEP_NARRATION_MAP = [
  [0, 1], // step 0: "John runs..." + "Each box holds..."
  [2, 3], // step 1: "He needs to fill..." + "That's 124..."
  [4, 5], // step 2: "We could add..." + "But that's slow..."
  [6, 7], // step 3: "Yes! We can multiply..." + "Let's learn..."
];

export default function WonderPhase({ onComplete }) {
  const [step, setStep] = useState(0);
  const { playSequence, stop } = useAudio();

  const steps = [
    {
      emoji: '🍪',
      question: 'John runs a cookie factory in the USA!',
      subtext: 'Each box holds 124 cookies…',
      boxes: 1,
      orbitMood: 'happy',
    },
    {
      emoji: '📦',
      question: 'He needs to fill 4 boxes for a big order!',
      subtext: "That's 124 cookies… four times!",
      boxes: 4,
      orbitMood: 'thinking',
    },
    {
      emoji: '🤔',
      question: 'We could add 124 + 124 + 124 + 124…',
      subtext: "But that's slow! Is there a faster way?",
      boxes: 4,
      orbitMood: 'thinking',
    },
    {
      emoji: '🚀',
      question: 'Yes! We can multiply: 124 × 4',
      subtext: "Let's learn to multiply big numbers step by step!",
      boxes: 4,
      orbitMood: 'celebrating',
    },
  ];

  // Play narration whenever the step changes.
  // playSequence stops any prior audio before starting.
  useEffect(() => {
    const indices = STEP_NARRATION_MAP[step];
    if (!indices) return;
    const segs = indices.map(i => wonderPhaseNarration[i]).filter(Boolean);
    return playSequence(segs); // returns cancel function for cleanup
  }, [step]); // eslint-disable-line react-hooks/exhaustive-deps

  const current = steps[step];
  const isLast = step === steps.length - 1;

  return (
    <div className="wonder-screen">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{ width: '100%', textAlign: 'center' }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`emoji-${step}`}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="wonder-emoji"
          >
            {current.emoji}
          </motion.div>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="wonder-question">{current.question}</h2>
            <p className="wonder-subtext">{current.subtext}</p>

            <div className="wonder-boxes" style={{ justifyContent: 'center', marginBottom: '32px' }}>
              <AnimatePresence>
                {Array.from({ length: current.boxes }).map((_, i) => (
                  <motion.div
                    className="wonder-box"
                    key={i}
                    initial={{ scale: 0, opacity: 0, rotate: -10 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    transition={{ delay: i * 0.12, type: 'spring', stiffness: 400, damping: 15 }}
                  >
                    🍪
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        </AnimatePresence>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', alignItems: 'center', marginTop: '16px' }}>
          {step > 0 && (
            <motion.button
              className="btn btn-outline btn-sm"
              onClick={() => setStep(s => s - 1)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              ← Back
            </motion.button>
          )}
          <div className="progress-dots" style={{ margin: 0 }}>
            {steps.map((_, i) => (
              <div key={i} className={`progress-dot ${i === step ? 'active' : i < step ? 'completed' : ''}`} />
            ))}
          </div>
          {isLast ? (
            <motion.button
              className="btn btn-primary btn-sm"
              onClick={onComplete}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Let's Learn! 🚀
            </motion.button>
          ) : (
            <motion.button
              className="btn btn-primary btn-sm"
              onClick={() => setStep(s => s + 1)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Next →
            </motion.button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
