@echo off
echo Installing dependencies for Elevator System...
echo.

echo Installing Backend dependencies...
cd elevator-system-nodejs
call npm install
if %errorlevel% neq 0 (
    echo Error installing backend dependencies!
    pause
    exit /b 1
)
cd ..

echo.
echo Installing Frontend dependencies...
cd elevator-system-reactjs
call npm install
if %errorlevel% neq 0 (
    echo Error installing frontend dependencies!
    pause
    exit /b 1
)
cd ..

echo.
echo ✅ All dependencies installed successfully!
echo.
echo To start the system:
echo 1. Backend: cd elevator-system-nodejs && npm run dev
echo 2. Frontend: cd elevator-system-reactjs && npm start
echo.
pause