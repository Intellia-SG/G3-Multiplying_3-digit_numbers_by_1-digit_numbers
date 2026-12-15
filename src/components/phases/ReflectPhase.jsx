import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import '../../styles/ReflectPhase.css';
import { BgSymbols } from '../ProgressMap.jsx';
import BadgePanel from '../gamification/BadgePanel';
import PassportStamps from '../gamification/PassportStamps';
import { useAudio } from '../../utils/audio';
import { reflectPhaseNarration, reflectCompleteNarration } from '../../utils/narration';

const JOURNAL_STORAGE_KEY = 'intellia_mult3x1_reflect_journal';

const REFLECT_QUESTIONS = [
  {
    q: '1. When multiplying 124 × 4 using base-ten blocks, what happens to 16 ones?',
    options: [
      '10 ones regroup into 1 ten, leaving 6 ones behind',
      'All 16 ones stay in the ones column without changing',
      '10 ones disappear from the total',
    ],
    correct: 0,
  },
  {
    q: '2. How does the Area Model help solve 213 × 3?',
    options: [
      'Split 213 into 200 + 10 + 3, multiply each part by 3, then add 600 + 30 + 9',
      'Multiply only 200 × 3 and ignore the tens and ones',
      'Add 213 + 3 instead of multiplying',
    ],
    correct: 0,
  },
  {
    q: '3. In the standard vertical column algorithm, which direction do we multiply and carry?',
    options: [
      'From right to left (Ones → Tens → Hundreds), carrying extras left',
      'From left to right (Hundreds → Tens → Ones), ignoring carries',
      'Only multiply the middle tens digit',
    ],
    correct: 0,
  },
];

