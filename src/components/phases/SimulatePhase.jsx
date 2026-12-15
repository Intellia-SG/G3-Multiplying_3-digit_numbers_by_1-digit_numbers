import React, { useState, useEffect } from 'react';
import '../../styles/SimulatePhase.css';
import '../../styles/Stations.css';
import { BgSymbols } from '../ProgressMap.jsx';
import PackBoxesStation from '../simulations/PackBoxesStation';
import SplitAndAddStation from '../simulations/SplitAndAddStation';
import ColumnClimbStation from '../simulations/ColumnClimbStation';
import { useAudio } from '../../utils/audio';
import { simulateStationNarrations } from '../../utils/narration';

const STATIONS = [
  { id: 0, name: 'Station 1: USA Cookie Line', icon: '🍪' },
  { id: 1, name: 'Station 2: UK Toy Warehouse', icon: '🚗' },
  { id: 2, name: 'Station 3: Japan Origami Studio', icon: '🕊️' },
];

export default function SimulatePhase({ simStationsComplete, onStationComplete, onComplete }) {
  const [activeStation, setActiveStation] = useState(0);
  const [replaying, setReplaying] = useState([false, false, false]);
  const { playSequence } = useAudio();

  useEffect(() => {
    const segs = simulateStationNarrations[activeStation];
    if (segs) return playSequence(segs);
  }, [activeStation]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleStationDone = (stationIndex) => {
    if (onStationComplete) onStationComplete(stationIndex);
    setReplaying(prev => {
      const next = [...prev];
      next[stationIndex] = false;
      return next;
    });
  };

  const handleReplay = (stationIndex) => {
    setReplaying(prev => {
      const next = [...prev];
      next[stationIndex] = true;
      return next;
    });
  };

  const handlePrev = () => {
    if (activeStation > 0) setActiveStation(s => s - 1);
  };

  const handleNext = () => {
    if (activeStation < 2) {
      setActiveStation(s => s + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="sim-wrap select-none">
      <BgSymbols />

      <div className="sim-card glass-card fade-in-up">
        {/* Top Station Tab Bar */}
        <div className="sim-tabs" role="tablist">
          <div className="sim-tabs-group">
            {STATIONS.map((st) => {
              const isDone = simStationsComplete[st.id];
              return (
                <button
                  key={st.id}
                  role="tab"
                  aria-selected={activeStation === st.id}
                  className={`sim-tab ${activeStation === st.id ? 'active' : ''} ${isDone ? 'completed' : ''}`}
                  onClick={() => setActiveStation(st.id)}
                >
                  <span className="tab-icon">{isDone ? '✅' : st.icon}</span>
                  <span>{st.name}</span>
                </button>
              );
            })}
          </div>

          <span className="sim-lab-badge">
            Simulation Lab • Station {activeStation + 1} of 3
          </span>
        </div>

        {/* Station Main 2-Column Content Area */}
        <div className="sim-station-area" role="tabpanel" key={activeStation}>
          {activeStation === 0 && (
            <PackBoxesStation
              isComplete={simStationsComplete[0] && !replaying[0]}
              onComplete={() => handleStationDone(0)}
              onReplay={() => handleReplay(0)}
            />
          )}
          {activeStation === 1 && (
            <SplitAndAddStation
              isComplete={simStationsComplete[1] && !replaying[1]}
              onComplete={() => handleStationDone(1)}
              onReplay={() => handleReplay(1)}
            />
          )}
          {activeStation === 2 && (
            <ColumnClimbStation
              isComplete={simStationsComplete[2] && !replaying[2]}
              onComplete={() => handleStationDone(2)}
              onReplay={() => handleReplay(2)}
            />
          )}
        </div>

        {/* Bottom Footer Navigation */}
        <div className="sim-footer">
          <button
            className="btn btn-outline"
            onClick={handlePrev}
            disabled={activeStation === 0}
          >
            ← Prev Station
          </button>

          <div className="sim-progress-dots">
            {STATIONS.map((st) => (
              <button
                key={st.id}
                className={`sim-dot ${activeStation === st.id ? 'active' : simStationsComplete[st.id] ? 'done' : ''}`}
                onClick={() => setActiveStation(st.id)}
                aria-label={`Switch to ${st.name}`}
              />
            ))}
          </div>

          <button
            className={activeStation === 2 || simStationsComplete.every(Boolean) ? 'btn btn-green' : 'btn btn-primary'}
            onClick={handleNext}
          >
            {activeStation === 2 ? 'Go to Play 🎮' : 'Next Station →'}
          </button>
        </div>
      </div>
    </div>
  );
}
