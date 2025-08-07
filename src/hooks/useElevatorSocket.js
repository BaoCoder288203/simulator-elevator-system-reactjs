import { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';

const useElevatorSocket = () => {
  const [socket, setSocket] = useState(null);
  const socketRef = useRef(null);
  const [systemState, setSystemState] = useState({
    elevators: [
      { id: 1, currentFloor: 1, direction: 'idle', isMoving: false, doorStatus: 'closed', requests: [] },
      { id: 2, currentFloor: 1, direction: 'idle', isMoving: false, doorStatus: 'closed', requests: [] },
      { id: 3, currentFloor: 1, direction: 'idle', isMoving: false, doorStatus: 'closed', requests: [] }
    ],
    totalRequests: 0,
    activeElevators: 0
  });

  const [activeCalls, setActiveCalls] = useState({
    1: { up: false, down: false },
    2: { up: false, down: false },
    3: { up: false, down: false },
    4: { up: false, down: false },
    5: { up: false, down: false },
    6: { up: false, down: false },
    7: { up: false, down: false },
    8: { up: false, down: false },
    9: { up: false, down: false },
    10: { up: false, down: false }
  });

  useEffect(() => {
    if (!socketRef.current) {
      const newSocket = io('http://localhost:5000');
      socketRef.current = newSocket;
      setSocket(newSocket);

      newSocket.on('systemState', (state) => {
        setSystemState(state);
      });

      newSocket.on('elevatorPosition', (data) => {
        setSystemState(prev => ({
          ...prev,
          elevators: prev.elevators.map(elevator => 
            elevator.id === data.elevatorId 
              ? {
                  ...elevator,
                  currentFloor: data.currentFloor,
                  direction: data.direction,
                  isMoving: data.isMoving
                }
              : elevator
          )
        }));
      });

      newSocket.on('elevatorArrived', (data) => {
        setSystemState(prev => ({
          ...prev,
          elevators: prev.elevators.map(elevator => 
            elevator.id === data.elevatorId 
              ? {
                  ...elevator,
                  currentFloor: data.floor,
                  isMoving: false,
                  requests: data.elevator.requests
                }
              : elevator
          )
        }));

        const currentFloor = data.floor;
        const servedRequests = data.servedRequests || [];
        
        if (servedRequests.length > 0) {
          setActiveCalls(prev => {
            const updatedCalls = { ...prev };
            
            servedRequests.forEach(request => {
              if (request.direction && updatedCalls[currentFloor]) {
                updatedCalls[currentFloor] = {
                  ...updatedCalls[currentFloor],
                  [request.direction]: false
                };
              }
            });
            
            return updatedCalls;
          });
        } else {
          if (activeCalls[currentFloor]) {
            setActiveCalls(prev => ({
              ...prev,
              [currentFloor]: {
                up: false,
                down: false
              }
            }));
          }
        }
      });

      newSocket.on('doorStatus', (data) => {
        setSystemState(prev => ({
          ...prev,
          elevators: prev.elevators.map(elevator => 
            elevator.id === data.elevatorId 
              ? {
                  ...elevator,
                  doorStatus: data.status
                }
              : elevator
          )
        }));
      });
    }

    return () => {
      if (socketRef.current) {
        socketRef.current.close();
        socketRef.current = null;
      }
    };
  }, []);

  const requestFloor = (floor, direction = null) => {
    if (direction === 'up' && floor >= 10) {
      return;
    }
    if (direction === 'down' && floor <= 1) {
      return;
    }

    if (activeCalls[floor][direction]) {
      return;
    }

    setActiveCalls(prev => ({
      ...prev,
      [floor]: {
        ...prev[floor],
        [direction]: true
      }
    }));

    if (socketRef.current) {
      socketRef.current.emit('requestFloor', { floor, direction });
    }
  };

  const hasActiveCall = (floor, direction) => {
    return activeCalls[floor][direction];
  };

  const isCallButtonDisabled = (floor, direction) => {
    if (direction === 'up' && floor >= 10) return true;
    if (direction === 'down' && floor <= 1) return true;
    
    return false;
  };

  const handleDoorControl = (elevatorId, action) => {
    if (socketRef.current) {
      socketRef.current.emit('doorControl', { elevatorId, action });
    }
  };

  const handleDestinationSelect = (elevatorId, floor) => {
    if (socketRef.current) {
      socketRef.current.emit('destinationRequest', { elevatorId, floor });
    }
  };

  return {
    systemState,
    activeCalls,
    requestFloor,
    hasActiveCall,
    isCallButtonDisabled,
    handleDoorControl,
    handleDestinationSelect
  };
};

export default useElevatorSocket; 