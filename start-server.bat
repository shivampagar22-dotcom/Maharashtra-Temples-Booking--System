@echo off
title Maharashtra Temples Server
color 0A
echo.
echo ========================================
echo   Maharashtra Temples Server
echo ========================================
echo.
cd /d "%~dp0"
echo Starting server...
echo.
node server.js
echo.
echo Server stopped.
pause

