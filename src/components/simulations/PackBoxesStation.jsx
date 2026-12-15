import React, { useState, useCallback } from 'react';
import BaseTenBlockDiagram from '../shared/BaseTenBlockDiagram';
import NumberPad from '../shared/NumberPad';

const ROUNDS = [
  {
    orderId: 'USA-104',
    destination: 'Chicago Gourmet Bistro',
    multiplicand: 124,
    multiplier: 4,
    gramsPerCookie: 18,
    note: 'Story Match: John packs 124 cookies per box across 4 boxes. Watch the ones overflow!',
  },
  {
    orderId: 'USA-215',
    destination: 'Boston Harbor Cafe',
    multiplicand: 215,
    multiplier: 3,
    gramsPerCookie: 20,
    note: 'Morning rush order: 215 oatmeal cookies per box for 3 cafe branches.',
  },
  {
    orderId: 'USA-241',
    destination: 'Seattle Coffee Roasters',
    multiplicand: 241,
    multiplier: 5,
    gramsPerCookie: 15,
    note: 'Bulk sleeve order: 10-cookie sleeves overflow into 100-cookie master trays!',
  },
  {
    orderId: 'USA-368',
    destination: 'National Gala Banquet',
    multiplicand: 368,
    multiplier: 4,
    gramsPerCookie: 22,
    note: 'Full multi-tier shipment: regroup singles → sleeves → master trays → shipping pallet!',
  },
];

