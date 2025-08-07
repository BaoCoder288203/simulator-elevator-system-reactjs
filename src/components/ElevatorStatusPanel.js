import React from 'react';

const ElevatorStatusPanel = ({ systemState }) => {
  return (
    <div className="elevator-status-panel">
      <h2>📊 Elevator Status</h2>
      <div className="elevator-status-list">
        {systemState.elevators?.map((elevator) => (
          <div key={elevator.id} className="elevator-status-item">
            <div className="elevator-status-header">
              <div className="elevator-title">E{elevator.id}</div>
              <div className={`status ${elevator.isMoving ? 'moving' : 'stopped'}`}>
                {elevator.isMoving ? 'MOVING' : 'STOPPED'}
              </div>
            </div>
            <div className="elevator-status-details">
              <div className="status-detail">
                <span>Floor:</span> {elevator.currentFloor}
              </div>
              <div className="status-detail">
                <span>Door:</span> {elevator.doorStatus.toUpperCase()}
              </div>
              <div className="status-detail">
                <span>Requests:</span> {(elevator.requests || []).length}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ElevatorStatusPanel; 