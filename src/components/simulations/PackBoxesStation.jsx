import React, { useState, useCallback } from 'react';
import BaseTenBlockDiagram from '../shared/BaseTenBlockDiagram';
import NumberPad from '../shared/NumberPad';
import { generateMultiplicand } from '../../utils/multiplyEngine';

const ROUNDS = [
  { multiplicand: 213, multiplier: 3, difficulty: 1 },
  { multiplicand: 124, multiplier: 4, difficulty: 2 },
  { multiplicand: 215, multiplier: 3, difficulty: 2 },
  { multiplicand: 258, multiplier: 3, difficulty: 3 },
];

export default function PackBoxesStation({ isComplete, onComplete }) {
  const [round, setRound] = useState(0);
  const [showRegroup, setShowRegroup] = useState(false);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [roundsCompleted, setRoundsCompleted] = useState(0);

  const current = ROUNDS[round];
  const correctAnswer = current.multiplicand * current.multiplier;

  const handleDigit = (d) => {
    if (answer.length < 5) setAnswer(prev => prev + d);
  };

  const handleBackspace = () => {
    setAnswer(prev => prev.slice(0, -1));
  };

  const handleSubmit = () => {
    if (parseInt(answer, 10) === correctAnswer) {
      setFeedback('correct');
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
  };

  if (isComplete) {
    return (
      <div className="sim-station-card" style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '3rem', marginBottom: '12px' }}>✅</div>
        <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--green-light)' }}>Station Complete!</h3>
        <p style={{ color: 'var(--text-secondary)' }}>You mastered base-ten block multiplication.</p>
      </div>
    );
  }

  return (
    <div className="sim-station-card">
      <div className="sim-round-indicator">Round {round + 1} / {ROUNDS.length}</div>
      <div className="sim-instruction">
        Build <strong>{current.multiplier}</strong> groups of <strong>{current.multiplicand}</strong> using base-ten blocks.
        {current.difficulty >= 2 && <> Regroup when a column has 10 or more!</>}
      </div>

      <BaseTenBlockDiagram 
        multiplicand={current.multiplicand} 
        copies={current.multiplier} 
        showRegroup={showRegroup} 
      />

      {!showRegroup && current.difficulty >= 2 && (
        <div style={{ textAlign: 'center', marginTop: '12px' }}>
          <button className="btn btn-outline btn-sm" onClick={() => setShowRegroup(true)}>
            ✨ Regroup!
          </button>
        </div>
      )}

      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '8px' }}>
          What is {current.multiplicand} × {current.multiplier}?
        </p>
        <div style={{ 
          fontSize: '2rem', fontFamily: 'var(--font-display)', fontWeight: 700, 
          color: feedback === 'correct' ? 'var(--green)' : feedback === 'incorrect' ? 'var(--red)' : 'var(--text-primary)',
          minHeight: '48px',
          animation: feedback === 'incorrect' ? 'shake 0.5s ease' : feedback === 'correct' ? 'bounceIn 0.5s ease' : 'none'
        }}>
          {answer || '___'}
        </div>

        <NumberPad 
          onDigit={handleDigit} 
          onBackspace={handleBackspace} 
          onSubmit={handleSubmit}
          disabled={feedback === 'correct'}
        />
      </div>
    </div>
  );
}
