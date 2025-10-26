# 🚀 START HERE - How to Run the Platform

## Current Status
- ✅ Frontend is running on http://localhost:3000
- ❌ API needs to be started manually

---

## Step-by-Step Instructions

### 1️⃣ Start the API Server

Open a **new PowerShell window** and run:

```powershell
cd "D:\Graduation Project 2025\Curling Game Analysis Platform\API\curling_vision_api"
python -m uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

**OR** simply double-click:
```
API\curling_vision_api\start_server.bat
```

You should see:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete.
```

### 2️⃣ Verify API is Running

Open another PowerShell and run:
```powershell
curl http://localhost:8000/health
```

You should see: `{"status":"healthy","service":"curling-vision-api"}`

### 3️⃣ Verify Frontend is Running

Open your browser and go to:
```
http://localhost:3000
```

### 4️⃣ Test the Connection

Run the test script:
```powershell
python test_setup.py
```

---

## Expected Results

Once both servers are running:

### ✅ API Endpoints
- **Health Check**: http://localhost:8000/health
- **API Documentation**: http://localhost:8000/docs
- **Interactive Testing**: http://localhost:8000/docs (Swagger UI)

### ✅ Frontend
- **Main App**: http://localhost:3000
- **Video Analysis**: http://localhost:3000 (then navigate to Video Analysis page)

---

## Troubleshooting

### API won't start?
- Make sure you're in the correct directory: `API\curling_vision_api`
- Check if port 8000 is already in use
- See `TROUBLESHOOTING.md` for detailed help

### Frontend won't connect to API?
- Make sure API is running on port 8000
- Open browser console (F12) to see any errors
- Check that `src/api/curlingApi.js` points to `http://localhost:8000`

---

## Quick Test

Once both servers are running, you can test the video analysis:

1. Go to http://localhost:3000
2. Navigate to "Video Analysis" page
3. Upload a curling video (MP4 format)
4. Click "Начать анализ" (Start Analysis)
5. Wait for the API to process
6. View the results!

---

## Documentation

- **Full Guide**: See `API_CONNECTION_README.md`
- **Troubleshooting**: See `TROUBLESHOOTING.md`
- **Quick Start**: See `QUICK_START.md`
