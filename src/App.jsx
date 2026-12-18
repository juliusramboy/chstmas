import React, { useEffect, useMemo, useRef, useState } from 'react'
import { GoldBorderHalf } from './components/GoldBorderHalf'
import { DoodlesLeft } from './components/DoodlesLeft'
import { DoodlesRight } from './components/DoodlesRight'
import { PopUpTree } from './components/PopUpTree'
import { FrontCoverArt } from './components/FrontCoverArt'
import { LetterModal } from './components/LetterModal'
import { UnlockModal } from './components/UnlockModal'

// Dedicated QR key payload (case-insensitive)
const DEFAULT_ANSWERS = ['chstmas-key::mahal']
const UNLOCK_STORAGE_KEY = 'christmas_card_unlocked_v1'

function readStoredUnlocked() {
  try {
    return window.localStorage.getItem(UNLOCK_STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

const DEFAULT_DATA = {
  recipient: 'Genelle',
  coverSubtitle: 'A Custom Christmas Card',
  salutation: 'To My Genelle,',
  message:
    'Hello mahal, I guess you found the QR and you\'re wondering kung para saan, \'no? HAHHAHAH\n\nI hope this gift puts a smile on your beautiful face. I picked a bag as my first gift to you because I believe in this saying na beautiful things look even better on a beautiful person. And I think this bag will look even prettier with you wearing it.\n\nAnd kung hinahanap mo yung coin purse and matcha powder na sinabi ko sa\'yo nung una, Hindi ko sila sinama kasi gusto kong kasama ka pag bumili ako. I want to see your smile habang magkasama nating binibili yung mga gusto natin. And para may i-look forward ka sa meet natin.\n\nSana magustuhan mo, love. And remember that you are always beautiful.',
  signoffLabel: 'From your cute manliligaw,',
  sender: 'Lorenzo',
}

function getInitialData() {
  const params = new URLSearchParams(window.location.search)
  const to = params.get('to')
  return {
    recipient: to || DEFAULT_DATA.recipient,
    coverSubtitle: params.get('sub') || DEFAULT_DATA.coverSubtitle,
    salutation: to ? `To My ${to},` : DEFAULT_DATA.salutation,
    message: params.get('msg') || DEFAULT_DATA.message,
    signoffLabel: DEFAULT_DATA.signoffLabel,
    sender: params.get('from') || DEFAULT_DATA.sender,
  }
}

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(readStoredUnlocked)
  const [isUntying, setIsUntying] = useState(false)
  const [showUnlockPrompt, setShowUnlockPrompt] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [showLetter, setShowLetter] = useState(false)
  const [letterData] = useState(getInitialData)

  const untieTimerRef = useRef(null)

  const acceptedAnswers = useMemo(() => {
    const customPass = new URLSearchParams(window.location.search).get('pass')
    return customPass ? [customPass] : DEFAULT_ANSWERS
  }, [])
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const [gyroEnabled, setGyroEnabled] = useState(() => {
    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
      return false
    }
    return typeof window.DeviceOrientationEvent.requestPermission !== 'function'
  })
  const [gyroActive, setGyroActive] = useState(false)

  const pointerStartRef = useRef(null)
  const suppressNextClickRef = useRef(false)
  const baseOrientationRef = useRef(null)

  const requestGyroPermission = () => {
    if (
      typeof window !== 'undefined' &&
      window.DeviceOrientationEvent &&
      typeof window.DeviceOrientationEvent.requestPermission === 'function' &&
      !gyroEnabled
    ) {
      window.DeviceOrientationEvent.requestPermission()
        .then((state) => {
          if (state === 'granted') {
            baseOrientationRef.current = null
            setGyroEnabled(true)
          }
        })
        .catch(() => { })
    }
  }

  useEffect(() => {
    if (!gyroEnabled) return

    const handleOrientation = (e) => {
      if (typeof e.beta !== 'number' || typeof e.gamma !== 'number') return
      if (Math.abs(e.beta) < 0.01 && Math.abs(e.gamma) < 0.01) return
      if (pointerStartRef.current || showLetter || showUnlockPrompt) return

      if (!baseOrientationRef.current) {
        baseOrientationRef.current = { beta: e.beta, gamma: e.gamma }
      }

      const dBeta = e.beta - baseOrientationRef.current.beta
      const dGamma = e.gamma - baseOrientationRef.current.gamma

      // Slowly re-center baseline slightly if user shifts posture
      baseOrientationRef.current.beta += dBeta * 0.015
      baseOrientationRef.current.gamma += dGamma * 0.015

      const clamp = (val, min, max) => Math.max(min, Math.min(max, val))
      const baseRx = isOpen ? 6 : 0

      setGyroActive(true)
      setTilt({
        rx: clamp(baseRx - dBeta * 0.45, -14, 18),
        ry: clamp(dGamma * 0.52, -16, 16),
      })
    }

    window.addEventListener('deviceorientation', handleOrientation)
    return () => window.removeEventListener('deviceorientation', handleOrientation)
  }, [gyroEnabled, isOpen, showLetter, showUnlockPrompt])

  useEffect(() => {
    return () => {
      if (untieTimerRef.current) window.clearTimeout(untieTimerRef.current)
    }
  }, [])

  const snowflakes = useMemo(
    () =>
      Array.from({ length: 20 }, (_, idx) => ({
        id: idx,
        left: `${(idx * 5.1 + (idx % 3) * 2) % 100}%`,
        size: 3 + (idx % 4) * 1.5,
        duration: `${8 + (idx % 6) * 2.2}s`,
        delay: `${-(idx * 0.9)}s`,
      })),
    []
  )

  const openCard = () => {
    if (isUntying) return
    requestGyroPermission()
    if (!isUnlocked) {
      setShowUnlockPrompt(true)
      return
    }
    baseOrientationRef.current = null
    setIsOpen(true)
    setTilt({ rx: 6, ry: 0 })
  }

  const handleUnlockSuccess = () => {
    try {
      window.localStorage.setItem(UNLOCK_STORAGE_KEY, 'true')
    } catch {
      // Ignore storage errors in private browsing modes
    }
    setShowUnlockPrompt(false)
    setIsUntying(true)

    if (untieTimerRef.current) window.clearTimeout(untieTimerRef.current)
    untieTimerRef.current = window.setTimeout(() => {
      setIsUnlocked(true)
      setIsUntying(false)
      baseOrientationRef.current = null
      setIsOpen(true)
      setTilt({ rx: 6, ry: 0 })
    }, 760)
  }

  const closeCard = () => {
    baseOrientationRef.current = null
    setIsOpen(false)
    setTilt({ rx: 0, ry: 0 })
  }

  const handleCardToggle = () => {
    if (suppressNextClickRef.current) {
      suppressNextClickRef.current = false
      return
    }
    if (isOpen) {
      closeCard()
    } else {
      openCard()
    }
  }

  const handleStagePointerMove = (e) => {
    if (e.pointerType !== 'mouse' || gyroActive || showUnlockPrompt || showLetter) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({
      rx: isOpen ? 8 - ny * 10 : -ny * 7,
      ry: nx * 11,
    })
  }

  const handleStagePointerLeave = (e) => {
    if (e.pointerType !== 'mouse' || gyroActive || showUnlockPrompt || showLetter) return
    setTilt({
      rx: isOpen ? 6 : 0,
      ry: 0,
    })
  }

  const handleCardPointerDown = (e) => {
    if (isOpen && e.target.closest('.tree-interactive')) return
    pointerStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      type: e.pointerType,
    }
  }

  const handleCardPointerMove = (e) => {
    if (!pointerStartRef.current || pointerStartRef.current.type === 'mouse') return
    const dx = e.clientX - pointerStartRef.current.x
    const dy = e.clientY - pointerStartRef.current.y
    setTilt({
      rx: Math.max(-14, Math.min(18, (isOpen ? 6 : 0) - dy * 0.08)),
      ry: Math.max(-16, Math.min(16, dx * 0.12)),
    })
  }

  const handleCardPointerUp = (e) => {
    if (!pointerStartRef.current) return
    const dx = e.clientX - pointerStartRef.current.x
    const dy = e.clientY - pointerStartRef.current.y
    const dist = Math.hypot(dx, dy)
    const wasTouch = pointerStartRef.current.type !== 'mouse'
    pointerStartRef.current = null

    if (wasTouch) {
      if (dx < -42 && Math.abs(dx) > Math.abs(dy) && !isOpen) {
        suppressNextClickRef.current = true
        openCard()
        return
      }
      if (dx > 42 && Math.abs(dx) > Math.abs(dy) && isOpen) {
        suppressNextClickRef.current = true
        closeCard()
        return
      }
      if (dist > 14) {
        suppressNextClickRef.current = true
      }
      setTilt({ rx: isOpen ? 6 : 0, ry: 0 })
    }
  }

  return (
    <div
      className="app-shell"
      onPointerMove={handleStagePointerMove}
      onPointerLeave={handleStagePointerLeave}
    >
      {/* Gentle snow ambiance */}
      <div className="snow-layer" aria-hidden="true">
        {snowflakes.map((flake) => (
          <span
            key={flake.id}
            className="snowflake"
            style={{
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
            }}
          />
        ))}
      </div>

      {gyroActive && (
        <div className="top-bar">
          <button
            type="button"
            className="pill-btn compact"
            onClick={() => {
              baseOrientationRef.current = null
              setTilt({ rx: isOpen ? 6 : 0, ry: 0 })
            }}
            title="Recenter phone tilt"
          >
            <span>↻</span>
            <span className="hide-xs">Recenter</span>
          </button>
        </div>
      )}

      {/* 3D Book-Fold Pop-Up Card Stage */}
      <main className={`card-stage ${showLetter ? 'is-reading-letter' : ''}`}>
        <div
          className="card-tilt-wrapper"
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
        >
          <div
            className={`card-assembly ${isOpen ? 'is-open' : 'is-closed'}`}
            onClick={handleCardToggle}
            onPointerDown={handleCardPointerDown}
            onPointerMove={handleCardPointerMove}
            onPointerUp={handleCardPointerUp}
            onPointerCancel={() => {
              pointerStartRef.current = null
              setTilt({ rx: isOpen ? 6 : 0, ry: 0 })
            }}
            role="button"
            tabIndex={0}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Close Christmas card' : 'Open Christmas card'}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                handleCardToggle()
              }
            }}
          >
            <div className="desk-shadow" />

            {/* Stationary Inside-Right Half */}
            <div className="card-right-base">
              <div className="card-inner-sheet paper-grain">
                <GoldBorderHalf side="right" />
                <DoodlesRight />
              </div>
            </div>

            {/* Center spine fold crease */}
            <div className="spine-crease-line" />

            {/* 3D Pop-Up Layered Lavender Tree (sprouts from the center spine) */}
            <PopUpTree
              isOpen={isOpen}
              onOpenLetter={() => setShowLetter(true)}
            />

            {/* Folding 1-Page Book Cover (Front Cover + Inside-Left Half) */}
            <div className="card-cover-leaf">
              <div className="card-face card-front-cover">
                <FrontCoverArt
                  coverSubtitle={letterData.coverSubtitle}
                  isUnlocked={isUnlocked}
                  isUntying={isUntying}
                />
              </div>

              <div className="card-face card-inside-left">
                <div className="card-inner-sheet paper-grain">
                  <GoldBorderHalf side="left" />
                  <DoodlesLeft />
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="hint-caption">
          {isOpen
            ? "Tap the Christmas tree to see what's gonna happen"
            : isUnlocked
              ? 'Tap or swipe left on the card to open it.'
              : 'Tap the red ribbon or card to unlock.'}
        </p>
      </main>

      {/* First-open Ribbon Password Prompt */}
      <UnlockModal
        open={showUnlockPrompt}
        onClose={() => setShowUnlockPrompt(false)}
        onUnlock={handleUnlockSuccess}
        acceptedAnswers={acceptedAnswers}
      />

      {/* Unfolding Christmas Letter Sheet */}
      <LetterModal
        open={showLetter}
        onClose={() => setShowLetter(false)}
        salutation={letterData.salutation}
        message={letterData.message}
        signoffLabel={letterData.signoffLabel}
        sender={letterData.sender}
      />
    </div>
  )
}
