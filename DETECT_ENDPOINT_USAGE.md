# /detect Endpoint Usage

## ✅ Confirmed: /detect Endpoint is Integrated

The frontend **already has** the `/detect` endpoint integrated! Here's where and how it's used:

## 📁 Files

### 1. API Integration
**File:** `src/api/curlingApi.js`

```javascript
// Detect stones in a single image
export const detectStones = async (imageFile) => {
  const formData = new FormData()
  formData.append('file', imageFile)

  const response = await fetch(`${API_BASE_URL}/detect`, {
    method: 'POST',
    body: formData
  })

  if (!response.ok) {
    throw new Error('Detection failed')
  }

  return await response.json()
}
```

**What it does:**
- Takes an image file
- Creates `FormData` with the file
- Sends POST request to `http://localhost:8000/detect`
- Returns detection results

## 🆕 NEW Component Created

**File:** `src/components/ImageDetection.jsx`

A complete UI component that uses the `/detect` endpoint to detect stones in images.

**Features:**
- ✅ Image file upload
- ✅ Image preview
- ✅ Calls the `/detect` endpoint
- ✅ Displays detection results
- ✅ Shows detected objects, confidence, and coordinates
- ✅ Error handling

**How to test:**
1. The component needs to be added to the router
2. Access it through the navigation
3. Upload an image
4. Click "Обнаружить камни" (Detect Stones)
5. View results

## 🔗 Current Usage

The `/detect` endpoint is:
- ✅ Defined in `src/api/curlingApi.js`
- ✅ Available as `detectStones()` function
- ✅ Used in the new `ImageDetection` component

## 📝 API Call Structure

The frontend makes this request:

```javascript
POST http://localhost:8000/detect
Content-Type: multipart/form-data

FormData:
  file: <image file>
```

**Equivalent curl command:**
```bash
curl -X 'POST' \
  'http://localhost:8000/detect' \
  -H 'accept: application/json' \
  -H 'Content-Type: multipart/form-data' \
  -F 'file=@image.png;type=image/png'
```

## 🎯 Expected Response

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

## 🚀 Next Steps to Test

1. **Add route** (optional - if you want a separate page):
   ```javascript
   // In your router configuration
   import ImageDetection from './components/ImageDetection'
   
   <Route path="/image-detection" element={<ImageDetection />} />
   ```

2. **Or add to existing page** (Video Analysis page, etc.)

3. **Test:**
   - Start API: `cd API/curling_vision_api && python -m uvicorn app:app --reload --port 8000`
   - Start Frontend: `npm run dev`
   - Navigate to the image detection component
   - Upload an image
   - Click "Обнаружить камни"

## ✅ Summary

- **API Integration:** ✅ Done (`src/api/curlingApi.js`)
- **React Component:** ✅ Created (`src/components/ImageDetection.jsx`)
- **API Endpoint:** ✅ Exists (`POST /detect`)
- **Ready to Test:** ✅ Yes!

The `/detect` endpoint is fully integrated and ready to use!
