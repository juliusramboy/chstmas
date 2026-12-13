import React, { useEffect, useRef, useState } from 'react'

export function UnlockModal({ open, onClose, onUnlock, acceptedAnswers }) {
  const [answer, setAnswer] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState(false)
  const [shaking, setShaking] = useState(false)
  const inputRef = useRef(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!open) return
    setAnswer('')
    setShowPassword(false)
    setError(false)
    setShaking(false)
    const timer = window.setTimeout(() => {
      inputRef.current?.focus()
    }, 120)
    const handleKey = (e) => {
      if (e.key === 'Escape') onCloseRef.current?.()
    }
    window.addEventListener('keydown', handleKey)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', handleKey)
    }
  }, [open])

  if (!open) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    const normalized = answer.trim().toLowerCase()
    const isMatch = acceptedAnswers.some(
      (item) => item.trim().toLowerCase() === normalized
    )

    if (isMatch) {
      onUnlock()
      return
    }

    setError(true)
    setShaking(true)
    window.setTimeout(() => setShaking(false), 420)
  }

  return (
    <div
      className="letter-backdrop is-opening"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Enter Password"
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
            aria-label="Close password prompt"
          >
            ×
          </button>

          <form className="unlock-form" onSubmit={handleSubmit}>
            <div className="unlock-input-wrap">
              <input
                ref={inputRef}
                type={showPassword ? 'text' : 'password'}
                className={`unlock-input ${error ? 'has-error' : ''}`}
                value={answer}
                onChange={(e) => {
                  setAnswer(e.target.value)
                  if (error) setError(false)
                }}
                placeholder="Password..."
                autoComplete="off"
                autoCapitalize="none"
              />
              <button
                type="button"
                className="unlock-eye-btn"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>

            {error && (
              <p className="unlock-error">
                Wrong password, try again ♡
              </p>
            )}

            <button type="submit" className="unlock-submit">
              Unlock
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
