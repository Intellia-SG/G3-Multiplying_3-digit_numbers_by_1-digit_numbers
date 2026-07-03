import React, { useState } from 'react';
import { motion } from 'framer-motion';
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
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}
      >
        <div className="certificate">
          <div className="certificate-header">Journey Complete!</div>
          <div className="certificate-title">🎉 Multiply & Explore</div>
          <div className="certificate-topic">You've mastered 3-digit × 1-digit multiplication!</div>

          <div className="certificate-stats">
            <div className="certificate-stat">
              <div className="certificate-stat-value">{state?.xp || 0}</div>
              <div className="certificate-stat-label">Total XP</div>
            </div>
            <div className="certificate-stat">
              <div className="certificate-stat-value">{totalStars}/30</div>
              <div className="certificate-stat-label">Stars ⭐</div>
            </div>
            <div className="certificate-stat">
              <div className="certificate-stat-value">{(state?.badges || []).length}/9</div>
              <div className="certificate-stat-label">Badges 🏅</div>
            </div>
          </div>

          <PassportStamps stamps={state?.passportStamps || []} />
        </div>

        <div className="reflect-card" style={{ maxWidth: '600px' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginBottom: '16px', color: 'var(--gold)' }}>
            🏅 Your Badges
          </h3>
          <BadgePanel badges={state?.badges || []} />

          <div style={{ marginTop: '24px', textAlign: 'left' }}>
            <label style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 600, marginBottom: '8px', color: 'var(--text-primary)' }}>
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
            <motion.button
              className="btn btn-primary btn-lg"
              onClick={onComplete}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🏠 Back to Home
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
