import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getPartialProducts } from '../../utils/multiplyEngine';
import { shuffleArray } from '../../utils/shuffle';

const ROUNDS = [
  { multiplicand: 213, multiplier: 3 },
  { multiplicand: 124, multiplier: 4 },
  { multiplicand: 241, multiplier: 3 },
];

const SLOT_COLORS = {
  hundreds: { base: '#4A90E2', glow: 'rgba(74,144,226,0.5)', label: 'Hundreds' },
  tens:     { base: '#F5A623', glow: 'rgba(245,166,35,0.5)',  label: 'Tens' },
  ones:     { base: '#7ED321', glow: 'rgba(126,211,33,0.5)',  label: 'Ones' },
};

export default function SplitAndAddStation({ isComplete, onComplete }) {
  const [round, setRound] = useState(0);
  const [placed, setPlaced] = useState({ hundreds: null, tens: null, ones: null });
  const [feedback, setFeedback] = useState({});
  const [sumAnswer, setSumAnswer] = useState('');
  const [sumFeedback, setSumFeedback] = useState(null);
  const [showSum, setShowSum] = useState(false);
  const [selectedChip, setSelectedChip] = useState(null);

  const current = ROUNDS[round];
  const pp = getPartialProducts(current.multiplicand, current.multiplier);
  const partialValues = shuffleArray([pp.hundreds.partial, pp.tens.partial, pp.ones.partial]);
  const allPlaced = placed.hundreds !== null && placed.tens !== null && placed.ones !== null;

  const handleChipClick = (val) => {
    setSelectedChip(prev => prev === val ? null : val);
  };

  const handleSlotClick = (slot) => {
    if (placed[slot] !== null) return;
    if (selectedChip === null) return;

    const correct =
      (slot === 'hundreds' && selectedChip === pp.hundreds.partial) ||
      (slot === 'tens'     && selectedChip === pp.tens.partial) ||
      (slot === 'ones'     && selectedChip === pp.ones.partial);

    if (correct) {
      setPlaced(prev => ({ ...prev, [slot]: selectedChip }));
      setFeedback(prev => ({ ...prev, [slot]: 'correct' }));
      setSelectedChip(null);
    } else {
      setFeedback(prev => ({ ...prev, [slot]: 'incorrect' }));
      setTimeout(() => setFeedback(prev => ({ ...prev, [slot]: null })), 700);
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
          setSelectedChip(null);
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
        <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>You mastered the area model!</p>
      </motion.div>
    );
  }

  const hundreds = String(current.multiplicand)[0];
  const tens = String(current.multiplicand)[1];
  const ones = String(current.multiplicand)[2];

  return (
    <motion.div
      className="sim-station-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* Round indicator */}
      <div style={{ marginBottom: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
          <span>Round {round + 1} of {ROUNDS.length}</span>
          <span>{Math.round((round / ROUNDS.length) * 100)}% done</span>
        </div>
        <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '99px', overflow: 'hidden' }}>
          <motion.div
            animate={{ width: `${(round / ROUNDS.length) * 100}%` }}
            transition={{ duration: 0.5 }}
            style={{ height: '100%', background: 'linear-gradient(90deg, #4A90E2, #7ED321)', borderRadius: '99px' }}
          />
        </div>
      </div>

      <motion.div
        className="sim-instruction"
        key={round}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Split <strong>{current.multiplicand}</strong> into hundreds, tens, and ones.
        Multiply each part by <strong>{current.multiplier}</strong>, then add.
      </motion.div>

      {/* Number decomposition visual */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', margin: '16px 0', flexWrap: 'wrap' }}>
        {[
          { digit: hundreds, place: 'H', color: '#4A90E2', value: parseInt(hundreds) * 100 },
          { digit: tens,     place: 'T', color: '#F5A623', value: parseInt(tens) * 10 },
          { digit: ones,     place: 'O', color: '#7ED321', value: parseInt(ones) },
        ].map(({ digit, place, color, value }, i) => (
          <motion.div
            key={place}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            style={{
              textAlign: 'center',
              background: `${color}22`,
              border: `2px solid ${color}`,
              borderRadius: '12px',
              padding: '10px 16px',
              minWidth: '70px',
            }}
          >
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color, fontFamily: 'var(--font-display)' }}>{digit}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{place} = {value}</div>
          </motion.div>
        ))}
        <div style={{ display: 'flex', alignItems: 'center', color: 'var(--text-secondary)', fontSize: '1.5rem', padding: '0 4px' }}>×</div>
        <div style={{
          textAlign: 'center',
          background: 'rgba(255,255,255,0.08)',
          border: '2px solid rgba(255,255,255,0.25)',
          borderRadius: '12px',
          padding: '10px 16px',
          minWidth: '70px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>{current.multiplier}</div>
        </div>
      </div>

      {/* Chips to place */}
      <div style={{ marginBottom: '16px' }}>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', textAlign: 'center', marginBottom: '10px' }}>
          {selectedChip !== null ? `Selected: ${selectedChip} — click a slot below!` : 'Click a chip to select it, then click the correct slot.'}
        </p>
        <div className="drag-chip-pool" style={{ justifyContent: 'center', gap: '12px' }}>
          {partialValues.map((val, i) => {
            const isUsed = Object.values(placed).includes(val);
            const isSelected = selectedChip === val;
            const color =
              val === pp.hundreds.partial ? SLOT_COLORS.hundreds.base :
              val === pp.tens.partial     ? SLOT_COLORS.tens.base :
                                            SLOT_COLORS.ones.base;
            return (
              <motion.button
                key={i}
                onClick={() => !isUsed && handleChipClick(val)}
                disabled={isUsed}
                animate={isSelected ? { scale: 1.15, boxShadow: `0 0 20px ${color}` } : { scale: 1, boxShadow: 'none' }}
                whileHover={!isUsed ? { scale: 1.1 } : {}}
                whileTap={!isUsed ? { scale: 0.95 } : {}}
                style={{
                  padding: '14px 20px',
                  borderRadius: '12px',
                  border: `2.5px solid ${isUsed ? 'rgba(255,255,255,0.1)' : color}`,
                  background: isUsed ? 'rgba(255,255,255,0.03)' : isSelected ? `${color}33` : `${color}18`,
                  color: isUsed ? 'var(--text-muted)' : color,
                  fontSize: '1.3rem',
                  fontWeight: 800,
                  fontFamily: 'var(--font-display)',
                  cursor: isUsed ? 'default' : 'pointer',
                  opacity: isUsed ? 0.3 : 1,
                  transition: 'background 0.2s',
                  minWidth: '80px',
                }}
              >
                {val}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Drop slots */}
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
        {(['hundreds', 'tens', 'ones']).map((slot, i) => {
          const color = SLOT_COLORS[slot];
          const isPlaced = placed[slot] !== null;
          const fb = feedback[slot];
          return (
            <motion.div
              key={slot}
              onClick={() => handleSlotClick(slot)}
              animate={fb === 'incorrect'
                ? { x: [0, -8, 8, -6, 6, 0], borderColor: '#FF6B6B' }
                : isPlaced
                ? { borderColor: color.base, scale: [1, 1.04, 1] }
                : selectedChip !== null
                ? { borderColor: color.base }
                : {}}
              transition={{ duration: 0.35 }}
              style={{
                minWidth: '100px',
                textAlign: 'center',
                borderRadius: '14px',
                padding: '14px 20px',
                border: `2.5px dashed ${isPlaced ? color.base : 'rgba(255,255,255,0.2)'}`,
                background: isPlaced ? `${color.base}18` : selectedChip !== null ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.03)',
                cursor: !isPlaced && selectedChip !== null ? 'pointer' : 'default',
                boxShadow: isPlaced ? `0 0 16px ${color.glow}` : 'none',
              }}
            >
              <div style={{ fontSize: '0.75rem', fontWeight: 600, color: color.base, textTransform: 'uppercase', marginBottom: '6px', letterSpacing: '0.06em' }}>
                {color.label}
              </div>
              <AnimatePresence mode="wait">
                {isPlaced ? (
                  <motion.div
                    key="placed"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                    style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: color.base }}
                  >
                    {placed[slot]}
                    <span style={{ marginLeft: '4px', fontSize: '1.1rem' }}>✓</span>
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    style={{ fontSize: '1.5rem', color: 'var(--text-muted)', fontWeight: 700 }}
                  >
                    ?
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Sum section */}
      <AnimatePresence>
        {allPlaced && !showSum && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            style={{ textAlign: 'center', marginTop: '20px' }}
          >
            <motion.button
              className="btn btn-secondary btn-sm"
              onClick={() => setShowSum(true)}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.95 }}
            >
              Now add them! ➕
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSum && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ textAlign: 'center', marginTop: '20px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '14px' }}>
              {[
                { val: pp.hundreds.partial, color: SLOT_COLORS.hundreds.base },
                null, // plus
                { val: pp.tens.partial,     color: SLOT_COLORS.tens.base },
                null,
                { val: pp.ones.partial,     color: SLOT_COLORS.ones.base },
              ].map((item, i) =>
                item === null ? (
                  <motion.span
                    key={`op-${i}`}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.08 }}
                    style={{ fontSize: '1.6rem', color: 'var(--text-secondary)', fontWeight: 700 }}
                  >+</motion.span>
                ) : (
                  <motion.div
                    key={`val-${i}`}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: item.color }}
                  >
                    {item.val}
                  </motion.div>
                )
              )}
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                style={{ fontSize: '1.6rem', color: 'var(--text-secondary)', fontWeight: 700 }}
              >=</motion.span>
              <motion.input
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                type="number"
                value={sumAnswer}
                onChange={e => setSumAnswer(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSumSubmit()}
                style={{
                  width: '90px', padding: '10px', textAlign: 'center',
                  background: 'rgba(255,255,255,0.1)',
                  border: `2px solid ${sumFeedback === 'correct' ? 'var(--green)' : sumFeedback === 'incorrect' ? 'var(--red)' : 'rgba(255,255,255,0.25)'}`,
                  borderRadius: '10px', color: 'var(--text-primary)', fontFamily: 'var(--font-display)',
                  fontSize: '1.3rem', fontWeight: 700,
                  outline: 'none',
                }}
              />
            </div>
            <motion.button
              className="btn btn-green btn-sm"
              onClick={handleSumSubmit}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
            >
              {sumFeedback === 'correct' ? '🎉 Correct!' : sumFeedback === 'incorrect' ? '❌ Try again' : 'Check ✓'}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
