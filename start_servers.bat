@echo off
echo ========================================
echo Starting Curling Game Analysis Platform
echo ========================================
echo.

echo Starting API Server...
start "API Server" cmd /k "cd /d %~dp0API\curling_vision_api && python -m uvicorn app:app --reload --host 0.0.0.0 --port 8000"

timeout /t 3 /nobreak >nul

echo.
echo Starting Frontend Server...
start "Frontend Server" cmd /k "cd /d %~dp0 && npm run dev"

echo.
echo ========================================
echo Both servers starting!
echo ========================================
echo.
echo API will be available at: http://localhost:8000
echo Frontend will be available at: http://localhost:3000
echo.
echo Press any key to exit this window (servers will keep running)...
pause >nul
