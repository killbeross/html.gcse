@echo off
echo ========================================================
echo   QUANTUM GCSE // Matthew's Revision Command Centre
echo ========================================================
echo.
echo Launching local revision server...
cd /d "%~dp0"
call npm.cmd run preview -- --port 5173 --open
pause
