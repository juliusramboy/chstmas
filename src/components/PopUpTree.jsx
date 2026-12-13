import React from 'react'

/**
 * 3D Layered Paper-Cut Lavender Christmas Tree
 * Rendered across 9 staggered CSS translateZ layers so it folds flat inside
 * the closed 1-page book and pops out with multi-tier depth when opened.
 */
export function PopUpTree({ isOpen, onOpenLetter }) {
  const handleTreeClick = (e) => {
    if (!isOpen) return
    e.stopPropagation()
    onOpenLetter?.()
  }

  const handleTreeKeyDown = (e) => {
    if (!isOpen) return
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      e.stopPropagation()
      onOpenLetter?.()
    }
  }

  return (
    <div
      className="popup-tree-anchor"
      role={isOpen ? 'button' : undefined}
      tabIndex={isOpen ? 0 : -1}
      aria-label={isOpen ? 'Tap Christmas tree to read your letter' : undefined}
      onKeyDown={handleTreeKeyDown}
    >
      {/* Layer 0: Soft paper drop shadow on the white card base */}
      <svg viewBox="0 0 400 390" className="tree-layer tree-layer-shadow">
        <ellipse cx="200" cy="356" rx="90" ry="12" fill="rgba(70, 52, 118, 0.14)" />
        <path
          d="M 74 295 Q 200 326 326 295 L 304 276 Q 200 296 96 276 Z"
          fill="rgba(64, 46, 112, 0.2)"
        />
      </svg>

      {/* Layer 1: Flared brown paper trunk */}
      <svg viewBox="0 0 400 390" className="tree-layer tree-layer-trunk tree-interactive" onClick={handleTreeClick}>
        <path
          d="
            M 185 276
            L 215 276
            C 214 306, 223 336, 250 356
            Q 200 362 150 356
            C 177 336, 186 306, 185 276 Z
          "
          fill="#A66752"
          stroke="#864F3D"
          strokeWidth="1.5"
        />
        {/* Subtle vertical wood grain strokes */}
        <path
          d="M 193 288 Q 190 325 178 351 M 201 286 Q 201 324 200 354 M 209 288 Q 212 324 224 351"
          fill="none"
          stroke="#8B5240"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.55"
        />
        {/* Crease shading along center spine of trunk */}
        <path d="M 200 278 L 200 358" stroke="rgba(60, 30, 20, 0.18)" strokeWidth="1.5" />
      </svg>

      {/* Layer 2: Bottom widest lavender paper fringe tier (Tier 1) */}
      <svg viewBox="0 0 400 390" className="tree-layer tree-layer-tier-1 tree-interactive" onClick={handleTreeClick}>
        <defs>
          <linearGradient id="tier1Grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#654AC2" />
            <stop offset="28%" stopColor="#9E8CE8" />
            <stop offset="85%" stopColor="#CBC0F6" />
            <stop offset="100%" stopColor="#DCD3FA" />
          </linearGradient>
        </defs>
        {/* Underside dark shadow curl */}
        <path
          d="M 68 292 Q 200 318 332 292 L 320 280 Q 200 302 80 280 Z"
          fill="#4A349B"
          opacity="0.55"
        />
        {/* Scalloped fringed tier */}
        <path
          d="
            M 122 222 L 278 222
            L 334 287
            Q 320 295 308 287
            Q 296 297 282 289
            Q 268 300 254 291
            Q 240 302 226 293
            Q 212 303 200 294
            Q 188 303 174 293
            Q 160 302 146 291
            Q 132 300 118 289
            Q 104 297 92 287
            Q 80 295 66 287
            Z
          "
          fill="url(#tier1Grad)"
          stroke="#593FB5"
          strokeWidth="1.4"
        />
        {/* Paper feather striations */}
        <path
          d="M 102 252 L 88 286 M 126 248 L 116 287 M 152 246 L 146 289 M 176 246 L 174 290 M 200 245 L 200 291 M 224 246 L 226 290 M 248 246 L 254 289 M 274 248 L 284 287 M 298 252 L 312 286"
          stroke="#7E67D6"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.48"
        />
      </svg>

      {/* Layer 3: Tier 2 */}
      <svg viewBox="0 0 400 390" className="tree-layer tree-layer-tier-2 tree-interactive" onClick={handleTreeClick}>
        <defs>
          <linearGradient id="tier2Grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#654AC2" />
            <stop offset="30%" stopColor="#9A87E6" />
            <stop offset="85%" stopColor="#C8BBF4" />
            <stop offset="100%" stopColor="#DAD0F9" />
          </linearGradient>
        </defs>
        <path
          d="M 92 248 Q 200 272 308 248 L 296 237 Q 200 258 104 237 Z"
          fill="#4A349B"
          opacity="0.52"
        />
        <path
          d="
            M 136 178 L 264 178
            L 310 244
            Q 296 252 284 244
            Q 270 254 256 246
            Q 242 256 228 248
            Q 214 257 200 249
            Q 186 257 172 248
            Q 158 256 144 246
            Q 130 254 116 244
            Q 104 252 90 244
            Z
          "
          fill="url(#tier2Grad)"
          stroke="#5B41B8"
          strokeWidth="1.3"
        />
        <path
          d="M 122 206 L 110 242 M 148 202 L 140 244 M 174 200 L 170 246 M 200 200 L 200 246 M 226 200 L 230 246 M 252 202 L 260 244 M 278 206 L 290 242"
          stroke="#7E67D6"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.46"
        />
      </svg>

      {/* Layer 4: Tier 3 */}
      <svg viewBox="0 0 400 390" className="tree-layer tree-layer-tier-3 tree-interactive" onClick={handleTreeClick}>
        <defs>
          <linearGradient id="tier3Grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#684DC4" />
            <stop offset="32%" stopColor="#9E8CE8" />
            <stop offset="88%" stopColor="#CCC0F6" />
            <stop offset="100%" stopColor="#DED5FA" />
          </linearGradient>
        </defs>
        <path
          d="M 114 202 Q 200 225 286 202 L 274 192 Q 200 212 126 192 Z"
          fill="#4A349B"
          opacity="0.48"
        />
        <path
          d="
            M 150 135 L 250 135
            L 288 198
            Q 275 206 263 198
            Q 250 208 237 200
            Q 224 209 212 201
            Q 200 210 188 201
            Q 176 209 163 200
            Q 150 208 137 198
            Q 125 206 112 198
            Z
          "
          fill="url(#tier3Grad)"
          stroke="#5D44BA"
          strokeWidth="1.2"
        />
        <path
          d="M 140 164 L 130 196 M 164 160 L 158 198 M 184 158 L 182 199 M 200 158 L 200 200 M 216 158 L 218 199 M 236 160 L 242 198 M 260 164 L 270 196"
          stroke="#7E67D6"
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity="0.44"
        />
      </svg>

      {/* Layer 5: Tier 4 */}
      <svg viewBox="0 0 400 390" className="tree-layer tree-layer-tier-4 tree-interactive" onClick={handleTreeClick}>
        <defs>
          <linearGradient id="tier4Grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6D53C9" />
            <stop offset="32%" stopColor="#A493EC" />
            <stop offset="88%" stopColor="#D0C4F7" />
            <stop offset="100%" stopColor="#E1D9FB" />
          </linearGradient>
        </defs>
        <path
          d="M 134 156 Q 200 176 266 156 L 256 147 Q 200 165 144 147 Z"
          fill="#4A349B"
          opacity="0.44"
        />
        <path
          d="
            M 164 95 L 236 95
            L 268 152
            Q 256 160 245 153
            Q 233 162 222 154
            Q 211 163 200 155
            Q 189 163 178 154
            Q 167 162 155 153
            Q 144 160 132 152
            Z
          "
          fill="url(#tier4Grad)"
          stroke="#6349BF"
          strokeWidth="1.15"
        />
        <path
          d="M 158 122 L 150 150 M 178 118 L 174 152 M 200 116 L 200 153 M 222 118 L 226 152 M 242 122 L 250 150"
          stroke="#7E67D6"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.42"
        />
      </svg>

      {/* Layer 6: Top cone tier (Tier 5) */}
      <svg viewBox="0 0 400 390" className="tree-layer tree-layer-tier-5 tree-interactive" onClick={handleTreeClick}>
        <defs>
          <linearGradient id="tier5Grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D8CEF8" />
            <stop offset="55%" stopColor="#B8A9EF" />
            <stop offset="100%" stopColor="#8D78DF" />
          </linearGradient>
        </defs>
        <path
          d="M 156 112 Q 200 128 244 112 L 236 105 Q 200 119 164 105 Z"
          fill="#4A349B"
          opacity="0.38"
        />
        <path
          d="
            M 200 48
            L 246 108
            Q 236 116 226 110
            Q 216 118 206 111
            Q 200 118 194 111
            Q 184 118 174 110
            Q 164 116 154 108
            Z
          "
          fill="url(#tier5Grad)"
          stroke="#6B51C6"
          strokeWidth="1.1"
        />
        <path
          d="M 186 78 L 176 108 M 200 72 L 200 110 M 214 78 L 224 108"
          stroke="#7E67D6"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.4"
        />
      </svg>

      {/* Layer 7: Yellow spiral garland, red bows, and colorful ornaments */}
      <svg viewBox="0 0 400 390" className="tree-layer tree-layer-decor tree-interactive" onClick={handleTreeClick}>
        {/* Sweeping yellow garland arcs */}
        <path
          d="
            M 176 80 Q 214 96 238 92
            M 142 126 Q 198 152 260 134
            M 112 182 Q 192 222 292 184
            M 82 246 Q 190 296 314 248
          "
          fill="none"
          stroke="#F7D536"
          strokeWidth="4.6"
          strokeLinecap="round"
          opacity="0.95"
        />

        {/* Red Bow 1 (upper-left) */}
        <g transform="translate(178, 134) rotate(-14) scale(0.82)">
          <path d="M 0 0 C -13 -12, -21 -3, -15 5 C -10 11, -2 5, 0 0 Z" fill="none" stroke="#DC372F" strokeWidth="3.6" />
          <path d="M 0 0 C 13 -12, 21 -3, 15 5 C 10 11, 2 5, 0 0 Z" fill="none" stroke="#DC372F" strokeWidth="3.6" />
          <path d="M -1 2 L -9 19 M 1 2 L 10 18" stroke="#DC372F" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="0" cy="1" r="2.8" fill="#DC372F" />
        </g>

        {/* Red Bow 2 (middle-right) */}
        <g transform="translate(232, 191) rotate(10) scale(0.86)">
          <path d="M 0 0 C -13 -12, -21 -3, -15 5 C -10 11, -2 5, 0 0 Z" fill="none" stroke="#DC372F" strokeWidth="3.6" />
          <path d="M 0 0 C 13 -12, 21 -3, 15 5 C 10 11, 2 5, 0 0 Z" fill="none" stroke="#DC372F" strokeWidth="3.6" />
          <path d="M -1 2 L -9 19 M 1 2 L 10 18" stroke="#DC372F" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="0" cy="1" r="2.8" fill="#DC372F" />
        </g>

        {/* Red Bow 3 (lower-left) */}
        <g transform="translate(152, 240) rotate(-10) scale(0.9)">
          <path d="M 0 0 C -13 -12, -21 -3, -15 5 C -10 11, -2 5, 0 0 Z" fill="none" stroke="#DC372F" strokeWidth="3.6" />
          <path d="M 0 0 C 13 -12, 21 -3, 15 5 C 10 11, 2 5, 0 0 Z" fill="none" stroke="#DC372F" strokeWidth="3.6" />
          <path d="M -1 2 L -9 19 M 1 2 L 10 18" stroke="#DC372F" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="0" cy="1" r="2.8" fill="#DC372F" />
        </g>

        {/* Colorful round ornaments (red, cyan, yellow) */}
        <circle cx="204" cy="96" r="4.2" fill="#E63B33" />
        <circle cx="212" cy="122" r="4.8" fill="#F8D533" />
        <circle cx="195" cy="156" r="4.5" fill="#39C5EE" />
        <circle cx="236" cy="158" r="4" fill="#E63B33" />
        <circle cx="154" cy="176" r="4.8" fill="#E63B33" />
        <circle cx="198" cy="186" r="4.8" fill="#F8D533" />
        <circle cx="164" cy="204" r="4.4" fill="#E63B33" />
        <circle cx="187" cy="212" r="4.6" fill="#39C5EE" />
        <circle cx="255" cy="216" r="4.5" fill="#F8D533" />
        <circle cx="122" cy="248" r="4.6" fill="#39C5EE" />
        <circle cx="222" cy="246" r="4.8" fill="#39C5EE" />
        <circle cx="272" cy="264" r="5.2" fill="#E63B33" />
        <circle cx="202" cy="267" r="5.4" fill="#F8D533" />
        <circle cx="116" cy="276" r="5.5" fill="#39C5EE" />
        <circle cx="168" cy="278" r="4.2" fill="#E63B33" />
        <circle cx="244" cy="278" r="4.3" fill="#39C5EE" />
      </svg>

      {/* Layer 8: Bright golden-yellow 5-pointed top star */}
      <svg viewBox="0 0 400 390" className="tree-layer tree-layer-star tree-interactive" onClick={handleTreeClick}>
        <path
          d="
            M 200 16
            L 206.5 31
            L 222 32.5
            L 210 42.5
            L 213.5 58
            L 200 49.5
            L 186.5 58
            L 190 42.5
            L 178 32.5
            L 193.5 31
            Z
          "
          fill="#FAD72A"
          stroke="#E5B91C"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}
