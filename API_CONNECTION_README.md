# Curling Vision API - React Integration

## Overview

This document explains the Curling Vision API and how it's connected to the React frontend.

## API Functionality

The Curling Vision API (`API/curling_vision_api/`) provides the following endpoints:

### 1. **Health Check** - `GET /health`
   - Checks if the API is running
   - Returns: `{"status": "healthy", "service": "curling-vision-api"}`

### 2. **Detection** - `POST /detect`
   - Detects curling stones in a single image
   - Input: Image file
   - Output: List of detected stones with bounding boxes, confidence scores

### 3. **Rotation Estimation** - `POST /rotation`
   - Estimates handle rotation for a session (stateful)
   - Input: Image file, optional session_id
   - Output: Handle positions, rotation direction (Clockwise/Counter-clockwise/Unknown)

### 4. **Video Tracking** - `POST /track`
   - Tracks stones and rotation on video
   - Input: Video file
   - Output: Trajectories for each stone with rotation data

### 5. **Video Summary** - `POST /summary`
   - Aggregates statistics for a full video
   - Input: Video file
   - Output: Total frames, stones detected, rotation distribution, average inference time

### 6. **Layout Generation** - `POST /layout`
   - Returns top-down layout of stones
   - Input: Image file, optional homography calibration
   - Output: Stone positions in 2D coordinate system

## React Integration

### API Client (`src/api/curlingApi.js`)

The React app uses a dedicated API client that:
- Connects to `http://localhost:8000`
- Wraps all API endpoints with convenient functions
- Transforms API responses to match React component expectations
- Provides the main `analyzeVideo()` function that combines multiple endpoints

### Updated Components

**VideoAnalysis.jsx** has been updated to:
- Import from `curlingApi` instead of `mockApi`
- Call the real API endpoints
- Handle actual detection and tracking data

## Running the Application

### Prerequisites

1. **Python 3.8+** with pip
2. **Node.js 16+** with npm
3. Model weights (if available):
   - `curling_stone_detection_yolov11m.pt`
   - `curling_stone_handle_kp.pt`

### Step 1: Install API Dependencies

```bash
cd API/curling_vision_api
pip install -r requirements.txt
```

### Step 2: Install Frontend Dependencies

```bash
# In project root
npm install
```

### Step 3: Start the API Server

```bash
cd API/curling_vision_api
python -m uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

Or use the shorthand:
```bash
cd API/curling_vision_api
uvicorn app:app --reload
```

The API will be available at: `http://localhost:8000`
API documentation: `http://localhost:8000/docs`

### Step 4: Start the React Frontend

```bash
# In project root
npm run dev
```

The frontend will be available at: `http://localhost:3000` (or the port specified in vite.config.js)

## API Endpoints Summary

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| POST | `/detect` | Detect stones in image |
| POST | `/rotation` | Estimate handle rotation |
| POST | `/track` | Track stones in video |
| POST | `/summary` | Get video statistics |
| POST | `/layout` | Get top-down stone layout |

## Data Flow

1. User uploads video in React frontend
2. Frontend calls `analyzeVideo(videoFile)` from `curlingApi.js`
3. API client makes two requests:
   - `POST /summary` - Get overall statistics
   - `POST /track` - Get detailed tracking data
4. API processes video using YOLO models
5. Response is transformed to match React component data structure
6. Results are displayed in the UI

## Configuration

### API Configuration

Edit `src/api/curlingApi.js` to change:
- API base URL (default: `http://localhost:8000`)
- Request parameters (sampling rate, confidence thresholds, etc.)

### Model Configuration

Set environment variables or edit `app.py`:
```bash
export DET_WEIGHTS=./curling_stone_detection_yolov11m.pt
export KP_WEIGHTS=./curling_stone_handle_kp.pt
```

## Troubleshooting

### API not starting
- Check if port 8000 is available
- Verify Python dependencies are installed
- Check model weights are present

### Frontend can't connect to API
- Ensure API is running on port 8000
- Check CORS settings (already configured in FastAPI)
- Verify API is accessible: `curl http://localhost:8000/health`

### Video analysis fails
- Check if model weights are loaded
- Verify video format is supported (MP4 recommended)
- Check browser console for errors

## Development Notes

- The API uses YOLO v11 models for detection and keypoint estimation
- Session-based rotation tracking maintains state across multiple requests
- Video tracking samples frames (default: every 5th frame) for performance
- Rotation detection uses a stabilizing window (default: 10 frames)
