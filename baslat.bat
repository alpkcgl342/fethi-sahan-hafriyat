@echo off
cd /d "%~dp0"
start "" /b cmd /c "timeout /t 2 /nobreak >nul & start http://localhost:5500"
where node >nul 2>nul
if %errorlevel%==0 (
  node sunucu.mjs
) else (
  python -m http.server 5500 --bind 127.0.0.1
)
pause