export default function PackBoxesStation({ isComplete, onComplete, onReplay }) {
  const [round, setRound] = useState(0);
  const [stage, setStage] = useState('select_from_image');
  const [packed, setPacked] = useState({ hundreds: 0, tens: 0, ones: 0 });
  const [packTip, setPackTip] = useState(null);

  const [regroupOnesDone, setRegroupOnesDone] = useState(false);
  const [regroupTensDone, setRegroupTensDone] = useState(false);
  const [regroupHundredsDone, setRegroupHundredsDone] = useState(false);

  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState(null);

  const current = ROUNDS[round];
  const targetH = Math.floor(current.multiplicand / 100);
  const targetT = Math.floor((current.multiplicand % 100) / 10);
  const targetO = current.multiplicand % 10;
  const correctAnswer = current.multiplicand * current.multiplier;

  const totalOnes = targetO * current.multiplier;
  const carryToTens = Math.floor(totalOnes / 10);
  const remOnes = totalOnes % 10;

  const tensAfterOnes = targetT * current.multiplier + carryToTens;
  const carryToHundreds = Math.floor(tensAfterOnes / 10);
  const remTens = tensAfterOnes % 10;

  const hundredsAfterTens = targetH * current.multiplier + carryToHundreds;
  const carryToThousands = Math.floor(hundredsAfterTens / 10);
  const remHundreds = hundredsAfterTens % 10;

  const needsOnesRegroup = carryToTens > 0;
  const needsTensRegroup = carryToHundreds > 0;
  const needsHundredsRegroup = carryToThousands > 0;

  const allRegroupsComplete =
    (!needsOnesRegroup || regroupOnesDone) &&
    (!needsTensRegroup || regroupTensDone) &&
    (!needsHundredsRegroup || regroupHundredsDone);

  const prototypeTotal = packed.hundreds * 100 + packed.tens * 10 + packed.ones;
  const prototypeMatched =
    packed.hundreds === targetH && packed.tens === targetT && packed.ones === targetO;

  const handleZoneClick = (zone) => {
    if (stage !== 'select_from_image') return;
    const limits = { hundreds: targetH, tens: targetT, ones: targetO };
    const names = { hundreds: 'Master Trays', tens: 'Sleeve Packs', ones: 'Single Cookies' };

    if (packed[zone] >= limits[zone]) {
      setPackTip(`1 box needs ${limits[zone]} ${names[zone]} for ${current.multiplicand}.`);
      return;
    }
    setPackTip(null);
    setPacked(prev => ({ ...prev, [zone]: prev[zone] + 1 }));
  };

  const handleZoneDecrement = (e, zone) => {
    e.stopPropagation();
    setPackTip(null);
    setPacked(prev => ({ ...prev, [zone]: Math.max(0, prev[zone] - 1) }));
  };

  const resetRoundState = useCallback((nextRound) => {
    setRound(nextRound);
    setStage('select_from_image');
    setPacked({ hundreds: 0, tens: 0, ones: 0 });
    setPackTip(null);
    setRegroupOnesDone(false);
    setRegroupTensDone(false);
    setRegroupHundredsDone(false);
    setAnswer('');
    setFeedback(null);
  }, []);

  const handleDigit = (d) => {
    if (answer.length < 5 && feedback !== 'correct') setAnswer(prev => prev + d);
  };

  const handleBackspace = () => {
    if (feedback !== 'correct') setAnswer(prev => prev.slice(0, -1));
  };

  const handleSubmit = useCallback(() => {
    if (!answer || !allRegroupsComplete || feedback === 'correct') return;
    if (parseInt(answer, 10) === correctAnswer) {
      setFeedback('correct');
      setTimeout(() => {
        if (round < ROUNDS.length - 1) {
          resetRoundState(round + 1);
        } else {
          onComplete();
        }
      }, 1700);
    } else {
      setFeedback('incorrect');
      setTimeout(() => {
        setFeedback(null);
        setAnswer('');
      }, 900);
    }
  }, [answer, allRegroupsComplete, feedback, correctAnswer, round, onComplete, resetRoundState]);

  if (isComplete) {
    return (
      <div className="station-wrap" style={{ alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        <div style={{ fontSize: '3.4rem' }}>✅</div>
        <h3 className="station-title" style={{ fontSize: '1.6rem', color: '#86efac' }}>
          USA Cookie Factory Complete!
        </h3>
        <p className="sim-sub-note" style={{ maxWidth: '520px' }}>
          You packed prototype boxes from John's bakery counter, regrouped overflows across trays and sleeves, and dispatched all 4 orders!
        </p>
        {onReplay && (
          <button
            className="btn btn-outline btn-sm"
            onClick={() => {
              resetRoundState(0);
              onReplay();
            }}
          >
            🔄 Practice Again
          </button>
        )}
      </div>
    );
  }

  const netWeightKg = ((correctAnswer * current.gramsPerCookie) / 1000).toFixed(2);

  return (
    <div className="station-wrap">
      {/* Station Header */}
      <div className="station-header">
        <div className="station-title-group">
          <div className="station-icon-badge">🍪</div>
          <h3 className="station-title">John's Liberty Cookie Factory (USA)</h3>
        </div>

        <div className="station-header-right">
          <div className="step-roadmap">
            <span className={`step-badge ${stage === 'select_from_image' ? 'active-step' : 'done-step'}`}>1. Pack Image</span>
            <span className="text-slate-400 font-bold">→</span>
            <span className={`step-badge ${stage === 'regroup_and_solve' && !allRegroupsComplete ? 'active-step' : allRegroupsComplete ? 'done-step' : ''}`}>2. Regroup</span>
            <span className="text-slate-400 font-bold">→</span>
            <span className={`step-badge ${stage === 'regroup_and_solve' && allRegroupsComplete ? 'active-step' : ''}`}>3. Ship</span>
          </div>

          <div className="station-target-box">
            <span className="station-target-label">Order</span>
            <span className="station-target-num">{round + 1} / {ROUNDS.length}</span>
          </div>
        </div>
      </div>

      {/* 2-Column Zero-Scroll Lab Grid */}
      <div className="sim-lab-grid">
        {/* LEFT COLUMN: Telemetry HUD + Interactive Visual Stage */}
        <div className="sim-canvas-panel">
          <div className="sim-hud-strip">
            <div className="sim-hud-tile highlight-cyan">
              <span className="sim-hud-label">Per Box:</span>
              <span className="sim-hud-value">{current.multiplicand}</span>
            </div>
            <div className="sim-hud-tile highlight-gold">
              <span className="sim-hud-label">Boxes:</span>
              <span className="sim-hud-value">× {current.multiplier}</span>
            </div>
            <div className={`sim-hud-tile ${prototypeMatched ? 'highlight-green' : ''}`}>
              <span className="sim-hud-label">{stage === 'select_from_image' ? 'Box Packed:' : 'Regrouped:'}</span>
              <span className="sim-hud-value">
                {stage === 'select_from_image'
                  ? `${prototypeTotal} / ${current.multiplicand}`
                  : allRegroupsComplete ? 'Ready ✓' : 'Pending'}
              </span>
            </div>
          </div>

          <div className="sim-visual-main">
            {stage === 'select_from_image' ? (
              <div className="sim-image-stage">
                <img
                  src="/images/sim/cookie_packing_line.png"
                  alt="John's Cookie Factory Packing Line"
                  className="sim-scene-img"
                />
                <div className="sim-hotspot-overlay">
                  {[
                    { key: 'hundreds', title: 'Master Tray', unit: '100', count: packed.hundreds, target: targetH, color: 'var(--block-hundreds)' },
                    { key: 'tens', title: 'Sleeve Pack', unit: '10', count: packed.tens, target: targetT, color: 'var(--block-tens)' },
                    { key: 'ones', title: 'Single Cookie', unit: '1', count: packed.ones, target: targetO, color: 'var(--block-ones)' },
                  ].map(zone => {
                    const done = zone.count === zone.target;
                    return (
                      <div
                        key={zone.key}
                        role="button"
                        tabIndex={0}
                        onClick={() => handleZoneClick(zone.key)}
                        onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && handleZoneClick(zone.key)}
                        className={`sim-hotspot-zone ${done ? 'zone-done' : ''}`}
                      >
                        <div className="sim-hotspot-top">
                          <span className="sim-hotspot-badge" style={{ borderColor: zone.color, color: zone.color }}>
                            +{zone.unit} cookies
                          </span>
                        </div>
                        <div className="sim-hotspot-bottom">
                          <div className="sim-hotspot-title">{zone.title}</div>
                          <div className="sim-hotspot-counter">
                            <span style={{ color: done ? '#86efac' : '#ffffff' }}>
                              {zone.count} / {zone.target} {done ? '✓' : ''}
                            </span>
                            {zone.count > 0 && (
                              <button
                                type="button"
                                className="sim-minus-btn"
                                onClick={(e) => handleZoneDecrement(e, zone.key)}
                                title="Remove 1"
                              >
                                −1
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div style={{ width: '100%', padding: '6px', overflowY: 'auto', maxHeight: '100%' }}>
                <BaseTenBlockDiagram
                  multiplicand={current.multiplicand}
                  copies={current.multiplier}
                  showRegroup={allRegroupsComplete}
                />
              </div>
            )}
          </div>

          <div className="sim-scrubber-bar">
            {stage === 'select_from_image' ? (
              <>
                <span style={{ fontSize: '0.86rem', fontWeight: 800, color: '#cbd5e1' }}>
                  👆 Click Trays (100), Sleeves (10), and Singles (1) on the counter image
                </span>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    style={{ minHeight: '32px', padding: '4px 12px', fontSize: '0.82rem' }}
                    onClick={() => { setPacked({ hundreds: 0, tens: 0, ones: 0 }); setPackTip(null); }}
                  >
                    Reset
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    style={{ minHeight: '32px', padding: '4px 14px', fontSize: '0.84rem' }}
                    disabled={!prototypeMatched}
                    onClick={() => { setStage('regroup_and_solve'); setPackTip(null); }}
                  >
                    Scale × {current.multiplier} →
                  </button>
                </div>
              </>
            ) : (
              <>
                <span style={{ fontSize: '0.86rem', fontWeight: 800, color: '#cbd5e1' }}>
                  {current.multiplier} boxes of {current.multiplicand} cookies modeled as Base-Ten Blocks
                </span>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  style={{ minHeight: '32px', padding: '4px 12px', fontSize: '0.82rem' }}
                  disabled={feedback === 'correct'}
                  onClick={() => setStage('select_from_image')}
                >
                  ← Counter Image
                </button>
              </>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Manifest + Controls & Keypad */}
        <div className="sim-controls-panel">
          <div className="sim-scenario-banner">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2px' }}>
              <strong style={{ color: '#fde047' }}>📋 #{current.orderId}</strong>
              <span style={{ color: '#7dd3fc', fontSize: '0.82rem', fontWeight: 800 }}>🚚 {current.destination}</span>
            </div>
            <div>{current.note}</div>
            <div className="sim-manifest-mini">
              <div className="sim-manifest-chip"><span>Unit Weight</span><strong>{current.gramsPerCookie} g</strong></div>
              <div className="sim-manifest-chip"><span>Spec</span><strong>100 / 10 / 1</strong></div>
            </div>
          </div>

          {stage === 'select_from_image' ? (
            <div className="sim-step-card accent-gold">
              <div className="sim-step-heading">
                <span>Step 1 · Pack 1 Prototype Box</span>
                <span style={{ color: prototypeMatched ? '#86efac' : '#fde047' }}>{prototypeTotal}/{current.multiplicand}</span>
              </div>
              <p className="sim-sub-note">
                Select items directly from the bakery counter image to assemble 1 box of <strong>{current.multiplicand}</strong> cookies:
              </p>
              <div className="sim-manifest-mini">
                <div className="sim-manifest-chip"><span>Master Trays (100)</span><strong>{packed.hundreds} / {targetH}</strong></div>
                <div className="sim-manifest-chip"><span>Sleeve Packs (10)</span><strong>{packed.tens} / {targetT}</strong></div>
                <div className="sim-manifest-chip"><span>Single Cookies (1)</span><strong>{packed.ones} / {targetO}</strong></div>
                <div className="sim-manifest-chip"><span>Total Packed</span><strong>{prototypeTotal}</strong></div>
              </div>
              {packTip && <div className="sim-feedback-box hint">💡 {packTip}</div>}
              {prototypeMatched && (
                <div className="sim-feedback-box success">
                  ✓ Box ready! Click <strong>Scale × {current.multiplier} →</strong> to pack all {current.multiplier} boxes!
                </div>
              )}
            </div>
          ) : (
            <div className={`sim-step-card ${feedback === 'correct' ? 'accent-green' : 'accent-gold'}`}>
              <div className="sim-step-heading">
                <span>Step 2 · Regroup &amp; Total Shipment</span>
                <span>{current.multiplicand} × {current.multiplier}</span>
              </div>

              {/* Interactive Regroup Buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                {needsOnesRegroup && (
                  regroupOnesDone ? (
                    <div className="sim-feedback-box success">✓ {totalOnes} singles → {carryToTens} sleeve + {remOnes} single</div>
                  ) : (
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => setRegroupOnesDone(true)}>
                      ✨ Bundle {totalOnes} Singles → {carryToTens} Sleeve (+{carryToTens}0)
                    </button>
                  )
                )}
                {needsTensRegroup && (!needsOnesRegroup || regroupOnesDone) && (
                  regroupTensDone ? (
                    <div className="sim-feedback-box success">✓ {tensAfterOnes} sleeves → {carryToHundreds} tray + {remTens} sleeve</div>
                  ) : (
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => setRegroupTensDone(true)}>
                      ✨ Stack {tensAfterOnes} Sleeves → {carryToHundreds} Tray (+{carryToHundreds}00)
                    </button>
                  )
                )}
                {needsHundredsRegroup && (!needsOnesRegroup || regroupOnesDone) && (!needsTensRegroup || regroupTensDone) && (
                  regroupHundredsDone ? (
                    <div className="sim-feedback-box success">✓ {hundredsAfterTens} trays → {carryToThousands} pallet + {remHundreds} tray</div>
                  ) : (
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => setRegroupHundredsDone(true)}>
                      ✨ Load {hundredsAfterTens} Trays → {carryToThousands} Pallet
                    </button>
                  )
                )}
              </div>

              {/* Number Entry */}
              <div style={{ textAlign: 'center', opacity: allRegroupsComplete ? 1 : 0.45 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: 900, color: feedback === 'correct' ? '#86efac' : feedback === 'incorrect' ? '#fca5a5' : '#fde047', marginBottom: '4px' }}>
                  {current.multiplicand} × {current.multiplier} = {answer || '___'}
                </div>

                {feedback === 'correct' && (
                  <div className="sim-feedback-box success" style={{ marginBottom: '6px' }}>
                    🎉 Dispatched! {correctAnswer.toLocaleString()} cookies • Net Weight: {netWeightKg} kg
                  </div>
                )}
                {feedback === 'incorrect' && (
                  <div className="sim-feedback-box error" style={{ marginBottom: '6px' }}>
                    Check the regrouped Hundreds, Tens, and Ones counters!
                  </div>
                )}

                <NumberPad
                  onDigit={handleDigit}
                  onBackspace={handleBackspace}
                  onSubmit={handleSubmit}
                  disabled={!allRegroupsComplete || feedback === 'correct'}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
