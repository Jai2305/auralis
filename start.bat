@echo off
REM Auralis MVP - Quick Start Script

echo Starting Auralis...
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies first...
    call npm install
)

REM Check if .env exists
if not exist ".env" (
    echo.
    echo ERROR: .env file not found!
    echo Please run setup.bat first
    pause
    exit /b 1
)

echo.
echo ======================================
echo    Auralis is starting...
echo ======================================
echo.
echo Access the app at: http://localhost:3000
echo.
echo Press Ctrl+C to stop
echo.

call npm start
