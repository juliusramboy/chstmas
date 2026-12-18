import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { PageFlip } from 'page-flip'
import { GoldBorderHalf } from './GoldBorderHalf'

function getBookDimensions() {
  if (typeof window === 'undefined') {
    return { width: 340, height: 480 }
  }
  const width = Math.min(460, Math.max(280, Math.round(window.innerWidth * 0.92)))
  const maxViewportH = Math.round(window.innerHeight * 0.84)
  const height = Math.min(600, maxViewportH, Math.round(width * 1.44))
  return { width, height }
}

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
  const [bookDims, setBookDims] = useState(getBookDimensions)

  const closeTimerRef = useRef(null)
  const swipeTimerRef = useRef(null)
  const swipeStartRef = useRef(null)
  const mountRef = useRef(null)
  const pageFlipRef = useRef(null)
  const onCloseRef = useRef(onClose)

  // Stable detached DOM nodes for PageFlip so React portals never collide with PageFlip's DOM moves
  const pageElements = useMemo(() => {
    if (typeof document === 'undefined') return []
    const p1 = document.createElement('div')
    const p2 = document.createElement('div')
    p1.className = 'letter-flipbook-page'
    p2.className = 'letter-flipbook-page'
    return [p1, p2]
  }, [])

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
      setBookDims(getBookDimensions())
      setCurrentPage(0)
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

  // Initialize StPageFlip instance inside mountRef when modal is mounted
  useEffect(() => {
    if (!mounted || !mountRef.current || pageElements.length < 2) return

    const host = document.createElement('div')
    mountRef.current.innerHTML = ''
    mountRef.current.appendChild(host)

    for (const el of pageElements) {
      el.className = 'letter-flipbook-page'
      el.removeAttribute('style')
    }

    const flip = new PageFlip(host, {
      width: bookDims.width,
      height: bookDims.height,
      size: 'fixed',
      minWidth: bookDims.width,
      maxWidth: bookDims.width,
      minHeight: bookDims.height,
      maxHeight: bookDims.height,
      usePortrait: true,
      showCover: false,
      drawShadow: true,
      maxShadowOpacity: 0.36,
      flippingTime: 560,
      showPageCorners: true,
      mobileScrollSupport: false,
      clickEventForward: true,
      useMouseEvents: true,
      swipeDistance: 12,
      disableFlipByClick: false,
      startPage: 0,
    })

    flip.loadFromHTML(pageElements)

    const handleFlipEvent = (e) => {
      if (typeof e?.data === 'number') {
        setCurrentPage(e.data)
      }
    }
    flip.on('flip', handleFlipEvent)
    pageFlipRef.current = flip

    return () => {
      pageFlipRef.current = null
      try {
        flip.getPageCollection()?.destroy()
        flip.destroy()
      } catch {
        // Ignore cleanup errors if DOM already detached
      }
    }
  }, [mounted, bookDims.width, bookDims.height, pageElements])

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current)
      if (swipeTimerRef.current) window.clearTimeout(swipeTimerRef.current)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const handleKey = (e) => {
      if (e.key === 'Escape') handleClose()
      if (e.key === 'ArrowRight') pageFlipRef.current?.flipNext('bottom')
      if (e.key === 'ArrowLeft') pageFlipRef.current?.flipPrev('bottom')
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, handleClose])

  if (!mounted) return null

  const goToNext = () => {
    pageFlipRef.current?.flipNext('bottom')
  }

  const goToPrev = () => {
    pageFlipRef.current?.flipPrev('bottom')
  }

  const handleMountPointerDown = (e) => {
    if (e.target.closest('button')) return
    const flip = pageFlipRef.current
    if (!flip) return
    swipeStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      page: flip.getCurrentPageIndex(),
    }
  }

  const handleMountPointerUp = (e) => {
    const start = swipeStartRef.current
    swipeStartRef.current = null
    if (!start) return

    const dx = e.clientX - start.x
    const dy = e.clientY - start.y
    if (Math.abs(dx) < 24 || Math.abs(dx) <= Math.abs(dy) * 0.85) return

    const rect = mountRef.current?.getBoundingClientRect()
    const corner = rect && e.clientY - rect.top < rect.height / 2 ? 'top' : 'bottom'

    if (swipeTimerRef.current) window.clearTimeout(swipeTimerRef.current)
    swipeTimerRef.current = window.setTimeout(() => {
      const flip = pageFlipRef.current
      if (!flip) return
      if (flip.getState() === 'flipping' || flip.getCurrentPageIndex() !== start.page) {
        return
      }
      if (dx < 0 && start.page === 0) {
        flip.flipNext(corner)
      } else if (dx > 0 && start.page === 1) {
        flip.flipPrev(corner)
      }
    }, 18)
  }

  const stopEventPropagation = (e) => {
    e.stopPropagation()
  }

  const controlIsolationProps = {
    onMouseDown: stopEventPropagation,
    onMouseMove: stopEventPropagation,
    onMouseUp: stopEventPropagation,
    onTouchStart: stopEventPropagation,
    onTouchMove: stopEventPropagation,
    onTouchEnd: stopEventPropagation,
    onPointerDown: stopEventPropagation,
    onPointerUp: stopEventPropagation,
  }

  const renderPager = (pageIndex) => (
    <div className="letter-pager" {...controlIsolationProps}>
      <button
        type="button"
        className={`letter-pager-nav ${pageIndex === 0 ? 'is-muted' : ''}`}
        onClick={goToPrev}
        disabled={pageIndex === 0}
        aria-label="Previous page"
      >
        ‹
      </button>

      <div className="letter-pager-dots" aria-hidden="true">
        <span className={`letter-dot ${pageIndex === 0 ? 'is-active' : ''}`} />
        <span className={`letter-dot ${pageIndex === 1 ? 'is-active' : ''}`} />
      </div>

      <button
        type="button"
        className="letter-pager-hint"
        onClick={pageIndex === 0 ? goToNext : goToPrev}
      >
        {pageIndex === 0 ? 'Flip →' : '← Page 1'}
      </button>
    </div>
  )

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
        style={{ width: `${bookDims.width}px`, height: `${bookDims.height}px` }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="letter-close-btn"
          onClick={handleClose}
          aria-label="Close letter"
          {...controlIsolationProps}
        >
          ×
        </button>

        <div
          ref={mountRef}
          className="letter-flipbook-mount"
          style={{ width: `${bookDims.width}px`, height: `${bookDims.height}px` }}
          onPointerDown={handleMountPointerDown}
          onPointerUp={handleMountPointerUp}
          onPointerCancel={() => {
            swipeStartRef.current = null
          }}
        />

        {pageElements[0] &&
          createPortal(
            <div className="letter-flip-face">
              <div className="letter-sheet-frame paper-grain">
                <div className="letter-border-svg">
                  <GoldBorderHalf side="cover" />
                </div>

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

                {renderPager(0)}
              </div>
            </div>,
            pageElements[0]
          )}

        {pageElements[1] &&
          createPortal(
            <div className="letter-flip-face">
              <div className="letter-sheet-frame paper-grain">
                <div className="letter-border-svg">
                  <GoldBorderHalf side="cover" />
                </div>

                <div className="letter-sheet-scroll letter-page-two-scroll">
                  <div className="letter-page-two-doodle" aria-hidden="true">
                    <svg width="46" height="40" viewBox="0 0 48 42">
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

                {renderPager(1)}
              </div>
            </div>,
            pageElements[1]
          )}
      </div>
    </div>
  )
}
