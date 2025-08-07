// Utility functions for elevator system

// Validate floor number
export const isValidFloor = (floor) => {
  return floor >= 1 && floor <= 10;
};

// Validate direction
export const isValidDirection = (direction) => {
  return ['up', 'down', 'idle'].includes(direction);
};

// Check if call button should be disabled for boundary floors
export const isBoundaryFloor = (floor, direction) => {
  if (direction === 'up' && floor >= 10) return true;
  if (direction === 'down' && floor <= 1) return true;
  return false;
};

// Format floor number with leading zero
export const formatFloorNumber = (floor) => {
  return String(floor).padStart(2, '0');
};

// Get elevator status color
export const getElevatorStatusColor = (elevator) => {
  if (elevator.isMoving) return '#e74c3c'; // Red for moving
  if (elevator.doorStatus === 'open') return '#f39c12'; // Orange for open door
  return '#27ae60'; // Green for idle
};

// Get elevator status text
export const getElevatorStatusText = (elevator) => {
  if (elevator.isMoving) return 'MOVING';
  if (elevator.doorStatus === 'open') return 'DOOR OPEN';
  return 'STOPPED';
};

// Check if elevator is at specific floor
export const isElevatorAtFloor = (elevator, floor) => {
  return elevator.currentFloor === floor;
};

// Check if elevator has destination request for specific floor
export const hasDestinationRequest = (elevator, floor) => {
  return elevator.requests?.some(req => req.floor === floor && req.type === 'destination');
};

// Check if elevator is current floor
export const isCurrentFloor = (elevator, floor) => {
  return elevator.currentFloor === floor;
};

// Get active requests count for elevator
export const getActiveRequestsCount = (elevator) => {
  return elevator.requests?.filter(req => req.type === 'destination').length || 0;
};

// Get total requests count for elevator
export const getTotalRequestsCount = (elevator) => {
  return (elevator.requests || []).length;
};

// Get system status color
export const getSystemStatusColor = (systemState) => {
  if (!systemState.elevators || !Array.isArray(systemState.elevators)) {
    return '#27ae60';
  }
  
  const movingElevators = systemState.elevators.filter(e => e.isMoving).length;
  if (movingElevators > 0) return '#e74c3c';
  
  const openDoors = systemState.elevators.filter(e => e.doorStatus === 'open').length;
  if (openDoors > 0) return '#f39c12';
  
  return '#27ae60';
};

// Get system status text
export const getSystemStatusText = (systemState) => {
  if (!systemState.elevators || !Array.isArray(systemState.elevators)) {
    return 'IDLE';
  }
  
  const movingElevators = systemState.elevators.filter(e => e.isMoving).length;
  if (movingElevators > 0) return 'ACTIVE';
  
  return 'IDLE';
}; 