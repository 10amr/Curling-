# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies (One-time setup)

**API Dependencies:**
```bash
cd API/curling_vision_api
pip install -r requirements.txt
```

**Frontend Dependencies:**
```bash
# In project root
npm install
```

### Step 2: Start the API Server

**Option A: Use the start script (Recommended)**
```bash
python start_api.py
```

**Option B: Manual start**
```bash
cd API/curling_vision_api
python -m uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

✅ API will be available at: http://localhost:8000
📚 API Docs at: http://localhost:8000/docs

### Step 3: Start the React Frontend

Open another terminal and run:
```bash
npm run dev
```

✅ Frontend will open at: http://localhost:3000

---

## 📋 What Each Terminal Should Show

**Terminal 1 (API):**
```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete.
```

**Terminal 2 (Frontend):**
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
```

---

## 🎯 Test It Out

1. Go to http://localhost:3000
2. Navigate to Video Analysis page
3. Upload a curling video (MP4 format)
4. Click "Начать анализ" (Start Analysis)
5. Wait for the API to process the video
6. View results!

---

## 📁 Important Files

- **API**: `API/curling_vision_api/app.py`
- **API Client**: `src/api/curlingApi.js`
- **Frontend Component**: `src/components/VideoAnalysis.jsx`
- **Documentation**: `API_CONNECTION_README.md`

---

## ⚠️ Troubleshooting

**Port already in use?**
```bash
# Windows
netstat -ano | findstr "8000"
taskkill /PID <pid> /F

# Linux/Mac
lsof -ti:8000 | xargs kill
```

**API not responding?**
- Check if Python dependencies are installed
- Verify model weights are present (optional for testing)
- Check terminal for error messages

**Frontend can't connect?**
- Make sure API is running on port 8000
- Check browser console for CORS errors
- Verify API health: http://localhost:8000/health

---

## 🎓 Learn More

See `API_CONNECTION_README.md` for detailed documentation about:
- API endpoints
- Data flow
- Configuration options
- Development notes
