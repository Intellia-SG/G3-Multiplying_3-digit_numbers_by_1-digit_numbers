import React from 'react';
import { WORLD_CONFIG } from '../../data/worldConfig';

export default function PassportStamps({ stamps }) {
  const flags = ['🇺🇸', '🇬🇧', '🇯🇵', '🇮🇳', '🇧🇷', '🇪🇬', '🇦🇺', '🇲🇽', '🇫🇷', '🇰🇪'];

  return (
    <div className="passport-container" style={{ marginTop: '24px' }}>
      <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '12px' }}>World Passport</h3>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {stamps.map((earned, i) => {
          const world = WORLD_CONFIG[i];
          return (
            <div
              key={i}
              title={world ? `${world.country} — ${world.business}` : `Country ${i + 1}`}
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                background: earned ? 'var(--gold)' : 'rgba(255,255,255,0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.3rem',
                filter: earned ? 'none' : 'grayscale(100%)',
                border: earned ? '2px solid white' : '2px dashed rgba(255,255,255,0.25)',
                transition: 'all 0.25s ease',
              }}
            >
              {earned ? flags[i] : '🔒'}
            </div>
          );
        })}
      </div>
    </div>
  );
}
