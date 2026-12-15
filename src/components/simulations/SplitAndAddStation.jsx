import React, { useState, useMemo } from 'react';
import { getPartialProducts } from '../../utils/multiplyEngine';
import { shuffleArray } from '../../utils/shuffle';
import NumberPad from '../shared/NumberPad';

const ROUNDS = [
  {
    dispatchId: 'UK-301',
    route: 'London Dock → Edinburgh',
    multiplicand: 213,
    multiplier: 3,
    unitPricePounds: 4,
    gramsPerCar: 85,
    note: 'Story Match: Sarah packs 213 toy cars per crate across 3 crates using the Area Model split!',
  },
  {
    dispatchId: 'UK-402',
    route: 'London Dock → Manchester',
    multiplicand: 124,
    multiplier: 4,
    unitPricePounds: 5,
    gramsPerCar: 80,
    note: 'Midlands retail restock: split 124 into Pallets, Cartons, and Blister Packs.',
  },
  {
    dispatchId: 'UK-503',
    route: 'London Dock → Cardiff',
    multiplicand: 326,
    multiplier: 5,
    unitPricePounds: 4,
    gramsPerCar: 90,
    note: 'High-volume Welsh export: partial products cross into thousands!',
  },
  {
    dispatchId: 'UK-604',
    route: 'London Dock → Belfast',
    multiplicand: 458,
    multiplier: 6,
    unitPricePounds: 6,
    gramsPerCar: 75,
    note: 'Major holiday shipment: dodge the distractor chips and compute exact partial shipments!',
  },
];

const BAY_META = {
  hundreds: { label: 'Master Pallets (100s)', short: 'Hundreds', color: '#f59e0b' },
  tens:     { label: 'Display Cartons (10s)', short: 'Tens',     color: '#38bdf8' },
  ones:     { label: 'Blister Packs (1s)',    short: 'Ones',     color: '#fb7185' },
};

