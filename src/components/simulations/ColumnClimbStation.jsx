import React, { useState } from 'react';
import { multiplyWithTrace } from '../../utils/multiplyEngine';
import NumberPad from '../shared/NumberPad';

const ROUNDS = [
  {
    orderId: 'JP-146',
    exhibition: 'Kyoto Temple Pavilion',
    multiplicand: 146,
    multiplier: 6,
    note: 'Story Match: Yuki folds 146 cranes a day for 6 days. Carry extras left!',
  },
  {
    orderId: 'JP-234',
    exhibition: 'Nara Botanical Garden',
    multiplicand: 234,
    multiplier: 4,
    note: 'Garden Festival Display: carry from ones to tens, then tens to hundreds.',
  },
  {
    orderId: 'JP-258',
    exhibition: 'Osaka Peace Lanterns',
    multiplicand: 258,
    multiplier: 7,
    note: 'Large exhibition order: carries flow all the way into the thousands column!',
  },
  {
    orderId: 'JP-489',
    exhibition: 'Tokyo Cultural Expo',
    multiplicand: 489,
    multiplier: 8,
    note: 'Master Artisan Challenge: every column regroups with large carries!',
  },
];

const ZONES = [
  { key: 'hundreds', title: 'Exhibition Frames (100s)', short: 'Hundreds', stepIndex: 2, color: '#f59e0b' },
  { key: 'tens',     title: 'Senbazuru Garlands (10s)', short: 'Tens',     stepIndex: 1, color: '#38bdf8' },
  { key: 'ones',     title: 'Single Cranes (1s)',       short: 'Ones',     stepIndex: 0, color: '#fb7185' },
];

const SEQUENCE_ORDER = ['ones', 'tens', 'hundreds'];

function CarryBubble({ value }) {
  return (
    <div style={{ width: '42px', height: '26px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {value ? (
        <div className="column-algo-cell carry-box" style={{ width: '28px', height: '24px' }}>
          {value}
        </div>
      ) : null}
    </div>
  );
}

function DigitCell({ isActive, isFilled, feedback, children }) {
  return (
    <div
      className={`column-algo-cell ${feedback === 'incorrect' ? 'animate-shake' : ''}`}
      style={{
        border: isActive
          ? '2px solid #fbbf24'
          : isFilled
          ? '2px solid #22c55e'
          : '1.5px solid rgba(255,255,255,0.16)',
        background: isActive
          ? 'rgba(251,191,36,0.18)'
          : isFilled
          ? 'rgba(34,197,94,0.15)'
          : 'rgba(255,255,255,0.05)',
        color: isFilled ? '#86efac' : isActive ? '#fde047' : '#ffffff',
      }}
    >
      {children}
    </div>
  );
}

