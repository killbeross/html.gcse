@echo off
title Quantum GCSE - Matthew's Revision Hub
cd /d "C:\Users\milkd\.gemini\antigravity\scratch\matthew-gcse-app"

powershell -NoProfile -Command "try { $r = Invoke-WebRequest -Uri 'http://localhost:5173' -TimeoutSec 1 -UseBasicParsing; exit 0 } catch { exit 1 }"
if %errorlevel% equ 0 (
    start http://localhost:5173
    exit
)

echo Starting Quantum GCSE Revision App for Matthew...
call npm.cmd run preview -- --port 5173 --open
