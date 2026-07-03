import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { multiplyWithTrace } from '../../utils/multiplyEngine';
import NumberPad from '../shared/NumberPad';

const ROUNDS = [
  { multiplicand: 312, multiplier: 2 },  // No regroup
  { multiplicand: 124, multiplier: 4 },  // Ones regroup
  { multiplicand: 241, multiplier: 3 },  // Tens regroup
  { multiplicand: 258, multiplier: 7 },  // Full regroup
];

const COL_LABELS = ['ones', 'tens', 'hundreds'];

function CarryBubble({ value }) {
  if (!value) return <div style={{ width: '32px', height: '28px' }} />;
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.5 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 16 }}
      style={{
        background: 'rgba(255, 165, 0, 0.25)',
        border: '1.5px solid rgba(255,165,0,0.7)',
        borderRadius: '6px',
        color: '#FFA500',
        fontWeight: 800,
        fontSize: '0.85rem',
        fontFamily: 'var(--font-display)',
        width: '32px',
        height: '28px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {value}
    </motion.div>
  );
}

function DigitCell({ value, isActive, isFilled, feedback, children }) {
  return (
    <motion.div
      animate={feedback === 'incorrect' ? { x: [0, -6, 6, -4, 4, 0], borderColor: '#FF6B6B' } : {}}
      transition={{ duration: 0.3 }}
      style={{
        width: '44px',
        height: '52px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--font-display)',
        fontWeight: 800,
        fontSize: '1.6rem',
        borderRadius: '8px',
        border: isActive
          ? '2.5px solid var(--primary)'
          : isFilled
          ? '2.5px solid var(--green)'
          : '2px solid rgba(255,255,255,0.15)',
        background: isActive
          ? 'rgba(99,102,241,0.2)'
          : isFilled
          ? 'rgba(34,197,94,0.12)'
          : 'rgba(255,255,255,0.05)',
        boxShadow: isActive
          ? '0 0 12px rgba(99,102,241,0.5)'
          : isFilled
          ? '0 0 8px rgba(34,197,94,0.35)'
          : 'none',
        color: isFilled ? 'var(--green-light)' : isActive ? 'var(--primary-light, #a5b4fc)' : 'var(--text-primary)',
        transition: 'all 0.25s ease',
      }}
    >
      {children ?? value}
    </motion.div>
  );
}

