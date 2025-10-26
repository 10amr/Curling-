# 🧪 Testing Guide - Frontend Pages & API Integration

## ✅ Current Status
- ✅ **API is running** on http://localhost:8000
- ✅ **Frontend is running** on http://localhost:3000
- ✅ **6 API endpoints** available and working

---

## 📄 Pages to Test

### 1️⃣ **Video Analysis Page** (Primary Integration)
**URL**: http://localhost:3000 (navigate to Video Analysis)

**What it does:**
- Uploads curling videos
- Calls API endpoints: `/summary` and `/track`
- Displays stone positions, rotation analysis, and statistics

**How to test:**
1. Go to http://localhost:3000
2. Click on "Video Analysis" in navigation
3. Click "Upload Video" or drag & drop a video file
4. Click "Начать анализ" (Start Analysis)
5. Wait for processing (may take 10-30 seconds)
6. View results:
   - Stone positions on curling rink
   - Statistics (total stones, rotation distribution)
   - Timeline of detected events
   - Analysis insights

**What the API does:**
- Processes video frame by frame
- Detects curling stones using YOLO
- Tracks stone trajectories
- Estimates handle rotation (Clockwise/Counter-clockwise)
- Generates statistics

**Expected Results:**
- Visual representation of stones on the rink
- Statistics showing detected stones and rotation
- Timeline of events during the video
- Insights about the game

---

### 2️⃣ **Dashboard Page**
**URL**: http://localhost:3000/dashboard

**What it does:**
- Shows overview of game statistics
- Displays user profile info
- Shows recent activity

**API Connection:**
- Currently uses mock data (not connected to real API yet)
- Can be extended to call API for real data

---

### 3️⃣ **Game History Page**
**URL**: http://localhost:3000/game-history

**What it does:**
- Lists previously analyzed games
- Shows past video analysis results

**API Connection:**
- Currently uses mock data
- Can be extended to save/retrieve analysis results from API

---

### 4️⃣ **Team Management Page**
**URL**: http://localhost:3000/team-management

**What it does:**
- Manage team information
- Track team statistics

**API Connection:**
- Currently uses mock data
- Can be extended to connect with API

---

### 5️⃣ **Strategy Planner Page**
**URL**: http://localhost:3000/strategy-planner

**What it does:**
- Plan curling strategies
- Visualize game scenarios

**API Connection:**
- Currently uses mock data
- Can be extended to use API analysis for strategy suggestions

---

## 🔧 Testing the API Directly

### Via Browser (Swagger UI)
1. Go to http://localhost:8000/docs
2. You'll see an interactive API documentation
3. Click "Try it out" on any endpoint
4. Test the endpoints directly

### Available Endpoints:

#### 1. Health Check
- **URL**: http://localhost:8000/health
- **Method**: GET
- **Test**: Just open in browser
- **Expected**: `{"status":"healthy","service":"curling-vision-api"}`

#### 2. Detect Stones
- **URL**: http://localhost:8000/detect
- **Method**: POST
- **Test**: Upload an image of curling stones
- **Expected**: List of detected stones with bounding boxes

#### 3. Rotation Estimation
- **URL**: http://localhost:8000/rotation
- **Method**: POST
- **Test**: Upload an image with stone handles visible
- **Expected**: Handle positions and rotation direction

#### 4. Video Tracking
- **URL**: http://localhost:8000/track
- **Method**: POST
- **Test**: Upload a curling video (MP4)
- **Expected**: Stone trajectories with rotation data

#### 5. Video Summary
- **URL**: http://localhost:8000/summary
- **Method**: POST
- **Test**: Upload a curling video (MP4)
- **Expected**: Overall statistics (total stones, rotation distribution)

#### 6. Layout Generation
- **URL**: http://localhost:8000/layout
- **Method**: POST
- **Test**: Upload an image
- **Expected**: Top-down layout of stone positions

---

## 🧪 Step-by-Step Test Procedure

### Test 1: API Health Check
```bash
curl http://localhost:8000/health
```
**Expected**: `{"status":"healthy","service":"curling-vision-api"}`

### Test 2: Frontend Homepage
1. Open http://localhost:3000
2. Verify page loads correctly
3. Check navigation menu

### Test 3: Video Analysis (Main Feature)
1. Click "Video Analysis" in navigation
2. Upload a test video file
3. Click "Начать анализ"
4. Wait for processing
5. Verify results display

### Test 4: API Documentation
1. Open http://localhost:8000/docs
2. Browse available endpoints
3. Test an endpoint using "Try it out"

---

## 🔍 What to Look For

### ✅ Success Indicators:
- Pages load without errors
- Video upload works smoothly
- Analysis completes successfully
- Results display correctly
- No console errors (F12 to check)

### ❌ Issues to Watch For:
- **Connection Errors**: Frontend can't reach API
- **CORS Errors**: Cross-origin request blocked
- **Timeout Errors**: API taking too long to respond
- **File Upload Errors**: Video file not accepted
- **Display Errors**: Results not showing properly

---

## 🐛 Debugging Tips

### Check Browser Console:
1. Press F12 in browser
2. Go to "Console" tab
3. Look for any red errors

### Check API Logs:
Look at the terminal where API is running for any error messages

### Test API Directly:
1. Use http://localhost:8000/docs
2. Try uploading a file directly to an endpoint
3. See if it returns expected results

---

## 📊 Expected Results

### Video Analysis Should Show:
- ✅ Number of stones detected
- ✅ Stone positions on curling rink visualization
- ✅ Rotation statistics (Clockwise vs Counter-clockwise)
- ✅ Timeline of game events
- ✅ Analysis insights/notes

### API Should Return:
- ✅ Detection results with confidence scores
- ✅ Bounding boxes for detected objects
- ✅ Rotation directions
- ✅ Trajectories for tracked stones
- ✅ Statistical summaries

---

## 🎯 Quick Test Checklist

- [ ] Frontend loads at http://localhost:3000
- [ ] API is accessible at http://localhost:8000/health
- [ ] API docs available at http://localhost:8000/docs
- [ ] Video upload page works
- [ ] Can upload a video file
- [ ] Analysis completes without errors
- [ ] Results display correctly
- [ ] No console errors

---

## 📝 Notes

- **Model Weights**: API will work with default YOLO weights even without custom model files
- **Performance**: First request may be slower as models load
- **Video Size**: Keep test videos under 30 seconds for faster processing
- **Browser**: Use Chrome or Firefox for best compatibility
