@echo off
REM ShreyVerse Backend - Windows Batch File
REM This script sets up the environment and runs the backend on Windows

echo.
echo ================================
echo   ShreyVerse Backend (Windows)
echo ================================
echo.

cd server

if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
)

echo.
echo Starting backend server...
echo Backend will run on: http://localhost:5000
echo.

set NODE_ENV=development
call npx tsx server/index-dev.ts

pause