export default function ColumnClimbStation({ isComplete, onComplete }) {
  const [round, setRound] = useState(0);
  const [columnStep, setColumnStep] = useState(0);
  const [enteredDigits, setEnteredDigits] = useState({ ones: null, tens: null, hundreds: null, thousands: null });
  const [enteredCarries, setEnteredCarries] = useState({ tens: null, hundreds: null, thousands: null });
  const [currentInput, setCurrentInput] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [celebrateRound, setCelebrateRound] = useState(false);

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

    if (val === expectedDigit) {
      const newDigits = { ...enteredDigits, [activeColumn]: val };
      const carrySlot = columnStep === 0 ? 'tens' : columnStep === 1 ? 'hundreds' : 'thousands';
      const newCarries = { ...enteredCarries };
      if (expectedCarry) newCarries[carrySlot] = expectedCarry;
      if (columnStep === 2 && trace.digits.thousands) newDigits.thousands = trace.digits.thousands;

      setEnteredDigits(newDigits);
      setEnteredCarries(newCarries);
      setFeedback('correct');
      setCurrentInput('');

      setTimeout(() => {
        setFeedback(null);
        if (columnStep < 2) {
          setColumnStep(cs => cs + 1);
        } else {
          setCelebrateRound(true);
          setTimeout(() => {
            setCelebrateRound(false);
            if (round < ROUNDS.length - 1) {
              setRound(r => r + 1);
              setColumnStep(0);
              setEnteredDigits({ ones: null, tens: null, hundreds: null, thousands: null });
              setEnteredCarries({ tens: null, hundreds: null, thousands: null });
            } else {
              onComplete();
            }
          }, 1400);
        }
      }, 600);
    } else {
      setFeedback('incorrect');
      setTimeout(() => { setFeedback(null); setCurrentInput(''); }, 600);
    }
  };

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
        <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>You mastered the column algorithm!</p>
      </motion.div>
    );
  }

  const mStr = String(current.multiplicand);
  const mDigits = { hundreds: mStr[0], tens: mStr[1], ones: mStr[2] };

  const stepLabels = ['Ones', 'Tens', 'Hundreds'];
  const progress = columnStep / 3;

  return (
    <motion.div
      className="sim-station-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      {/* Celebration overlay */}
      <AnimatePresence>
        {celebrateRound && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'absolute', inset: 0, zIndex: 10,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)',
              borderRadius: '16px',
            }}
          >
            <motion.div
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 12 }}
              style={{ fontSize: '4rem' }}
            >🎉</motion.div>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: '#FFD700', fontWeight: 800, marginTop: '8px' }}
            >
              Round Complete!
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress bar */}
      <div style={{ marginBottom: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
          <span>Round {round + 1} of {ROUNDS.length}</span>
          <span style={{ color: 'var(--primary-light, #a5b4fc)' }}>Step: {stepLabels[columnStep]}</span>
        </div>
        <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '99px', overflow: 'hidden' }}>
          <motion.div
            animate={{ width: `${(round / ROUNDS.length) * 100}%` }}
            transition={{ duration: 0.5 }}
            style={{ height: '100%', background: 'linear-gradient(90deg, var(--primary), #a78bfa)', borderRadius: '99px' }}
          />
        </div>
      </div>

      {/* Column step indicator */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '16px' }}>
        {['ones', 'tens', 'hundreds'].map((col, i) => (
          <motion.div
            key={col}
            animate={{
              background: i === columnStep ? 'var(--primary)' : i < columnStep ? 'var(--green)' : 'rgba(255,255,255,0.08)',
              scale: i === columnStep ? 1.1 : 1,
            }}
            style={{
              padding: '4px 14px',
              borderRadius: '99px',
              fontSize: '0.78rem',
              fontWeight: 700,
              color: i === columnStep ? '#fff' : i < columnStep ? '#fff' : 'var(--text-secondary)',
              textTransform: 'capitalize',
            }}
          >
            {i < columnStep ? '✓ ' : ''}{col}
          </motion.div>
        ))}
      </div>

      <div className="sim-instruction">
        Multiply column by column: start with the <strong>{activeColumn}</strong>.
      </div>

      {/* Column algorithm display */}
      <div className="column-algo-container">
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>

          {/* Carry row */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '2px' }}>
            <div style={{ width: '44px' }} /> {/* operator spacer */}
            <CarryBubble value={enteredCarries.thousands} />
            <CarryBubble value={enteredCarries.hundreds} />
            <CarryBubble value={enteredCarries.tens} />
            <div style={{ width: '44px' }} /> {/* right pad */}
          </div>

          {/* Multiplicand row */}
          <div style={{ display: 'flex', gap: '8px' }}>
            <div style={{ width: '44px' }} />
            <div style={{ width: '44px' }} /> {/* thousands empty */}
            <DigitCell isActive={activeColumn === 'hundreds' && enteredDigits.hundreds === null} isFilled={false}>
              {mDigits.hundreds}
            </DigitCell>
            <DigitCell isActive={activeColumn === 'tens' && enteredDigits.tens === null} isFilled={false}>
              {mDigits.tens}
            </DigitCell>
            <DigitCell isActive={activeColumn === 'ones' && enteredDigits.ones === null} isFilled={false}>
              {mDigits.ones}
            </DigitCell>
          </div>

          {/* Multiplier row */}
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <div style={{ width: '44px', textAlign: 'center', fontSize: '1.5rem', color: 'var(--text-secondary)', fontWeight: 700 }}>×</div>
            <div style={{ width: '44px' }} />
            <div style={{ width: '44px' }} />
            <div style={{ width: '44px' }} />
            <DigitCell isFilled={false}>{current.multiplier}</DigitCell>
          </div>

          {/* Divider line */}
          <div style={{ height: '2px', width: '100%', background: 'rgba(255,255,255,0.25)', margin: '4px 0', borderRadius: '99px' }} />

          {/* Product row */}
          <div style={{ display: 'flex', gap: '8px' }}>
            <div style={{ width: '44px' }} />
            <DigitCell isFilled={enteredDigits.thousands !== null}>
              {enteredDigits.thousands ?? ''}
            </DigitCell>
            {/* hundreds product */}
            {enteredDigits.hundreds !== null ? (
              <DigitCell isFilled>{enteredDigits.hundreds}</DigitCell>
            ) : activeColumn === 'hundreds' ? (
              <DigitCell isActive feedback={feedback}>
                <motion.span
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ repeat: Infinity, duration: 0.9 }}
                >
                  {currentInput || '_'}
                </motion.span>
              </DigitCell>
            ) : (
              <DigitCell><span style={{ color: 'transparent' }}>0</span></DigitCell>
            )}
            {/* tens product */}
            {enteredDigits.tens !== null ? (
              <DigitCell isFilled>{enteredDigits.tens}</DigitCell>
            ) : activeColumn === 'tens' ? (
              <DigitCell isActive feedback={feedback}>
                <motion.span
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ repeat: Infinity, duration: 0.9 }}
                >
                  {currentInput || '_'}
                </motion.span>
              </DigitCell>
            ) : (
              <DigitCell><span style={{ color: 'transparent' }}>0</span></DigitCell>
            )}
            {/* ones product */}
            {enteredDigits.ones !== null ? (
              <DigitCell isFilled>{enteredDigits.ones}</DigitCell>
            ) : activeColumn === 'ones' ? (
              <DigitCell isActive feedback={feedback}>
                <motion.span
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ repeat: Infinity, duration: 0.9 }}
                >
                  {currentInput || '_'}
                </motion.span>
              </DigitCell>
            ) : (
              <DigitCell><span style={{ color: 'transparent' }}>0</span></DigitCell>
            )}
            <div style={{ width: '44px' }} />
          </div>
        </div>
      </div>

      {/* Hint text */}
      <div style={{ textAlign: 'center', marginTop: '14px', marginBottom: '4px' }}>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
          {mDigits[activeColumn === 'ones' ? 'ones' : activeColumn === 'tens' ? 'tens' : 'hundreds']} × {current.multiplier}
          {activeColumn === 'tens' && enteredCarries.tens ? ` + ${enteredCarries.tens} (carry)` : ''}
          {activeColumn === 'hundreds' && enteredCarries.hundreds ? ` + ${enteredCarries.hundreds} (carry)` : ''}
          {' = ?  →  Enter the '}
          <strong style={{ color: 'var(--primary-light, #a5b4fc)' }}>{activeColumn}</strong>
          {' digit'}
        </p>
      </div>

      <NumberPad
        onDigit={handleDigit}
        onBackspace={handleBackspace}
        onSubmit={handleSubmit}
        disabled={feedback === 'correct' || celebrateRound}
      />
    </motion.div>
  );
}
