import React, { useState } from 'react';
import { getPartialProducts } from '../../utils/multiplyEngine';
import { shuffleArray } from '../../utils/shuffle';

const ROUNDS = [
  { multiplicand: 213, multiplier: 3 },
  { multiplicand: 124, multiplier: 4 },
  { multiplicand: 241, multiplier: 3 },
];

export default function SplitAndAddStation({ isComplete, onComplete }) {
  const [round, setRound] = useState(0);
  const [placed, setPlaced] = useState({ hundreds: null, tens: null, ones: null });
  const [feedback, setFeedback] = useState({});
  const [sumAnswer, setSumAnswer] = useState('');
  const [sumFeedback, setSumFeedback] = useState(null);
  const [showSum, setShowSum] = useState(false);

  const current = ROUNDS[round];
  const pp = getPartialProducts(current.multiplicand, current.multiplier);

  const partialValues = shuffleArray([pp.hundreds.partial, pp.tens.partial, pp.ones.partial]);
  const allPlaced = placed.hundreds !== null && placed.tens !== null && placed.ones !== null;

  const handlePlacePartial = (slot, value) => {
    let correct = false;
    if (slot === 'hundreds' && value === pp.hundreds.partial) correct = true;
    if (slot === 'tens' && value === pp.tens.partial) correct = true;
    if (slot === 'ones' && value === pp.ones.partial) correct = true;

    if (correct) {
      setPlaced(prev => ({ ...prev, [slot]: value }));
      setFeedback(prev => ({ ...prev, [slot]: 'correct' }));
    } else {
      setFeedback(prev => ({ ...prev, [slot]: 'incorrect' }));
      setTimeout(() => setFeedback(prev => ({ ...prev, [slot]: null })), 600);
    }
  };

  const handleSumSubmit = () => {
    if (parseInt(sumAnswer, 10) === pp.total) {
      setSumFeedback('correct');
      setTimeout(() => {
        if (round < ROUNDS.length - 1) {
          setRound(r => r + 1);
          setPlaced({ hundreds: null, tens: null, ones: null });
          setFeedback({});
          setSumAnswer('');
          setSumFeedback(null);
          setShowSum(false);
        } else {
          onComplete();
        }
      }, 1500);
    } else {
      setSumFeedback('incorrect');
      setTimeout(() => { setSumFeedback(null); setSumAnswer(''); }, 800);
    }
  };

  if (isComplete) {
    return (
      <div className="sim-station-card" style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '3rem', marginBottom: '12px' }}>✅</div>
        <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--green-light)' }}>Station Complete!</h3>
        <p style={{ color: 'var(--text-secondary)' }}>You mastered the area model!</p>
      </div>
    );
  }

  return (
    <div className="sim-station-card">
      <div className="sim-round-indicator">Round {round + 1} / {ROUNDS.length}</div>
      <div className="sim-instruction">
        Split <strong>{current.multiplicand}</strong> into hundreds, tens, and ones.
        Multiply each part by <strong>{current.multiplier}</strong>, then add.
      </div>

      <div className="area-model-strips">
        {['hundreds', 'tens', 'ones'].map(slot => {
          const isPlaced = placed[slot] !== null;
          const slotFeedback = feedback[slot];
          return (
            <div 
              key={slot}
              className={`area-strip ${slot} ${!isPlaced ? 'drop-target' : ''} ${slotFeedback || ''}`}
              onClick={() => {
                if (!isPlaced) {
                  const value = partialValues.find(v =>
                    (slot === 'hundreds' && v === pp.hundreds.partial) ||
                    (slot === 'tens' && v === pp.tens.partial) ||
                    (slot === 'ones' && v === pp.ones.partial)
                  );
                  if (value !== undefined) handlePlacePartial(slot, value);
                }
              }}
            >
              <div className="area-strip-header">{slot}</div>
              {isPlaced ? (
                <div className="area-strip-value" style={{ color: 'var(--green-light)' }}>
                  {placed[slot]}
                </div>
              ) : (
                <div className="area-strip-value" style={{ color: 'var(--text-muted)' }}>?</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Chips to drag/click */}
      <div className="drag-chip-pool">
        {partialValues.map((val, i) => {
          const isUsed = Object.values(placed).includes(val);
          return (
            <button
              key={i}
              className={`drag-chip ${isUsed ? 'placed' : ''}`}
              disabled={isUsed}
              onClick={() => {
                // Place into the first empty correct slot
                if (val === pp.hundreds.partial && placed.hundreds === null) handlePlacePartial('hundreds', val);
                else if (val === pp.tens.partial && placed.tens === null) handlePlacePartial('tens', val);
                else if (val === pp.ones.partial && placed.ones === null) handlePlacePartial('ones', val);
              }}
            >
              {val}
            </button>
          );
        })}
      </div>

      {allPlaced && !showSum && (
        <div style={{ textAlign: 'center', marginTop: '16px' }}>
          <button className="btn btn-secondary btn-sm" onClick={() => setShowSum(true)}>
            Now add them! ➕
          </button>
        </div>
      )}

      {showSum && (
        <div style={{ textAlign: 'center', marginTop: '16px' }}>
          <div className="area-sum-bar" style={{ justifyContent: 'center', marginBottom: '12px' }}>
            <span>{pp.hundreds.partial}</span>
            <span className="area-sum-plus">+</span>
            <span>{pp.tens.partial}</span>
            <span className="area-sum-plus">+</span>
            <span>{pp.ones.partial}</span>
            <span className="area-sum-equals">=</span>
            <input
              type="number"
              value={sumAnswer}
              onChange={e => setSumAnswer(e.target.value)}
              style={{
                width: '80px', padding: '8px', textAlign: 'center',
                background: 'rgba(255,255,255,0.1)', border: '2px solid rgba(255,255,255,0.2)',
                borderRadius: '8px', color: 'var(--text-primary)', fontFamily: 'var(--font-display)',
                fontSize: '1.2rem', fontWeight: 700,
                borderColor: sumFeedback === 'correct' ? 'var(--green)' : sumFeedback === 'incorrect' ? 'var(--red)' : 'rgba(255,255,255,0.2)',
              }}
              onKeyDown={e => e.key === 'Enter' && handleSumSubmit()}
            />
          </div>
          <button className="btn btn-green btn-sm" onClick={handleSumSubmit}>Check ✓</button>
        </div>
      )}
    </div>
  );
}
