import React from 'react'

export function DoodlesRight() {
  return (
    <svg
      viewBox="0 0 340 462"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      {/* Lavender dot above tree shoulder */}
      <circle cx="86" cy="79" r="3.8" fill="#9D95DF" />

      {/* Hand-lettered "Merry christmas" matching marker style */}
      <text
        x="104"
        y="121"
        fill="#493D8C"
        fontFamily="'Patrick Hand', 'Caveat', cursive"
        fontSize="32"
        fontWeight="700"
        letterSpacing="0.5"
        transform="rotate(-2 104 121)"
      >
        Merry
      </text>
      <text
        x="146"
        y="168"
        fill="#493D8C"
        fontFamily="'Patrick Hand', 'Caveat', cursive"
        fontSize="33"
        fontWeight="700"
        letterSpacing="0.4"
        transform="rotate(-1.5 146 168)"
      >
        christmas
      </text>

      {/* Cute red ribbon bow beside "Merry" */}
      <g transform="translate(230, 102) rotate(12)">
        {/* Left & right ribbon loops */}
        <path
          d="M 0 0 C -14 -14, -24 -4, -18 6 C -13 13, -3 6, 0 0 Z"
          fill="none"
          stroke="#D83830"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        <path
          d="M 0 0 C 14 -14, 24 -4, 18 6 C 13 13, 3 6, 0 0 Z"
          fill="none"
          stroke="#D83830"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        {/* Dangling tails */}
        <path
          d="M -1 2 C -6 14, -10 22, -13 28 M 1 2 C 7 13, 12 21, 15 27"
          fill="none"
          stroke="#D83830"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <circle cx="0" cy="1" r="3.2" fill="#D83830" />
      </g>

      {/* Lavender dot right of tree */}
      <circle cx="249" cy="237" r="4" fill="#9D95DF" />

      {/* Bright red hand-drawn heart (right side) */}
      <path
        d="M 213 277 C 208 266, 193 266, 194 279 C 195 290, 207 297, 214 301 C 220 297, 233 289, 233 278 C 233 266, 218 267, 213 277 Z"
        fill="#E8362D"
        stroke="#B3241D"
        strokeWidth="1.6"
      />
      {/* Tiny highlight on red heart */}
      <path
        d="M 201 275 C 201 272, 204 270, 207 271"
        fill="none"
        stroke="#FF9D94"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Lavender & gold dots */}
      <circle cx="255" cy="347" r="6.8" fill="#9E96E0" />
      <circle cx="288" cy="364" r="3.5" fill="#C4B57B" />

      {/* Cyan 4-point sparkle near bottom-right */}
      <path
        d="M 183 367 Q 184.5 381 195 384 Q 184.5 387 183 401 Q 181.5 387 171 384 Q 181.5 381 183 367 Z"
        fill="#39C5EE"
      />
      <circle cx="152" cy="395" r="2.8" fill="#B5AB78" />
    </svg>
  )
}
