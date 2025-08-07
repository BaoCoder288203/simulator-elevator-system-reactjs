import React from 'react';

const CallButtonsPanel = ({ 
  hasActiveCall, 
  isCallButtonDisabled, 
  requestFloor 
}) => {
  return (
    <div className="call-buttons-panel">
      <h2>Call Buttons</h2>
      <div className="call-buttons-list">
        {Array.from({ length: 10 }, (_, i) => {
          const floor = 10 - i;
          
          return (
            <div key={floor} className="call-buttons-row">
              <div className="floor-label">Floor {floor}</div>
              <div className="call-buttons-container">
                <button
                  className={`call-btn up ${hasActiveCall(floor, 'up') ? 'active' : ''}`}
                  disabled={isCallButtonDisabled(floor, 'up')}
                  onClick={() => requestFloor(floor, 'up')}
                  title={`Call elevator going UP from floor ${floor}`}
                >
                  ▲
                </button>
                <button
                  className={`call-btn down ${hasActiveCall(floor, 'down') ? 'active' : ''}`}
                  disabled={isCallButtonDisabled(floor, 'down')}
                  onClick={() => requestFloor(floor, 'down')}
                  title={`Call elevator going DOWN from floor ${floor}`}
                >
                  ▼
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CallButtonsPanel; 