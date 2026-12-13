import React from 'react'

/**
 * Hand-drawn curly gold marker border matching the reference card.
 * - side="left": draws left half of open spread (meeting center spine at x=340)
 * - side="right": draws right half of open spread (meeting center spine at x=0)
 * - side="cover": draws full enclosed loopy border for the closed front cover
 */
export function GoldBorderHalf({ side }) {
  const strokeProps = {
    fill: 'none',
    stroke: '#C5AE5A',
    strokeWidth: 3.1,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    opacity: 0.92,
  }

  if (side === 'cover') {
    return (
      <svg
        viewBox="0 0 340 462"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
        aria-hidden="true"
      >
        <path
          {...strokeProps}
          d="
            M 34 26
            C 58 24, 72 28, 76 34 C 79 40, 68 44, 65 37 C 62 29, 79 23, 112 25
            C 138 26, 152 30, 156 36 C 159 42, 148 45, 145 38 C 142 30, 160 24, 198 25
            C 224 26, 238 29, 242 35 C 245 41, 234 45, 231 38 C 228 30, 246 24, 286 25
            C 306 25, 316 32, 315 52
            C 314 78, 309 92, 303 95 C 297 98, 294 87, 301 84 C 309 81, 316 99, 315 142
            C 314 172, 309 186, 303 189 C 297 192, 294 181, 301 178 C 309 175, 316 194, 315 242
            C 314 274, 309 288, 303 291 C 297 294, 294 283, 301 280 C 309 277, 316 296, 315 344
            C 314 374, 309 388, 303 391 C 297 394, 294 383, 301 380 C 309 377, 316 396, 314 422
            C 312 435, 302 438, 282 437
            C 254 436, 238 432, 235 426 C 232 420, 243 416, 246 423 C 249 431, 230 438, 188 437
            C 158 436, 144 432, 141 426 C 138 420, 149 416, 152 423 C 155 431, 136 438, 94 437
            C 66 436, 52 432, 49 426 C 46 420, 57 416, 60 423 C 63 431, 46 438, 32 436
            C 24 434, 24 422, 25 402
            C 26 374, 31 360, 37 357 C 43 354, 46 365, 39 368 C 31 371, 24 352, 25 304
            C 26 274, 31 260, 37 257 C 43 254, 46 265, 39 268 C 31 271, 24 252, 25 204
            C 26 174, 31 160, 37 157 C 43 154, 46 165, 39 168 C 31 171, 24 152, 25 104
            C 26 76, 31 62, 37 59 C 43 56, 46 67, 39 70 C 31 73, 24 54, 27 36
            C 28 29, 31 26, 34 26
          "
        />
      </svg>
    )
  }

  if (side === 'left') {
    return (
      <svg
        viewBox="0 0 340 462"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
        aria-hidden="true"
      >
        {/* Top-left down the left edge and across bottom-left to center crease (x=340) */}
        <path
          {...strokeProps}
          d="
            M 294 26
            C 272 28, 258 32, 255 38 C 252 44, 263 47, 266 40 C 269 32, 250 24, 206 25
            C 176 26, 162 30, 159 36 C 156 42, 167 45, 170 38 C 173 30, 154 24, 108 25
            C 78 26, 64 30, 61 36 C 58 42, 69 45, 72 38 C 75 30, 56 24, 38 28
            C 26 31, 24 44, 25 66
            C 26 92, 31 106, 37 109 C 43 112, 46 101, 39 98 C 31 95, 24 114, 25 162
            C 26 192, 31 206, 37 209 C 43 212, 46 201, 39 198 C 31 195, 24 214, 25 266
            C 26 296, 31 310, 37 313 C 43 316, 46 305, 39 302 C 31 299, 24 318, 25 368
            C 26 396, 31 410, 37 413 C 43 416, 46 405, 39 402 C 31 399, 24 416, 28 430
            C 31 438, 46 439, 76 437
            C 106 435, 120 431, 123 425 C 126 419, 115 415, 112 422 C 109 430, 128 438, 178 437
            C 208 436, 222 432, 225 426 C 228 420, 217 416, 214 423 C 211 431, 232 438, 286 437
            C 312 436, 326 435, 340 434
          "
        />
      </svg>
    )
  }

  // side === 'right'
  return (
    <svg
      viewBox="0 0 340 462"
      preserveAspectRatio="none"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      {/* Continues from center crease bottom (x=0) across bottom-right, up right edge, and along top-right */}
      <path
        {...strokeProps}
        d="
          M 0 434
          C 22 435, 42 436, 66 437
          C 96 438, 112 433, 115 427 C 118 421, 107 417, 104 424 C 101 432, 122 438, 174 437
          C 206 436, 222 432, 225 426 C 228 420, 217 416, 214 423 C 211 431, 232 438, 284 437
          C 304 436, 313 431, 314 416
          C 315 390, 310 374, 304 371 C 298 368, 295 379, 302 382 C 310 385, 316 364, 315 314
          C 314 284, 309 270, 303 267 C 297 264, 294 275, 301 278 C 309 281, 316 260, 315 210
          C 314 180, 309 166, 303 163 C 297 160, 294 171, 301 174 C 309 177, 316 156, 315 106
          C 314 78, 309 64, 303 61 C 297 58, 294 69, 301 72 C 309 75, 316 54, 312 38
          C 309 28, 296 25, 272 25
          C 242 25, 228 29, 225 35 C 222 41, 233 44, 236 37 C 239 29, 220 24, 172 25
          C 142 26, 128 30, 125 36 C 122 42, 133 45, 136 38 C 139 30, 118 24, 72 26
          C 58 27, 48 29, 42 30
        "
      />
    </svg>
  )
}
