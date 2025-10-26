import React, { useState } from 'react'
import { detectStones } from '../api/curlingApi'

const ImageDetection = () => {
  const [selectedFile, setSelectedFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(null)
  const [isDetecting, setIsDetecting] = useState(false)
  const [detectionResult, setDetectionResult] = useState(null)
  const [error, setError] = useState(null)

  const handleFileChange = (event) => {
    const file = event.target.files[0]
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file)
      setPreviewUrl(URL.createObjectURL(file))
      setDetectionResult(null)
      setError(null)
    } else {
      alert('Please select an image file')
    }
  }

  const handleDetect = async () => {
    if (!selectedFile) return

    setIsDetecting(true)
    setError(null)

    try {
      const result = await detectStones(selectedFile)
      setDetectionResult(result)
    } catch (err) {
      setError(err.message || 'Detection failed')
      console.error('Detection error:', err)
    } finally {
      setIsDetecting(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          🖼️ Обнаружение камней на изображении
        </h1>
        <p className="text-lg text-gray-600">
          Загрузите изображение с кёрлинг-площадкой для анализа
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Image Upload Section */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Загрузка изображения</h2>
          
          <div className="space-y-4">
            <label className="block">
              <span className="sr-only">Choose image</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="block w-full text-sm text-gray-500
                  file:mr-4 file:py-2 file:px-4
                  file:rounded-full file:border-0
                  file:text-sm file:font-semibold
                  file:bg-curling-blue file:text-white
                  hover:file:bg-blue-700
                  cursor-pointer"
              />
            </label>

            {previewUrl && (
              <div className="mt-4">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="w-full rounded-lg shadow-md"
                />
              </div>
            )}

            <button
              onClick={handleDetect}
              disabled={!selectedFile || isDetecting}
              className="w-full bg-curling-blue text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isDetecting ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Анализируем...
                </div>
              ) : (
                'Обнаружить камни'
              )}
            </button>

            {error && (
              <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded">
                {error}
              </div>
            )}
          </div>
        </div>

        {/* Detection Results */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Результаты обнаружения</h2>
          
          {detectionResult ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Ширина изображения</p>
                  <p className="text-2xl font-bold text-gray-800">{detectionResult.width} px</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Высота изображения</p>
                  <p className="text-2xl font-bold text-gray-800">{detectionResult.height} px</p>
                </div>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Обнаружено объектов</p>
                <p className="text-3xl font-bold text-green-700">{detectionResult.objects.length}</p>
              </div>

              {detectionResult.objects.length > 0 && (
                <div className="mt-4">
                  <h3 className="font-semibold text-gray-800 mb-2">Детали обнаружения:</h3>
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {detectionResult.objects.map((obj, idx) => (
                      <div key={idx} className="bg-gray-50 p-3 rounded border">
                        <p className="font-semibold text-gray-800">{obj.name}</p>
                        <p className="text-sm text-gray-600">Уверенность: {(obj.confidence * 100).toFixed(1)}%</p>
                        <p className="text-xs text-gray-500">
                          Координаты: ({obj.bbox.x1}, {obj.bbox.y1}) - ({obj.bbox.x2}, {obj.bbox.y2})
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center text-gray-500 py-12">
              <div className="text-6xl mb-4">🔍</div>
              <p>Загрузите изображение и нажмите "Обнаружить камни"</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ImageDetection
