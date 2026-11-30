async function render(stage) {
  stage.innerHTML = `
  <svg viewBox="0 0 512 512" width="512" height="512" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:100%">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#181027"/>
        <stop offset=".55" stop-color="#40204d"/>
        <stop offset="1" stop-color="#8b3c65"/>
      </linearGradient>
      <radialGradient id="sun">
        <stop offset="0" stop-color="#ffd99d" stop-opacity=".9"/>
        <stop offset=".42" stop-color="#f28a93" stop-opacity=".35"/>
        <stop offset="1" stop-color="#d25d8b" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#321832"/>
        <stop offset="1" stop-color="#130d1c"/>
      </linearGradient>
      <radialGradient id="mane" cx=".45" cy=".35">
        <stop offset="0" stop-color="#c170d2"/>
        <stop offset=".48" stop-color="#793486"/>
        <stop offset="1" stop-color="#351541"/>
      </radialGradient>
      <linearGradient id="fur" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#c988d2"/>
        <stop offset=".42" stop-color="#894696"/>
        <stop offset="1" stop-color="#421b55"/>
      </linearGradient>
      <linearGradient id="wood" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#e8a257"/>
        <stop offset=".45" stop-color="#a54c32"/>
        <stop offset="1" stop-color="#4e1b2b"/>
      </linearGradient>
      <filter id="glow"><feGaussianBlur stdDeviation="10"/></filter>
      <filter id="shadow"><feGaussianBlur stdDeviation="4"/></filter>

      <g id="lion">
        <ellipse cx="0" cy="91" rx="77" ry="13" fill="#080510" opacity=".55" filter="url(#shadow)"/>
        <!-- tail -->
        <path d="M53 62 C95 64 87 26 101 22 C112 18 113 5 105 1" fill="none" stroke="#7c398b" stroke-width="9" stroke-linecap="round"/>
        <path d="M103 6 C113 -4 122 3 117 14 C113 20 105 17 102 10" fill="#42154f"/>
        <!-- rear legs -->
        <path d="M34 48 C43 55 42 83 37 96 L24 96 C25 79 17 68 18 55Z" fill="url(#fur)"/>
        <path d="M52 48 C61 57 63 78 58 96 L45 96 C45 80 38 67 39 54Z" fill="#6d2f7d"/>
        <!-- body -->
        <path d="M-42 29 C-24 8 25 10 47 34 C60 50 55 67 42 74 C19 84 -23 80 -45 61 C-56 50 -54 39 -42 29Z" fill="url(#fur)" stroke="#3a154a" stroke-width="2"/>
        <path d="M-34 31 C-15 20 18 20 38 36" fill="none" stroke="#dfabd9" stroke-opacity=".28" stroke-width="4"/>
        <!-- front legs -->
        <path d="M-38 50 C-41 67 -40 84 -35 96 L-47 96 C-51 78 -54 61 -52 49Z" fill="#8c4796"/>
        <path d="M-23 53 C-22 70 -20 85 -14 96 L-27 96 C-31 77 -34 64 -35 54Z" fill="#a45aa5"/>
        <!-- head and ears -->
        <path d="M-60 26 L-61 2 L-45 12" fill="#57205f" stroke="#30113d" stroke-width="2"/>
        <path d="M-61 10 L-58 24 L-49 15Z" fill="#bb75bd"/>
        <path d="M-40 13 C-25 -1 -2 0 8 19 C14 32 6 49 -10 54 C-32 61 -53 48 -57 34Z" fill="url(#mane)" stroke="#30113d" stroke-width="2"/>
        <!-- mane tufts -->
        <path d="M-58 19 L-73 23 L-58 31 L-70 41 L-51 43 L-45 59 L-35 47 L-20 55 L-18 39 L-3 34 L-15 27 L-8 15 L-24 18Z" fill="#5a216e" opacity=".8"/>
        <!-- face -->
        <path d="M-48 20 C-35 9 -16 13 -10 26 C-5 39 -16 50 -30 50 C-43 49 -52 39 -48 20Z" fill="#b56dbb"/>
        <ellipse cx="-37" cy="28" rx="4.2" ry="3.4" fill="#f5d879"/>
        <ellipse cx="-20" cy="27" rx="4.2" ry="3.4" fill="#f5d879"/>
        <ellipse cx="-37" cy="28" rx="1.4" ry="3" fill="#160b22"/>
        <ellipse cx="-20" cy="27" rx="1.4" ry="3" fill="#160b22"/>
        <path d="M-31 34 Q-29 31 -26 34 L-29 38Z" fill="#3c1442"/>
        <path d="M-30 38 Q-23 44 -15 38" fill="none" stroke="#3a123f" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M-44 36 L-57 34 M-44 40 L-57 43 M-16 36 L-4 33 M-16 40 L-4 44" stroke="#e4b4e4" stroke-width="1" opacity=".7"/>
        <!-- paws -->
        <path d="M-50 95 Q-40 90 -30 96 M-16 95 Q-7 90 2 96 M22 95 Q31 90 41 96 M42 95 Q53 90 62 96" fill="none" stroke="#e2a4dc" stroke-width="2" opacity=".65"/>
      </g>

      <g id="guitar">
        <path d="M29 -10 L29 -82" stroke="#2b1428" stroke-width="7" stroke-linecap="round"/>
        <path d="M25 -84 L34 -84" stroke="#d49a5d" stroke-width="3"/>
        <path d="M33 -76 L42 -78 M23 -66 L34 -64 M24 -55 L35 -53" stroke="#e0b27d" stroke-width="1.4"/>
        <path d="M31 -80 L31 -10" stroke="#8c4b38" stroke-width="3"/>
        <path d="M30 -82 L30 -9" stroke="#eed7b2" stroke-width=".8"/>
        <path d="M33 -82 L33 -9" stroke="#eed7b2" stroke-width=".8"/>
        <path d="M35 -82 L35 -9" stroke="#eed7b2" stroke-width=".8"/>
        <!-- guitar body -->
        <path d="M30 -10 C11 -20 1 -10 2 5 C3 19 14 23 13 35 C12 50 -1 53 0 68 C1 86 22 96 34 86 C47 97 69 88 70 69 C71 54 58 50 57 35 C56 22 68 18 67 4 C66 -11 48 -20 30 -10Z" fill="url(#wood)" stroke="#2a1027" stroke-width="3"/>
        <ellipse cx="35" cy="37" rx="12" ry="13" fill="#281129"/>
        <ellipse cx="35" cy="37" rx="9" ry="10" fill="#090711"/>
        <ellipse cx="31" cy="33" rx="3" ry="4" fill="#e9b56b" opacity=".4"/>
        <path d="M14 19 Q35 26 57 19" fill="none" stroke="#f3c37a" stroke-opacity=".35" stroke-width="2"/>
        <path d="M29 -10 L29 85 M34 -10 L34 85 M39 -10 L39 85" stroke="#f6e2c2" stroke-width=".75"/>
        <path d="M18 70 Q35 77 54 70" fill="none" stroke="#f0bd73" stroke-width="1.5" opacity=".7"/>
        <path d="M5 54 C17 62 18 76 25 83" fill="none" stroke="#f5bd77" stroke-opacity=".3" stroke-width="3"/>
      </g>
    </defs>

    <rect width="512" height="512" fill="url(#sky)"/>
    <circle cx="256" cy="138" r="118" fill="url(#sun)" filter="url(#glow)"/>
    <circle cx="256" cy="138" r="34" fill="#f9b28e" opacity=".65"/>
    <path d="M0 276 C55 253 88 267 132 249 C177 230 220 255 267 242 C327 225 369 252 421 239 C460 229 492 240 512 229 L512 351 L0 351Z" fill="#27132e" opacity=".72"/>
    <path d="M0 306 C56 288 106 307 160 287 C216 267 264 294 322 280 C381 267 445 288 512 265 L512 366 L0 366Z" fill="#1b1027"/>
    <g opacity=".6" fill="#100a18">
      <path d="M43 300 L54 188 L65 300 M54 217 L34 252 M55 232 L78 257"/>
      <path d="M448 292 L463 157 L476 292 M463 193 L439 230 M464 210 L491 239"/>
      <path d="M133 298 L140 228 L147 298 M140 244 L121 264"/>
      <path d="M367 292 L377 203 L387 292 M377 224 L358 250"/>
    </g>
    <path d="M0 326 Q100 305 194 330 T390 321 T512 332 L512 512 L0 512Z" fill="url(#ground)"/>
    <path d="M0 356 Q80 335 157 355 T320 348 T512 358" fill="none" stroke="#a54d76" stroke-opacity=".35" stroke-width="2"/>

    <!-- two purple lions -->
    <g transform="translate(143 310) scale(.92)">
      <use href="#lion"/>
    </g>
    <g transform="translate(366 311) scale(.92) scale(-1 1)">
      <use href="#lion"/>
    </g>

    <!-- foreground guitars -->
    <g transform="translate(77 400) rotate(-13) scale(.72)">
      <use href="#guitar"/>
    </g>
    <g transform="translate(425 399) rotate(13) scale(-.72 .72)">
      <use href="#guitar"/>
    </g>

    <g opacity=".45" stroke="#d97999" stroke-width="1">
      <path d="M21 492 l8 -35 M47 500 l-2 -42 M100 499 l9 -31 M158 500 l-3 -40 M362 501 l4 -42 M409 500 l10 -33 M469 501 l-2 -43"/>
    </g>
    <rect x="7" y="7" width="498" height="498" rx="10" fill="none" stroke="#e69ac0" stroke-opacity=".17" stroke-width="2"/>
  </svg>`;
}