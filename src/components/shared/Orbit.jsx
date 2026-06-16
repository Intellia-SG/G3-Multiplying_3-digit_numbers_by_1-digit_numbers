import React from 'react';

export default function Orbit({ mood = 'idle', size = 'md' }) {
  const sizes = {
    sm: { width: 60, height: 60, fontSize: '1.8rem' },
    md: { width: 80, height: 80, fontSize: '2.2rem' },
    lg: { width: 120, height: 120, fontSize: '3.5rem' },
  };

  let face = '😐';
  let speech = null;

  switch (mood) {
    case 'happy': face = '😃'; break;
    case 'thinking': face = '🤔'; speech = "Let's think..."; break;
    case 'celebrating': face = '🤩'; speech = "Awesome!"; break;
    case 'encouraging': face = '🤗'; speech = "You can do it!"; break;
    case 'idle': default: face = '🙂'; break;
  }

  return (
    <div className="orbit-container">
      {speech && <div className="orbit-speech">{speech}</div>}
      <div 
        className={`orbit-mascot ${mood}`}
        style={sizes[size]}
      >
        {face}
      </div>
    </div>
  );
}
