import React, { useState } from 'react';
import PackBoxesStation from '../simulations/PackBoxesStation';
import SplitAndAddStation from '../simulations/SplitAndAddStation';
import ColumnClimbStation from '../simulations/ColumnClimbStation';

const STATIONS = [
  { id: 0, label: '📦 Pack the Boxes', cpa: 'Concrete' },
  { id: 1, label: '📐 Split & Add', cpa: 'Pictorial' },
  { id: 2, label: '✏️ Column Climb', cpa: 'Abstract' },
];

export default function SimulatePhase({ simStationsComplete, onStationComplete, onComplete }) {
  const [activeStation, setActiveStation] = useState(0);
  const allComplete = simStationsComplete.every(Boolean);

  const handleStationDone = (stationIndex) => {
    if (onStationComplete) onStationComplete(stationIndex);
    // Auto-advance to next incomplete station
    if (stationIndex < 2 && !simStationsComplete[stationIndex + 1]) {
      setActiveStation(stationIndex + 1);
    }
  };

  return (
    <div className="simulate-phase">
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: 'var(--gold)', textAlign: 'center' }}>
        🧪 Simulation Lab
      </h2>
      <p style={{ color: 'var(--text-secondary)', textAlign: 'center', maxWidth: '500px' }}>
        Practice with three different strategies before your world tour quiz!
      </p>

      <div className="sim-tabs">
        {STATIONS.map(station => (
          <button
            key={station.id}
            className={`sim-tab ${activeStation === station.id ? 'active' : ''} ${simStationsComplete[station.id] ? 'completed' : ''}`}
            onClick={() => setActiveStation(station.id)}
          >
            {simStationsComplete[station.id] ? '✅ ' : ''}{station.label}
          </button>
        ))}
      </div>

      <div className="sim-station-area">
        {activeStation === 0 && (
          <PackBoxesStation
            isComplete={simStationsComplete[0]}
            onComplete={() => handleStationDone(0)}
          />
        )}
        {activeStation === 1 && (
          <SplitAndAddStation
            isComplete={simStationsComplete[1]}
            onComplete={() => handleStationDone(1)}
          />
        )}
        {activeStation === 2 && (
          <ColumnClimbStation
            isComplete={simStationsComplete[2]}
            onComplete={() => handleStationDone(2)}
          />
        )}
      </div>

      {allComplete && (
        <button className="btn btn-primary btn-lg" onClick={onComplete} style={{ marginTop: '16px' }}>
          🌍 Start World Tour Quiz!
        </button>
      )}
    </div>
  );
}
