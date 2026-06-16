import React from 'react';
import { BADGES } from '../../utils/badgeEngine';

export default function BadgePanel({ badges = [] }) {
  if (badges.length === 0) return null;

  return (
    <div className="badge-panel" style={{ marginTop: '24px' }}>
      <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '12px' }}>Your Badges</h3>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        {badges.map(badgeId => {
          const badgeDef = BADGES.find(b => b.id === badgeId);
          if (!badgeDef) return null;
          
          return (
            <div key={badgeId} className="badge-item" title={badgeDef.desc} style={{
              background: 'rgba(255,255,255,0.1)', padding: '12px', borderRadius: '12px', textAlign: 'center', width: '100px'
            }}>
              <div style={{ fontSize: '2rem', marginBottom: '8px' }}>{badgeDef.icon}</div>
              <div style={{ fontSize: '0.8rem', fontWeight: 600 }}>{badgeDef.label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
