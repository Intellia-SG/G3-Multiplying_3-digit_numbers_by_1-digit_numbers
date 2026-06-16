import React, { useState } from 'react';
import Orbit from '../shared/Orbit';
import BadgePanel from '../gamification/BadgePanel';
import PassportStamps from '../gamification/PassportStamps';

export default function ReflectPhase({ state, onComplete }) {
  const [journalText, setJournalText] = useState('');
  const totalCorrect = (state?.worldScores || []).reduce((s, v) => s + (v || 0), 0);
  const totalStars = (state?.worldScores || []).reduce((s, v) => {
    if (v === null) return s;
    if (v >= 9) return s + 3;
    if (v >= 7) return s + 2;
    if (v >= 6) return s + 1;
    return s;
  }, 0);

  return (
    <div className="reflect-phase">
      <Orbit mood="celebrating" size="lg" />

      <div className="reflect-card">
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', marginBottom: '8px', color: 'var(--gold)' }}>
          🎉 Journey Complete!
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
          You've travelled the world and mastered multiplying 3-digit numbers!
        </p>

        <div className="reflect-summary">
          <div className="reflect-stat">
            <div className="reflect-stat-value">{state?.xp || 0}</div>
            <div className="reflect-stat-label">Total XP</div>
          </div>
          <div className="reflect-stat">
            <div className="reflect-stat-value">{totalStars}/30</div>
            <div className="reflect-stat-label">Stars ⭐</div>
          </div>
          <div className="reflect-stat">
            <div className="reflect-stat-value">{(state?.badges || []).length}/9</div>
            <div className="reflect-stat-label">Badges 🏅</div>
          </div>
          <div className="reflect-stat">
            <div className="reflect-stat-value">{state?.maxStreak || 0}</div>
            <div className="reflect-stat-label">Best Streak 🔥</div>
          </div>
        </div>

        <PassportStamps stamps={state?.passportStamps || []} />
        <BadgePanel badges={state?.badges || []} />

        <div style={{ marginTop: '24px', textAlign: 'left' }}>
          <label style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 600, marginBottom: '8px' }}>
            ✍️ Journal: Which country's shop was trickiest? Why?
          </label>
          <textarea
            className="reflect-journal"
            placeholder="Write your thoughts here..."
            value={journalText}
            onChange={e => setJournalText(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '24px' }}>
          <button className="btn btn-primary" onClick={onComplete}>
            🏠 Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
