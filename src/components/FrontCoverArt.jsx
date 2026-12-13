import React from 'react'
import { GoldBorderHalf } from './GoldBorderHalf'

export function FrontCoverArt({ recipient, coverSubtitle, isUnlocked, isUntying }) {
  const ribbonStateClass = isUntying
    ? 'is-untying'
    : isUnlocked
      ? 'is-unlocked'
      : 'is-locked'

  return (
    <div className="front-cover-inner paper-grain">
      <GoldBorderHalf side="cover" />

      <span className="front-cover-tag">{coverSubtitle || 'Special Delivery'}</span>

      {/* Cute hand-drawn festive emblem matching inside card */}
      <svg className="front-cover-emblem" viewBox="0 0 120 124" aria-hidden="true">
        {/* Top yellow star */}
        <path
          d="M 60 10 L 64 20 L 75 21 L 67 28 L 69 39 L 60 33 L 51 39 L 53 28 L 45 21 L 56 20 Z"
          fill="#FAD72A"
          stroke="#E5B91C"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {/* Mini lavender tree */}
        <path d="M 60 36 L 86 68 Q 60 76 34 68 Z" fill="#C7B9F3" stroke="#6E53C6" strokeWidth="1.4" />
        <path d="M 60 54 L 94 92 Q 60 102 26 92 Z" fill="#B2A0EC" stroke="#6348C0" strokeWidth="1.4" />
        {/* Trunk */}
        <path d="M 55 95 L 65 95 L 68 112 Q 60 115 52 112 Z" fill="#A66752" />
        {/* Tiny garland & ornaments */}
        <path d="M 43 60 Q 60 70 78 58 M 36 82 Q 60 95 86 80" fill="none" stroke="#F7D536" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="52" cy="76" r="3" fill="#E63B33" />
        <circle cx="70" cy="84" r="3" fill="#39C5EE" />
        <circle cx="62" cy="58" r="2.6" fill="#F8D533" />
        {/* Sparkles */}
        <path d="M 22 40 Q 23 47 28 48 Q 23 49 22 56 Q 21 49 16 48 Q 21 47 22 40 Z" fill="#39C5EE" />
        <path d="M 98 34 Q 99 40 104 41 Q 99 42 98 48 Q 97 42 92 41 Q 97 40 98 34 Z" fill="#F5CC2E" />
      </svg>

      <div>
        <h1 className="front-cover-title">Merry Christmas</h1>
        <div className="front-cover-recipient">
          {recipient ? `For ${recipient}` : 'For You'}
        </div>
      </div>

      <div className="open-prompt">
        <span>
          {isUntying
            ? 'Untying ribbon...'
            : isUnlocked
              ? 'Tap to open'
              : '🔒 Tap to unlock'}
        </span>
        {isUnlocked && !isUntying && <span aria-hidden="true">→</span>}
      </div>

      {/* Cute red ribbon bow clasp symbolizing the lock on the opening edge */}
      <div
        className={`ribbon-clasp ${ribbonStateClass}`}
        aria-hidden="true"
      >
        <svg width="38" height="52" viewBox="0 0 40 54">
          {/* Ribbon strap wrapping across the edge */}
          <rect
            className="ribbon-strap"
            x="0"
            y="18"
            width="24"
            height="6"
            rx="3"
            fill="#DC372F"
            opacity="0.92"
          />
          {/* Left bow loop */}
          <path
            className="ribbon-loop-left"
            d="M 20 20 C 9 8, 3 16, 8 24 C 12 29, 17 24, 20 20 Z"
            fill="#E2433B"
            stroke="#B62922"
            strokeWidth="1.4"
          />
          {/* Right bow loop */}
          <path
            className="ribbon-loop-right"
            d="M 20 20 C 31 8, 37 16, 32 24 C 28 29, 23 24, 20 20 Z"
            fill="#E2433B"
            stroke="#B62922"
            strokeWidth="1.4"
          />
          {/* Dangling tails */}
          <path
            className="ribbon-tail-left"
            d="M 19 22 L 13 42"
            stroke="#DC372F"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <path
            className="ribbon-tail-right"
            d="M 21 22 L 27 42"
            stroke="#DC372F"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <circle className="ribbon-knot" cx="20" cy="21" r="3.6" fill="#C92A22" />
          {/* Tiny gold lock charm on the ribbon when locked or untying */}
          {(!isUnlocked || isUntying) && (
            <g className="ribbon-lock-charm" transform="translate(13, 28)">
              <path
                d="M 3.5 5 V 2.8 C 3.5 1, 10.5 1, 10.5 2.8 V 5"
                fill="none"
                stroke="#B89B3C"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <rect
                x="1.5"
                y="4.5"
                width="11"
                height="9"
                rx="2.4"
                fill="#FAD72A"
                stroke="#B89B3C"
                strokeWidth="1.2"
              />
            </g>
          )}
        </svg>
      </div>
    </div>
  )
}
