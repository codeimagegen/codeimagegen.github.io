async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");

  svg.innerHTML = `
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#193d61"/>
        <stop offset=".48" stop-color="#8db9c4"/>
        <stop offset="1" stop-color="#f1b58a"/>
      </linearGradient>
      <linearGradient id="sand" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#dca26d"/>
        <stop offset="1" stop-color="#9b5a3d"/>
      </linearGradient>
      <linearGradient id="wood" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#4b160d"/>
        <stop offset=".25" stop-color="#b94d20"/>
        <stop offset=".48" stop-color="#ef9a42"/>
        <stop offset=".7" stop-color="#8c2b16"/>
        <stop offset="1" stop-color="#32100c"/>
      </linearGradient>
      <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#ffffff"/>
        <stop offset=".25" stop-color="#93a6ad"/>
        <stop offset=".5" stop-color="#fff"/>
        <stop offset=".72" stop-color="#53666f"/>
        <stop offset="1" stop-color="#17232b"/>
      </linearGradient>
      <linearGradient id="truckRed" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#e75b3f"/>
        <stop offset=".5" stop-color="#a62728"/>
        <stop offset="1" stop-color="#4b1720"/>
      </linearGradient>
      <radialGradient id="zebraWhite">
        <stop stop-color="#fffdf0"/>
        <stop offset=".75" stop-color="#d8d6ca"/>
        <stop offset="1" stop-color="#8f9893"/>
      </radialGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
        <feGaussianBlur stdDeviation="6"/>
      </filter>
      <filter id="glow">
        <feGaussianBlur stdDeviation="3" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="soft">
        <feGaussianBlur stdDeviation="1.5"/>
      </filter>
      <clipPath id="zbody">
        <ellipse cx="225" cy="355" rx="105" ry="49"/>
      </clipPath>
    </defs>

    <rect width="512" height="512" fill="url(#sky)"/>
    <circle cx="420" cy="116" r="43" fill="#ffd899" opacity=".55" filter="url(#soft)"/>
    <path d="M0 276 Q75 237 148 270 T300 260 T512 245 V512 H0Z" fill="#789087" opacity=".48"/>
    <path d="M0 330 Q90 293 180 324 T350 312 T512 300 V512 H0Z" fill="url(#sand)"/>
    <path d="M0 404 Q130 365 260 404 T512 391 V512 H0Z" fill="#674139" opacity=".35"/>

    <g opacity=".65" fill="none" stroke="#d9b07d" stroke-width="2">
      <path d="M31 442 q20-10 38 0"/>
      <path d="M86 464 q26-13 48 0"/>
      <path d="M400 444 q24-11 46 0"/>
      <path d="M445 478 q21-9 40 0"/>
    </g>

    <!-- truck shadow -->
    <ellipse cx="402" cy="431" rx="108" ry="17" fill="#251c1e" opacity=".52" filter="url(#shadow)"/>

    <!-- truck -->
    <g>
      <path d="M303 333 L390 333 Q404 333 414 346 L442 384 L470 384 Q482 384 488 397 L493 423 Q494 432 484 433 L303 433Z" fill="url(#truckRed)" stroke="#321b20" stroke-width="3"/>
      <path d="M394 345 L423 385 L442 385 L411 345Z" fill="#f08458" opacity=".62"/>
      <path d="M414 350 L439 384 L462 384 L462 393 L426 393Z" fill="#152630" stroke="#8fa2a3" stroke-width="2"/>
      <path d="M316 350 L389 350 L389 389 L316 389Z" fill="#222c32"/>
      <path d="M323 356 L381 356 L381 381 L323 381Z" fill="#75a5a7" opacity=".85"/>
      <path d="M326 358 L378 358 L378 367 L326 367Z" fill="#d6f1e5" opacity=".35"/>
      <path d="M301 398 L488 398 L488 414 L301 414Z" fill="#7d2026"/>
      <path d="M309 416 H480" stroke="#f18a54" stroke-width="4"/>
      <rect x="313" y="342" width="15" height="8" rx="3" fill="#ffd08b"/>
      <rect x="466" y="399" width="14" height="8" rx="2" fill="#ffd27f"/>
      <circle cx="340" cy="430" r="25" fill="#172027" stroke="#b8c0bd" stroke-width="5"/>
      <circle cx="340" cy="430" r="10" fill="#71828a"/>
      <circle cx="445" cy="430" r="25" fill="#172027" stroke="#b8c0bd" stroke-width="5"/>
      <circle cx="445" cy="430" r="10" fill="#71828a"/>
      <path d="M323 430 h34 M428 430 h34" stroke="#313c42" stroke-width="4"/>
      <path d="M302 386 H393" stroke="#39191f" stroke-width="5"/>
    </g>

    <!-- zebra shadow -->
    <ellipse cx="224" cy="420" rx="125" ry="18" fill="#241c1b" opacity=".52" filter="url(#shadow)"/>

    <!-- zebra -->
    <g>
      <ellipse cx="225" cy="355" rx="105" ry="49" fill="url(#zebraWhite)" stroke="#242c2c" stroke-width="3"/>
      <g clip-path="url(#zbody)" fill="none" stroke="#242b2c" stroke-width="12">
        <path d="M137 309 Q172 348 151 405"/>
        <path d="M163 300 Q201 348 184 410"/>
        <path d="M194 298 Q230 344 220 409"/>
        <path d="M226 300 Q263 344 257 407"/>
        <path d="M258 304 Q294 340 298 398"/>
        <path d="M286 315 Q313 344 321 384"/>
        <path d="M126 344 Q178 370 317 350"/>
      </g>
      <path d="M127 351 Q97 362 89 391 L76 417 Q72 426 82 429 L105 429 Q112 426 106 419 L99 408 L116 384 L145 374Z" fill="url(#zebraWhite)" stroke="#242c2c" stroke-width="3"/>
      <path d="M105 373 Q120 389 111 412" stroke="#242b2c" stroke-width="9" fill="none"/>
      <path d="M93 397 Q105 404 108 419" stroke="#242b2c" stroke-width="8" fill="none"/>
      <path d="M184 393 L181 439 Q180 450 191 452 L211 452 Q218 448 211 442 L202 434 L208 393Z" fill="url(#zebraWhite)" stroke="#242c2c" stroke-width="3"/>
      <path d="M208 399 L239 402 L239 444 Q239 453 249 454 L267 454 Q274 450 267 444 L257 434 L262 397Z" fill="url(#zebraWhite)" stroke="#242c2c" stroke-width="3"/>
      <path d="M181 412 H209 M237 419 H262" stroke="#242b2c" stroke-width="9"/>
      <path d="M184 433 H208 M239 437 H264" stroke="#242b2c" stroke-width="8"/>
      <path d="M300 344 Q326 320 350 329 Q371 337 373 363 L363 386 Q350 397 326 389 L302 373Z" fill="url(#zebraWhite)" stroke="#242c2c" stroke-width="3"/>
      <path d="M347 335 L365 315 L374 319 L363 344Z" fill="#242b2c"/>
      <path d="M329 333 L329 309 L338 305 L343 335Z" fill="#242b2c"/>
      <ellipse cx="355" cy="353" rx="5" ry="7" fill="#101819"/>
      <circle cx="357" cy="351" r="2" fill="#fff"/>
      <path d="M364 370 Q374 371 380 366" stroke="#192020" stroke-width="3" fill="none"/>
      <path d="M309 342 Q337 349 367 343" stroke="#242b2c" stroke-width="10" fill="none"/>
      <path d="M316 359 Q343 366 370 359" stroke="#242b2c" stroke-width="9" fill="none"/>
      <path d="M318 376 Q339 382 361 377" stroke="#242b2c" stroke-width="8" fill="none"/>
      <path d="M121 326 Q103 299 113 282" stroke="#242c2c" stroke-width="9" fill="none"/>
    </g>

    <!-- violin resting on zebra -->
    <g transform="translate(112 240) rotate(-8)">
      <path d="M18 92 L156 92" stroke="#21171a" stroke-width="3"/>
      <path d="M24 85 L164 85" stroke="#fff1ba" stroke-width="3"/>
      <g stroke="#19151a" stroke-width="1.7">
        <path d="M27 86 L156 86"/><path d="M29 89 L158 89"/><path d="M29 92 L158 92"/>
      </g>
      <path d="M28 84 Q21 77 29 70 L39 75 Q44 82 39 90 L29 94 Q23 89 28 84Z" fill="url(#wood)" stroke="#32100c" stroke-width="2"/>
      <path d="M143 74 Q132 66 134 56 Q136 46 147 49 Q155 52 151 63 Q148 71 156 75 Q166 80 158 89 Q153 95 143 88 Q137 84 139 79 Q141 76 143 74Z" fill="url(#wood)" stroke="#32100c" stroke-width="3"/>
      <path d="M143 75 Q149 70 146 62 M142 78 Q148 84 153 82" stroke="#f5b665" stroke-width="2" fill="none"/>
      <path d="M150 57 L158 47 Q161 43 158 39" stroke="#24171a" stroke-width="3" fill="none"/>
      <path d="M155 46 Q166 40 170 48 Q173 55 162 58" fill="none" stroke="#24171a" stroke-width="3"/>
      <circle cx="155" cy="45" r="3" fill="#c9a36c"/>
      <path d="M43 75 Q51 70 61 76 M57 92 Q65 96 74 91" stroke="#f4b45f" stroke-width="2" fill="none"/>
      <path d="M35 79 Q54 76 75 79 T139 78" stroke="#f6c36c" stroke-width="1.5" fill="none"/>
      <path d="M92 78 Q102 70 111 78 T129 78" stroke="#351311" stroke-width="3" fill="none"/>
      <path d="M92 92 Q102 100 111 92 T129 92" stroke="#351311" stroke-width="3" fill="none"/>
      <path d="M100 68 V102" stroke="#e9a34f" stroke-width="3"/>
      <path d="M77 70 L85 70 M77 96 L85 96" stroke="#f7d58d" stroke-width="3"/>
      <path d="M67 70 Q73 75 77 70 M67 96 Q73 91 77 96" stroke="#21151a" stroke-width="3" fill="none"/>
      <circle cx="157" cy="78" r="2" fill="#fff2b0"/>
      <g stroke="#fff7b2" stroke-linecap="round" filter="url(#glow)">
        <path d="M116 43 v18 M107 52 h18" stroke-width="3"/>
        <path d="M184 70 v24 M172 82 h24" stroke-width="3"/>
        <path d="M8 117 v22 M-3 128 h22" stroke-width="2"/>
        <path d="M177 25 v15 M169 32 h16" stroke-width="2"/>
      </g>
    </g>

    <!-- foreground grasses -->
    <g stroke="#3d5a48" stroke-width="3" fill="none" opacity=".8">
      <path d="M30 475 q8-28 3-48 M34 475 q-2-23-14-34 M34 475 q10-22 24-28"/>
      <path d="M280 482 q-2-29 10-48 M280 482 q-13-24-25-29 M282 482 q14-22 29-25"/>
      <path d="M474 486 q-2-30 10-48 M476 486 q-13-22-25-31"/>
    </g>
  `;

  stage.appendChild(svg);
}