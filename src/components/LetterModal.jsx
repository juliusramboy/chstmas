import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { GoldBorderHalf } from './GoldBorderHalf'

export function LetterModal({
  open,
  onClose,
  salutation,
  message,
  signoffLabel,
  sender,
}) {
  const [mounted, setMounted] = useState(false)
  const [visible, setVisible] = useState(false)
  const [currentPage, setCurrentPage] = useState(0)
  const [dragX, setDragX] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  const closeTimerRef = useRef(null)
  const dragStartRef = useRef(null)
  const suppressClickRef = useRef(false)
  const cardRef = useRef(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  const pages = useMemo(() => {
    const raw = (message || '').trim()
    const paragraphs = raw
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean)

    if (paragraphs.length >= 2) {
      const splitIndex = Math.ceil(paragraphs.length / 2)
      return {
        page1: paragraphs.slice(0, splitIndex).join('\n\n'),
        page2: paragraphs.slice(splitIndex).join('\n\n'),
      }
    }
    return {
      page1: raw,
      page2: '',
    }
  }, [message])

  const handleClose = useCallback(() => {
    if (!mounted || !visible) return
    setVisible(false)
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current)
    closeTimerRef.current = window.setTimeout(() => {
      setMounted(false)
      onCloseRef.current?.()
    }, 280)
  }, [mounted, visible])

  useEffect(() => {
    if (open) {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current)
      setCurrentPage(0)
      setDragX(0)
      setIsDragging(false)
      setMounted(true)

      let raf2 = 0
      const raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          setVisible(true)
        })
      })
      return () => {
        window.cancelAnimationFrame(raf1)
        window.cancelAnimationFrame(raf2)
      }
    } else if (mounted) {
      setVisible(false)
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = window.setTimeout(() => {
        setMounted(false)
      }, 280)
    }
  }, [open])

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const handleKey = (e) => {
      if (e.key === 'Escape') handleClose()
      if (e.key === 'ArrowRight') setCurrentPage(1)
      if (e.key === 'ArrowLeft') setCurrentPage(0)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, handleClose])

  if (!mounted) return null

  const handlePointerDown = (e) => {
    if (e.target.closest('button')) return
    suppressClickRef.current = false
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      time: Date.now(),
      lockedAxis: null,
    }
  }

  const handlePointerMove = (e) => {
    const start = dragStartRef.current
    if (!start) return

    const dx = e.clientX - start.x
    const dy = e.clientY - start.y

    if (!start.lockedAxis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return
      start.lockedAxis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'
    }

    if (start.lockedAxis !== 'x') return

    setIsDragging(true)
    setDragX(dx)
  }

  const finishDrag = (e) => {
    const start = dragStartRef.current
    if (!start) return
    dragStartRef.current = null

    const dx = e.clientX - start.x
    const dy = e.clientY - start.y
    const dist = Math.hypot(dx, dy)

    if (start.lockedAxis === 'x') {
      const elapsed = Math.max(1, Date.now() - start.time)
      const velocity = Math.abs(dx) / elapsed
      const triggered = Math.abs(dx) > 28 || (velocity > 0.25 && Math.abs(dx) > 14)

      suppressClickRef.current = true
      if (triggered) {
        if (dx < 0 && currentPage === 0) setCurrentPage(1)
        if (dx > 0 && currentPage === 1) setCurrentPage(0)
      }
    } else if (dist > 12) {
      suppressClickRef.current = true
    }

    setIsDragging(false)
    setDragX(0)
  }

  const handleCardTap = () => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false
      return
    }
    setCurrentPage((p) => (p === 0 ? 1 : 0))
  }

  const cardWidth = cardRef.current?.offsetWidth || 320
  const clamp = (val, min, max) => Math.max(min, Math.min(max, val))

  let flipProgress = currentPage
  if (isDragging) {
    if (currentPage === 0) {
      flipProgress =
        dragX < 0
          ? clamp(-dragX / cardWidth, 0, 1)
          : clamp(-dragX / (cardWidth * 4), -0.05, 0)
    } else {
      flipProgress =
        dragX > 0
          ? clamp(1 - dragX / cardWidth, 0, 1)
          : clamp(1 - dragX / (cardWidth * 4), 1, 1.05)
    }
  }

  const flipAngle = -flipProgress * 180
  const midLift = Math.sin(clamp(flipProgress, 0, 1) * Math.PI) * 0.03

  const flipCardStyle = isDragging
    ? {
        transform: `rotateY(${flipAngle}deg) scale(${1 - midLift})`,
        transition: 'none',
      }
    : undefined

  const stopProp = (e) => e.stopPropagation()

  return (
    <div
      className={`letter-backdrop ${visible ? 'is-visible' : ''}`}
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Christmas Letter"
    >
      <div
        className={`letter-sheet-outer ${visible ? 'is-visible' : ''}`}
        onClick={stopProp}
      >
        <div
          ref={cardRef}
          className={`letter-flip-card ${currentPage === 1 ? 'is-flipped' : ''}`}
          style={flipCardStyle}
          onClick={handleCardTap}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
        >
          {/* FRONT FACE: Page 1 */}
          <div
            className={`letter-flip-face letter-flip-front ${currentPage === 0 ? 'is-active' : 'is-inactive'}`}
            aria-hidden={currentPage !== 0}
          >
            <div className="letter-sheet-frame paper-grain">
              <div className="letter-border-svg">
                <GoldBorderHalf side="cover" />
              </div>

              <button
                type="button"
                className="letter-close-btn"
                onPointerDown={stopProp}
                onClick={(e) => {
                  e.stopPropagation()
                  handleClose()
                }}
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

                <div className="letter-body">{pages.page1}</div>
              </div>
            </div>
          </div>

          {/* BACK FACE: Page 2 */}
          <div
            className={`letter-flip-face letter-flip-back ${currentPage === 1 ? 'is-active' : 'is-inactive'}`}
            aria-hidden={currentPage !== 1}
          >
            <div className="letter-sheet-frame paper-grain">
              <div className="letter-border-svg">
                <GoldBorderHalf side="cover" />
              </div>

              <button
                type="button"
                className="letter-close-btn"
                onPointerDown={stopProp}
                onClick={(e) => {
                  e.stopPropagation()
                  handleClose()
                }}
                aria-label="Close letter"
              >
                ×
              </button>

              <div className="letter-sheet-scroll letter-page-two-scroll">
                <div className="letter-page-two-doodle" aria-hidden="true">
                  <svg width="44" height="38" viewBox="0 0 48 42">
                    <path
                      d="M 24 16 C 14 5, 6 12, 11 20 C 15 25, 20 20, 24 16 Z"
                      fill="none"
                      stroke="#DC372F"
                      strokeWidth="2.8"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M 24 16 C 34 5, 42 12, 37 20 C 33 25, 28 20, 24 16 Z"
                      fill="none"
                      stroke="#DC372F"
                      strokeWidth="2.8"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M 23 18 L 17 34 M 25 18 L 31 34"
                      stroke="#DC372F"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                    <circle cx="24" cy="17" r="2.6" fill="#DC372F" />
                  </svg>
                </div>

                {pages.page2 && (
                  <div className="letter-body letter-body-page2">{pages.page2}</div>
                )}

                <p className="letter-signoff">
                  {signoffLabel || 'From your cute manliligaw,'}
                  <br />
                  {sender || 'Lorenzo'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Guide and page dots positioned cleanly below the card */}
        <div className="letter-pager" aria-hidden="true">
          <div className="letter-pager-dots">
            <span className={`letter-dot ${currentPage === 0 ? 'is-active' : ''}`} />
            <span className={`letter-dot ${currentPage === 1 ? 'is-active' : ''}`} />
          </div>
          <p className="letter-flip-hint-text">
            {currentPage === 0
              ? 'Tap the card to flip ✨'
              : 'Tap the card to flip back ✨'}
          </p>
        </div>
      </div>
    </div>
  )
}
