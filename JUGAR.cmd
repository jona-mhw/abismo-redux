@echo off
cd /d "%~dp0"
start "ABISMO" /min node tools\servir.mjs 4170
ping -n 2 127.0.0.1 >nul
start "" "http://localhost:4170/"