export default function SplitAndAddStation({ isComplete, onComplete, onReplay }) {
  const [round, setRound] = useState(0);
  const [stage, setStage] = useState('inspect_bays');
  const [activeInspectBay, setActiveInspectBay] = useState(null);
  const [verifiedBays, setVerifiedBays] = useState({ hundreds: false, tens: false, ones: false });
  const [inspectFeedback, setInspectFeedback] = useState(null);

  const [selectedChipIdx, setSelectedChipIdx] = useState(null);
  const [placed, setPlaced] = useState({ hundreds: null, tens: null, ones: null });
  const [slotFeedback, setSlotFeedback] = useState({});

  const [sumAnswer, setSumAnswer] = useState('');
  const [sumFeedback, setSumFeedback] = useState(null);

  const current = ROUNDS[round];
  const pp = getPartialProducts(current.multiplicand, current.multiplier);
  const hDigit = Math.floor(current.multiplicand / 100);
  const tDigit = Math.floor((current.multiplicand % 100) / 10);
  const oDigit = current.multiplicand % 10;

  const candidateChips = useMemo(() => {
    const trueVals = [pp.hundreds.partial, pp.tens.partial, pp.ones.partial];
    const distractors = new Set();
    const candidates = [
      Math.round(pp.hundreds.partial / 10),
      pp.tens.partial * 10,
      pp.ones.partial * 10,
      pp.hundreds.partial + 100,
      pp.tens.partial + 10,
      pp.ones.partial + current.multiplier,
    ];
    for (const c of candidates) {
      if (c > 0 && !trueVals.includes(c) && distractors.size < 3) distractors.add(c);
    }
    let fallback = 15;
    while (distractors.size < 3) {
      if (!trueVals.includes(fallback)) distractors.add(fallback);
      fallback += 10;
    }
    return shuffleArray([...trueVals, ...Array.from(distractors)]).map((val, idx) => ({
      id: `${round}-${idx}`,
      value: val,
    }));
  }, [round, pp.hundreds.partial, pp.tens.partial, pp.ones.partial, current.multiplier]);

  const allBaysVerified = verifiedBays.hundreds && verifiedBays.tens && verifiedBays.ones;
  const allPlaced = placed.hundreds !== null && placed.tens !== null && placed.ones !== null;

  const inspectOptionsForBay = (bay) => {
    const d = bay === 'hundreds' ? hDigit : bay === 'tens' ? tDigit : oDigit;
    const correct = bay === 'hundreds' ? d * 100 : bay === 'tens' ? d * 10 : d;
    return Array.from(new Set([d, d * 10, d * 100])).sort((a, b) => b - a).map(v => ({
      value: v,
      isCorrect: v === correct,
    }));
  };

  const handleVerifyBayOption = (bay, opt) => {
    if (opt.isCorrect) {
      const next = { ...verifiedBays, [bay]: true };
      setVerifiedBays(next);
      setInspectFeedback('correct');
      setTimeout(() => {
        setInspectFeedback(null);
        setActiveInspectBay(null);
        if (next.hundreds && next.tens && next.ones) setStage('place_partials');
      }, 380);
    } else {
      setInspectFeedback('incorrect');
      setTimeout(() => setInspectFeedback(null), 700);
    }
  };

  const handleChipClick = (idx) => {
    const chip = candidateChips[idx];
    if (Object.values(placed).some(p => p && p.id === chip.id)) return;
    setSelectedChipIdx(prev => (prev === idx ? null : idx));
  };

  const handleSlotClick = (slot) => {
    if (placed[slot] !== null || selectedChipIdx === null) return;
    const chip = candidateChips[selectedChipIdx];
    if (chip.value === pp[slot].partial) {
      const nextPlaced = { ...placed, [slot]: chip };
      setPlaced(nextPlaced);
      setSlotFeedback(prev => ({ ...prev, [slot]: 'correct' }));
      setSelectedChipIdx(null);
      if (nextPlaced.hundreds && nextPlaced.tens && nextPlaced.ones) {
        setTimeout(() => setStage('sum_total'), 450);
      }
    } else {
      setSlotFeedback(prev => ({ ...prev, [slot]: 'incorrect' }));
      setTimeout(() => setSlotFeedback(prev => ({ ...prev, [slot]: null })), 700);
    }
  };

  const resetRound = (nextRound) => {
    setRound(nextRound);
    setStage('inspect_bays');
    setActiveInspectBay(null);
    setVerifiedBays({ hundreds: false, tens: false, ones: false });
    setInspectFeedback(null);
    setSelectedChipIdx(null);
    setPlaced({ hundreds: null, tens: null, ones: null });
    setSlotFeedback({});
    setSumAnswer('');
    setSumFeedback(null);
  };

  const handleDigit = (d) => {
    if (sumAnswer.length < 5 && sumFeedback !== 'correct') setSumAnswer(prev => prev + d);
  };

  const handleBackspace = () => {
    if (sumFeedback !== 'correct') setSumAnswer(prev => prev.slice(0, -1));
  };

  const handleSumSubmit = () => {
    if (!sumAnswer || sumFeedback === 'correct') return;
    if (parseInt(sumAnswer, 10) === pp.total) {
      setSumFeedback('correct');
      setTimeout(() => {
        if (round < ROUNDS.length - 1) resetRound(round + 1);
        else onComplete();
      }, 1700);
    } else {
      setSumFeedback('incorrect');
      setTimeout(() => { setSumFeedback(null); setSumAnswer(''); }, 850);
    }
  };

  if (isComplete) {
    return (
      <div className="station-wrap" style={{ alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        <div style={{ fontSize: '3.4rem' }}>✅</div>
        <h3 className="station-title" style={{ fontSize: '1.6rem', color: '#86efac' }}>
          UK Toy Workshop Complete!
        </h3>
        <p className="sim-sub-note" style={{ maxWidth: '520px' }}>
          You inspected Sarah's export bays, computed every partial product, and dispatched all 4 UK shipments!
        </p>
        {onReplay && (
          <button className="btn btn-outline btn-sm" onClick={() => { resetRound(0); onReplay(); }}>
            🔄 Practice Again
          </button>
        )}
      </div>
    );
  }

  const totalValuePounds = (pp.total * current.unitPricePounds).toLocaleString();
  const totalWeightKg = ((pp.total * current.gramsPerCar) / 1000).toFixed(2);

  return (
    <div className="station-wrap">
      {/* Header */}
      <div className="station-header">
        <div className="station-title-group">
          <div className="station-icon-badge">🚗</div>
          <h3 className="station-title">Sarah's Thames Toy Workshop (UK)</h3>
        </div>

        <div className="station-header-right">
          <div className="step-roadmap">
            <span className={`step-badge ${stage === 'inspect_bays' ? 'active-step' : 'done-step'}`}>1. Scan Bays</span>
            <span className="text-slate-400 font-bold">→</span>
            <span className={`step-badge ${stage === 'place_partials' ? 'active-step' : allPlaced ? 'done-step' : ''}`}>2. Partial Products</span>
            <span className="text-slate-400 font-bold">→</span>
            <span className={`step-badge ${stage === 'sum_total' ? 'active-step' : ''}`}>3. Dispatch</span>
          </div>

          <div className="station-target-box">
            <span className="station-target-label">Dispatch</span>
            <span className="station-target-num">{round + 1} / {ROUNDS.length}</span>
          </div>
        </div>
      </div>

      {/* 2-Column Lab Grid */}
      <div className="sim-lab-grid">
        {/* LEFT COLUMN: Warehouse Image + Area Model Slots */}
        <div className="sim-canvas-panel">
          <div className="sim-hud-strip">
            <div className="sim-hud-tile highlight-cyan">
              <span className="sim-hud-label">Cars / Crate:</span>
              <span className="sim-hud-value">{current.multiplicand}</span>
            </div>
            <div className="sim-hud-tile highlight-gold">
              <span className="sim-hud-label">Crates:</span>
              <span className="sim-hud-value">× {current.multiplier}</span>
            </div>
            <div className={`sim-hud-tile ${allPlaced ? 'highlight-green' : ''}`}>
              <span className="sim-hud-label">Bays Ready:</span>
              <span className="sim-hud-value">
                {[verifiedBays.hundreds, verifiedBays.tens, verifiedBays.ones].filter(Boolean).length} / 3
              </span>
            </div>
          </div>

          <div className="sim-visual-main" style={{ gap: '8px' }}>
            <div className="sim-image-stage" style={{ flex: stage === 'inspect_bays' ? 1 : '0 1 56%' }}>
              <img
                src="/images/sim/toy_warehouse_bays.png"
                alt="Sarah's Toy Workshop warehouse bays"
                className="sim-scene-img"
              />
              <div className="sim-hotspot-overlay">
                {(['hundreds', 'tens', 'ones']).map((bay) => {
                  const meta = BAY_META[bay];
                  const isVerified = verifiedBays[bay];
                  const isActive = activeInspectBay === bay;
                  return (
                    <div
                      key={bay}
                      role="button"
                      tabIndex={0}
                      onClick={() => stage === 'inspect_bays' && !isVerified && setActiveInspectBay(bay)}
                      onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && stage === 'inspect_bays' && !isVerified && setActiveInspectBay(bay)}
                      className={`sim-hotspot-zone ${isVerified ? 'zone-done' : isActive ? 'zone-active' : ''}`}
                      style={{ cursor: stage === 'inspect_bays' && !isVerified ? 'pointer' : 'default' }}
                    >
                      <div className="sim-hotspot-top">
                        <span className="sim-hotspot-badge" style={{ borderColor: meta.color, color: meta.color }}>
                          {meta.short}
                        </span>
                      </div>
                      <div className="sim-hotspot-bottom">
                        <div className="sim-hotspot-title">{meta.label}</div>
                        <div className="sim-hotspot-counter">
                          {isVerified ? (
                            <span style={{ color: '#86efac' }}>✓ {pp[bay].value} cars</span>
                          ) : (
                            <span style={{ color: '#fde047' }}>{isActive ? 'Select →' : 'Click to scan'}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Area Model Bays shown cleanly underneath in Stage 2 & 3 */}
            {stage !== 'inspect_bays' && (
              <div className="area-model-strips" style={{ maxWidth: '100%' }}>
                {(['hundreds', 'tens', 'ones']).map((slot) => {
                  const meta = BAY_META[slot];
                  const isPlaced = placed[slot] !== null;
                  const fb = slotFeedback[slot];
                  return (
                    <div
                      key={slot}
                      role="button"
                      tabIndex={0}
                      onClick={() => stage === 'place_partials' && handleSlotClick(slot)}
                      onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && stage === 'place_partials' && handleSlotClick(slot)}
                      className={`area-strip ${slot} ${fb === 'incorrect' ? 'animate-shake' : ''}`}
                      style={{
                        borderStyle: isPlaced ? 'solid' : 'dashed',
                        borderColor: fb === 'incorrect' ? '#ef5350' : isPlaced ? meta.color : selectedChipIdx !== null ? '#fbbf24' : 'rgba(255,255,255,0.28)',
                        cursor: !isPlaced && selectedChipIdx !== null ? 'pointer' : 'default',
                      }}
                    >
                      <div className="area-strip-header" style={{ color: meta.color }}>{meta.short} Bay</div>
                      <div className="area-strip-calc">{pp[slot].value} × {current.multiplier}</div>
                      <div className="area-strip-value" style={{ color: isPlaced ? meta.color : 'var(--text-muted)' }}>
                        {isPlaced ? `${placed[slot].value.toLocaleString()} ✓` : '?'}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Dispatch Manifest + Interactive Controls */}
        <div className="sim-controls-panel">
          <div className="sim-scenario-banner">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2px' }}>
              <strong style={{ color: '#fde047' }}>📦 #{current.dispatchId}</strong>
              <span style={{ color: '#7dd3fc', fontSize: '0.82rem', fontWeight: 800 }}>🚢 {current.route}</span>
            </div>
            <div>{current.note}</div>
            <div className="sim-manifest-mini">
              <div className="sim-manifest-chip"><span>Unit Value</span><strong>£{current.unitPricePounds}</strong></div>
              <div className="sim-manifest-chip"><span>Car Weight</span><strong>{current.gramsPerCar} g</strong></div>
            </div>
          </div>

          {stage === 'inspect_bays' && (
            <div className="sim-step-card accent-gold">
              <div className="sim-step-heading">
                <span>Step 1 · Scan Warehouse Bays</span>
                <span>{current.multiplicand}</span>
              </div>
              {activeInspectBay ? (
                <>
                  <p className="sim-sub-note">
                    In 1 crate of <strong>{current.multiplicand}</strong> cars, how many are in{' '}
                    <strong style={{ color: BAY_META[activeInspectBay].color }}>{BAY_META[activeInspectBay].label}</strong>?
                  </p>
                  <div className="sim-chip-group">
                    {inspectOptionsForBay(activeInspectBay).map(opt => (
                      <button
                        key={opt.value}
                        type="button"
                        className="sim-chip-btn"
                        onClick={() => handleVerifyBayOption(activeInspectBay, opt)}
                      >
                        {opt.value} cars
                      </button>
                    ))}
                  </div>
                  {inspectFeedback === 'incorrect' && (
                    <div className="sim-feedback-box error">Check the place value digit in {current.multiplicand}!</div>
                  )}
                </>
              ) : (
                <div className="sim-feedback-box hint">
                  {allBaysVerified ? 'All bays scanned!' : '👆 Click any unscanned bay on the warehouse image on the left.'}
                </div>
              )}
            </div>
          )}

          {stage === 'place_partials' && (
            <div className="sim-step-card accent-gold">
              <div className="sim-step-heading">
                <span>Step 2 · Match Partial Shipments</span>
                <span>× {current.multiplier} crates</span>
              </div>
              <p className="sim-sub-note">
                {selectedChipIdx !== null
                  ? `Selected ${candidateChips[selectedChipIdx].value.toLocaleString()} — now click the matching bay on the left!`
                  : 'Pick a partial product chip (watch out for 3 distractor traps!), then click its bay on the left.'}
              </p>
              <div className="sim-chip-group">
                {candidateChips.map((chip, idx) => {
                  const isUsed = Object.values(placed).some(p => p && p.id === chip.id);
                  const isSelected = selectedChipIdx === idx;
                  return (
                    <button
                      key={chip.id}
                      type="button"
                      disabled={isUsed}
                      onClick={() => handleChipClick(idx)}
                      className={`sim-chip-btn ${isSelected ? 'active-gold' : ''}`}
                    >
                      {chip.value.toLocaleString()}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {stage === 'sum_total' && (
            <div className={`sim-step-card ${sumFeedback === 'correct' ? 'accent-green' : 'accent-gold'}`}>
              <div className="sim-step-heading">
                <span>Step 3 · Total Export Dispatch</span>
                <span>Sum All 3 Bays</span>
              </div>

              <div className="area-sum-bar">
                <span style={{ color: BAY_META.hundreds.color }}>{pp.hundreds.partial.toLocaleString()}</span>
                <span className="area-sum-plus">+</span>
                <span style={{ color: BAY_META.tens.color }}>{pp.tens.partial.toLocaleString()}</span>
                <span className="area-sum-plus">+</span>
                <span style={{ color: BAY_META.ones.color }}>{pp.ones.partial.toLocaleString()}</span>
                <span className="area-sum-equals">= {sumAnswer || '___'}</span>
              </div>

              {sumFeedback === 'correct' && (
                <div className="sim-feedback-box success">
                  🎉 Cleared! {pp.total.toLocaleString()} cars • Value: £{totalValuePounds} • {totalWeightKg} kg
                </div>
              )}
              {sumFeedback === 'incorrect' && (
                <div className="sim-feedback-box error">Add all three partial shipments carefully!</div>
              )}

              <NumberPad
                onDigit={handleDigit}
                onBackspace={handleBackspace}
                onSubmit={handleSumSubmit}
                disabled={sumFeedback === 'correct'}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
