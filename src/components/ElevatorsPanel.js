import React from 'react';

const ElevatorsPanel = ({ systemState }) => {
  return (
    <div className="elevators-panel">
      <h2>🚀 Elevators</h2>
      <div className="elevators-display">
        {Array.from({ length: 10 }, (_, i) => {
          const floor = 10 - i;
          
          return (
            <div key={floor} className="elevator-row">
              {[1, 2, 3].map(elevatorId => {
                const elevator = systemState.elevators?.find(e => e.id === elevatorId);
                const isPresent = elevator && elevator.currentFloor === floor;
                
                return (
                  <div key={elevatorId} className="elevator-shaft">
                    {isPresent ? (
                      <div className={`elevator-car ${elevator.isMoving ? 'moving' : ''} ${elevator.doorStatus === 'open' ? 'door-open' : ''}`}>
                        <div className="elevator-id">E{elevatorId}</div>
                        <div className="elevator-display">
                          <span className={`direction up ${elevator.direction === 'up' ? 'active' : ''}`}>▲</span>
                          <span className="floor-number">{String(elevator.currentFloor).padStart(2, '0')}</span>
                          <span className={`direction down ${elevator.direction === 'down' ? 'active' : ''}`}>▼</span>
                        </div>
                      </div>
                    ) : (
                      <div className="elevator-shaft-empty">
                        E{elevatorId}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ElevatorsPanel; 