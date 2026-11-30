async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#b9d7df;";
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
  svg.innerHTML = `
  <defs>
    <linearGradient id="sky" x2="0" y2="1">
      <stop stop-color="#94c6d1"/>
      <stop offset=".58" stop-color="#dce4d4"/>
      <stop offset="1" stop-color="#a9bf91"/>
    </linearGradient>
    <linearGradient id="earth" x2="0" y2="1">
      <stop stop-color="#8a9664"/>
      <stop offset="1" stop-color="#45533c"/>
    </linearGradient>
    <linearGradient id="stoneCap" x1="0" x2="1" y1="0" y2="1">
      <stop stop-color="#a9aaa1"/>
      <stop offset=".32" stop-color="#777b78"/>
      <stop offset=".7" stop-color="#4e5758"/>
      <stop offset="1" stop-color="#303c40"/>
    </linearGradient>
    <linearGradient id="stoneStem" x1="0" x2="1" y1="0" y2="1">
      <stop stop-color="#9d9d92"/>
      <stop offset=".35" stop-color="#696d6a"/>
      <stop offset=".8" stop-color="#444b4b"/>
      <stop offset="1" stop-color="#293536"/>
    </linearGradient>
    <linearGradient id="giraffeBody" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#f4c56a"/>
      <stop offset=".5" stop-color="#d7983f"/>
      <stop offset="1" stop-color="#9d5d2e"/>
    </linearGradient>
    <linearGradient id="giraffeNeck" x1="0" x2="1">
      <stop stop-color="#f2c267"/>
      <stop offset=".52" stop-color="#c77a32"/>
      <stop offset="1" stop-color="#77432d"/>
    </linearGradient>
    <radialGradient id="capLight" cx=".3" cy=".12" r=".9">
      <stop stop-color="#d8d7c9" stop-opacity=".65"/>
      <stop offset=".45" stop-color="#92958d" stop-opacity=".2"/>
      <stop offset="1" stop-color="#1c282d" stop-opacity=".35"/>
    </radialGradient>
    <filter id="soft">
      <feGaussianBlur stdDeviation="7"/>
    </filter>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="3" seed="8" result="n"/>
      <feColorMatrix in="n" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 .18 0"/>
      <feBlend in="SourceGraphic" mode="multiply"/>
    </filter>
    <filter id="softGrain">
      <feTurbulence type="fractalNoise" baseFrequency=".45" numOctaves="2" seed="4" result="noise"/>
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="2"/>
    </filter>
    <clipPath id="bodyClip">
      <path d="M287 315 C293 276 337 255 390 264 C437 271 463 300 458 333 C453 365 416 378 367 374 C324 371 286 352 287 315Z"/>
    </clipPath>
    <clipPath id="neckClip">
      <path d="M340 292 C329 251 326 200 335 143 C341 107 360 88 381 91 C402 94 406 119 395 153 C385 184 388 224 409 279 L393 315 L350 311Z"/>
    </clipPath>
  </defs>

  <rect width="512" height="512" fill="url(#sky)"/>
  <ellipse cx="112" cy="125" rx="90" ry="30" fill="#fff" opacity=".18" filter="url(#soft)"/>
  <ellipse cx="420" cy="175" rx="120" ry="35" fill="#fff" opacity=".13" filter="url(#soft)"/>

  <g opacity=".5">
    <path d="M0 271 L50 187 L81 271 L122 156 L173 271 L216 185 L264 271 L310 167 L359 271 L404 191 L452 271 L500 162 L540 271Z" fill="#719095"/>
    <path d="M0 290 L66 222 L116 290 L168 210 L224 290 L281 226 L339 290 L394 214 L466 290 L525 219 L525 337 L0 337Z" fill="#607a78" opacity=".55"/>
  </g>

  <path d="M0 298 C75 273 129 301 189 286 C260 268 315 301 374 283 C429 266 476 280 512 267 L512 512 L0 512Z" fill="url(#earth)"/>
  <path d="M0 346 C95 318 161 355 242 331 C324 307 402 339 512 309 L512 512 L0 512Z" fill="#536744" opacity=".73"/>
  <g stroke="#344936" stroke-width="2" opacity=".38">
    <path d="M21 363l7-21m4 24l11-22m52 19l-2-27m8 31l12-26m81 17l5-24m7 23l13-30m74 28l-3-25m11 30l11-26m82 14l5-28m8 29l14-22m56 7l-2-25"/>
  </g>

  <ellipse cx="184" cy="438" rx="136" ry="32" fill="#26362e" opacity=".52" filter="url(#soft)"/>
  <ellipse cx="380" cy="399" rx="111" ry="25" fill="#29362e" opacity=".47" filter="url(#soft)"/>

  <!-- distant tree -->
  <g opacity=".7">
    <path d="M76 287 C78 239 81 193 88 143 L102 143 C100 198 101 246 107 287Z" fill="#4b4939"/>
    <path d="M93 178 C60 156 50 133 69 116 C83 104 99 119 101 134 C107 102 128 91 141 108 C152 123 136 143 111 151 C132 147 150 158 146 174 C141 192 112 189 93 178Z" fill="#49674e"/>
  </g>

  <!-- giraffe legs behind body -->
  <g fill="#b46f32" stroke="#633e2c" stroke-width="2">
    <path d="M326 341 C325 373 317 410 321 443 L338 445 C345 410 351 374 355 344Z"/>
    <path d="M356 347 C356 382 352 419 360 450 L377 450 C379 415 383 378 386 348Z"/>
    <path d="M411 345 C414 376 424 413 428 440 L445 439 C443 402 444 371 438 338Z"/>
    <path d="M438 336 C446 368 459 397 467 419 L482 414 C472 380 464 347 458 323Z"/>
  </g>
  <g fill="#382d29">
    <path d="M319 441h20c4 5 2 11-2 13h-25c-2-5 1-10 7-13Z"/>
    <path d="M360 447h20c4 5 2 11-2 13h-25c-2-5 1-10 7-13Z"/>
    <path d="M428 437h20c4 5 2 11-2 13h-24c-2-5 0-10 6-13Z"/>
    <path d="M466 411h19c5 4 4 10-1 13l-23 2c-3-5 0-11 5-15Z"/>
  </g>

  <!-- giraffe body -->
  <path d="M287 315 C293 276 337 255 390 264 C437 271 463 300 458 333 C453 365 416 378 367 374 C324 371 286 352 287 315Z" fill="url(#giraffeBody)" stroke="#70412b" stroke-width="3"/>
  <g clip-path="url(#bodyClip)" fill="#89502c" opacity=".95">
    <path d="M288 294l35-15 22 27-16 29-39-4Z"/>
    <path d="M342 269l32 3 8 30-28 18-22-19Z"/>
    <path d="M392 273l38 9 5 29-29 15-26-22Z"/>
    <path d="M323 333l27-19 28 18-12 37-37-6Z"/>
    <path d="M382 326l32-18 31 19-10 40-42 2Z"/>
    <path d="M444 316l24-7 9 33-22 26-20-21Z"/>
    <path d="M292 345l28-12 22 28-37 14Z"/>
  </g>
  <path d="M301 301 C328 280 362 275 391 283" fill="none" stroke="#ffd885" stroke-width="5" opacity=".4"/>

  <!-- giraffe neck -->
  <path d="M340 292 C329 251 326 200 335 143 C341 107 360 88 381 91 C402 94 406 119 395 153 C385 184 388 224 409 279 L393 315 L350 311Z" fill="url(#giraffeNeck)" stroke="#70412b" stroke-width="3"/>
  <g clip-path="url(#neckClip)" fill="#86502d">
    <path d="M336 130l31-22 20 22-17 29-34 2Z"/>
    <path d="M376 151l30-13 4 31-26 28-19-21Z"/>
    <path d="M331 176l34-8 17 30-23 25-28-15Z"/>
    <path d="M371 208l31-20 18 30-23 29-24-12Z"/>
    <path d="M337 238l30-16 25 28-17 35-35-9Z"/>
    <path d="M381 273l27-16 18 29-19 35-30-15Z"/>
  </g>

  <!-- giraffe head -->
  <path d="M343 103 C337 91 341 74 354 66 C367 58 391 60 405 70 L426 85 C433 91 429 104 418 109 L392 120 C375 126 350 120 343 103Z" fill="#d9913e" stroke="#683e2a" stroke-width="3"/>
  <path d="M347 83 C359 67 379 67 394 74 L412 87 L390 92 L370 103Z" fill="#f1bc62" opacity=".7"/>
  <path d="M397 73l18 7-2 19-20-7Z M355 94l19-12 12 14-11 19-18-5Z" fill="#87512d"/>
  <path d="M411 88 C426 86 441 91 446 99 C439 108 424 110 414 105Z" fill="#a76532" stroke="#633c2c" stroke-width="2"/>
  <ellipse cx="435" cy="99" rx="5" ry="3" fill="#2d2521"/>
  <circle cx="435" cy="98" r="1.3" fill="#fff"/>
  <path d="M414 105q10 6 20 1" fill="none" stroke="#4b3028" stroke-width="2"/>
  <ellipse cx="368" cy="76" rx="7" ry="5" fill="#292525"/>
  <path d="M358 69L351 48M378 67l2-25" stroke="#563b2e" stroke-width="4" stroke-linecap="round"/>
  <ellipse cx="350" cy="46" rx="6" ry="5" fill="#68442e"/>
  <ellipse cx="380" cy="41" rx="6" ry="5" fill="#68442e"/>
  <path d="M347 71l-11-9M397 72l10-10" stroke="#4e382d" stroke-width="5" stroke-linecap="round"/>
  <path d="M337 78 C324 71 314 77 316 89 C318 98 329 101 340 96Z" fill="#c27c39" stroke="#633e2c" stroke-width="2"/>

  <!-- stone mushroom -->
  <ellipse cx="157" cy="448" rx="105" ry="17" fill="#26332f" opacity=".55" filter="url(#soft)"/>
  <path d="M119 436 C122 400 126 354 132 320 C136 300 177 300 183 319 C191 353 193 401 198 436 C177 448 140 448 119 436Z" fill="url(#stoneStem)" stroke="#394345" stroke-width="3" filter="url(#grain)"/>
  <path d="M145 324 C151 355 149 403 145 434M172 321c-5 43 2 76 7 112" fill="none" stroke="#b4b5aa" stroke-width="4" opacity=".25"/>
  <path d="M45 322 C51 277 98 245 159 241 C216 237 263 259 272 299 C278 329 244 344 196 348 C142 353 82 346 52 336 C45 333 43 327 45 322Z" fill="url(#stoneCap)" stroke="#384345" stroke-width="4" filter="url(#softGrain)"/>
  <path d="M49 316 C70 277 113 258 162 257 C210 255 247 274 260 300 C230 286 192 282 150 290 C109 298 77 313 49 316Z" fill="#c4c2b2" opacity=".28"/>
  <path d="M48 320 C81 334 114 337 151 334 C205 330 244 316 269 297 C275 312 263 329 243 337 C199 355 92 355 52 336Z" fill="#28383d" opacity=".45"/>
  <g fill="none" stroke-linecap="round">
    <path d="M77 306l26-15m4 30l31-21m15 17l29-27m17 18l31-17m-130-5l18-11m64 25l23-12" stroke="#d4d1bd" stroke-width="3" opacity=".32"/>
    <path d="M91 326l22 4m65-1l31-5m-89-17l17-7m42-4l19-9" stroke="#202e34" stroke-width="3" opacity=".45"/>
  </g>
  <path d="M67 330 C99 341 151 342 200 334 C228 329 250 319 263 307" fill="none" stroke="#151f24" stroke-width="4" opacity=".4"/>

  <!-- foreground grasses and pebbles -->
  <g stroke="#354b38" stroke-width="3" stroke-linecap="round" opacity=".8">
    <path d="M26 455q4-29 15-43m-7 45q14-26 25-33m35 38q-1-27 9-43m-2 43q13-24 24-31m221 28q2-26 14-42m-7 42q15-22 25-29m48 27q2-25 13-36m-2 36q14-20 25-25"/>
  </g>
  <g fill="#7e8974" stroke="#4c5b4c" stroke-width="1">
    <ellipse cx="247" cy="453" rx="14" ry="5"/>
    <ellipse cx="273" cy="468" rx="9" ry="4"/>
    <ellipse cx="70" cy="469" rx="12" ry="4"/>
    <ellipse cx="463" cy="460" rx="15" ry="5"/>
  </g>
  <rect width="512" height="512" fill="url(#sky)" opacity=".045"/>
  `;
  stage.appendChild(svg);
}