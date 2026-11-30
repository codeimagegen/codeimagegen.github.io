async function render(stage) {
  stage.innerHTML = `
  <svg viewBox="0 0 512 512" width="512" height="512" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#21133d"/>
        <stop offset=".55" stop-color="#6d397b"/>
        <stop offset="1" stop-color="#e29a73"/>
      </linearGradient>
      <radialGradient id="moon" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#fff7d4"/>
        <stop offset=".7" stop-color="#f4c99b"/>
        <stop offset="1" stop-color="#d88b83"/>
      </radialGradient>
      <linearGradient id="fur" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#b66bd1"/>
        <stop offset=".45" stop-color="#71348f"/>
        <stop offset="1" stop-color="#35194e"/>
      </linearGradient>
      <linearGradient id="furLight" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#d18be4"/>
        <stop offset="1" stop-color="#6b3185"/>
      </linearGradient>
      <linearGradient id="mane" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#4a1d68"/>
        <stop offset=".5" stop-color="#24102f"/>
        <stop offset="1" stop-color="#6e2b83"/>
      </linearGradient>
      <linearGradient id="wood" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f5b55c"/>
        <stop offset=".35" stop-color="#b9502e"/>
        <stop offset=".7" stop-color="#6e241f"/>
        <stop offset="1" stop-color="#321522"/>
      </linearGradient>
      <linearGradient id="neck" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#3b1a25"/>
        <stop offset=".5" stop-color="#8b4a31"/>
        <stop offset="1" stop-color="#2a1220"/>
      </linearGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="4" result="blur"/>
        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="shadow">
        <feGaussianBlur stdDeviation="5"/>
      </filter>

      <g id="lion">
        <!-- tail -->
        <path d="M-48 92 C-92 105,-91 145,-65 143 C-48 141,-54 124,-67 128"
              fill="none" stroke="#54206e" stroke-width="10" stroke-linecap="round"/>
        <path d="M-67 128 C-76 125,-80 137,-72 145 C-64 150,-57 140,-61 132Z" fill="#2c123c"/>

        <!-- body -->
        <ellipse cx="0" cy="91" rx="55" ry="43" fill="url(#fur)" stroke="#321344" stroke-width="3"/>
        <ellipse cx="12" cy="101" rx="31" ry="27" fill="#8c4aa1" opacity=".55"/>

        <!-- legs -->
        <path d="M-34 112 C-39 139,-37 158,-27 166 L-10 166 C-7 158,-14 151,-14 132Z"
              fill="url(#furLight)" stroke="#321344" stroke-width="3"/>
        <path d="M20 113 C18 139,22 157,31 166 L48 166 C51 157,42 151,43 128Z"
              fill="url(#fur)" stroke="#321344" stroke-width="3"/>
        <path d="M-29 164 Q-18 158,-8 166 L-7 171 L-34 171Z" fill="#2a1238"/>
        <path d="M29 164 Q40 158,49 166 L51 171 L25 171Z" fill="#2a1238"/>

        <!-- mane silhouette -->
        <path d="M-42 22
          C-61 10,-57 -12,-42 -18 C-52 -39,-31 -52,-17 -43
          C-10 -64,12 -62,18 -45 C38 -57,53 -39,45 -22
          C65 -17,62 8,48 17 C57 37,40 53,24 48
          C15 66,-10 65,-17 49 C-38 57,-53 40,-42 22Z"
          fill="url(#mane)" stroke="#25102f" stroke-width="4"/>

        <!-- mane locks -->
        <path d="M-39 5 Q-25 -8,-20 12 M-31 -25 Q-14 -12,-14 7 M-5 -43 Q2 -20,1 2
                 M22 -37 Q15 -17,17 5 M42 -18 Q25 -5,27 15 M43 18 Q24 17,17 34
                 M-27 34 Q-14 20,-3 38"
              fill="none" stroke="#8c43a0" stroke-width="5" stroke-linecap="round" opacity=".7"/>

        <!-- face -->
        <ellipse cx="0" cy="5" rx="29" ry="31" fill="url(#furLight)" stroke="#3b174e" stroke-width="2"/>
        <!-- ears -->
        <path d="M-22 -18 Q-31 -39,-10 -29 L-2 -17Z" fill="#71318a" stroke="#321344" stroke-width="3"/>
        <path d="M22 -18 Q31 -39,10 -29 L2 -17Z" fill="#71318a" stroke="#321344" stroke-width="3"/>
        <path d="M-20 -23 Q-23 -31,-13 -27 L-8 -19Z M20 -23 Q23 -31,13 -27 L8 -19Z" fill="#e39ac8"/>

        <!-- muzzle -->
        <ellipse cx="-10" cy="17" rx="12" ry="9" fill="#d894c4"/>
        <ellipse cx="10" cy="17" rx="12" ry="9" fill="#d894c4"/>
        <ellipse cx="0" cy="10" rx="6" ry="4" fill="#2a102d"/>
        <path d="M0 14 Q-1 22,-8 24 M0 14 Q1 22,8 24" fill="none" stroke="#35133e" stroke-width="2" stroke-linecap="round"/>

        <!-- eyes -->
        <ellipse cx="-12" cy="-1" rx="5" ry="4" fill="#f5d76a"/>
        <ellipse cx="12" cy="-1" rx="5" ry="4" fill="#f5d76a"/>
        <ellipse cx="-12" cy="-1" rx="1.5" ry="3" fill="#160d20"/>
        <ellipse cx="12" cy="-1" rx="1.5" ry="3" fill="#160d20"/>
        <path d="M-19 -7 Q-12 -12,-5 -7 M5 -7 Q12 -12,19 -7" fill="none" stroke="#321344" stroke-width="3" stroke-linecap="round"/>

        <!-- whiskers -->
        <path d="M-14 17 L-42 12 M-14 21 L-43 24 M14 17 L42 12 M14 21 L43 24"
              stroke="#e9b8db" stroke-width="1" opacity=".8"/>
      </g>

      <g id="guitar">
        <!-- neck and head -->
        <path d="M-7 -145 L7 -145 L10 -38 L-10 -38Z" fill="url(#neck)" stroke="#24101d" stroke-width="2"/>
        <path d="M-11 -157 Q0 -169,11 -157 L9 -139 L-9 -139Z" fill="#4a2030" stroke="#24101d" stroke-width="2"/>
        <circle cx="-10" cy="-153" r="3" fill="#d4a35a"/>
        <circle cx="10" cy="-153" r="3" fill="#d4a35a"/>
        <circle cx="-10" cy="-144" r="3" fill="#d4a35a"/>
        <circle cx="10" cy="-144" r="3" fill="#d4a35a"/>

        <!-- frets -->
        <path d="M-8 -132 H8 M-8 -119 H8 M-8 -106 H8 M-8 -93 H9 M-8 -80 H9 M-8 -67 H9 M-8 -54 H9"
              stroke="#d9b276" stroke-width="1" opacity=".8"/>

        <!-- body -->
        <path d="M0 -43
          C-25 -48,-39 -32,-34 -12
          C-31 0,-48 7,-47 28
          C-46 55,-25 68,0 66
          C25 68,46 55,47 28
          C48 7,31 0,34 -12
          C39 -32,25 -48,0 -43Z"
          fill="url(#wood)" stroke="#32131e" stroke-width="3"/>
        <ellipse cx="0" cy="10" rx="13" ry="15" fill="#24101d"/>
        <ellipse cx="0" cy="10" rx="9" ry="11" fill="#120b14"/>
        <path d="M-25 35 Q0 48,25 35" fill="none" stroke="#f0a453" stroke-width="2" opacity=".6"/>
        <path d="M-3 -142 L-3 57 M0 -142 L0 58 M3 -142 L3 57"
              stroke="#e8d2a0" stroke-width=".8" opacity=".9"/>
        <rect x="-12" y="38" width="24" height="5" rx="2" fill="#e0b36a"/>
      </g>
    </defs>

    <!-- atmosphere -->
    <rect width="512" height="512" fill="url(#sky)"/>
    <circle cx="256" cy="105" r="58" fill="url(#moon)" filter="url(#glow)" opacity=".9"/>
    <circle cx="256" cy="105" r="48" fill="url(#moon)"/>

    <!-- stars -->
    <g fill="#ffe9c4" opacity=".8">
      <circle cx="48" cy="54" r="1.5"/><circle cx="91" cy="91" r="1"/>
      <circle cx="145" cy="38" r="1.5"/><circle cx="378" cy="48" r="1.5"/>
      <circle cx="442" cy="83" r="1"/><circle cx="475" cy="145" r="1.5"/>
      <circle cx="330" cy="28" r="1"/><circle cx="62" cy="151" r="1"/>
      <circle cx="405" cy="126" r="1"/>
    </g>

    <!-- distant hills -->
    <path d="M0 285 Q65 225 132 274 Q205 190 282 267 Q365 205 512 270 L512 512 L0 512Z"
          fill="#3b204c" opacity=".8"/>
    <path d="M0 330 Q80 275 165 322 Q255 250 340 315 Q425 265 512 310 L512 512 L0 512Z"
          fill="#24152f"/>

    <!-- ground -->
    <path d="M0 370 Q100 340 205 375 Q330 330 512 370 L512 512 L0 512Z" fill="#171021"/>
    <ellipse cx="256" cy="454" rx="220" ry="35" fill="#0d0a14" opacity=".7" filter="url(#shadow)"/>

    <!-- lions behind guitars -->
    <g transform="translate(157 235) scale(1.05)">
      <use href="#lion"/>
    </g>
    <g transform="translate(355 235) scale(1.05)">
      <use href="#lion"/>
    </g>

    <!-- guitars in foreground -->
    <g transform="translate(128 365) rotate(-12)">
      <use href="#guitar"/>
    </g>
    <g transform="translate(384 365) rotate(12)">
      <use href="#guitar"/>
    </g>

    <!-- foreground grass -->
    <g stroke="#6e3b72" stroke-width="2" stroke-linecap="round" opacity=".8">
      <path d="M20 480 Q22 450,31 432 M28 480 Q40 455,48 447 M72 490 Q68 460,58 445
               M445 488 Q450 455,465 438 M462 490 Q478 462,487 450 M493 490 Q490 465,481 447
               M210 493 Q215 468,225 452 M300 493 Q296 465,286 450"/>
    </g>

    <!-- warm rim light -->
    <path d="M0 390 Q100 365 190 388 Q280 355 370 385 Q445 365 512 388"
          fill="none" stroke="#d47b78" stroke-width="2" opacity=".35"/>
  </svg>`;
}