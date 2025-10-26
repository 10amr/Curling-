# Troubleshooting Guide

## Common Issues and Solutions

### ❌ Issue 1: "ImportError: cannot import name 'builder' from 'google.protobuf.internal'"

**Problem:** The error shows uvicorn is loading the wrong `app.py` from a different project.

**Error shows something like:**
```
File "d:\graduation projects 2024\heba ai\git book\project\books-recommender-system-using-machine-learning\app.py"
```

**Solution:**

This happens when Python finds the wrong `app.py` in your Python path. Use one of these methods:

#### ✅ Method 1: Use the start script (Easiest)
```bash
# From project root
python start_api.py
```

#### ✅ Method 2: Use the batch file (Windows)
```bash
# Double-click or run from command line
API\curling_vision_api\start_server.bat
```

#### ✅ Method 3: Use full path
```bash
# From project root
python -m uvicorn API.curling_vision_api.app:app --reload --host 0.0.0.0 --port 8000
```

#### ✅ Method 4: Ensure you're in the right directory
```bash
cd "API\curling_vision_api"
python -m uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

---

### ❌ Issue 2: Port 8000 already in use

**Solution:**
```bash
# Windows
netstat -ano | findstr "8000"
taskkill /PID <pid> /F

# Or use a different port
python -m uvicorn app:app --reload --host 0.0.0.0 --port 8001
```

Then update `src/api/curlingApi.js` to point to the new port.

---

### ❌ Issue 3: ModuleNotFoundError or ImportError

**Solution:**
```bash
# Make sure you're in the API directory
cd API/curling_vision_api

# Install/Reinstall dependencies
pip install -r requirements.txt
```

---

### ❌ Issue 4: Frontend can't connect to API

**Checklist:**
1. ✅ Is the API running? Visit: http://localhost:8000/health
2. ✅ Check browser console for CORS errors
3. ✅ Verify API_BASE_URL in `src/api/curlingApi.js` is correct
4. ✅ Check if firewall is blocking the connection

---

### ❌ Issue 5: "Model weights not found"

**Solution:**
This is optional. The API will work with YOLO default weights for testing. For actual detection:
1. Place model files in `API/curling_vision_api/`:
   - `curling_stone_detection_yolov11m.pt`
   - `curling_stone_handle_kp.pt`
2. Or set environment variables:
   ```bash
   export DET_WEIGHTS=/path/to/weights.pt
   export KP_WEIGHTS=/path/to/weights.pt
   ```

---

### ❌ Issue 6: Video analysis takes too long

**Reasons:**
- Video is very long (recommended: under 30 seconds for testing)
- Model is running on CPU instead of GPU
- High resolution video

**Solutions:**
- Use shorter test videos (<30 seconds)
- Reduce video resolution
- Install CUDA for GPU acceleration

---

## Still Having Issues?

1. **Check your current directory:**
   ```bash
   pwd  # or 'cd' on Windows
   ```

2. **Verify files exist:**
   ```bash
   ls API/curling_vision_api/app.py  # Should show the file
   ```

3. **Check Python version:**
   ```bash
   python --version  # Should be 3.8+
   ```

4. **Clear Python cache:**
   ```bash
   # Remove __pycache__ directories
   find . -type d -name __pycache__ -exec rm -r {} +
   ```

5. **Check for conflicting Python environments:**
   ```bash
   which python
   pip list | grep uvicorn
   ```

---

## Quick Health Check

Run these commands to verify everything is set up:

```bash
# 1. Check Python version
python --version

# 2. Check if dependencies are installed
python -c "import fastapi, uvicorn, cv2, numpy; print('Dependencies OK')"

# 3. Check if the API file exists
dir API\curling_vision_api\app.py

# 4. Try to start the server
python start_api.py
```

If all pass, the API should start successfully! 🎉