export default function ReflectPhase({ state, onRestart, onComplete }) {
  const { playSequence } = useAudio();
  const narrated = useRef(false);
  const [answers, setAnswers] = useState({});
  const [journal, setJournal] = useState(() => {
    try {
      return localStorage.getItem(JOURNAL_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!narrated.current) {
      narrated.current = true;
      return playSequence(reflectPhaseNarration);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    try {
      localStorage.setItem(JOURNAL_STORAGE_KEY, journal);
    } catch {
      // ignore
    }
  }, [journal]);

  const completedWorldsCount = (state?.worldScores || []).filter(s => s !== null && s >= 6).length;
  const totalStars = (state?.worldScores || []).reduce((s, v) => {
    if (v === null) return s;
    if (v >= 9) return s + 3;
    if (v >= 7) return s + 2;
    if (v >= 6) return s + 1;
    return s;
  }, 0);

  const handleSubmit = () => {
    setSubmitted(true);
    playSequence(reflectCompleteNarration);
    try {
      confetti({ particleCount: 140, spread: 75, origin: { y: 0.6 } });
    } catch {
      // ignore
    }
  };

  if (submitted) {
    return (
      <div className="reflect-wrap select-none">
        <BgSymbols />

        <div className="trophy-card glass-card anim-bounce-in">
          <div className="trophy-icon">🏆</div>
          <h1 className="trophy-title headline">Multiply &amp; Explore Grand Master!</h1>
          <p className="trophy-sub subheadline" style={{ color: 'var(--gold)' }}>
            3-Digit × 1-Digit Multiplication Complete ✅
          </p>

          <div className="trophy-stats">
            <div className="trophy-stat">
              <span className="stat-value number-display">{completedWorldsCount}</span>
              <span className="stat-label label-text">/ 10 Countries</span>
            </div>
            <div className="trophy-stat">
              <span className="stat-value number-display">{state?.xp || 0}</span>
              <span className="stat-label label-text">XP Earned ⭐</span>
            </div>
            <div className="trophy-stat">
              <span className="stat-value number-display">{state?.maxStreak || 0}</span>
              <span className="stat-label label-text">Best Streak 🔥</span>
            </div>
          </div>

          <div className="trophy-stars">
            {[...Array(Math.min(Math.max(totalStars, 1), 30))].map((_, i) => (
              <span key={i} style={{ fontSize: '1.2rem' }} className="anim-bounce-in">⭐</span>
            ))}
          </div>

          <PassportStamps stamps={state?.passportStamps || []} />

          <div className="trophy-badges">
            <p className="label-text" style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '8px' }}>
              Badges ({(state?.badges || []).length}/9 Unlocked)
            </p>
            <BadgePanel badges={state?.badges || []} />
          </div>

          <div className="trophy-actions">
            <button className="btn btn-primary" onClick={onRestart || onComplete}>
              🔄 Play Again
            </button>
            <button className="btn btn-outline" onClick={onComplete}>
              🏠 Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="reflect-wrap select-none">
      <BgSymbols />

      <div className="reflect-card glass-card anim-slide-up">
        <div className="reflect-header">
          <span className="reflect-badge">📓 Learning Reflection &amp; Scorecard</span>
          <h2 className="reflect-title subheadline">Reflect on Your Multiplication Journey</h2>
        </div>

        <div className="mascot-row-wrap mascot-sm">
          <div className="mascot-avatar-circle">
            <span>🤖</span>
          </div>
          <div className="mascot-speech-bubble anim-fade-in">
            Let's review your three multiplication strategies and unlock your World Tour Scorecard!
          </div>
        </div>

        <div className="reflect-takeaways">
          <h3 className="reflect-takeaways-title">📌 Key Multiplication Takeaways</h3>
          <ul className="takeaways-list">
            <li>
              <span className="takeaway-icon">🧱</span>
              <span><strong>Base-Ten Packing (Concrete):</strong> Group hundreds, tens, and ones. Whenever a column reaches 10 or more, regroup 10 of that unit into 1 of the next larger unit.</span>
            </li>
            <li>
              <span className="takeaway-icon">📐</span>
              <span><strong>Area Model Split (Pictorial):</strong> Break a 3-digit number into <em>Hundreds + Tens + Ones</em>, multiply each part by the 1-digit factor, and add the partial products.</span>
            </li>
            <li>
              <span className="takeaway-icon">✏️</span>
              <span><strong>Column Algorithm (Abstract):</strong> Multiply right-to-left (Ones → Tens → Hundreds), writing the ones digit of each step and carrying any tens left.</span>
            </li>
            <li>
              <span className="takeaway-icon">🧮</span>
              <span><strong>Estimation Check:</strong> Round the 3-digit number to the nearest hundred first to verify your exact answer is reasonable!</span>
            </li>
          </ul>
        </div>

        <div className="reflect-quiz-container">
          <p className="body-text" style={{ color: 'var(--gold)', fontWeight: 800 }}>
            🧠 Concept Reflection Check:
          </p>
          {REFLECT_QUESTIONS.map((qObj, qIdx) => (
            <div key={qIdx} className="reflect-q-item">
              <p className="reflect-q-text">{qObj.q}</p>
              <div className="reflect-opt-row">
                {qObj.options.map((opt, oIdx) => {
                  const isSelected = answers[qIdx] === oIdx;
                  return (
                    <button
                      key={oIdx}
                      className={`reflect-opt-btn ${isSelected ? 'selected' : ''}`}
                      onClick={() => setAnswers(prev => ({ ...prev, [qIdx]: oIdx }))}
                    >
                      <span>{isSelected ? '✓ ' : ''}{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="reflect-journal">
          <label className="reflect-label body-text" htmlFor="journal-input">
            Which strategy helped you solve 3-digit × 1-digit problems fastest and why?
          </label>
          <textarea
            id="journal-input"
            className="reflect-textarea"
            placeholder="e.g. Splitting into hundreds, tens, and ones made mental multiplication easy!"
            value={journal}
            onChange={e => setJournal(e.target.value)}
            rows={2}
          />
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '4px' }}>
            <span style={{ fontSize: '0.8rem', color: '#a0a0b8', alignSelf: 'center' }}>Quick insert:</span>
            {[
              '10 ones regroup into 1 ten',
              'Area model splits H + T + O clearly',
              'Multiply right-to-left and carry extras',
              'Rounding first checks if my answer makes sense',
            ].map(ex => (
              <button key={ex} type="button" onClick={() => setJournal(ex)} className="quick-insert-btn">
                ✨ {ex}
              </button>
            ))}
          </div>
        </div>

        <div className="reflect-stats">
          <div className="reflect-stat-pill">⭐ {state?.xp || 0} XP Earned</div>
          <div className="reflect-stat-pill">✅ {completedWorldsCount}/10 Countries Mastered</div>
          <div className="reflect-stat-pill">🔥 Best Streak: {state?.maxStreak || 0}</div>
        </div>

        <div className="reflect-actions">
          <button className="btn btn-primary btn-lg" onClick={handleSubmit}>
            🌟 Submit Reflection &amp; View Trophy Scorecard!
          </button>
        </div>
      </div>
    </div>
  );
}
