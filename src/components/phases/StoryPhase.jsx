import React, { useState, useEffect } from 'react';
import { STORY_PANELS } from '../../data/storyContent';
import BaseTenBlockDiagram from '../shared/BaseTenBlockDiagram';
import AreaModelDiagram from '../shared/AreaModelDiagram';
import ColumnAlgorithmDiagram from '../shared/ColumnAlgorithmDiagram';
import { motion, AnimatePresence } from 'framer-motion';
import { useAudio } from '../../utils/audio';

function StoryVisual({ panel }) {
  const { visual, problem } = panel;
  const { multiplicand, multiplier } = problem;

  switch (visual) {
    case 'baseTenBlocks':
    case 'baseTenBlocksRegroup':
      return <BaseTenBlockDiagram multiplicand={multiplicand} copies={multiplier} showRegroup={visual === 'baseTenBlocksRegroup'} />;
    case 'areaModel':
    case 'areaModelSum':
      return <AreaModelDiagram multiplicand={multiplicand} multiplier={multiplier} showSum={visual === 'areaModelSum'} />;
    case 'columnAlgo':
    case 'columnAlgoCarry':
      return <ColumnAlgorithmDiagram multiplicand={multiplicand} multiplier={multiplier} showCarries={visual === 'columnAlgoCarry'} showResult={visual === 'columnAlgoCarry'} />;
    default:
      return null;
  }
}

export default function StoryPhase({ onComplete }) {
  const [panelIndex, setPanelIndex] = useState(0);
  const { playSequence } = useAudio();
  const panel = STORY_PANELS[panelIndex];
  const isLast = panelIndex === STORY_PANELS.length - 1;

  // Play narration for current panel.
  // playSequence stops any prior sequence atomically.
  useEffect(() => {
    return playSequence(panel.narration); // returns cancel function for cleanup
  }, [panelIndex]); // eslint-disable-line react-hooks/exhaustive-deps

  const getImageForPanel = (index) => {
    if (index <= 1) return '/images/story/john_cookies.png';
    if (index <= 3) return '/images/story/sarah_cars.png';
    return '/images/story/yuki_origami.png';
  };

  return (
    <div className="story-screen">
      <div className="story-layout" style={{ width: '100%' }}>
        <AnimatePresence mode="wait">
          <motion.div 
            key={panel.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="story-slide glass-card"
            style={{ padding: '30px' }}
          >
            <div className="story-image-container" style={{ display: 'flex', justifyContent: 'center', backgroundColor: 'transparent', maxHeight: 'none', border: 'none' }}>
              <img src={getImageForPanel(panelIndex)} alt="Story visual" style={{ width: '100%', maxHeight: '350px', objectFit: 'contain', borderRadius: '16px' }} />
            </div>

            <div className="story-content" style={{ textAlign: 'center', marginTop: '20px' }}>
              <div className="story-panel-header" style={{ justifyContent: 'center', marginBottom: '16px' }}>
                <span className={`story-cpa-badge ${panel.cpa}`}>
                  {panel.cpa === 'concrete' ? '🧱 Concrete' : panel.cpa === 'pictorial' ? '🖼️ Pictorial' : '✏️ Abstract'}
                </span>
                <span className="story-country-badge">
                  {panel.country === 'USA' ? '🇺🇸' : panel.country === 'United Kingdom' ? '🇬🇧' : '🇯🇵'} {panel.country} — {panel.character}
                </span>
              </div>

              <div className="story-narration story-text">
                {panel.narration.map((seg, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.15 }}
                    style={{ marginBottom: '12px' }}
                  >
                    {seg.text}
                  </motion.p>
                ))}
              </div>

              <div className="story-visual-area">
                <StoryVisual panel={panel} />
              </div>

              <div style={{ textAlign: 'center', marginTop: '16px', fontSize: '1.2rem', color: 'var(--text-secondary)' }}>
                <strong>{panel.problem.multiplicand} × {panel.problem.multiplier} = {panel.problem.multiplicand * panel.problem.multiplier}</strong>
              </div>
              
              <div className="story-nav" style={{ marginTop: '32px' }}>
                <motion.button 
                  className="btn btn-secondary btn-sm" 
                  onClick={() => setPanelIndex(i => Math.max(0, i - 1))}
                  disabled={panelIndex === 0}
                  style={{ minWidth: '100px' }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  ← Back
                </motion.button>
                <div className="progress-dots" style={{ margin: 0 }}>
                  {STORY_PANELS.map((_, i) => (
                    <div key={i} className={`progress-dot ${i === panelIndex ? 'active' : ''}`} />
                  ))}
                </div>
                {isLast ? (
                  <motion.button 
                    className="btn btn-primary btn-sm" 
                    onClick={onComplete}
                    style={{ minWidth: '100px' }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Try It Yourself! 🧪
                  </motion.button>
                ) : (
                  <motion.button 
                    className="btn btn-primary btn-sm" 
                    onClick={() => setPanelIndex(i => i + 1)}
                    style={{ minWidth: '100px' }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Next →
                  </motion.button>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
