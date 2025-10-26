# 🚀 How to Start the Servers

## Quick Start (Easiest Way)

**Double-click this file:** `start_servers.bat`

This will start both API and Frontend in separate windows.

---

## Manual Start

### Step 1: Start API

Open PowerShell and run:
```powershell
cd "D:\Graduation Project 2025\Curling Game Analysis Platform\API\curling_vision_api"
python -m uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

**Expected output:**
```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete.
```

### Step 2: Start Frontend

Open **another** PowerShell and run:
```powershell
cd "D:\Graduation Project 2025\Curling Game Analysis Platform"
npm run dev
```

**Expected output:**
```
VITE v5.x.x  ready in xxx ms
➜  Local:   http://localhost:3000/
```

---

## Verify Everything is Running

### Test 1: API Health Check
Open: http://localhost:8000/health

Should see: `{"status":"healthy","service":"curling-vision-api"}`

### Test 2: Frontend
Open: http://localhost:3000

Should see the main page

### Test 3: Full Test
Run: `python test_setup.py`

Should show both services are running ✅

---

## Troubleshooting

### "Port 8000 already in use"
Kill the process:
```powershell
netstat -ano | findstr "8000"
taskkill /PID <pid> /F
```

### "Module not found"
Install dependencies:
```powershell
cd API\curling_vision_api
pip install -r requirements.txt
```

### "npm not found"
Install Node.js from: https://nodejs.org/

---

## Once Running

1. Open http://localhost:3000
2. Click "Video Analysis" 
3. Upload a video
4. Click "Начать анализ"
5. View results! 🎉

---

## Important Notes

✅ **CORS is configured** - Frontend can now talk to API
✅ **Both servers need to be running** - API + Frontend
✅ **Keep both windows open** - Closing them stops the servers
