@echo off
REM Auralis MVP Setup Script for Windows

echo.
echo ======================================
echo    Auralis MVP - Setup Script
echo ======================================
echo.

REM Check if Node.js is installed
node -v >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please download from: https://nodejs.org/
    pause
    exit /b 1
)

echo [1/5] Node.js found: 
node -v

REM Check if npm is installed
npm -v >nul 2>&1
if errorlevel 1 (
    echo ERROR: npm is not installed!
    pause
    exit /b 1
)

echo [2/5] npm found:
npm -v

REM Install dependencies
echo.
echo [3/5] Installing dependencies...
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install dependencies!
    pause
    exit /b 1
)

REM Create .env file if it doesn't exist
if not exist ".env" (
    echo.
    echo [4/5] Creating .env file...
    copy .env.example .env
    echo.
    echo IMPORTANT: Edit .env file and add your database URL:
    echo DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/auralis"
    echo.
) else (
    echo [4/5] .env file already exists
)

REM Setup database
echo.
echo [5/5] Setting up database...
echo Make sure PostgreSQL is running before continuing!
echo.
pause

call npx prisma migrate dev --name init
if errorlevel 1 (
    echo ERROR: Database setup failed!
    echo Make sure:
    echo - PostgreSQL is installed and running
    echo - DATABASE_URL in .env is correct
    pause
    exit /b 1
)

echo.
echo ======================================
echo    Setup Complete!
echo ======================================
echo.
echo To start the application, run:
echo   npm start
echo.
echo Application will be at: http://localhost:3000
echo.
pause
