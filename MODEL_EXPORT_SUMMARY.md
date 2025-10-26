# Model Export Summary

## ✅ Current Fix Applied

I've updated the API to use **YOLO's built-in models** that automatically download when first used.

### Changes Made:
- Updated `API/curling_vision_api/app.py` to use:
  - `yolo11m.pt` for object detection
  - `yolo11n-pose.pt` for keypoint estimation
- These models download automatically from Ultralytics
- No manual `.pt` files needed

## 📚 Complete Guide Created

See `HOW_TO_EXPORT_YOLO_MODELS.md` for detailed instructions on:
1. Using pre-trained YOLO models (current setup)
2. Training your own curling stone detection models
3. Exporting models to `.pt` format
4. Converting from other formats (ONNX, TensorFlow)

## 🔄 How It Works Now

When the API starts:
1. Calls `YOLO("yolo11m.pt")`
2. YOLO checks if the model exists locally
3. If not found, automatically downloads from Ultralytics
4. Stores in `~/.ultralytics/weights/` (Windows: `C:\Users\<username>\.ultralytics\weights\`)
5. Model ready to use!

## 🎯 For Your Project

### Current State (Testing):
- ✅ API works with YOLO built-in models
- ✅ Models auto-download on first use
- ✅ No manual setup required
- ⚠️ Detects general objects (not curling-specific)

### For Production (When You Have Training Data):
1. Collect curling stone images (500-1000 minimum)
2. Annotate them with bounding boxes
3. Train a custom YOLO model (see `HOW_TO_EXPORT_YOLO_MODELS.md`)
4. Export to `.pt` file
5. Place in `API/curling_vision_api/`
6. Update `app.py` to use your custom model

## 📖 See Also

- `HOW_TO_EXPORT_YOLO_MODELS.md` - Complete training and export guide
- `MODEL_INFO.md` - Model configuration details
- `CURRENT_STATUS.md` - Current setup status
