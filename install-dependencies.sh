#!/bin/bash

echo "Installing dependencies for Elevator System..."
echo

echo "Installing Backend dependencies..."
cd elevator-system-nodejs
npm install
if [ $? -ne 0 ]; then
    echo "Error installing backend dependencies!"
    exit 1
fi
cd ..

echo
echo "Installing Frontend dependencies..."
cd elevator-system-reactjs
npm install
if [ $? -ne 0 ]; then
    echo "Error installing frontend dependencies!"
    exit 1
fi
cd ..

echo
echo "✅ All dependencies installed successfully!"
echo
echo "To start the system:"
echo "1. Backend: cd elevator-system-nodejs && npm run dev"
echo "2. Frontend: cd elevator-system-reactjs && npm start"
echo