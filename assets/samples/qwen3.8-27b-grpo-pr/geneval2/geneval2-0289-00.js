async function render(stage) {
  stage.innerHTML = `
  <svg viewBox="0 0 512 512" width="512" height="512" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#21132d"/>
        <stop offset=".55" stop-color="#4a214d"/>
        <stop offset="1" stop-color="#171121"/>
      </linearGradient>
      <radialGradient id="glow" cx="50%" cy="35%" r="65%">
        <stop offset="0" stop-color="#c77bc7" stop-opacity=".42"/>
        <stop offset=".6" stop-color="#6d3276" stop-opacity=".12"/>
        <stop offset="1" stop-color="#120d1a" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="mane" cx="45%" cy="38%" r="65%">
        <stop offset="0" stop-color="#d887d2"/>
        <stop offset=".35" stop-color="#9a4a9e"/>
        <stop offset=".75" stop-color="#54235e"/>
        <stop offset="1" stop-color="#27132f"/>
      </radialGradient>
      <linearGradient id="fur" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#d996d1"/>
        <stop offset=".4" stop-color="#a952a4"/>
        <stop offset="1" stop-color="#54225e"/>
      </linearGradient>
      <linearGradient id="furLight" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f0b8e0"/>
        <stop offset="1" stop-color="#8b3e8e"/>
      </linearGradient>
      <linearGradient id="wood" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f4a45c"/>
        <stop offset=".45" stop-color="#b94b2f"/>
        <stop offset="1" stop-color="#542038"/>
      </linearGradient>
      <linearGradient id="neck" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#3b1b2c"/>
        <stop offset=".5" stop-color="#9b5637"/>
        <stop offset="1" stop-color="#2b1526"/>
      </linearGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="5"/>
        <feOffset dy="5"/>
        <feComponentTransfer><feFuncA type="linear" slope=".55"/></feComponentTransfer>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="soft"><feGaussianBlur stdDeviation="2.5"/></filter>

      <g id="guitar">
        <path d="M-7 8 L-5 -92 Q-4 -105 5 -105 L12 -104 L10 -92 L7 8Z" fill="url(#neck)" stroke="#241322" stroke-width="2"/>
        <path d="M-8 -103 Q5 -113 17 -103 L14 -88 Q4 -82 -8 -91Z" fill="#4a2336" stroke="#241322" stroke-width="2"/>
        <circle cx="0" cy="-99" r="3" fill="#d8a477"/>
        <circle cx="11" cy="-99" r="3" fill="#d8a477"/>
        <path d="M-13 8 Q-31 20 -27 48 Q-24 70 -4 78 Q15 86 29 67 Q41 50 28 29 Q18 12 7 8Z"
              fill="url(#wood)" stroke="#32182a" stroke-width="3"/>
        <path d="M-20 24 Q-5 39 19 32 M-24 38 Q-3 55 24 44 M-21 54 Q1 69 18 63"
              fill="none" stroke="#f6c17a" stroke-opacity=".45" stroke-width="1.5"/>
        <ellipse cx="1" cy="43" rx="13" ry="15" fill="#2b1426" stroke="#e0a06a" stroke-width="3"/>
        <ellipse cx="1" cy="43" rx="8" ry="10" fill="#130e19"/>
        <path d="M-4 -100 L-3 43 M0 -100 L1 43 M4 -100 L5 43 M8 -99 L9 43"
              stroke="#f4ddbd" stroke-width=".8" opacity=".85"/>
        <rect x="-11" y="5" width="24" height="5" rx="1" fill="#d5ad70"/>
      </g>

      <g id="lion">
        <!-- tail -->
        <path d="M-42 75 Q-78 85 -72 119 Q-69 135 -51 128" fill="none" stroke="#713075" stroke-width="10" stroke-linecap="round"/>
        <path d="M-52 128 Q-65 128 -67 116 Q-59 108 -50 119Z" fill="#3a173d"/>
        <!-- body -->
        <ellipse cx="0" cy="65" rx="48" ry="58" fill="url(#fur)" stroke="#321433" stroke-width="2"/>
        <ellipse cx="5" cy="78" rx="27" ry="38" fill="#c976bd" opacity=".35"/>
        <!-- rear legs -->
        <path d="M-29 91 Q-39 121 -35 151 Q-27 161 -13 153 L-10 105Z" fill="url(#furLight)" stroke="#3b183e" stroke-width="2"/>
        <path d="M27 91 Q38 122 33 151 Q25 160 12 153 L10 105Z" fill="url(#furLight)" stroke="#3b183e" stroke-width="2"/>
        <ellipse cx="-25" cy="153" rx="15" ry="7" fill="#e4a2d4"/>
        <ellipse cx="25" cy="153" rx="15" ry="7" fill="#e4a2d4"/>
        <!-- mane silhouette -->
        <path d="M0 -78
          Q-19 -91 -29 -76 Q-48 -83 -47 -63
          Q-66 -58 -57 -40 Q-72 -26 -57 -13
          Q-61 7 -44 13 Q-46 35 -26 33
          Q-15 50 1 39 Q17 51 29 35
          Q48 39 47 20 Q65 10 54 -6
          Q69 -22 53 -35 Q59 -56 40 -57
          Q35 -79 18 -70 Q6 -91 0 -78Z"
          fill="url(#mane)" stroke="#2c1233" stroke-width="3"/>
        <!-- mane locks -->
        <path d="M-40 -58 Q-24 -45 -34 -25 M-51 -29 Q-30 -20 -39 3 M-37 17 Q-20 12 -20 31
                 M38 -58 Q22 -43 31 -23 M50 -28 Q29 -19 40 4 M37 18 Q20 11 20 31
                 M-16 -73 Q-7 -52 -18 -38 M15 -72 Q7 -52 17 -38"
              fill="none" stroke="#efafe4" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/>
        <!-- face -->
        <ellipse cx="0" cy="-28" rx="34" ry="39" fill="url(#furLight)" stroke="#4a1d4d" stroke-width="2"/>
        <!-- ears -->
        <ellipse cx="-27" cy="-58" rx="11" ry="13" fill="#8e3d91" stroke="#421747" stroke-width="2"/>
        <ellipse cx="27" cy="-58" rx="11" ry="13" fill="#8e3d91" stroke="#421747" stroke-width="2"/>
        <ellipse cx="-27" cy="-58" rx="5" ry="7" fill="#ef9ed5"/>
        <ellipse cx="27" cy="-58" rx="5" ry="7" fill="#ef9ed5"/>
        <!-- forehead -->
        <path d="M-11 -61 Q0 -51 11 -61 L7 -40 Q0 -35 -7 -40Z" fill="#8e3a91" opacity=".7"/>
        <!-- eyes -->
        <path d="M-22 -34 Q-13 -42 -4 -34 Q-13 -27 -22 -34Z" fill="#241126"/>
        <path d="M4 -34 Q13 -42 22 -34 Q13 -27 4 -34Z" fill="#241126"/>
        <ellipse cx="-13" cy="-35" rx="2.2" ry="3" fill="#f8d66d"/>
        <ellipse cx="13" cy="-35" rx="2.2" ry="3" fill="#f8d66d"/>
        <circle cx="-13" cy="-35" r="1" fill="#170d1b"/>
        <circle cx="13" cy="-35" r="1" fill="#170d1b"/>
        <!-- muzzle -->
        <ellipse cx="-10" cy="-15" rx="14" ry="12" fill="#efb7dd"/>
        <ellipse cx="10" cy="-15" rx="14" ry="12" fill="#efb7dd"/>
        <path d="M-6 -18 Q0 -23 6 -18 Q5 -11 0 -10 Q-5 -11 -6 -18Z" fill="#4a1745"/>
        <path d="M0 -10 Q0 -3 -8 0 M0 -10 Q0 -3 8 0" fill="none" stroke="#542052" stroke-width="1.8" stroke-linecap="round"/>
        <!-- whiskers -->
        <path d="M-12 -13 L-43 -19 M-12 -9 L-44 -4 M12 -13 L43 -19 M12 -9 L44 -4"
              stroke="#f5d4ec" stroke-width="1" opacity=".75"/>
        <!-- front paws holding guitar -->
        <ellipse cx="-31" cy="67" rx="13" ry="25" fill="url(#furLight)" stroke="#421747" stroke-width="2" transform="rotate(18 -31 67)"/>
        <ellipse cx="31" cy="67" rx="13" ry="25" fill="url(#furLight)" stroke="#421747" stroke-width="2" transform="rotate(-18 31 67)"/>
        <path d="M-35 75 l5 -2 M-34 81 l5 -2 M35 75 l-5 -2 M34 81 l-5 -2"
              stroke="#713075" stroke-width="1.5" stroke-linecap="round"/>
      </g>
    </defs>

    <rect width="512" height="512" fill="url(#bg)"/>
    <rect width="512" height="512" fill="url(#glow)"/>

    <!-- atmospheric stars -->
    <g fill="#e8b9e7" opacity=".65">
      <circle cx="42" cy="62" r="1.5"/><circle cx="89" cy="35" r="1"/>
      <circle cx="151" cy="78" r="1.4"/><circle cx="247" cy="38" r="1"/>
      <circle cx="331" cy="67" r="1.5"/><circle cx="421" cy="42" r="1"/>
      <circle cx="476" cy="91" r="1.5"/><circle cx="30" cy="151" r="1"/>
      <circle cx="482" cy="188" r="1.2"/><circle cx="196" cy="111" r="1"/>
    </g>

    <!-- ground shadow -->
    <ellipse cx="256" cy="455" rx="210" ry="34" fill="#0c0913" opacity=".65" filter="url(#soft)"/>
    <path d="M0 420 Q100 395 190 421 T370 415 T512 425 V512 H0Z" fill="#18101f"/>

    <!-- left lion -->
    <g transform="translate(155 264) scale(.88)" filter="url(#shadow)">
      <use href="#lion"/>
      <g transform="translate(1 62) rotate(-10) scale(.92)">
        <use href="#guitar"/>
      </g>
    </g>

    <!-- right lion -->
    <g transform="translate(357 268) scale(.88)" filter="url(#shadow)">
      <use href="#lion"/>
      <g transform="translate(-1 62) rotate(10) scale(.92)">
        <use href="#guitar"/>
      </g>
    </g>

    <!-- foreground dust and highlights -->
    <g fill="#d887cc" opacity=".25">
      <circle cx="54" cy="429" r="2"/><circle cx="91" cy="447" r="1.5"/>
      <circle cx="224" cy="455" r="2"/><circle cx="290" cy="442" r="1.5"/>
      <circle cx="438" cy="438" r="2"/><circle cx="469" cy="461" r="1"/>
    </g>
    <path d="M0 477 Q90 460 174 478 T344 474 T512 480" fill="none" stroke="#7c3e79" stroke-opacity=".35" stroke-width="2"/>
  </svg>`;
}