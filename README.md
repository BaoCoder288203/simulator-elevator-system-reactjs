# 🏢 Elevator System Simulation

A real-time elevator system simulation built with React.js frontend and Node.js backend, featuring Socket.IO for real-time communication.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Installation](#installation)
- [Running the Project](#running-the-project)
- [System Components](#system-components)
- [How It Works](#how-it-works)
- [API Documentation](#api-documentation)
- [Real-time Events](#real-time-events)
- [Call Button Mechanism](#call-button-mechanism)
- [Elevator Algorithm](#elevator-algorithm)
- [File Structure](#file-structure)

## 🎯 Overview

This project simulates a multi-elevator system with real-time communication between a React frontend and Node.js backend. The system manages 3 elevators across 10 floors with intelligent request dispatching and real-time status updates.

## ✨ Features

- **Real-time Communication**: Socket.IO for instant updates
- **Multi-Elevator Management**: 3 elevators with intelligent dispatching
- **Call Button System**: Floor call buttons with light indicators
- **Inside Controls**: Destination selection from inside elevators
- **Door Controls**: Manual door open/close functionality
- **System Reset**: Reset individual elevators or entire system
- **Responsive UI**: Modern, intuitive interface
- **Real-time Status**: Live elevator positions and status

## 🏗️ Architecture

```
┌─────────────────┐    Socket.IO    ┌─────────────────┐
│   React Frontend │ ◄─────────────► │  Node.js Backend │
│                 │                 │                 │
│ • Call Buttons  │                 │ • Elevator Logic │
│ • Inside Controls│                 │ • Request Queue  │
│ • Status Display│                 │ • Dispatcher     │
└─────────────────┘                 └─────────────────┘
```

## 🚀 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup
```bash
cd elevator-system-nodejs
npm install
```

### Frontend Setup
```bash
cd elevator-system-reactjs
npm install
```

## ▶️ Running the Project

### 1. Start Backend Server
```bash
cd elevator-system-nodejs
npm start
```
Server will start on `http://localhost:5000`

### 2. Start Frontend Application
```bash
cd elevator-system-reactjs
npm start
```
Frontend will start on `http://localhost:3000`

### 3. Access the Application
Open your browser and navigate to `http://localhost:3000`

## 🧩 System Components

### Frontend Components

#### 1. **CallButtonsPanel** (`src/components/CallButtonsPanel.js`)
- Displays call buttons for each floor (1-10)
- UP (▲) and DOWN (▼) buttons for each floor
- Visual indicators for active calls
- Prevents duplicate requests

#### 2. **ElevatorsPanel** (`src/components/ElevatorsPanel.js`)
- Real-time elevator position display
- Visual representation of elevator movement
- Door status indicators
- Floor number display

#### 3. **InsideControlsPanel** (`src/components/InsideControlsPanel.js`)
- Destination floor selection
- Door control buttons (Open/Close)
- Individual elevator control panels
- Real-time elevator status

#### 4. **ElevatorStatusPanel** (`src/components/ElevatorStatusPanel.js`)
- Detailed elevator information
- Current floor, direction, and status
- Request queue display
- Activity timestamps

#### 5. **ControlPanel** (`src/components/ControlPanel.js`)
- System-wide controls
- Reset individual elevators
- Reset entire system
- System statistics

### Backend Services

#### 1. **ElevatorDispatcher** (`src/services/ElevatorDispatcher.js`)
- Manages 3 elevator instances
- Intelligent request dispatching
- Elevator movement coordination
- Real-time state management

#### 2. **Elevator Model** (`src/models/Elevator.js`)
- Individual elevator logic
- State management (floor, direction, doors)
- Request handling
- Status reporting

#### 3. **Socket.IO Controller** (`src/controllers/elevatorController.js`)
- Real-time event handling
- Request processing
- System state broadcasting
- Client connection management

## 🔄 How It Works

### 1. **Call Button Process**
```
User clicks call button
    ↓
Frontend sends request via Socket.IO
    ↓
Backend dispatcher assigns to best elevator
    ↓
Elevator moves to requested floor
    ↓
Elevator arrives and serves request
    ↓
Call button light turns off
```

### 2. **Elevator Movement**
```
Elevator receives request
    ↓
Calculate optimal route
    ↓
Move floor by floor (1 second per floor)
    ↓
Stop at requested floors
    ↓
Open doors, serve requests
    ↓
Close doors and continue
```

### 3. **Real-time Updates**
```
Backend state changes
    ↓
Emit Socket.IO events
    ↓
Frontend receives updates
    ↓
Update UI components
    ↓
User sees real-time changes
```

## 📡 API Documentation

### REST Endpoints

#### Get System Status
```
GET /api/elevator/status
```
Returns current system state including all elevators.

#### Get Elevator Status
```
GET /api/elevator/:id
```
Returns status of specific elevator.

#### Add Floor Request
```
POST /api/elevator/request
Body: { "floor": 5, "direction": "up" }
```
Adds a new floor request to the system.

#### Reset All Elevators
```
POST /api/elevator/reset
```
Resets all elevators to initial state.

#### Reset Specific Elevator
```
POST /api/elevator/:id/reset
```
Resets specific elevator to initial state.

### Socket.IO Events

#### Client → Server
- `requestFloor`: Request elevator to specific floor
- `doorControl`: Control elevator doors
- `destinationRequest`: Set destination from inside elevator
- `resetSystem`: Reset entire system
- `resetElevator`: Reset specific elevator

#### Server → Client
- `systemState`: Current system status
- `elevatorPosition`: Real-time elevator position
- `elevatorArrived`: Elevator reached destination
- `doorStatus`: Door status updates

## 💡 Real-time Events

### Event Flow Example
```javascript
// Client requests floor
socket.emit('requestFloor', { floor: 5, direction: 'up' });

// Server responds with updates
socket.on('systemState', (state) => {
  // Update UI with new system state
});

socket.on('elevatorPosition', (data) => {
  // Update elevator position in real-time
});

socket.on('elevatorArrived', (data) => {
  // Handle elevator arrival and turn off call button
});
```

## 🔘 Call Button Mechanism

### Light Control Logic
```javascript
// Turn ON light when request is made
setActiveCalls(prev => ({
  ...prev,
  [floor]: {
    ...prev[floor],
    [direction]: true
  }
}));

// Turn OFF light when elevator serves request
servedRequests.forEach(request => {
  if (request.direction && updatedCalls[currentFloor]) {
    updatedCalls[currentFloor] = {
      ...updatedCalls[currentFloor],
      [request.direction]: false
    };
  }
});
```

### Visual States
- **Normal**: Gray button
- **Active**: Red button (request being served)
- **Disabled**: Grayed out (invalid floor/direction)

## 🧠 Elevator Algorithm

### Request Dispatching
The system uses a scoring algorithm to assign requests to the best elevator:

```javascript
calculateElevatorScore(elevator, requestFloor, requestDirection) {
  let score = 0;
  const distance = Math.abs(elevator.currentFloor - requestFloor);
  
  score += distance; // Base distance score
  
  // Penalty for opposite direction
  if (elevator.isMoving && elevator.direction !== requestDirection) {
    score += 20;
  }
  
  // Bonus for idle elevator
  if (elevator.direction === 'idle') {
    score -= 5;
  }
  
  // Penalty for existing requests
  score += elevator.requests.length * 2;
  
  return score;
}
```

### Movement Logic
1. **Direction Priority**: Serve requests in current direction first
2. **Floor Order**: Visit floors in logical sequence
3. **Direction Change**: Change direction when no more requests in current direction
4. **Idle State**: Return to idle when no requests

## 📁 File Structure

```
elevator-system-reactjs/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── CallButtonsPanel.js      # Floor call buttons
│   │   ├── ControlPanel.js          # System controls
│   │   ├── ElevatorsPanel.js        # Elevator display
│   │   ├── ElevatorStatusPanel.js   # Status information
│   │   └── InsideControlsPanel.js   # Inside elevator controls
│   ├── hooks/
│   │   └── useElevatorSocket.js     # Socket.IO connection
│   ├── services/
│   │   └── elevatorService.js       # API calls
│   ├── utils/
│   │   └── elevatorUtils.js         # Utility functions
│   ├── App.js                       # Main application
│   ├── App.css                      # Styling
│   └── index.js                     # Entry point
├── package.json
└── README.md

elevator-system-nodejs/
├── src/
│   ├── config/
│   │   └── database.js              # Configuration
│   ├── controllers/
│   │   └── elevatorController.js    # Request handling
│   ├── middleware/
│   │   └── errorHandler.js          # Error handling
│   ├── models/
│   │   └── Elevator.js              # Elevator logic
│   ├── routes/
│   │   └── elevatorRoutes.js        # API routes
│   └── services/
│       └── ElevatorDispatcher.js    # Main dispatcher
├── server.js                        # Server entry point
├── package.json
└── README.md
```

## 🎮 Usage Guide

### Making a Call
1. Click the UP (▲) or DOWN (▼) button for your desired floor
2. The button will turn red indicating your request is active
3. Watch the elevator move to your floor
4. When the elevator arrives, the button light will turn off

### Using Inside Controls
1. Select your destination floor from the inside control panel
2. Use door controls to open/close doors manually
3. Monitor elevator status in real-time

### System Controls
- **Reset Elevator**: Reset individual elevator to floor 1
- **Reset System**: Reset all elevators and clear all requests
- **Status Monitor**: View real-time system statistics

## 🔧 Configuration

### Backend Configuration (`src/config/database.js`)
```javascript
module.exports = {
  server: {
    port: 5000,
    host: 'localhost'
  },
  elevator: {
    count: 3,
    minFloor: 1,
    maxFloor: 10
  },
  socket: {
    cors: {
      origin: "http://localhost:3000",
      methods: ["GET", "POST"]
    }
  }
};
```

### Frontend Configuration
- Socket.IO server URL: `http://localhost:5000`
- API base URL: `http://localhost:5000/api`

## 🐛 Troubleshooting

### Common Issues

1. **Socket Connection Failed**
   - Ensure backend server is running on port 5000
   - Check CORS configuration
   - Verify network connectivity

2. **Call Button Not Working**
   - Check browser console for errors
   - Verify Socket.IO connection
   - Ensure proper event handling

3. **Elevator Not Moving**
   - Check server logs for errors
   - Verify request dispatching logic
   - Ensure elevator state management

### Debug Mode
Enable debug logging by setting environment variables:
```bash
DEBUG=socket.io:* npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

---

**Happy Elevating! 🏢⬆️⬇️** 