export default function ColumnClimbStation({ isComplete, onComplete, onReplay }) {
  const [round, setRound] = useState(0);
  const [stage, setStage] = useState('order_select');
  const [orderProgress, setOrderProgress] = useState(0);
  const [orderWarning, setOrderWarning] = useState(null);

  const [columnStep, setColumnStep] = useState(0);
  const [enteredDigits, setEnteredDigits] = useState({ ones: null, tens: null, hundreds: null, thousands: null });
  const [enteredCarries, setEnteredCarries] = useState({ tens: null, hundreds: null, thousands: null });
  const [currentInput, setCurrentInput] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [roundWon, setRoundWon] = useState(false);

  const current = ROUNDS[round];
  const trace = multiplyWithTrace(current.multiplicand, current.multiplier);

  const activeColumn = SEQUENCE_ORDER[columnStep];
  const mStr = String(current.multiplicand);
  const mDigits = { hundreds: Number(mStr[0]), tens: Number(mStr[1]), ones: Number(mStr[2]) };

  const incomingCarry =
    columnStep === 0 ? 0 :
    columnStep === 1 ? (trace.carries.tens || 0) :
    (trace.carries.hundreds || 0);

  const expectedColumnTotal = mDigits[activeColumn] * current.multiplier + incomingCarry;
  const expectedDigit = trace.digits[activeColumn];
  const expectedCarry =
    columnStep === 0 ? trace.carries.tens :
    columnStep === 1 ? trace.carries.hundreds :
    trace.carries.thousands;

  const handleImageZoneClick = (zoneKey) => {
    if (stage !== 'order_select') return;
    const expectedKey = SEQUENCE_ORDER[orderProgress];
    if (zoneKey === expectedKey) {
      setOrderWarning(null);
      const next = orderProgress + 1;
      setOrderProgress(next);
      if (next === 3) {
        setTimeout(() => setStage('column_multiply'), 300);
      }
    } else {
      const expectedName = ZONES.find(z => z.key === expectedKey)?.title;
      setOrderWarning(`Start from the right! Click ${expectedName} next so carries flow left.`);
    }
  };

  const resetRound = (nextRound) => {
    setRound(nextRound);
    setStage('order_select');
    setOrderProgress(0);
    setOrderWarning(null);
    setColumnStep(0);
    setEnteredDigits({ ones: null, tens: null, hundreds: null, thousands: null });
    setEnteredCarries({ tens: null, hundreds: null, thousands: null });
    setCurrentInput('');
    setFeedback(null);
    setRoundWon(false);
  };

  const handleDigit = (d) => {
    if (currentInput.length < 2 && feedback !== 'correct' && !roundWon) {
      setCurrentInput(prev => prev + d);
    }
  };

  const handleBackspace = () => {
    if (feedback !== 'correct' && !roundWon) {
      setCurrentInput(prev => prev.slice(0, -1));
    }
  };

  const handleSubmit = () => {
    if (!currentInput || feedback === 'correct' || roundWon) return;
    const val = parseInt(currentInput, 10);

    if (val === expectedColumnTotal) {
      const newDigits = { ...enteredDigits, [activeColumn]: expectedDigit };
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
          setRoundWon(true);
          setTimeout(() => {
            if (round < ROUNDS.length - 1) resetRound(round + 1);
            else onComplete();
          }, 1700);
        }
      }, 450);
    } else {
      setFeedback('incorrect');
      setTimeout(() => { setFeedback(null); setCurrentInput(''); }, 700);
    }
  };

  if (isComplete) {
    return (
      <div className="station-wrap" style={{ alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        <div style={{ fontSize: '3.4rem' }}>✅</div>
        <h3 className="station-title" style={{ fontSize: '1.6rem', color: '#86efac' }}>
          Kyoto Origami Studio Complete!
        </h3>
        <p className="sim-sub-note" style={{ maxWidth: '520px' }}>
          You mastered Yuki's column algorithm — ordering place values right-to-left and carrying cleanly across all 4 festival orders!
        </p>
        {onReplay && (
          <button className="btn btn-outline btn-sm" onClick={() => { resetRound(0); onReplay(); }}>
            🔄 Practice Again
          </button>
        )}
      </div>
    );
  }

  const parsedPreview = currentInput ? parseInt(currentInput, 10) : null;
  const previewOnes = parsedPreview !== null ? parsedPreview % 10 : null;
  const previewCarry = parsedPreview !== null ? Math.floor(parsedPreview / 10) : 0;
  const garlandsCount = Math.floor(trace.product / 10);
  const leftoverCranes = trace.product % 10;

  return (
    <div className="station-wrap">
      {/* Header */}
      <div className="station-header">
        <div className="station-title-group">
          <div className="station-icon-badge">🕊️</div>
          <h3 className="station-title">Yuki's Sakura Origami Studio (Japan)</h3>
        </div>

        <div className="station-header-right">
          <div className="step-roadmap">
            <span className={`step-badge ${stage === 'order_select' ? 'active-step' : 'done-step'}`}>1. Set Order</span>
            <span className="text-slate-400 font-bold">→</span>
            <span className={`step-badge ${stage === 'column_multiply' && !roundWon ? 'active-step' : roundWon ? 'done-step' : ''}`}>2. Carry &amp; Multiply</span>
          </div>

          <div className="station-target-box">
            <span className="station-target-label">Festival</span>
            <span className="station-target-num">{round + 1} / {ROUNDS.length}</span>
          </div>
        </div>
      </div>

      {/* 2-Column Lab Grid */}
      <div className="sim-lab-grid">
        {/* LEFT COLUMN: Kyoto Studio Image + Aligned Vertical Grid */}
        <div className="sim-canvas-panel">
          <div className="sim-hud-strip">
            <div className="sim-hud-tile highlight-cyan">
              <span className="sim-hud-label">Cranes / Day:</span>
              <span className="sim-hud-value">{current.multiplicand}</span>
            </div>
            <div className="sim-hud-tile highlight-gold">
              <span className="sim-hud-label">Days:</span>
              <span className="sim-hud-value">× {current.multiplier}</span>
            </div>
            <div className={`sim-hud-tile ${roundWon ? 'highlight-green' : ''}`}>
              <span className="sim-hud-label">Active Col:</span>
              <span className="sim-hud-value" style={{ textTransform: 'capitalize' }}>
                {stage === 'order_select' ? `${orderProgress}/3` : roundWon ? 'Done ✓' : activeColumn}
              </span>
            </div>
          </div>

          <div className="sim-visual-main" style={{ gap: '8px' }}>
            <div className="sim-image-stage" style={{ flex: stage === 'order_select' ? 1 : '0 1 45%' }}>
              <img
                src="/images/sim/origami_studio_line.png"
                alt="Yuki's Kyoto Origami Studio"
                className="sim-scene-img"
              />
              <div className="sim-hotspot-overlay">
                {ZONES.map((zone) => {
                  const clickedIdx = SEQUENCE_ORDER.indexOf(zone.key);
                  const isSelected1 = stage === 'order_select' && clickedIdx < orderProgress;
                  const isActive2 = stage === 'column_multiply' && !roundWon && activeColumn === zone.key;
                  const isDone2 = stage === 'column_multiply' && (roundWon || zone.stepIndex < columnStep);

                  return (
                    <div
                      key={zone.key}
                      role="button"
                      tabIndex={0}
                      onClick={() => handleImageZoneClick(zone.key)}
                      onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && handleImageZoneClick(zone.key)}
                      className={`sim-hotspot-zone ${isSelected1 || isDone2 ? 'zone-done' : isActive2 ? 'zone-active' : ''}`}
                      style={{ cursor: stage === 'order_select' && !isSelected1 ? 'pointer' : 'default' }}
                    >
                      <div className="sim-hotspot-top">
                        <span className="sim-hotspot-badge" style={{ borderColor: zone.color, color: zone.color }}>
                          {zone.short}
                        </span>
                      </div>
                      <div className="sim-hotspot-bottom">
                        <div className="sim-hotspot-title">{zone.title}</div>
                        <div className="sim-hotspot-counter">
                          {stage === 'order_select' ? (
                            isSelected1 ? <span style={{ color: '#86efac' }}>✓ Step {clickedIdx + 1}</span>
                              : <span style={{ color: '#fde047' }}>Click in order</span>
                          ) : (
                            <span style={{ color: isActive2 ? '#fde047' : isDone2 ? '#86efac' : '#94a3b8' }}>
                              {isActive2 ? '▶ Active' : isDone2 ? '✓ Done' : 'Waiting'}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {stage === 'column_multiply' && (
              <div className="column-algo-container" style={{ background: 'rgba(18, 14, 48, 0.85)', padding: '8px 18px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.12)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px' }}>
                  {/* Carry row */}
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <div style={{ width: '42px' }} />
                    <CarryBubble value={enteredCarries.thousands} />
                    <CarryBubble value={enteredCarries.hundreds} />
                    <CarryBubble value={enteredCarries.tens} />
                    <div style={{ width: '42px' }} />
                  </div>

                  {/* Multiplicand row */}
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <div style={{ width: '42px' }} />
                    <div style={{ width: '42px' }} />
                    <DigitCell isActive={!roundWon && activeColumn === 'hundreds'} isFilled={enteredDigits.hundreds !== null}>
                      {mDigits.hundreds}
                    </DigitCell>
                    <DigitCell isActive={!roundWon && activeColumn === 'tens'} isFilled={enteredDigits.tens !== null}>
                      {mDigits.tens}
                    </DigitCell>
                    <DigitCell isActive={!roundWon && activeColumn === 'ones'} isFilled={enteredDigits.ones !== null}>
                      {mDigits.ones}
                    </DigitCell>
                  </div>

                  {/* Multiplier row */}
                  <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                    <div style={{ width: '42px', textAlign: 'center', fontSize: '1.3rem', color: 'var(--text-muted)', fontWeight: 900 }}>×</div>
                    <div style={{ width: '42px' }} />
                    <div style={{ width: '42px' }} />
                    <div style={{ width: '42px' }} />
                    <DigitCell>{current.multiplier}</DigitCell>
                  </div>

                  <div style={{ height: '2px', width: '100%', background: 'rgba(255,255,255,0.35)', margin: '2px 0' }} />

                  {/* Product row: EXACT 5 aligned cells */}
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <div style={{ width: '42px' }} />
                    <DigitCell isFilled={enteredDigits.thousands !== null}>{enteredDigits.thousands ?? ''}</DigitCell>
                    <DigitCell isActive={!roundWon && activeColumn === 'hundreds'} isFilled={enteredDigits.hundreds !== null} feedback={activeColumn === 'hundreds' ? feedback : null}>
                      {enteredDigits.hundreds !== null ? enteredDigits.hundreds : activeColumn === 'hundreds' ? (currentInput || '_') : ''}
                    </DigitCell>
                    <DigitCell isActive={!roundWon && activeColumn === 'tens'} isFilled={enteredDigits.tens !== null} feedback={activeColumn === 'tens' ? feedback : null}>
                      {enteredDigits.tens !== null ? enteredDigits.tens : activeColumn === 'tens' ? (currentInput || '_') : ''}
                    </DigitCell>
                    <DigitCell isActive={!roundWon && activeColumn === 'ones'} isFilled={enteredDigits.ones !== null} feedback={activeColumn === 'ones' ? feedback : null}>
                      {enteredDigits.ones !== null ? enteredDigits.ones : activeColumn === 'ones' ? (currentInput || '_') : ''}
                    </DigitCell>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Festival Manifest + Controls & NumberPad */}
        <div className="sim-controls-panel">
          <div className="sim-scenario-banner">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2px' }}>
              <strong style={{ color: '#fde047' }}>🎋 #{current.orderId}</strong>
              <span style={{ color: '#7dd3fc', fontSize: '0.82rem', fontWeight: 800 }}>🏯 {current.exhibition}</span>
            </div>
            <div>{current.note}</div>
            <div className="sim-manifest-mini">
              <div className="sim-manifest-chip"><span>Garland</span><strong>10 cranes</strong></div>
              <div className="sim-manifest-chip"><span>Frame</span><strong>100 cranes</strong></div>
            </div>
          </div>

          {stage === 'order_select' ? (
            <div className="sim-step-card accent-gold">
              <div className="sim-step-heading">
                <span>Step 1 · Set Multiply Order</span>
                <span>{orderProgress} / 3</span>
              </div>
              <p className="sim-sub-note">
                Click the 3 studio zones on Yuki's workbench image in the exact order the Standard Algorithm works:
              </p>
              <div className="sim-feedback-box hint">
                1st: Single Cranes (Right) → 2nd: Garlands (Center) → 3rd: Frames (Left)
              </div>
              {orderWarning && <div className="sim-feedback-box error">⚠️ {orderWarning}</div>}
            </div>
          ) : (
            <div className={`sim-step-card ${roundWon ? 'accent-green' : 'accent-gold'}`}>
              <div className="sim-step-heading">
                <span>Step 2 · {roundWon ? 'Order Complete!' : `Multiply ${activeColumn}`}</span>
                <span>{current.multiplicand} × {current.multiplier}</span>
              </div>

              {roundWon ? (
                <div className="sim-feedback-box success">
                  🎉 {trace.product.toLocaleString()} Cranes! ({garlandsCount} ten-crane garlands + {leftoverCranes} singles • {trace.product.toLocaleString()} washi sheets)
                </div>
              ) : (
                <>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', fontWeight: 900, color: '#ffffff' }}>
                      {mDigits[activeColumn]} × {current.multiplier}
                      {incomingCarry > 0 ? ` + ${incomingCarry} (carry)` : ''}
                      {' = '}
                      <span style={{ color: '#fde047' }}>{currentInput || '?'}</span>
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '2px', fontWeight: 700 }}>
                      {parsedPreview !== null && parsedPreview >= 10
                        ? `Writes ${previewOnes} in ${activeColumn} & carries ${previewCarry} left`
                        : 'Enter full column total (if ≥ 10, enter both digits to carry!)'}
                    </div>
                  </div>

                  {feedback === 'incorrect' && (
                    <div className="sim-feedback-box error">
                      Check: {mDigits[activeColumn]} × {current.multiplier}{incomingCarry > 0 ? ` + ${incomingCarry}` : ''}!
                    </div>
                  )}

                  <NumberPad
                    onDigit={handleDigit}
                    onBackspace={handleBackspace}
                    onSubmit={handleSubmit}
                    disabled={feedback === 'correct' || roundWon}
                  />
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
