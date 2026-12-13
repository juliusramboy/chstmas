import React from 'react'

export function DoodlesLeft() {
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
      {/* Yellow hand-drawn heart (top-left) */}
      <path
        d="M 65 73 C 62 64, 50 64, 51 74 C 52 82, 62 88, 66 91 C 70 88, 80 81, 80 73 C 80 63, 68 64, 65 73 Z"
        fill="#F5CC2E"
        stroke="#E4B81D"
        strokeWidth="1.2"
      />

      {/* Two cyan 4-point sparkles */}
      <path
        d="M 118 76 Q 119.5 93 131 96 Q 119.5 99 118 116 Q 116.5 99 105 96 Q 116.5 93 118 76 Z"
        fill="#39C5EE"
      />
      <path
        d="M 148 70 Q 149 80 157 82 Q 149 84 148 94 Q 147 84 139 82 Q 147 80 148 70 Z"
        fill="#39C5EE"
      />

      {/* Tiny olive/gold 4-point sparkles near left edge */}
      <path
        d="M 46 154 Q 47 161 53 163 Q 47 165 46 172 Q 45 165 39 163 Q 45 161 46 154 Z"
        fill="#B6B671"
      />
      <path
        d="M 52 197 Q 53 202 57 203 Q 53 204 52 209 Q 51 204 47 203 Q 51 202 52 197 Z"
        fill="#B6B671"
      />

      {/* Small lavender dot upper-right of left half */}
      <circle cx="222" cy="76" r="4.5" fill="#9C94DF" />

      {/* Hand-lettered "My Love" matching "Merry christmas" on the right */}
      <text
        x="88"
        y="146"
        fill="#493D8C"
        fontFamily="'Patrick Hand', 'Caveat', cursive"
        fontSize="32"
        fontWeight="700"
        letterSpacing="0.5"
        transform="rotate(-2 88 146)"
      >
        My
      </text>
      <text
        x="118"
        y="182"
        fill="#493D8C"
        fontFamily="'Patrick Hand', 'Caveat', cursive"
        fontSize="33"
        fontWeight="700"
        letterSpacing="0.4"
        transform="rotate(-1.5 118 182)"
      >
        Love
      </text>

      {/* Hand-drawn green heart beside "My", mirroring the ribbon beside "Merry" */}
      <g transform="translate(158, 134) rotate(12)">
        <path
          d="M 0 -2 C -5 -13, -20 -12, -19 1 C -18 11, -6 18, 0 22 C 6 18, 18 10, 18 0 C 18 -12, 5 -12, 0 -2 Z"
          fill="#48B56A"
          stroke="#2F8B4D"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M -12 -3 C -12 -6, -9 -8, -6 -7"
          fill="none"
          stroke="#A6EAB9"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>

      {/* Small red dot */}
      <circle cx="72" cy="178" r="3.2" fill="#D93B33" />

      {/* Red curling ribbon swirl */}
      <path
        d="M 155 207 C 149 201, 136 205, 138 214 C 140 223, 152 219, 146 213 C 140 207, 125 214, 127 227 C 128 236, 118 242, 108 247"
        fill="none"
        stroke="#D63730"
        strokeWidth="4.2"
        strokeLinecap="round"
      />

      {/* Lavender dot mid-left */}
      <circle cx="83" cy="272" r="7.2" fill="#9D95DF" />

      {/* Bottom-left festive dots */}
      <circle cx="96" cy="355" r="5.5" fill="#E8362D" stroke="#B7251E" strokeWidth="1" />
      <circle cx="131" cy="379" r="3.3" fill="#B82C26" />
      <circle cx="179" cy="388" r="3.4" fill="#39C5EE" />
    </svg>
  )
}
