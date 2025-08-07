import React from 'react';
import './App.css';

// Import components
import ElevatorsPanel from './components/ElevatorsPanel';
import CallButtonsPanel from './components/CallButtonsPanel';
import InsideControlsPanel from './components/InsideControlsPanel';
import ElevatorStatusPanel from './components/ElevatorStatusPanel';

// Import custom hook
import useElevatorSocket from './hooks/useElevatorSocket';

function App() {
  const {
    systemState,
    activeCalls,
    requestFloor,
    hasActiveCall,
    isCallButtonDisabled,
    handleDoorControl,
    handleDestinationSelect
  } = useElevatorSocket();

  return (
    <div className="app">
      <header className="app-header">
        <h1>🏢 Elevator System Simulation</h1>
      </header>
      
      <main className="app-main">
        <div className="building-container">
          {/* Elevators Panel - Left side */}
          <ElevatorsPanel systemState={systemState} />

          {/* Call Buttons Panel - Middle */}
          <CallButtonsPanel 
            activeCalls={activeCalls}
            hasActiveCall={hasActiveCall}
            isCallButtonDisabled={isCallButtonDisabled}
            requestFloor={requestFloor}
          />

          {/* Inside Controls Panel - Right side */}
          <InsideControlsPanel 
            systemState={systemState}
            handleDoorControl={handleDoorControl}
            handleDestinationSelect={handleDestinationSelect}
          />

          {/* Elevator Status Panel - Right side */}
          <ElevatorStatusPanel systemState={systemState} />
        </div>
      </main>
    </div>
  );
}

export default App; 