// Curling Vision API Client
const API_BASE_URL = 'http://localhost:8000'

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

// Estimate handle rotation for a session
export const estimateRotation = async (imageFile, sessionId = null, reset = false) => {
  const formData = new FormData()
  formData.append('file', imageFile)
  if (sessionId) {
    formData.append('session_id', sessionId)
  }
  formData.append('reset', reset)

  const response = await fetch(`${API_BASE_URL}/rotation`, {
    method: 'POST',
    body: formData
  })

  if (!response.ok) {
    throw new Error('Rotation estimation failed')
  }

  return await response.json()
}

// Track stones & rotation on video
export const trackVideo = async (videoFile, options = {}) => {
  const {
    sampleEveryN = 5,
    maxMatchDist = 80.0,
    rotationWindowN = 10,
    minConf = 0.0
  } = options

  const formData = new FormData()
  formData.append('file', videoFile)

  const params = new URLSearchParams({
    sample_every_n: sampleEveryN.toString(),
    max_match_dist: maxMatchDist.toString(),
    rotation_window_n: rotationWindowN.toString(),
    min_conf: minConf.toString()
  })

  const response = await fetch(`${API_BASE_URL}/track?${params}`, {
    method: 'POST',
    body: formData
  })

  if (!response.ok) {
    throw new Error('Video tracking failed')
  }

  return await response.json()
}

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

// Get top-down layout of stones
export const getLayout = async (imageFile, options = {}) => {
  const {
    srcQuad = null,
    dstW = 1.0,
    dstH = 1.0,
    returnMetric = false,
    sheetWidthM = 4.75,
    sheetLengthM = 45.72,
    minConfDet = 0.25
  } = options

  const formData = new FormData()
  formData.append('file', imageFile)
  formData.append('dst_w', dstW.toString())
  formData.append('dst_h', dstH.toString())
  formData.append('return_metric', returnMetric.toString())
  formData.append('sheet_width_m', sheetWidthM.toString())
  formData.append('sheet_length_m', sheetLengthM.toString())
  formData.append('min_conf_det', minConfDet.toString())

  if (srcQuad) {
    formData.append('src_quad', JSON.stringify(srcQuad))
  }

  const response = await fetch(`${API_BASE_URL}/layout`, {
    method: 'POST',
    body: formData
  })

  if (!response.ok) {
    throw new Error('Layout generation failed')
  }

  return await response.json()
}

// Main video analysis function that combines multiple endpoints
export const analyzeVideo = async (videoFile) => {
  try {
    // Get video summary with tracking
    const summary = await getVideoSummary(videoFile)
    const tracking = await trackVideo(videoFile)

    // Transform API response to match our React component expectations
    const stones = tracking.tracks.map((track, idx) => ({
      id: track.stone_id,
      x: track.trajectory[0]?.x || 200 + idx * 50,
      y: track.trajectory[0]?.y || 150 + idx * 50,
      color: track.rotation_summary.Clockwise > track.rotation_summary['Counter-clockwise'] ? 'blue' : 'red',
      team: idx % 2 === 0 ? 'home' : 'away',
      rotation: Object.keys(track.rotation_summary).reduce((a, b) => 
        track.rotation_summary[a] > track.rotation_summary[b] ? a : b
      )
    }))

    return {
      success: true,
      data: {
        stones,
        stats: {
          totalShots: summary.stones_detected,
          successful: summary.rotation_distribution.Clockwise || 0,
          accuracy: summary.stones_detected > 0 
            ? ((summary.rotation_distribution.Clockwise || 0) / summary.stones_detected * 100).toFixed(1)
            : 0
        },
        timeline: tracking.tracks.flatMap((track, idx) => 
          track.trajectory.slice(0, 4).map((point, pIdx) => ({
            id: `${track.stone_id}-${pIdx}`,
            shot: `Камень ${track.stone_id}`,
            result: point.rotation === 'Unknown' ? 'Неопределено' : point.rotation,
            time: `${Math.floor(point.frame_idx / 30)}:${(point.frame_idx % 30).toString().padStart(2, '0')}`
          }))
        ).slice(0, 4),
        insights: `Обнаружено ${summary.stones_detected} камней. Вращение: ${summary.rotation_distribution.Clockwise || 0} по часовой, ${summary.rotation_distribution['Counter-clockwise'] || 0} против часовой.`,
        recentUpdates: [
          { time: new Date().toLocaleTimeString('ru-RU'), message: 'Анализ видео завершен' },
          { time: new Date().toLocaleTimeString('ru-RU'), message: `Обнаружено ${summary.stones_detected} камней на поле` },
          { time: new Date().toLocaleTimeString('ru-RU'), message: `Среднее время обработки: ${summary.avg_inference_ms.toFixed(2)} мс` }
        ]
      }
    }
  } catch (error) {
    console.error('Video analysis error:', error)
    throw error
  }
}

// Check if API is healthy
export const checkApiHealth = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/health`)
    return response.ok
  } catch (error) {
    return false
  }
}
