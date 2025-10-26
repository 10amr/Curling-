# Model Configuration

## Current Setup

The API is currently configured to use **YOLO's built-in models** instead of custom curling stone detection models.

### Models Being Used:

1. **Detection Model**: `yolo11m.pt` (YOLO11 Medium)
   - General-purpose object detection
   - Automatically downloaded from Ultralytics
   - Can detect generic objects in images/videos

2. **Keypoint Model**: `yolo11n-pose.pt` (YOLO11 Nano Pose)
   - Human pose estimation with keypoints
   - Automatically downloaded from Ultralytics
   - Used for detecting keypoints (handles)

## Important Notes

### ⚠️ For Testing Only
These built-in models are NOT trained for curling stone detection. They will:
- Detect general objects (not specifically curling stones)
- Detect human poses (not curling stone handles)
- Still demonstrate the API functionality

### 🎯 For Actual Curling Detection
To use real curling stone detection, you need to:

1. **Train or download custom YOLO models**:
   - `curling_stone_detection_yolov11m.pt` - for detecting curling stones
   - `curling_stone_handle_kp.pt` - for detecting stone handles

2. **Place models in the API directory**:
   ```
   API/curling_vision_api/curling_stone_detection_yolov11m.pt
   API/curling_vision_api/curling_stone_handle_kp.pt
   ```

3. **Update the configuration** in `app.py`:
   ```python
   DET_WEIGHTS = "curling_stone_detection_yolov11m.pt"
   KP_WEIGHTS = "curling_stone_handle_kp.pt"
   ```

## Why This Configuration?

- ✅ **No setup required** - Models download automatically
- ✅ **Works immediately** - No need for custom model files
- ✅ **Good for testing** - Demonstrates API functionality
- ❌ **Not accurate** - Won't detect curling stones specifically

## Current Behavior

When you upload a video for analysis:
1. API will detect general objects (not curling stones)
2. Will track whatever objects it finds
3. Will estimate rotation based on detected keypoints
4. Results may not be accurate for actual curling games

## Recommendations

### For Development/Testing:
- Current setup (built-in models) is fine
- Focus on testing the API endpoints and frontend integration

### For Production:
- Train custom YOLO models on curling stone images
- Use the custom model weights for accurate detection
- Fine-tune the models for best results

## Model Files Location

Models are automatically downloaded to:
```
~/.ultralytics/weights/
```

You can find downloaded models there if needed.
