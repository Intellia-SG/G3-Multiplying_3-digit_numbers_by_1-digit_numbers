import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BaseTenBlockDiagram from '../shared/BaseTenBlockDiagram';
import NumberPad from '../shared/NumberPad';

const ROUNDS = [
  { multiplicand: 213, multiplier: 3, difficulty: 1 },
  { multiplicand: 124, multiplier: 4, difficulty: 2 },
  { multiplicand: 215, multiplier: 3, difficulty: 2 },
  { multiplicand: 258, multiplier: 3, difficulty: 3 },
];

function Particles({ active }) {
  if (!active) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 1, x: '50%', y: '50%', scale: 0 }}
          animate={{
            opacity: 0,
            x: `${50 + (Math.cos((i / 12) * Math.PI * 2) * 60)}%`,
            y: `${50 + (Math.sin((i / 12) * Math.PI * 2) * 60)}%`,
            scale: [0, 1.5, 0],
          }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            width: 10, height: 10,
            borderRadius: '50%',
            background: ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'][i % 6],
          }}
        />
      ))}
    </div>
  );
}

export default function PackBoxesStation({ isComplete, onComplete }) {
  const [round, setRound] = useState(0);
  const [showRegroup, setShowRegroup] = useState(false);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState(null); // 'correct' | 'incorrect' | null
  const [showParticles, setShowParticles] = useState(false);
  const [roundsCompleted, setRoundsCompleted] = useState(0);

  const current = ROUNDS[round];
  const correctAnswer = current.multiplicand * current.multiplier;

  const handleDigit = (d) => {
    if (answer.length < 5) setAnswer(prev => prev + d);
  };

  const handleBackspace = () => {
    setAnswer(prev => prev.slice(0, -1));
  };

  const handleSubmit = useCallback(() => {
    if (!answer) return;
    if (parseInt(answer, 10) === correctAnswer) {
      setFeedback('correct');
      setShowParticles(true);
      setTimeout(() => setShowParticles(false), 900);
      setTimeout(() => {
        if (round < ROUNDS.length - 1) {
          setRound(r => r + 1);
          setAnswer('');
          setFeedback(null);
          setShowRegroup(false);
          setRoundsCompleted(r => r + 1);
        } else {
          onComplete();
        }
      }, 1500);
    } else {
      setFeedback('incorrect');
      setTimeout(() => {
        setFeedback(null);
        setAnswer('');
      }, 1000);
    }
  }, [answer, correctAnswer, round, onComplete]);

  if (isComplete) {
    return (
      <motion.div
        className="sim-station-card"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        style={{ textAlign: 'center' }}
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 0.6 }}
          style={{ fontSize: '3.5rem', marginBottom: '12px' }}
        >✅</motion.div>
        <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--green-light)', fontSize: '1.6rem' }}>Station Complete!</h3>
        <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>You mastered base-ten block multiplication.</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="sim-station-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      <Particles active={showParticles} />

      {/* Round progress bar */}
      <div style={{ marginBottom: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
          <span>Round {round + 1} of {ROUNDS.length}</span>
          <span>{Math.round((round / ROUNDS.length) * 100)}% done</span>
        </div>
        <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '99px', overflow: 'hidden' }}>
          <motion.div
            animate={{ width: `${(round / ROUNDS.length) * 100}%` }}
            transition={{ duration: 0.5 }}
            style={{ height: '100%', background: 'linear-gradient(90deg, var(--primary), var(--secondary))', borderRadius: '99px' }}
          />
        </div>
      </div>

      <motion.div
        className="sim-instruction"
        key={round}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Build <strong>{current.multiplier}</strong> groups of <strong>{current.multiplicand}</strong> using base-ten blocks.
        {current.difficulty >= 2 && <> Regroup when a column has 10 or more!</>}
      </motion.div>

      <motion.div
        key={`diagram-${round}`}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
      >
        <BaseTenBlockDiagram 
          multiplicand={current.multiplicand} 
          copies={current.multiplier} 
          showRegroup={showRegroup} 
        />
      </motion.div>

      <AnimatePresence>
        {!showRegroup && current.difficulty >= 2 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            style={{ textAlign: 'center', marginTop: '12px' }}
          >
            <motion.button
              className="btn btn-outline btn-sm"
              onClick={() => setShowRegroup(true)}
              whileHover={{ scale: 1.08, boxShadow: '0 0 16px rgba(255,215,0,0.4)' }}
              whileTap={{ scale: 0.95 }}
            >
              ✨ Regroup!
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '8px' }}>
          What is {current.multiplicand} × {current.multiplier}?
        </p>

        <AnimatePresence mode="wait">
          <motion.div
            key={`answer-${feedback}`}
            animate={feedback === 'incorrect' ? { x: [0, -10, 10, -8, 8, 0] } : {}}
            transition={{ duration: 0.4 }}
            style={{ 
              fontSize: '2.5rem', fontFamily: 'var(--font-display)', fontWeight: 700, 
              color: feedback === 'correct' ? 'var(--green)' : feedback === 'incorrect' ? 'var(--red)' : 'var(--text-primary)',
              minHeight: '56px',
              letterSpacing: '0.05em',
            }}
          >
            {answer || '___'}
            {feedback === 'correct' && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                style={{ marginLeft: '8px', fontSize: '2rem' }}
              >
                🎉
              </motion.span>
            )}
          </motion.div>
        </AnimatePresence>

        <NumberPad 
          onDigit={handleDigit} 
          onBackspace={handleBackspace} 
          onSubmit={handleSubmit}
          disabled={feedback === 'correct'}
        />
      </div>
    </motion.div>
  );
}
