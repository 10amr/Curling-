# How to Run the API Correctly

## The Issue
Your system has multiple Python projects with `app.py` files. When running `uvicorn app:app`, Python might find the wrong one.

## Solution: Run from the API directory

### Step 1: Open PowerShell or CMD

### Step 2: Navigate to the API directory
```powershell
cd "D:\Graduation Project 2025\Curling Game Analysis Platform\API\curling_vision_api"
```

### Step 3: Verify you're in the right place
```powershell
dir app.py
```
You should see `API\curling_vision_api\app.py` listed

### Step 4: Start the server
```powershell
python -m uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

### Step 5: Verify it's working
Open another terminal and run:
```powershell
curl http://localhost:8000/health
```

You should see: `{"status":"healthy","service":"curling-vision-api"}`

---

## Alternative: Use the Batch File

Simply double-click:
```
API\curling_vision_api\start_server.bat
```

---

## What NOT to do ❌

Don't run uvicorn from the project root without the full module path:
```powershell
# BAD - Might load wrong app.py
cd "D:\Graduation Project 2025\Curling Game Analysis Platform"
python -m uvicorn app:app
```

---

## Still Not Working?

1. Check your Python path:
   ```powershell
   python -c "import sys; print(sys.path)"
   ```

2. Temporarily remove other projects from your Python path

3. Use the full module path from project root:
   ```powershell
   python -m uvicorn API.curling_vision_api.app:app --reload --host 0.0.0.0 --port 8000
   ```
