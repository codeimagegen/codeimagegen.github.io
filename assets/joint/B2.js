async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#d9f0ee;";

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("xmlns", svgNS);

  svg.innerHTML = `
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#c7edf1"/>
        <stop offset=".58" stop-color="#eaf4e5"/>
        <stop offset="1" stop-color="#f6dfa3"/>
      </linearGradient>
      <linearGradient id="water" x1="0" y1="0" x2="1" y2=".15">
        <stop offset="0" stop-color="#81c9c5"/>
        <stop offset=".5" stop-color="#4b9b9d"/>
        <stop offset="1" stop-color="#2d717f"/>
      </linearGradient>
      <linearGradient id="pinkBody" x1="0" y1="0" x2=".8" y2="1">
        <stop offset="0" stop-color="#ffd0cb"/>
        <stop offset=".42" stop-color="#f58d96"/>
        <stop offset=".77" stop-color="#db566d"/>
        <stop offset="1" stop-color="#a83256"/>
      </linearGradient>
      <linearGradient id="neckPink" x1="0" y1="0" x2="1" y2=".2">
        <stop offset="0" stop-color="#f37b8b"/>
        <stop offset=".55" stop-color="#f8a2a2"/>
        <stop offset="1" stop-color="#c84865"/>
      </linearGradient>
      <linearGradient id="wing" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffb5b0"/>
        <stop offset=".62" stop-color="#ee7182"/>
        <stop offset="1" stop-color="#a92e52"/>
      </linearGradient>
      <linearGradient id="croissant" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffe49a"/>
        <stop offset=".27" stop-color="#eeb44d"/>
        <stop offset=".65" stop-color="#c8751d"/>
        <stop offset="1" stop-color="#874212"/>
      </linearGradient>
      <radialGradient id="glow">
        <stop offset="0" stop-color="#fffbe2" stop-opacity=".9"/>
        <stop offset="1" stop-color="#fff3bf" stop-opacity="0"/>
      </radialGradient>
      <filter id="blur"><feGaussianBlur stdDeviation="5"/></filter>
      <filter id="soft"><feGaussianBlur stdDeviation="1.2"/></filter>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="4"/>
        <feOffset dy="5"/>
        <feComponentTransfer><feFuncA type="linear" slope=".28"/></feComponentTransfer>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>

      <g id="flamingo">
        <ellipse cx="0" cy="112" rx="44" ry="10" fill="#164f60" opacity=".24" filter="url(#soft)"/>
        <path d="M-19 77 C-15 102 -16 135 -22 158 L-18 159 C-12 132 -9 102 -3 80 Z" fill="#c7566d"/>
        <path d="M10 77 C13 107 10 137 7 159 L11 159 C17 131 22 101 21 78 Z" fill="#a83e5b"/>
        <path d="M-23 158 l-11 4 M-18 158 l-1 6 M7 159 l-8 4 M10 159 l5 5"
              stroke="#7c4051" stroke-width="2.3" stroke-linecap="round"/>
        <path d="M-34 52 C-30 27 -4 17 25 29 C48 39 52 68 35 84 C20 98 -18 95 -35 78 C-42 71 -42 60 -34 52Z"
              fill="url(#pinkBody)" stroke="#a73757" stroke-width="1.2"/>
        <path d="M-27 52 C-8 35 19 34 37 50 C26 48 18 55 10 68 C0 83 -15 84 -31 73 C-39 67 -38 57 -27 52Z"
              fill="url(#wing)"/>
        <path d="M-21 56 C-4 55 11 62 21 72 C5 71 -10 67 -24 61Z" fill="#fbb0ae" opacity=".8"/>
        <path d="M-31 58 C-16 45 1 42 17 47" fill="none" stroke="#ffd5ca" stroke-width="3" stroke-linecap="round" opacity=".65"/>
        <path d="M28 43 C36 24 30 6 15 -5 C4 -12 1 -24 7 -32 C13 -40 25 -38 30 -31 C36 -23 34 -13 26 -8
                 C19 -3 21 5 27 13 C37 25 41 36 36 49Z"
              fill="url(#neckPink)" stroke="#ae405c" stroke-width="1"/>
        <path d="M24 42 C32 22 26 7 14 -3" fill="none" stroke="#ffc2bb" stroke-width="3" stroke-linecap="round" opacity=".7"/>
        <ellipse cx="20" cy="-34" rx="11" ry="9" fill="#f9828b" stroke="#a73654" stroke-width="1"/>
        <path d="M27 -35 C36 -36 42 -31 46 -25 C39 -23 34 -24 29 -28Z" fill="#282334"/>
        <path d="M28 -34 C35 -34 40 -30 43 -26 C36 -27 32 -27 28 -29Z" fill="#f4d1a3"/>
        <circle cx="23" cy="-37" r="2.3" fill="#202235"/>
        <circle cx="23.7" cy="-37.6" r=".7" fill="white"/>
        <path d="M-38 69 C-30 79 -17 85 -3 87" fill="none" stroke="#ffb0aa" stroke-width="2.5" opacity=".55"/>
      </g>

      <g id="croissant">
        <ellipse cx="0" cy="30" rx="113" ry="19" fill="#70411e" opacity=".23" filter="url(#soft)"/>
        <path d="M-111 14 C-104 -15 -78 -36 -48 -28 C-31 -24 -19 -12 -9 -3
                 C1 -15 18 -29 37 -29 C69 -30 99 -12 112 17
                 C117 29 107 39 94 36 C77 32 62 21 49 13
                 C35 4 22 6 10 15 C-8 28 -27 40 -50 40
                 C-76 40 -105 31 -111 14Z"
              fill="url(#croissant)" stroke="#8f4b16" stroke-width="2"/>
        <path d="M-84 5 C-66 -22 -37 -22 -20 3 C-8 20 -22 33 -45 34 C-63 34 -80 25 -84 5Z" fill="#d98b27" opacity=".85"/>
        <path d="M-47 -26 C-30 -19 -19 -7 -10 7 C-2 20 -11 32 -25 38" fill="none" stroke="#f7ca68" stroke-width="6" opacity=".85"/>
        <path d="M-7 -3 C8 -25 26 -31 42 -26 C58 -21 67 -10 72 2 C77 14 68 25 53 29 C38 33 21 24 10 14" fill="#d48120"/>
        <path d="M31 -28 C47 -20 59 -8 62 4 C65 15 55 22 46 25 C36 28 27 18 21 10" fill="#f4bd58" opacity=".9"/>
        <path d="M70 0 C85 -8 101 -2 109 16 C111 22 106 29 99 30 C89 30 77 22 66 16" fill="#bc6719"/>
        <path d="M-96 12 C-78 0 -60 1 -45 12 M-31 22 C-19 17 -11 12 -4 5 M48 4 C61 13 72 19 83 21 M87 8 C94 12 100 17 104 20"
              fill="none" stroke="#8c4814" stroke-width="2.3" opacity=".7"/>
        <path d="M-69 -12 C-52 -18 -39 -13 -30 -5 M-18 -7 C-8 -15 0 -18 9 -15 M27 -20 C37 -25 48 -22 55 -16"
              fill="none" stroke="#ffe6a2" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>
        <circle cx="-58" cy="10" r="1.7" fill="#8d4d17"/>
        <circle cx="-47" cy="16" r="1.2" fill="#8d4d17"/>
        <circle cx="47" cy="4" r="1.5" fill="#8d4d17"/>
        <circle cx="61" cy="14" r="1.3" fill="#8d4d17"/>
      </g>
    </defs>

    <rect width="512" height="512" fill="url(#sky)"/>
    <circle cx="405" cy="88" r="112" fill="url(#glow)"/>
    <path d="M0 191 C65 167 128 185 188 173 C269 157 340 178 415 162 C452 154 486 159 512 165 L512 309 L0 309Z"
          fill="#78b9ad" opacity=".48"/>
    <path d="M0 236 C85 223 148 241 219 226 C315 207 397 238 512 214 L512 512 L0 512Z" fill="url(#water)"/>
    <g opacity=".32" stroke="#d8ffff" stroke-linecap="round">
      <path d="M18 267 h77 M131 274 h49 M225 257 h111 M383 270 h79" stroke-width="2"/>
      <path d="M2 312 h106 M148 325 h70 M256 306 h93 M405 318 h91" stroke-width="2"/>
      <path d="M34 365 h58 M122 350 h120 M303 375 h75 M421 348 h62" stroke-width="2"/>
      <path d="M7 424 h88 M155 408 h78 M276 436 h99 M430 418 h66" stroke-width="2"/>
    </g>

    <g opacity=".72">
      <path d="M0 304 C36 271 64 279 92 300 C66 287 45 309 24 326Z" fill="#356e59"/>
      <path d="M9 310 C29 282 56 284 76 300 C49 298 27 311 12 326Z" fill="#287255"/>
      <path d="M430 293 C455 261 486 265 512 278 L512 327 L447 314Z" fill="#326c58"/>
      <path d="M449 302 C472 280 492 283 512 291 L512 321 L463 313Z" fill="#287452"/>
    </g>

    <g filter="url(#shadow)">
      <g transform="translate(105 173) scale(.76)"><use href="#flamingo"/></g>
      <g transform="translate(204 143) scale(.9)"><use href="#flamingo"/></g>
      <g transform="translate(309 164) scale(.82)"><use href="#flamingo"/></g>
      <g transform="translate(395 126) scale(.93)"><use href="#flamingo"/></g>
      <g transform="translate(64 238) scale(.58)"><use href="#flamingo"/></g>
    </g>

    <g opacity=".45" stroke-linecap="round">
      <path d="M67 338 C75 329 84 330 91 337 M177 312 C188 302 199 303 207 311 M280 326 C290 317 302 318 310 325 M378 291 C390 280 402 281 412 289"
            stroke="#f2d7c9" stroke-width="2"/>
    </g>

    <g transform="translate(267 421) rotate(-7)" filter="url(#shadow)">
      <use href="#croissant"/>
    </g>

    <g opacity=".55" fill="#fff4bf">
      <circle cx="54" cy="82" r="2"/><circle cx="94" cy="49" r="1.5"/><circle cx="174" cy="95" r="1.6"/>
      <circle cx="270" cy="55" r="1.4"/><circle cx="464" cy="112" r="2"/><circle cx="438" cy="57" r="1.2"/>
      <circle cx="334" cy="87" r="1.2"/>
    </g>
  `;

  stage.appendChild(svg);
}