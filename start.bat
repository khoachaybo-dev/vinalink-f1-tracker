@echo off
cd /d "%~dp0"
echo Starting Vinalink F1 Tracker at http://127.0.0.1:8788 ...
start "" http://127.0.0.1:8788
python server.py
pause
