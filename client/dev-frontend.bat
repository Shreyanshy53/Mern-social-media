@echo off
REM ShreyVerse Frontend - Windows Batch File
REM This script sets up the environment and runs the frontend on Windows

echo.
echo ================================
echo   ShreyVerse Frontend (Windows)
echo ================================
echo.

if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
)

echo.
echo Starting frontend server...
echo Frontend will run on: http://localhost:5173
echo Backend should be running on: http://localhost:5000
echo.

set VITE_API_URL=http://localhost:5000
call npm run dev

pause
