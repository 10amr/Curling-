# /summary Endpoint Integration

## ✅ Already Integrated!

The `/summary` endpoint is **already integrated** in the frontend and being used for video analysis!

## 📁 Where It's Used

### File: `src/api/curlingApi.js`

```javascript
// Get summary statistics for a video
export const getVideoSummary = async (videoFile, options = {}) => {
  const {
    sampleEveryN = 5,
    maxMatchDist = 80.0,
    rotationWindowN = 10,
    minConf = 0.0,
    minTrackLen = 5
  } = options

  const formData = new FormData()
  formData.append('file', videoFile)

  const params = new URLSearchParams({
    sample_every_n: sampleEveryN.toString(),
    max_match_dist: maxMatchDist.toString(),
    rotation_window_n: rotationWindowN.toString(),
    min_conf: minConf.toString(),
    min_track_len: minTrackLen.toString()
  })

  const response = await fetch(`${API_BASE_URL}/summary?${params}`, {
    method: 'POST',
    body: formData
  })

  if (!response.ok) {
    throw new Error('Video summary failed')
  }

  return await response.json()
}
```

## 🔗 How It's Called

The `/summary` endpoint is called automatically when you analyze a video in the Video Analysis feature.

### In `analyzeVideo()` function:

```javascript
export const analyzeVideo = async (videoFile) => {
  try {
    // Get video summary with tracking
    const summary = await getVideoSummary(videoFile)  // <-- Calls /summary
    const tracking = await trackVideo(videoFile)       // <-- Calls /track

    // Transform API response...
    return { success: true, data: {...} }
  }
}
```

## 📝 API Call Details

**Endpoint:** `POST http://localhost:8000/summary`

**Query Parameters:**
- `sample_every_n=5` - Sample every 5th frame
- `max_match_dist=80` - Maximum matching distance
- `rotation_window_n=10` - Rotation window size
- `min_conf=0` - Minimum confidence threshold
- `min_track_len=5` - Minimum track length

**Body:**
- `multipart/form-data` with video file

**Equivalent curl command:**
```bash
curl -X 'POST' \
  'http://localhost:8000/summary?sample_every_n=5&max_match_dist=80&rotation_window_n=10&min_conf=0&min_track_len=5' \
  -H 'accept: application/json' \
  -H 'Content-Type: multipart/form-data' \
  -F 'file=@ex.mp4;type=video/mp4'
```

## 🎯 Where to Test It

1. **Go to:** http://localhost:3000/analysis
2. **Upload a video file**
3. **Click "Начать анализ" (Start Analysis)**
4. **The frontend automatically:**
   - Calls `/summary` endpoint
   - Gets video statistics
   - Calls `/track` endpoint
   - Displays combined results

## 📊 What It Returns

```json
{
  "total_frames": 1500,
  "stones_detected": 12,
  "rotation_distribution": {
    "Clockwise": 7,
    "Counter-clockwise": 5
  },
  "avg_inference_ms": 45.2
}
```

## ✅ Summary

- **Endpoint:** ✅ Integrated in `src/api/curlingApi.js`
- **Used in:** Video Analysis feature (`/analysis` page)
- **Function:** `getVideoSummary()` and `analyzeVideo()`
- **Parameters:** All query parameters configured
- **Status:** Working and ready to use!

The `/summary` endpoint is fully integrated and being used automatically during video analysis!
