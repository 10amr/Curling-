# Image Detection Feature

## ✅ Added to Frontend

The Image Detection feature has been successfully integrated into the frontend!

## 📍 Navigation

**New menu item:** "🖼️ Обнаружение" in the navigation bar

Located between:
- 🎥 Анализ видео (Video Analysis)
- 🖼️ Обнаружение (Image Detection) ← **NEW**
- 🎯 Планировщик стратегии (Strategy Planner)

## 🎯 How to Access

1. **Start the application:**
   ```bash
   npm run dev
   ```

2. **Login to the application**

3. **Click "🖼️ Обнаружение" in the navigation bar**

4. **Or navigate directly to:**
   ```
   http://localhost:3000/image-detection
   ```

## 🔧 What It Does

The Image Detection feature:

1. ✅ Allows users to upload images
2. ✅ Shows image preview
3. ✅ Calls the `/detect` API endpoint
4. ✅ Displays detection results:
   - Image dimensions
   - Number of objects detected
   - Object details (name, confidence, coordinates)
   - Bounding box information

## 📂 Files Modified

### 1. `src/App.jsx`
- Added import for `ImageDetection` component
- Added route: `/image-detection`

### 2. `src/components/Navigation.jsx`
- Added navigation link "🖼️ Обнаружение"
- Links to `/image-detection` route

### 3. `src/components/ImageDetection.jsx`
- Complete UI component for image detection
- Uses the `/detect` API endpoint
- Shows detection results

## 🎨 UI Features

- **Image Upload:** Drag & drop or file picker
- **Image Preview:** Shows uploaded image
- **Detection Button:** "Обнаружить камни" (Detect Stones)
- **Results Display:**
  - Image dimensions
  - Object count
  - Detailed detection information

## 🧪 Testing

### Prerequisites
1. API server running on port 8000
2. Frontend running on port 3000

### Test Steps

1. **Start API:**
   ```bash
   cd API/curling_vision_api
   python -m uvicorn app:app --reload --port 8000
   ```

2. **Start Frontend:**
   ```bash
   npm run dev
   ```

3. **Navigate to Image Detection:**
   - Click "🖼️ Обнаружение" in navigation
   - Or go to http://localhost:3000/image-detection

4. **Upload an Image:**
   - Click "Choose File"
   - Select an image file
   - Image preview appears

5. **Detect Objects:**
   - Click "Обнаружить камни" button
   - Wait for API response
   - View results

## 📝 Expected Response

```json
{
  "objects": [
    {
      "cls": 0,
      "name": "curling_stone",
      "confidence": 0.95,
      "bbox": {
        "x1": 100,
        "y1": 150,
        "x2": 200,
        "y2": 250
      }
    }
  ],
  "width": 1920,
  "height": 1080
}
```

## 🎉 Summary

✅ **Component created:** `src/components/ImageDetection.jsx`  
✅ **Route added:** `/image-detection`  
✅ **Navigation updated:** Added "🖼️ Обнаружение" link  
✅ **API integrated:** Uses `/detect` endpoint  
✅ **Ready to test:** Everything configured!

The Image Detection feature is now fully integrated and ready to use!
