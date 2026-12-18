import React, { useEffect, useRef, useState } from 'react'
import { decodeQrFromFile } from '../utils/decodeQrFromFile'

export function UnlockModal({ open, onClose, onUnlock, acceptedAnswers }) {
  const [status, setStatus] = useState('idle') // 'idle' | 'checking' | 'error'
  const [errorText, setErrorText] = useState('')
  const [previewUrl, setPreviewUrl] = useState(null)
  const [shaking, setShaking] = useState(false)

  const fileInputRef = useRef(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!open) return
    setStatus('idle')
    setErrorText('')
    setShaking(false)
    setPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev)
      return null
    })

    const handleKey = (e) => {
      if (e.key === 'Escape') onCloseRef.current?.()
    }
    window.addEventListener('keydown', handleKey)
    return () => {
      window.removeEventListener('keydown', handleKey)
    }
  }, [open])

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  if (!open) return null

  const triggerError = (message) => {
    setStatus('error')
    setErrorText(message)
    setShaking(true)
    window.setTimeout(() => setShaking(false), 420)
  }

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0]
    // Reset input so re-selecting the same photo still triggers onChange
    e.target.value = ''
    if (!file) return

    const nextPreview = URL.createObjectURL(file)
    setPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev)
      return nextPreview
    })
    setStatus('checking')
    setErrorText('')

    try {
      const decoded = await decodeQrFromFile(file)
      if (!decoded) {
        triggerError('No QR code found in that photo ♡')
        return
      }

      const normalized = decoded.trim().toLowerCase()
      const isMatch = acceptedAnswers.some(
        (item) => item.trim().toLowerCase() === normalized
      )

      if (isMatch) {
        onUnlock()
        return
      }

      triggerError('Wrong QR key, try another photo')
    } catch {
      triggerError('Could not read that image, try another')
    }
  }

  return (
    <div
      className="letter-backdrop is-opening"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Unlock with QR Code"
    >
      <div
        className={`unlock-sheet-outer ${shaking ? 'is-shaking' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="unlock-sheet-frame paper-grain">
          <div className="unlock-inner-border" aria-hidden="true" />

          <button
            type="button"
            className="unlock-close-btn"
            onClick={onClose}
            aria-label="Close unlock prompt"
          >
            ×
          </button>

          <div className="unlock-form">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="unlock-file-input"
              onChange={handleFileChange}
            />

            <button
              type="button"
              className={`unlock-qr-dropzone ${status === 'error' ? 'has-error' : ''}`}
              onClick={() => fileInputRef.current?.click()}
              disabled={status === 'checking'}
            >
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Selected QR preview"
                  className="unlock-qr-preview"
                />
              ) : (
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 36 36"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect x="4" y="4" width="11" height="11" rx="2" stroke="#483c8b" strokeWidth="2.2" />
                  <rect x="7.5" y="7.5" width="4" height="4" rx="0.8" fill="#483c8b" />
                  <rect x="21" y="4" width="11" height="11" rx="2" stroke="#483c8b" strokeWidth="2.2" />
                  <rect x="24.5" y="7.5" width="4" height="4" rx="0.8" fill="#483c8b" />
                  <rect x="4" y="21" width="11" height="11" rx="2" stroke="#483c8b" strokeWidth="2.2" />
                  <rect x="7.5" y="24.5" width="4" height="4" rx="0.8" fill="#483c8b" />
                  <path
                    d="M21 21h4v4h-4v-4zm6 0h5v5h-3v-2h-2v-3zm-6 7h4v4h-4v-4zm6 1h5v3h-5v-3z"
                    fill="#dc372f"
                  />
                </svg>
              )}

              <span className="unlock-qr-label">
                {status === 'checking'
                  ? 'Reading QR...'
                  : previewUrl
                    ? 'Tap to choose another QR'
                    : 'Choose QR from Album'}
              </span>
            </button>

            {status === 'error' && errorText && (
              <p className="unlock-error">{errorText}</p>
            )}

            <button
              type="button"
              className="unlock-submit"
              onClick={() => fileInputRef.current?.click()}
              disabled={status === 'checking'}
            >
              {status === 'checking' ? 'Unlocking...' : 'Upload QR'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
