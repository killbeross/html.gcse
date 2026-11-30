@echo off
echo Starting Matthew's GCSE Revision App in Development Mode...
cd /d "%~dp0"
call npm.cmd run dev -- --open
pause
