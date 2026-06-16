import React from 'react';

export default function PassportStamps({ stamps }) {
  const flags = ['🇺🇸', '🇬🇧', '🇯🇵', '🇦🇺', '🇧🇷', '🇨🇦', '🇪🇬', '🇮🇳', '🇿🇦', '🇫🇷'];

  return (
    <div className="passport-container" style={{ marginTop: '24px' }}>
      <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '12px' }}>Passport</h3>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {stamps.map((earned, i) => (
          <div key={i} style={{
            width: '40px', height: '40px', borderRadius: '50%',
            background: earned ? 'var(--gold)' : 'rgba(255,255,255,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.2rem', filter: earned ? 'none' : 'grayscale(100%)',
            border: earned ? '2px solid white' : '2px dashed rgba(255,255,255,0.3)'
          }}>
            {earned ? flags[i] : '🔒'}
          </div>
        ))}
      </div>
    </div>
  );
}
