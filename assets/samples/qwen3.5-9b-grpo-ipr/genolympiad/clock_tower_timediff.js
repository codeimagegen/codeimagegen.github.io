async function render(stage) {
  stage.innerHTML = `
  <svg viewBox="0 0 512 512" width="512" height="512" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#dff4ff"/>
        <stop offset="0.55" stop-color="#f9fbf4"/>
        <stop offset="1" stop-color="#e5f0df"/>
      </linearGradient>
      <linearGradient id="stone" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f5efdf"/>
        <stop offset="1" stop-color="#c8bca9"/>
      </linearGradient>
      <linearGradient id="stoneDark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#eee5d2"/>
        <stop offset="1" stop-color="#b8aa98"/>
      </linearGradient>
      <radialGradient id="face" cx="0.34" cy="0.27">
        <stop offset="0" stop-color="#fffefa"/>
        <stop offset="0.8" stop-color="#f4e9c8"/>
        <stop offset="1" stop-color="#e4c98e"/>
      </radialGradient>
      <linearGradient id="roof" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#617593"/>
        <stop offset="1" stop-color="#303d5e"/>
      </linearGradient>
      <filter id="shadow" x="-30%" y="-30%" width="170%" height="180%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="5"/>
        <feOffset dx="1" dy="7" result="o"/>
        <feColorMatrix in="o" type="matrix" values="0 0 0 0 0.18 0 0 0 0 0.21 0 0 0 0 0.18 0 0 0 .22 0"/>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="soft"><feGaussianBlur stdDeviation="1.2"/></filter>
    </defs>

    <rect width="512" height="512" fill="url(#bg)"/>
    <path d="M0 421 C102 398 148 425 255 410 S417 391 512 412 V512 H0Z" fill="#d9e8ce"/>
    <path d="M0 465 C128 438 355 440 512 460" fill="none" stroke="#c5d9c1" stroke-width="2"/>
    <path d="M37 458 L70 453 M77 471 L105 469 M434 449 L466 452 M472 467 L502 464" stroke="#9fbd99" stroke-width="2"/>
    <circle cx="134" cy="438" r="5" fill="#80a96e"/>
    <circle cx="394" cy="444" r="6" fill="#80a96e"/>
    <circle cx="452" cy="433" r="4" fill="#80a96e"/>

    <!-- left tower -->
    <g filter="url(#shadow)">
      <path d="M73 381 L79 216 Q79 207 88 207 L174 207 Q183 207 183 216 L190 381 Z"
            fill="url(#stone)" stroke="#9f947e" stroke-width="2"/>
      <path d="M69 215 L187 215 L178 202 L88 202 Z" fill="#948b79" opacity=".48"/>
      <path d="M83 212 L99 190 L170 190 L181 212" fill="#ece5d1" stroke="#a89b86" stroke-width="2"/>
      <path d="M98 190 L109 178 L160 178 L171 190" fill="url(#roof)" stroke="#354560" stroke-width="2"/>
      <path d="M109 178 L109 158 L160 158 L160 178" fill="#5c708f" stroke="#30435f" stroke-width="2"/>
      <path d="M109 158 L109 137 Q109 130 117 130 L151 130 Q159 130 159 138 L159 158" fill="none" stroke="#344b6d" stroke-width="4" stroke-linejoin="round"/>
      <path d="M144 132 L144 116" stroke="#4c6282" stroke-width="3"/>
      <circle cx="144" cy="113" r="4" fill="#c59d45"/>

      <path d="M92 232 Q129 215 166 232 V273 Q131 259 92 273Z" fill="#536d84"/>
      <path d="M96 234 Q131 221 162 234 V267 Q130 254 96 267Z" fill="#8ca5b5" opacity=".75"/>
      <path d="M92 291 Q132 273 171 291 V329 Q133 314 92 329Z" fill="#597084"/>
      <path d="M97 294 Q132 282 167 294" stroke="#c6d8dc" stroke-width="2" opacity=".55"/>

      <path d="M77 381 H188 L180 403 H85Z" fill="#827c73"/>
      <path d="M93 383 V418 M169 383 V418" stroke="#82776d" stroke-width="3"/>
      <path d="M72 418 H194" stroke="#736d64" stroke-width="3"/>
      <rect x="86" y="339" width="88" height="11" rx="2" fill="#938b7c"/>
      <circle cx="130" cy="211" r="2" fill="#726a5d"/>
      <path d="M82 275 L101 277 M159 277 L178 275" stroke="#827a6c" stroke-width="2"/>
    </g>

    <!-- right tower -->
    <g filter="url(#shadow)">
      <path d="M244 381 L251 216 Q251 207 260 207 L346 207 Q355 207 355 216 L362 381 Z"
            fill="url(#stoneDark)" stroke="#897e6c" stroke-width="2"/>
      <path d="M240 215 L366 215 L357 202 L267 202 Z" fill="#857e70" opacity=".48"/>
      <path d="M255 211 L270 190 L341 190 L352 211" fill="#e9e1d0" stroke="#a29683" stroke-width="2"/>
      <path d="M270 190 L281 178 L332 178 L343 190" fill="url(#roof)" stroke="#30425f" stroke-width="2"/>
      <path d="M281 178 L292 166 L321 166 L332 178" fill="#465e80" stroke="#2f415e" stroke-width="2"/>
      <path d="M292 166 L292 145 Q292 138 300 138 L322 138 Q330 138 330 146 L330 166" fill="none" stroke="#334b6b" stroke-width="4" stroke-linejoin="round"/>
      <path d="M320 142 L320 124" stroke="#4c6282" stroke-width="3"/>
      <circle cx="320" cy="121" r="4" fill="#c59d45"/>

      <path d="M274 232 Q312 215 350 232 V273 Q312 259 274 273Z" fill="#536d84"/>
      <path d="M278 234 Q313 221 346 234 V267 Q313 254 278 267Z" fill="#9bb7c7" opacity=".78"/>
      <path d="M274 291 Q312 273 351 291 V329 Q312 314 274 329Z" fill="#597084"/>
      <path d="M279 294 Q312 282 347 294" stroke="#d1e0e1" stroke-width="2" opacity=".55"/>

      <path d="M245 381 H367 L359 403 H253Z" fill="#827c73"/>
      <path d="M267 383 V418 M344 383 V418" stroke="#82776d" stroke-width="3"/>
      <path d="M243 418 H368" stroke="#736d64" stroke-width="3"/>
      <rect x="256" y="339" width="88" height="11" rx="2" fill="#938b7c"/>
      <circle cx="303" cy="211" r="2" fill="#726a5d"/>
      <path d="M258 275 L277 277 M337 277 L356 275" stroke="#827a6c" stroke-width="2"/>
    </g>

    <!-- left clock -->
    <g transform="translate(130 298)">
      <circle r="51" fill="#37485e"/>
      <circle r="47" fill="#9b8d70"/>
      <circle r="43" fill="url(#face)" stroke="#24384b" stroke-width="3"/>
      <path d="M-37 -29 A42 42 0 0 1 22 -31" fill="#fff" opacity=".2"/>
      <g stroke="#3b3932" stroke-linecap="round">
        <path d="M0 -37 V-30 M37 0 H30 M0 37 V30 M-37 0 H-30" stroke-width="4"/>
        <path d="M25 -27 L22 -18 M27 27 L20 24 M-25 -27 L-22 -18 M-27 27 L-20 24" stroke-width="2"/>
      </g>
      <g font-family="Georgia, serif" font-size="12" fill="#253342" text-anchor="middle">
        <text x="0" y="-25">12</text><text x="27" y="3">3</text>
        <text x="0" y="28">6</text><text x="-27" y="3">9</text>
      </g>
      <g font-family="Georgia, serif" font-size="9" fill="#56534a">
        <text x="-31" y="-17">11</text><text x="29" y="-16">1</text>
        <text x="29" y="17">2</text><text x="-31" y="17">10</text>
        <text x="-25" y="-4">7</text><text x="-25" y="14">8</text><text x="18" y="-4">4</text><text x="18" y="14">5</text>
      </g>
      <circle r="4" fill="#a37f42" stroke="#2b3948" stroke-width="1"/>
      <g fill="#c8b792">
        <circle cx="-35" cy="0" r="2"/><circle cx="35" cy="0" r="2"/>
        <circle cx="0" cy="-35" r="2"/><circle cx="0" cy="35" r="2"/>
      </g>
      <path d="M0 2 L0 -25" stroke="#1f3041" stroke-width="5" stroke-linecap="round"/>
      <path d="M0 2 L29 8" stroke="#b14f3b" stroke-width="3.5" stroke-linecap="round"/>
      <circle r="2" fill="#b14f3b"/>
    </g>

    <!-- right clock -->
    <g transform="translate(313 298)">
      <circle r="51" fill="#34465d"/>
      <circle r="47" fill="#8f8169"/>
      <circle r="43" fill="url(#face)" stroke="#24384b" stroke-width="3"/>
      <path d="M-37 -29 A42 42 0 0 1 22 -31" fill="#fff" opacity=".2"/>
      <g stroke="#3b3932" stroke-linecap="round">
        <path d="M0 -37 V-30 M37 0 H30 M0 37 V30 M-37 0 H-30" stroke-width="4"/>
        <path d="M25 -27 L22 -18 M27 27 L20 24 M-25 -27 L-22 -18 M-27 27 L-20 24" stroke-width="2"/>
      </g>
      <g font-family="Georgia, serif" font-size="12" fill="#253342" text-anchor="middle">
        <text x="0" y="-25">12</text><text x="27" y="3">3</text>
        <text x="0" y="28">6</text><text x="-27" y="3">9</text>
      </g>
      <g font-family="Georgia, serif" font-size="9" fill="#56534a">
        <text x="-31" y="-17">11</text><text x="29" y="-16">1</text>
        <text x="29" y="17">2</text><text x="-31" y="17">10</text>
        <text x="-25" y="-4">7</text><text x="-25" y="14">8</text><text x="18" y="-4">4</text><text x="18" y="14">5</text>
      </g>
      <circle r="4" fill="#a37f42" stroke="#2b3948" stroke-width="1"/>
      <g fill="#c8b792">
        <circle cx="-35" cy="0" r="2"/><circle cx="35" cy="0" r="2"/>
        <circle cx="0" cy="-35" r="2"/><circle cx="0" cy="35" r="2"/>
      </g>
      <!-- 9 hours ahead: Tokyo 12:00 -->
      <path d="M0 2 L0 -25" stroke="#1f3041" stroke-width="5" stroke-linecap="round"/>
      <path d="M0 2 L29 8" stroke="#b14f3b" stroke-width="3.5" stroke-linecap="round"/>
      <circle r="2" fill="#b14f3b"/>
    </g>

    <!-- labels -->
    <g text-anchor="middle" font-family="Arial, Helvetica, sans-serif" fill="#35495d">
      <text x="130" y="370" font-size="18" font-weight="700" letter-spacing="2">LONDON</text>
      <text x="313" y="370" font-size="18" font-weight="700" letter-spacing="2">TOKYO</text>
    </g>
    <g opacity=".5">
      <path d="M55 370 H67 M184 370 H196 M239 370 H251 M366 370 H378" stroke="#ffffff" stroke-width="2"/>
    </g>
  </svg>`;

  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
}