async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#dce8dc";

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  svg.innerHTML = `
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#b8d8d1"/>
      <stop offset=".58" stop-color="#dce9d2"/>
      <stop offset="1" stop-color="#b3c99e"/>
    </linearGradient>
    <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9eb27d"/>
      <stop offset="1" stop-color="#526b45"/>
    </linearGradient>
    <linearGradient id="dinoSkin" x1=".1" y1=".1" x2=".8" y2=".9">
      <stop stop-color="#304e3d"/>
      <stop offset=".45" stop-color="#1e3d31"/>
      <stop offset="1" stop-color="#10291f"/>
    </linearGradient>
    <linearGradient id="dinoLight" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#78906a"/>
      <stop offset=".5" stop-color="#46634a"/>
      <stop offset="1" stop-color="#213e32"/>
    </linearGradient>
    <linearGradient id="feather" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#ffffff"/>
      <stop offset=".6" stop-color="#eef1eb"/>
      <stop offset="1" stop-color="#c7d1c8"/>
    </linearGradient>
    <radialGradient id="leaf" cx=".35" cy=".3">
      <stop stop-color="#73956b"/>
      <stop offset="1" stop-color="#294d3a"/>
    </radialGradient>
    <filter id="blur">
      <feGaussianBlur stdDeviation="7"/>
    </filter>
    <filter id="soft">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="drop">
      <feDropShadow dx="2" dy="5" stdDeviation="4" flood-color="#263426" flood-opacity=".45"/>
    </filter>
    <filter id="texture">
      <feTurbulence type="fractalNoise" baseFrequency=".16" numOctaves="3" seed="8" result="n"/>
      <feColorMatrix in="n" type="saturate" values="0" result="g"/>
      <feBlend in="SourceGraphic" in2="g" mode="soft-light"/>
    </filter>
    <pattern id="scales" width="16" height="13" patternUnits="userSpaceOnUse">
      <path d="M0 6 Q4 1 8 6 Q12 1 16 6" fill="none" stroke="#94a783" stroke-opacity=".25" stroke-width="1"/>
      <path d="M4 12 Q8 7 12 12" fill="none" stroke="#0b241c" stroke-opacity=".32" stroke-width="1"/>
    </pattern>
  </defs>

  <rect width="512" height="512" fill="url(#sky)"/>
  <path d="M0 285 Q80 250 150 279 T300 265 T512 275 V512 H0Z" fill="url(#ground)"/>
  <path d="M0 380 Q120 340 230 380 T512 355 V512 H0Z" fill="#718b5c" opacity=".55"/>

  <!-- distant grove -->
  <g opacity=".72">
    <path d="M60 290 L67 112 L78 112 L84 290Z" fill="#435b43"/>
    <path d="M377 290 L386 96 L398 96 L403 290Z" fill="#405a42"/>
    <path d="M454 300 L460 145 L471 145 L478 300Z" fill="#405940"/>
    <g fill="url(#leaf)">
      <circle cx="65" cy="115" r="43"/><circle cx="105" cy="130" r="38"/>
      <circle cx="31" cy="148" r="32"/><circle cx="388" cy="105" r="45"/>
      <circle cx="425" cy="133" r="37"/><circle cx="365" cy="145" r="34"/>
      <circle cx="465" cy="150" r="34"/><circle cx="493" cy="175" r="32"/>
    </g>
  </g>

  <!-- foreground trees -->
  <g>
    <path d="M19 342 C27 270 31 182 22 79 L45 76 C49 181 52 270 64 342Z" fill="#594d36"/>
    <path d="M31 211 Q8 187 0 152 M39 179 Q61 139 86 125 M35 258 Q12 237 2 211" fill="none" stroke="#675c42" stroke-width="8" stroke-linecap="round"/>
    <g fill="url(#leaf)">
      <circle cx="23" cy="76" r="55"/><circle cx="65" cy="62" r="51"/>
      <circle cx="-4" cy="108" r="48"/><circle cx="89" cy="110" r="47"/>
      <circle cx="13" cy="147" r="43"/>
    </g>
    <path d="M468 352 C458 269 464 195 477 91 L493 94 C489 206 495 283 503 352Z" fill="#514a34"/>
    <path d="M480 205 Q450 171 432 155 M483 162 Q504 130 512 116" fill="none" stroke="#665c40" stroke-width="7"/>
    <g fill="url(#leaf)">
      <circle cx="477" cy="88" r="48"/><circle cx="512" cy="107" r="48"/>
      <circle cx="447" cy="125" r="38"/><circle cx="493" cy="151" r="43"/>
    </g>
  </g>

  <!-- dappled sunlight -->
  <g fill="#edf0bd" opacity=".18" filter="url(#soft)">
    <ellipse cx="122" cy="354" rx="25" ry="11"/><ellipse cx="176" cy="310" rx="18" ry="9"/>
    <ellipse cx="279" cy="355" rx="27" ry="12"/><ellipse cx="350" cy="300" rx="17" ry="8"/>
    <ellipse cx="430" cy="375" rx="24" ry="10"/><ellipse cx="82" cy="420" rx="20" ry="9"/>
  </g>

  <!-- dinosaur sculpture behind bird -->
  <g filter="url(#drop)">
    <!-- tail -->
    <path d="M311 302 C266 310 226 305 185 281 C157 264 133 265 108 282
             C142 252 171 246 204 255 C250 267 280 258 321 240Z"
          fill="url(#dinoSkin)" stroke="#173328" stroke-width="3"/>
    <!-- body -->
    <path d="M247 175 C276 147 336 149 365 182 C387 207 376 257 345 272
             C313 288 257 276 234 246 C217 224 224 195 247 175Z"
          fill="url(#dinoSkin)" stroke="#142c22" stroke-width="4"/>
    <path d="M244 181 C274 157 326 160 349 184 C369 205 359 242 340 254
             C304 273 258 254 241 229Z" fill="url(#scales)" opacity=".82"/>
    <!-- long neck -->
    <path d="M285 190 C281 147 292 111 309 83 C320 64 331 50 346 43
             L358 52 C343 71 332 91 327 116 C322 144 331 175 337 195Z"
          fill="url(#dinoLight)" stroke="#183329" stroke-width="4"/>
    <path d="M300 179 C297 138 309 98 341 54" fill="none" stroke="#9bae87" stroke-opacity=".28" stroke-width="7"/>
    <!-- head -->
    <path d="M337 43 C351 31 374 32 391 42 L405 56 L391 69
             C375 74 353 68 337 59 L328 51Z"
          fill="url(#dinoSkin)" stroke="#142c22" stroke-width="4"/>
    <path d="M377 44 Q391 47 401 56 Q389 59 378 56Z" fill="#0b1e18"/>
    <circle cx="374" cy="45" r="4.5" fill="#d5c76e"/><circle cx="375" cy="45" r="2" fill="#172018"/>
    <!-- legs -->
    <path d="M261 247 C253 294 253 345 244 402 L270 402 C283 351 292 300 294 265Z"
          fill="url(#dinoLight)" stroke="#173328" stroke-width="4"/>
    <path d="M337 249 C342 302 354 350 359 404 L385 404 C381 347 374 291 366 254Z"
          fill="url(#dinoSkin)" stroke="#142c22" stroke-width="4"/>
    <path d="M238 400 Q255 393 273 401 L280 414 L232 414Z" fill="#172d23"/>
    <path d="M354 400 Q373 394 389 402 L398 414 L349 414Z" fill="#172d23"/>
    <g fill="#a7b48e" opacity=".25">
      <circle cx="273" cy="201" r="5"/><circle cx="293" cy="226" r="4"/><circle cx="322" cy="190" r="5"/>
      <circle cx="343" cy="225" r="4"/><circle cx="257" cy="232" r="4"/>
    </g>
  </g>

  <!-- ground shadows -->
  <ellipse cx="276" cy="420" rx="130" ry="19" fill="#293b29" opacity=".38" filter="url(#blur)"/>
  <ellipse cx="151" cy="463" rx="74" ry="16" fill="#263a29" opacity=".45" filter="url(#soft)"/>

  <!-- white bird -->
  <g filter="url(#drop)">
    <!-- body -->
    <path d="M ninety 0" fill="none"/>
    <path d="M111 411 C112 371 131 341 164 331 C198 321 231 343 238 377
             C244 410 227 442 194 453 C154 466 111 449 111 411Z"
          fill="url(#feather)" stroke="#c4cdc6" stroke-width="2"/>
    <!-- folded wing -->
    <path d="M164 347 C190 337 220 352 226 379 C232 408 210 430 177 437
             C193 412 191 383 164 347Z" fill="#dce5df" stroke="#bbc8bf" stroke-width="2"/>
    <path d="M173 356 Q207 376 213 407 M163 369 Q192 390 198 426 M153 382 Q174 402 178 438"
          fill="none" stroke="#b1c0b8" stroke-width="2" opacity=".8"/>
    <!-- long neck -->
    <path d="M143 365 C127 332 126 286 132 242 C138 195 143 150 137 115
             C133 89 118 75 103 69 L111 51 C139 56 158 79 163 110
             C170 155 159 202 157 246 C155 292 165 324 179 348Z"
          fill="url(#feather)" stroke="#c5cec7" stroke-width="2"/>
    <path d="M143 337 C137 287 145 226 147 180 C150 126 143 88 116 65"
          fill="none" stroke="#ffffff" stroke-width="7" opacity=".7"/>
    <!-- head -->
    <path d="M101 53 C82 42 76 26 85 17 C96 6 120 12 132 24
             C140 33 133 49 119 56Z" fill="url(#feather)" stroke="#c4cdc6" stroke-width="2"/>
    <path d="M88 26 Q66 28 47 39 Q66 50 91 45Z" fill="#d3a34e" stroke="#ae7d35" stroke-width="2"/>
    <circle cx="108" cy="29" r="4.2" fill="#1c2923"/><circle cx="109" cy="28" r="1.4" fill="white"/>
    <!-- crest and fine feathers -->
    <path d="M91 17 Q83 2 91 0 M101 14 Q99 -2 108 0 M112 17 Q117 3 124 7"
          fill="none" stroke="#f8faf5" stroke-width="4" stroke-linecap="round"/>
    <path d="M127 345 Q111 365 107 396 M136 343 Q121 379 122 418 M147 347 Q138 390 143 445"
          fill="none" stroke="#c1ccc4" stroke-width="2"/>
    <!-- legs -->
    <path d="M151 447 L145 495 M183 449 L184 495" stroke="#b08a58" stroke-width="5"/>
    <path d="M139 495 Q150 490 159 496 M177 495 Q188 490 198 496"
          fill="none" stroke="#8b6b45" stroke-width="3" stroke-linecap="round"/>
  </g>

  <!-- foreground grass -->
  <g stroke="#45613e" stroke-width="2" opacity=".8">
    <path d="M12 512 Q18 480 28 461 M28 512 Q31 479 45 469 M70 512 Q69 480 80 457
             M235 512 Q238 480 248 465 M419 512 Q423 477 438 458 M476 512 Q470 484 484 468"/>
  </g>
  <rect width="512" height="512" fill="none" stroke="#6e866e" stroke-width="4" opacity=".3"/>
  `;
  stage.appendChild(svg);
}