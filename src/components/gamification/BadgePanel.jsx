import React from 'react';
import { BADGES } from '../../utils/badgeEngine';

export default function BadgePanel({ badges = [] }) {
  return (
    <div className="badge-panel" style={{ marginTop: '12px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '12px' }}>
        {BADGES.map(badgeDef => {
          const isUnlocked = badges.includes(badgeDef.id);
          const emoji = badgeDef.label.split(' ')[0];
          const titleText = badgeDef.label.replace(emoji, '').trim();

          return (
            <div
              key={badgeDef.id}
              className={`badge-item ${isUnlocked ? 'unlocked' : 'locked'}`}
              title={badgeDef.description}
              style={{
                background: isUnlocked ? 'rgba(255, 230, 109, 0.14)' : 'rgba(255,255,255,0.05)',
                border: isUnlocked ? '1.5px solid var(--gold)' : '1px dashed rgba(255,255,255,0.18)',
                padding: '12px 10px',
                borderRadius: '14px',
                textAlign: 'center',
                opacity: isUnlocked ? 1 : 0.45,
              }}
            >
              <div style={{ fontSize: '1.8rem', marginBottom: '6px' }}>
                {isUnlocked ? emoji : '🔒'}
              </div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: isUnlocked ? 'var(--gold-light)' : 'var(--text-secondary)' }}>
                {titleText}
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '4px', lineHeight: 1.3 }}>
                {badgeDef.description}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
