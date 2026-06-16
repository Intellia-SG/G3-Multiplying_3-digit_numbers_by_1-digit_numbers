import React, { useState } from 'react';
import { STORY_PANELS } from '../../data/storyContent';
import BaseTenBlockDiagram from '../shared/BaseTenBlockDiagram';
import AreaModelDiagram from '../shared/AreaModelDiagram';
import ColumnAlgorithmDiagram from '../shared/ColumnAlgorithmDiagram';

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
  const panel = STORY_PANELS[panelIndex];
  const isLast = panelIndex === STORY_PANELS.length - 1;

  return (
    <div className="story-phase">
      <div className="progress-dots">
        {STORY_PANELS.map((_, i) => (
          <div key={i} className={`progress-dot ${i === panelIndex ? 'active' : i < panelIndex ? 'completed' : ''}`} />
        ))}
      </div>

      <div className="story-panel" key={panel.id}>
        <div className="story-panel-header">
          <span className={`story-cpa-badge ${panel.cpa}`}>
            {panel.cpa === 'concrete' ? '🧱 Concrete' : panel.cpa === 'pictorial' ? '🖼️ Pictorial' : '✏️ Abstract'}
          </span>
          <span className="story-country-badge">
            {panel.country === 'USA' ? '🇺🇸' : panel.country === 'United Kingdom' ? '🇬🇧' : '🇯🇵'} {panel.country} — {panel.character}
          </span>
        </div>

        <div className="story-narration">
          {panel.narration.map((seg, i) => (
            <p key={i} style={{ marginBottom: '12px' }}>
              {seg.text}
            </p>
          ))}
        </div>

        <div className="story-visual-area">
          <StoryVisual panel={panel} />
        </div>

        <div style={{ textAlign: 'center', marginTop: '16px', fontSize: '1rem', color: 'var(--text-secondary)' }}>
          <strong>{panel.problem.multiplicand} × {panel.problem.multiplier} = {panel.problem.multiplicand * panel.problem.multiplier}</strong>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '12px' }}>
        {panelIndex > 0 && (
          <button className="btn btn-outline btn-sm" onClick={() => setPanelIndex(i => i - 1)}>
            ← Back
          </button>
        )}
        {isLast ? (
          <button className="btn btn-primary" onClick={onComplete}>
            Try It Yourself! 🧪
          </button>
        ) : (
          <button className="btn btn-secondary" onClick={() => setPanelIndex(i => i + 1)}>
            Next →
          </button>
        )}
      </div>
    </div>
  );
}
