import jsQR from 'jsqr'

function loadImageFromFile(file) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      URL.revokeObjectURL(objectUrl)
      resolve(img)
    }
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl)
      reject(new Error('Could not load selected image'))
    }
    img.src = objectUrl
  })
}

/**
 * Reconstructs our dedicated QR key format (4-quadrant swap + horizontal mirror)
 * so only this website's checker can read it while standard QR scanners cannot.
 */
function tryDecodeDedicatedKeyAtMaxDimension(img, maxDim) {
  const natW = img.naturalWidth || img.width
  const natH = img.naturalHeight || img.height
  if (!natW || !natH) return null

  const scale = maxDim ? Math.min(1, maxDim / Math.max(natW, natH)) : 1
  const drawW = Math.max(4, Math.round(natW * scale))
  const drawH = Math.max(4, Math.round(natH * scale))

  // Step 1: Un-swap the 4 quadrants (TL <-> BR, TR <-> BL)
  const hw = Math.floor(drawW / 2)
  const hh = Math.floor(drawH / 2)
  const rw = drawW - hw
  const rh = drawH - hh

  const unswapped = document.createElement('canvas')
  unswapped.width = drawW
  unswapped.height = drawH
  const uCtx = unswapped.getContext('2d')
  if (!uCtx) return null

  uCtx.fillStyle = '#ffffff'
  uCtx.fillRect(0, 0, drawW, drawH)

  // Source BR -> Dest TL
  uCtx.drawImage(img, hw, hh, rw, rh, 0, 0, rw, rh)
  // Source BL -> Dest TR
  uCtx.drawImage(img, 0, hh, hw, rh, rw, 0, hw, rh)
  // Source TR -> Dest BL
  uCtx.drawImage(img, hw, 0, rw, hh, 0, rh, rw, hh)
  // Source TL -> Dest BR
  uCtx.drawImage(img, 0, 0, hw, hh, rw, rh, hw, hh)

  // Step 2: Un-mirror horizontally with clean quiet-zone padding
  const pad = 18
  const canvas = document.createElement('canvas')
  canvas.width = drawW + pad * 2
  canvas.height = drawH + pad * 2

  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) return null

  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.save()
  ctx.translate(pad + drawW, pad)
  ctx.scale(-1, 1)
  ctx.drawImage(unswapped, 0, 0, drawW, drawH)
  ctx.restore()

  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const result = jsQR(imageData.data, canvas.width, canvas.height, {
    inversionAttempts: 'attemptBoth',
  })
  return result?.data ?? null
}

/**
 * Decodes our dedicated QR key from an uploaded photo/screenshot File.
 * Plain/standard QR codes from other apps will return null.
 */
export async function decodeQrFromFile(file) {
  const img = await loadImageFromFile(file)
  const maxDim = Math.max(img.naturalWidth || img.width, img.naturalHeight || img.height)

  const candidateSizes = [1200, 800, 594, 420]
  if (maxDim <= 1400 && !candidateSizes.includes(maxDim)) {
    candidateSizes.unshift(maxDim)
  }

  for (const size of candidateSizes) {
    const decoded = tryDecodeDedicatedKeyAtMaxDimension(img, size)
    if (decoded !== null) {
      return decoded
    }
  }

  return null
}
