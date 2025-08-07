import React from 'react';

const InsideControlsPanel = ({ 
  systemState, 
  handleDoorControl, 
  handleDestinationSelect 
}) => {
  return (
    <div className="inside-controls-panel">
      <h2>🎯 Inside Controls</h2>
      <div className="inside-controls-grid">
        {systemState.elevators?.map((elevator) => (
          <div key={elevator.id} className="elevator-control-panel">
            <div className="elevator-control-header">
              <h3>Elevator {elevator.id}</h3>
              <div className={`elevator-status-indicator ${elevator.isMoving ? 'moving' : 'stopped'}`}>
                {elevator.isMoving ? 'MOVING' : 'STOPPED'}
              </div>
            </div>
            
            <div className="elevator-control-info">
              <div className="info-item">
                <span>Floor:</span> {elevator.currentFloor}
              </div>
              <div className="info-item">
                <span>Door:</span> {elevator.doorStatus.toUpperCase()}
              </div>
            </div>

            <div className="door-controls">
              <button
                className="door-control-btn open"
                onClick={() => handleDoorControl(elevator.id, 'open')}
                title={`Keep door open - Elevator ${elevator.id}`}
              >
                🔓 Open
              </button>
              <button
                className="door-control-btn close"
                onClick={() => handleDoorControl(elevator.id, 'close')}
                title={`Close door - Elevator ${elevator.id}`}
              >
                🔒 Close
              </button>
            </div>

            <div className="floor-buttons-section">
              <div className="floor-buttons-title">Select Destination:</div>
              <div className="floor-buttons-grid">
                {Array.from({ length: 10 }, (_, i) => {
                  const floor = i + 1;
                  const isDestination = elevator.requests?.some(req => req.floor === floor && req.type === 'destination');
                  const isCurrentFloor = floor === elevator.currentFloor;
                  
                  return (
                    <button
                      key={floor}
                      className={`floor-btn ${isCurrentFloor ? 'current' : ''} ${isDestination ? 'destination' : ''}`}
                      disabled={isCurrentFloor || isDestination}
                      onClick={() => handleDestinationSelect(elevator.id, floor)}
                    >
                      {floor === 1 ? '🏠' : floor}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="elevator-control-footer">
              Active Requests: {elevator.requests?.filter(req => req.type === 'destination').length || 0}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InsideControlsPanel; 