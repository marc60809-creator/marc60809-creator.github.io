@echo off
chcp 65001 >nul
echo Starting 3D Cozy Home Storefront at http://localhost:8080 ...
start "" http://localhost:8080
powershell -ExecutionPolicy Bypass -File "%~dp0start-preview.ps1" -Port 8080
