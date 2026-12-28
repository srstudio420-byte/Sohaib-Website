@echo off
title Portfolio Website
cd /d "%~dp0"
where npm >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Get it from https://nodejs.org and try again.
  pause
  exit /b 1
)
if not exist node_modules call npm install
echo Starting the website. Keep this window open while you use it.
start "" /min cmd /c "ping -n 9 127.0.0.1 >nul & start http://localhost:3000"
call npm run dev
pause
