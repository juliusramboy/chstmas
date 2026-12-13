import React, { useCallback, useEffect, useState } from 'react'
import { GoldBorderHalf } from './GoldBorderHalf'

export function LetterModal({
  open,
  onClose,
  salutation,
  message,
  signoffLabel,
  sender,
}) {
  const [isClosing, setIsClosing] = useState(false)

  const handleClose = useCallback(() => {
    if (isClosing) return
    setIsClosing(true)
    window.setTimeout(() => {
      setIsClosing(false)
      onClose()
    }, 280)
  }, [isClosing, onClose])

  useEffect(() => {
    if (open) {
      setIsClosing(false)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const handleKey = (e) => {
      if (e.key === 'Escape') handleClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, handleClose])

  if (!open && !isClosing) return null

  return (
    <div
      className={`letter-backdrop ${isClosing ? 'is-closing' : 'is-opening'}`}
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Christmas Letter"
    >
      <div
        className={`letter-sheet-outer ${isClosing ? 'is-closing' : 'is-opening'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="letter-sheet-frame paper-grain">
          <div className="letter-border-svg">
            <GoldBorderHalf side="cover" />
          </div>

          <button
            type="button"
            className="letter-close-btn"
            onClick={handleClose}
            aria-label="Close letter"
          >
            ×
          </button>

          <div className="letter-sheet-scroll">
            <div className="letter-header-row">
              <h2 className="letter-salutation">
                {salutation || 'To My Genelle,'}
              </h2>
              <svg width="24" height="24" viewBox="0 0 32 32" aria-hidden="true">
                <path
                  d="M 16 12 C 12 4, 3 5, 4 13 C 5 20, 13 25, 16 27 C 19 25, 27 20, 28 13 C 29 5, 20 4, 16 12 Z"
                  fill="#E8362D"
                />
              </svg>
            </div>

            <div className="letter-body">{message}</div>

            <p className="letter-signoff">
              {signoffLabel || 'From your cute manliligaw,'}
              <br />
              {sender || 'Lorenzo'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
