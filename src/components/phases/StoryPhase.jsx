import React, { useState, useEffect } from 'react';
import '../../styles/StoryPhase.css';
import { BgSymbols } from '../ProgressMap.jsx';
import { STORY_PANELS } from '../../data/storyContent';
import BaseTenBlockDiagram from '../shared/BaseTenBlockDiagram';
import AreaModelDiagram from '../shared/AreaModelDiagram';
import ColumnAlgorithmDiagram from '../shared/ColumnAlgorithmDiagram';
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

const PANEL_TITLES = [
  "John's Liberty Cookie Factory",
  'Regrouping Ones into Tens',
  "Sarah's Thames Toy Workshop",
  'Adding Partial Products',
  "Yuki's Sakura Origami Studio",
  'Carrying in the Standard Algorithm',
];

export default function StoryPhase({ onComplete }) {
  const [panelIndex, setPanelIndex] = useState(0);
  const { playSequence } = useAudio();
  const panel = STORY_PANELS[panelIndex];
  const isLast = panelIndex === STORY_PANELS.length - 1;

  useEffect(() => {
    return playSequence(panel.narration);
  }, [panelIndex]); // eslint-disable-line react-hooks/exhaustive-deps

  const getImageForPanel = (index) => {
    if (index <= 1) return '/images/story/john_cookies.png';
    if (index <= 3) return '/images/story/sarah_cars.png';
    return '/images/story/yuki_origami.png';
  };

  const progressPercent = Math.round(((panelIndex + 1) / STORY_PANELS.length) * 100);
  const flag = panel.country === 'USA' ? '🇺🇸' : panel.country === 'United Kingdom' ? '🇬🇧' : '🇯🇵';
  const cpaLabel = panel.cpa === 'concrete' ? '🧱 Concrete' : panel.cpa === 'pictorial' ? '🖼️ Pictorial' : '✏️ Abstract';

  return (
    <div className="story-wrap select-none">
      <BgSymbols />

      <div className="story-container fade-in-up">
        {/* Story Top Progress Track */}
        <div className="story-progress-bar-row">
          <div className="story-track">
            <div className="story-fill" style={{ width: `${progressPercent}%` }} />
          </div>
          <span className="story-counter-text">
            Slide {panelIndex + 1} of {STORY_PANELS.length}
          </span>
        </div>

        {/* Story Main 2-Column Card */}
        <div className="story-main-card" key={panel.id}>
          {/* Left Column: High-Quality Story Illustration */}
          <div className="story-image-section">
            <div className="story-image-container">
              <img
                src={getImageForPanel(panelIndex)}
                alt={`${panel.character} in ${panel.country}`}
                className="story-full-img"
              />
            </div>
          </div>

          {/* Right Column: Narrative, CPA Visual Diagram, & Equation Callout */}
          <div className="story-content-section">
            <div className="story-badges-row">
              <span className="story-tag-pill">Part {panelIndex + 1} of {STORY_PANELS.length} • {cpaLabel}</span>
              <span className="story-country-pill">{flag} {panel.country} — {panel.character}</span>
            </div>

            <h2 className="story-title">{PANEL_TITLES[panelIndex]}</h2>

            <div>
              {panel.narration.map((seg, i) => (
                <p key={i} className="story-text" style={{ marginBottom: i === 0 ? '6px' : '0' }}>
                  {seg.text}
                </p>
              ))}
            </div>

            <div className="story-diagram-box">
              <StoryVisual panel={panel} />
            </div>

            <div className="story-prompt-pill">
              <span>✨</span>
              <span>
                {panel.problem.multiplicand} × {panel.problem.multiplier} ={' '}
                {panel.id % 2 === 1 ? panel.problem.multiplicand * panel.problem.multiplier : '?'}
              </span>
              <span>✨</span>
            </div>
          </div>
        </div>

        {/* Footer Navigation Row */}
        <div className="story-footer-nav">
          <button
            onClick={() => setPanelIndex(i => Math.max(0, i - 1))}
            disabled={panelIndex === 0}
            className="btn btn-outline btn-sm"
          >
            ← Back
          </button>

          <div className="story-dots-center">
            {STORY_PANELS.map((s, i) => (
              <button
                key={s.id}
                onClick={() => setPanelIndex(i)}
                className={`story-nav-dot ${i === panelIndex ? 'active' : i < panelIndex ? 'done' : ''}`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          {isLast ? (
            <button onClick={onComplete} className="btn btn-primary btn-sm">
              Enter Lab 🧪
            </button>
          ) : (
            <button onClick={() => setPanelIndex(i => i + 1)} className="btn btn-primary btn-sm">
              Next →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
