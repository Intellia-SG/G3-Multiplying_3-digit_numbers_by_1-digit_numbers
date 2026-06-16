import React, { useState } from 'react';
import { multiplyWithTrace } from '../../utils/multiplyEngine';
import NumberPad from '../shared/NumberPad';

const ROUNDS = [
  { multiplicand: 312, multiplier: 2 },  // No regroup
  { multiplicand: 124, multiplier: 4 },  // Ones regroup
  { multiplicand: 241, multiplier: 3 },  // Tens regroup
  { multiplicand: 258, multiplier: 7 },  // Full regroup
];

export default function ColumnClimbStation({ isComplete, onComplete }) {
  const [round, setRound] = useState(0);
  const [columnStep, setColumnStep] = useState(0); // 0=ones, 1=tens, 2=hundreds
  const [enteredDigits, setEnteredDigits] = useState({ ones: null, tens: null, hundreds: null, thousands: null });
  const [enteredCarries, setEnteredCarries] = useState({ tens: null, hundreds: null, thousands: null });
  const [currentInput, setCurrentInput] = useState('');
  const [feedback, setFeedback] = useState(null);

  const current = ROUNDS[round];
  const trace = multiplyWithTrace(current.multiplicand, current.multiplier);

  const columnNames = ['ones', 'tens', 'hundreds'];
  const activeColumn = columnNames[columnStep];

  const expectedDigit = trace.digits[activeColumn];
  const expectedCarry = columnStep === 0 ? trace.carries.tens :
    columnStep === 1 ? trace.carries.hundreds :
    trace.carries.thousands;

  const handleDigit = (d) => {
    if (currentInput.length < 2) setCurrentInput(prev => prev + d);
  };

  const handleBackspace = () => {
    setCurrentInput(prev => prev.slice(0, -1));
  };

  const handleSubmit = () => {
    const val = parseInt(currentInput, 10);
    
    // For this step, the student enters the result digit for the current column
    if (val === expectedDigit) {
      const newDigits = { ...enteredDigits, [activeColumn]: val };
      
      // If there's a carry, auto-populate it
      const carrySlot = columnStep === 0 ? 'tens' : columnStep === 1 ? 'hundreds' : 'thousands';
      const newCarries = { ...enteredCarries };
      if (expectedCarry) {
        newCarries[carrySlot] = expectedCarry;
      }

      // Also handle thousands digit on last column
      if (columnStep === 2 && trace.digits.thousands) {
        newDigits.thousands = trace.digits.thousands;
      }

      setEnteredDigits(newDigits);
      setEnteredCarries(newCarries);
      setFeedback('correct');
      setCurrentInput('');

      setTimeout(() => {
        setFeedback(null);
        if (columnStep < 2) {
          setColumnStep(cs => cs + 1);
        } else {
          // Round complete
          setTimeout(() => {
            if (round < ROUNDS.length - 1) {
              setRound(r => r + 1);
              setColumnStep(0);
              setEnteredDigits({ ones: null, tens: null, hundreds: null, thousands: null });
              setEnteredCarries({ tens: null, hundreds: null, thousands: null });
            } else {
              onComplete();
            }
          }, 800);
        }
      }, 600);
    } else {
      setFeedback('incorrect');
      setTimeout(() => { setFeedback(null); setCurrentInput(''); }, 600);
    }
  };

  if (isComplete) {
    return (
      <div className="sim-station-card" style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '3rem', marginBottom: '12px' }}>✅</div>
        <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--green-light)' }}>Station Complete!</h3>
        <p style={{ color: 'var(--text-secondary)' }}>You mastered the column algorithm!</p>
      </div>
    );
  }

  const mDigits = String(current.multiplicand).split('');

  return (
    <div className="sim-station-card">
      <div className="sim-round-indicator">Round {round + 1} / {ROUNDS.length}</div>
      <div className="sim-instruction">
        Multiply column by column: start with the <strong>{activeColumn}</strong>.
      </div>

      <div className="column-algo-container">
        <div className="column-algo-grid">
          {/* Carry row */}
          <div className="column-algo-cell" />
          <div className={`column-algo-cell ${enteredCarries.thousands ? 'carry-box animated' : ''}`}>
            {enteredCarries.thousands || ''}
          </div>
          <div className={`column-algo-cell ${enteredCarries.hundreds ? 'carry-box animated' : ''}`}>
            {enteredCarries.hundreds || ''}
          </div>
          <div className={`column-algo-cell ${enteredCarries.tens ? 'carry-box animated' : ''}`}>
            {enteredCarries.tens || ''}
          </div>
          <div className="column-algo-cell" />

          {/* Multiplicand row */}
          <div className="column-algo-cell" />
          <div className="column-algo-cell" />
          <div className={`column-algo-cell ${activeColumn === 'hundreds' ? 'active' : ''}`}>{mDigits[0]}</div>
          <div className={`column-algo-cell ${activeColumn === 'tens' ? 'active' : ''}`}>{mDigits[1]}</div>
          <div className={`column-algo-cell ${activeColumn === 'ones' ? 'active' : ''}`}>{mDigits[2]}</div>

          {/* Multiplier row */}
          <div className="column-algo-cell column-algo-operator">×</div>
          <div className="column-algo-cell" />
          <div className="column-algo-cell" />
          <div className="column-algo-cell" />
          <div className="column-algo-cell">{current.multiplier}</div>

          {/* Line */}
          <div className="column-algo-line" />

          {/* Product row */}
          <div className={`column-algo-cell ${enteredDigits.thousands !== null ? 'filled' : ''}`}>
            {enteredDigits.thousands ?? ''}
          </div>
          <div className={`column-algo-cell ${enteredDigits.hundreds !== null ? 'filled' : activeColumn === 'hundreds' ? 'active' : ''}`}>
            {enteredDigits.hundreds ?? (activeColumn === 'hundreds' ? (currentInput || '_') : '')}
          </div>
          <div className={`column-algo-cell ${enteredDigits.tens !== null ? 'filled' : activeColumn === 'tens' ? 'active' : ''}`}>
            {enteredDigits.tens ?? (activeColumn === 'tens' ? (currentInput || '_') : '')}
          </div>
          <div className={`column-algo-cell ${enteredDigits.ones !== null ? 'filled' : activeColumn === 'ones' ? 'active' : ''}`}>
            {enteredDigits.ones ?? (activeColumn === 'ones' ? (currentInput || '_') : '')}
          </div>
          <div className="column-algo-cell" />
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '16px' }}>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '4px' }}>
          {mDigits[activeColumn === 'ones' ? 2 : activeColumn === 'tens' ? 1 : 0]} × {current.multiplier}
          {activeColumn === 'tens' && enteredCarries.tens ? ` + ${enteredCarries.tens} (carry)` : ''}
          {activeColumn === 'hundreds' && enteredCarries.hundreds ? ` + ${enteredCarries.hundreds} (carry)` : ''}
          {' = ?'}
        </p>
        <div style={{
          fontSize: '2rem', fontFamily: 'var(--font-display)', fontWeight: 700, minHeight: '48px',
          color: feedback === 'correct' ? 'var(--green)' : feedback === 'incorrect' ? 'var(--red)' : 'var(--text-primary)',
          animation: feedback === 'incorrect' ? 'shake 0.5s ease' : feedback === 'correct' ? 'bounceIn 0.5s ease' : 'none',
        }}>
          Write the <strong>{activeColumn}</strong> digit below
        </div>
      </div>

      <NumberPad
        onDigit={handleDigit}
        onBackspace={handleBackspace}
        onSubmit={handleSubmit}
        disabled={feedback === 'correct'}
      />
    </div>
  );
}
