@echo off
title Coursaty Platform - Production Mode
echo =======================================================
echo     Coursaty Educational Platform - Final Handover
echo =======================================================
echo.
echo [1/3] Checking dependencies...
pip install -r coursaty_backend\requirements.txt

echo [2/3] Setting up Admin account...
cd coursaty_backend
python create_admin.py
cd ..

echo [3/3] Starting Coursaty Production Server...
echo.
echo Platform is starting at: http://127.0.0.1:8000
echo Admin Dashboard: http://127.0.0.1:8000/admin-dashboard.html
echo.
cd coursaty_backend
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --log-level info
pause
