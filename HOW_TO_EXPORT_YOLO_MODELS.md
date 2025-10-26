# How to Export YOLO .pt Model Files

## Overview

This guide explains how to create and export YOLO model files (.pt) for the Curling Vision API.

## Two Approaches

### Approach 1: Download Pre-trained YOLO Models (Easiest)

Use YOLO's built-in models that download automatically:

```python
from ultralytics import YOLO

# Download and use a pre-trained model
model = YOLO("yolo11m.pt")  # Downloads automatically if not present
```

**Models available:**
- `yolo11n.pt` - Nano (smallest, fastest)
- `yolo11s.pt` - Small
- `yolo11m.pt` - Medium
- `yolo11l.pt` - Large
- `yolo11x.pt` - Extra Large

**For pose/keypoint estimation:**
- `yolo11n-pose.pt` - Pose estimation
- `yolo11s-pose.pt` - Pose estimation
- etc.

### Approach 2: Train Your Own Curling Stone Detection Model

#### Step 1: Prepare Your Dataset

1. **Organize your images:**
```
dataset/
├── images/
│   ├── train/
│   │   ├── image001.jpg
│   │   ├── image002.jpg
│   │   └── ...
│   └── val/
│       ├── image101.jpg
│       └── ...
└── labels/
    ├── train/
    │   ├── image001.txt
    │   ├── image002.txt
    │   └── ...
    └── val/
        ├── image101.txt
        └── ...
```

2. **Create annotation files** (YOLO format):
   - One `.txt` file per image
   - Format: `class_id center_x center_y width height`
   - Values are normalized (0-1)

Example `image001.txt`:
```
0 0.5 0.5 0.1 0.1
0 0.3 0.7 0.1 0.1
```

3. **Create dataset configuration** (`curling_dataset.yaml`):
```yaml
path: /path/to/dataset
train: images/train
val: images/val
nc: 1  # number of classes (1 = curling stone)
names: ['curling_stone']
```

#### Step 2: Train the Model

```python
from ultralytics import YOLO

# Load a pre-trained model (transfer learning)
model = YOLO("yolo11m.pt")

# Train on your curling stone dataset
results = model.train(
    data="curling_dataset.yaml",
    epochs=100,
    imgsz=640,
    batch=16,
    name="curling_stone_detection"
)
```

#### Step 3: Export the Model

After training, the model is automatically saved to:
```
runs/detect/curling_stone_detection/weights/best.pt
```

To use it in the API, copy it:
```bash
cp runs/detect/curling_stone_detection/weights/best.pt curling_stone_detection_yolov11m.pt
```

## Quick Start: Using YOLO Built-in Models

Since you currently don't have custom models, the API has been configured to use YOLO's built-in models. These models are downloaded automatically on first use.

**Current configuration in `app.py`:**
```python
DET_WEIGHTS = "yolo11m.pt"  # General object detection
KP_WEIGHTS = "yolo11n-pose.pt"  # Pose estimation
```

**Where models are stored:**
- Windows: `C:\Users\<username>\.ultralytics\weights\`
- Linux/Mac: `~/.ultralytics/weights/`

## Converting from Other Formats

If you have a model in a different format:

### From ONNX to YOLO:
```python
from ultralytics import YOLO

# Load ONNX model
model = YOLO("model.onnx")

# Save as .pt
model.export(format="pytorch")
```

### From TensorFlow/Keras:
```python
from ultralytics import YOLO
import tensorflow as tf

# First convert to SavedModel
# (TensorFlow specific conversion)

# Then load and convert to YOLO
model = YOLO("saved_model/")
model.export(format="pytorch")
```

## Example: Complete Training Script

```python
from ultralytics import YOLO

def train_curling_model():
    """Train a custom curling stone detection model"""
    
    # Load base model (transfer learning)
    model = YOLO("yolo11m.pt")
    
    # Train
    results = model.train(
        data="curling_dataset.yaml",
        epochs=100,
        imgsz=640,
        batch=16,
        patience=20,
        save=True,
        save_period=10,
        val=True,
        plots=True
    )
    
    # Validate
    metrics = model.val()
    print(f"mAP50: {metrics.box.map50}")
    print(f"mAP50-95: {metrics.box.map}")
    
    # Export
    model.export(format="pytorch", imgsz=640)
    
    print("Training complete!")
    print("Model saved to: runs/detect/train/weights/best.pt")

if __name__ == "__main__":
    train_curling_model()
```

## Recommended Approach for Your Project

### For Development/Testing (Current):
- ✅ Use YOLO built-in models
- ✅ No additional setup required
- ✅ Models download automatically
- ⚠️ Won't detect curling stones specifically

### For Production:
1. **Collect dataset:**
   - Gather images/videos of curling stones
   - Minimum: 500-1000 images
   - Label with annotation tools (labelImg, CVAT, etc.)

2. **Train custom model:**
   - Use the training script above
   - Fine-tune for curling stone detection
   - Validate on test set

3. **Deploy:**
   - Copy `.pt` file to `API/curling_vision_api/`
   - Update `app.py` with model name
   - Restart API server

## Resources

- **YOLO Documentation:** https://docs.ultralytics.com/
- **Annotation Tools:**
  - labelImg: https://github.com/HumanSignal/labelImg
  - CVAT: https://cvat.org/
  - Roboflow: https://roboflow.com/
- **Training Tutorial:** https://docs.ultralytics.com/modes/train/

## Quick Commands

```bash
# Check if models are downloaded
ls ~/.ultralytics/weights/

# Train a model
python train_curling_model.py

# Export a model
python -c "from ultralytics import YOLO; model = YOLO('best.pt'); model.export(format='pytorch')"
```

## Summary

**Current Setup:**
- Uses YOLO built-in models
- Auto-downloads on first use
- No manual `.pt` file needed
- Works for general object detection

**For Production:**
1. Collect curling stone dataset
2. Train custom YOLO model
3. Export to `.pt` file
4. Place in `API/curling_vision_api/`
5. Update `app.py` configuration
