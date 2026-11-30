async function render(stage) {
  stage.innerHTML = "";
  Object.assign(stage.style, {
    width: "512px",
    height: "512px",
    position: "relative",
    overflow: "hidden",
    background: "#17130f",
    fontFamily: "Georgia, 'Times New Roman', serif"
  });

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "A WhistlePig smoked barrel-aged rye bottle with two whiskey glasses");
  svg.innerHTML = `
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#0c0b09"/>
        <stop offset=".46" stop-color="#292118"/>
        <stop offset="1" stop-color="#090807"/>
      </linearGradient>
      <radialGradient id="halo" cx="50%" cy="36%" r="64%">
        <stop offset="0" stop-color="#9b744a" stop-opacity=".31"/>
        <stop offset=".5" stop-color="#56402b" stop-opacity=".12"/>
        <stop offset="1" stop-color="#000" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="table" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#493528"/>
        <stop offset=".14" stop-color="#251a14"/>
        <stop offset="1" stop-color="#0a0807"/>
      </linearGradient>
      <linearGradient id="bottleGlass" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#1b0b05"/>
        <stop offset=".09" stop-color="#5a2109"/>
        <stop offset=".2" stop-color="#8f3e0c"/>
        <stop offset=".37" stop-color="#4b1806"/>
        <stop offset=".62" stop-color="#321005"/>
        <stop offset=".8" stop-color="#71300b"/>
        <stop offset=".93" stop-color="#351006"/>
        <stop offset="1" stop-color="#110704"/>
      </linearGradient>
      <linearGradient id="bottleLight" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#fff" stop-opacity=".02"/>
        <stop offset=".18" stop-color="#ffd68e" stop-opacity=".36"/>
        <stop offset=".29" stop-color="#fff0c7" stop-opacity=".07"/>
        <stop offset=".69" stop-color="#d98735" stop-opacity=".03"/>
        <stop offset=".87" stop-color="#ffb849" stop-opacity=".19"/>
        <stop offset="1" stop-color="#fff" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="neck" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#180a04"/>
        <stop offset=".17" stop-color="#6a2a09"/>
        <stop offset=".38" stop-color="#9f4c13"/>
        <stop offset=".57" stop-color="#4b1805"/>
        <stop offset=".83" stop-color="#74300b"/>
        <stop offset="1" stop-color="#180904"/>
      </linearGradient>
      <linearGradient id="foil" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#181512"/>
        <stop offset=".2" stop-color="#776957"/>
        <stop offset=".42" stop-color="#2d2923"/>
        <stop offset=".66" stop-color="#93816a"/>
        <stop offset="1" stop-color="#171411"/>
      </linearGradient>
      <linearGradient id="paper" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f2ead8"/>
        <stop offset=".5" stop-color="#d9ccb3"/>
        <stop offset="1" stop-color="#b9aa8e"/>
      </linearGradient>
      <linearGradient id="whiskey" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffc25a" stop-opacity=".86"/>
        <stop offset=".4" stop-color="#b9570d" stop-opacity=".92"/>
        <stop offset="1" stop-color="#5a1f04" stop-opacity=".98"/>
      </linearGradient>
      <linearGradient id="glassEdge" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#fff" stop-opacity=".62"/>
        <stop offset=".13" stop-color="#fff" stop-opacity=".07"/>
        <stop offset=".72" stop-color="#fff" stop-opacity=".04"/>
        <stop offset="1" stop-color="#fff" stop-opacity=".57"/>
      </linearGradient>
      <radialGradient id="liquidTop">
        <stop offset="0" stop-color="#f4ac42" stop-opacity=".83"/>
        <stop offset=".72" stop-color="#8a3708" stop-opacity=".88"/>
        <stop offset="1" stop-color="#351104"/>
      </radialGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
        <feGaussianBlur stdDeviation="10"/>
      </filter>
      <filter id="smallShadow" x="-30%" y="-30%" width="160%" height="180%">
        <feGaussianBlur stdDeviation="4"/>
      </filter>
      <filter id="soft">
        <feGaussianBlur stdDeviation="1.2"/>
      </filter>
      <filter id="grain" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" seed="7" result="n"/>
        <feColorMatrix in="n" values="1 0 0 0 0
                                      0 1 0 0 0
                                      0 0 1 0 0
                                      0 0 0 .05 0"/>
        <feBlend in="SourceGraphic" mode="overlay"/>
      </filter>
      <clipPath id="bottleClip">
        <path d="M205 146 C210 137 221 131 225 120 L225 74 L289 74 L289 120 C293 132 306 138 311 147 C321 166 328 185 328 211 L328 443 C328 462 318 473 300 477 L214 477 C196 473 186 462 186 443 L186 211 C186 185 194 164 205 146Z"/>
      </clipPath>
      <clipPath id="leftGlassClip">
        <path d="M48 309 L157 309 L146 463 Q144 478 130 482 L77 482 Q62 479 60 463Z"/>
      </clipPath>
      <clipPath id="rightGlassClip">
        <path d="M354 324 L464 324 L450 465 Q448 479 435 482 L382 482 Q368 479 366 465Z"/>
      </clipPath>
    </defs>

    <rect width="512" height="512" fill="url(#bg)"/>
    <rect width="512" height="390" fill="url(#halo)"/>
    <g opacity=".09" filter="url(#soft)">
      <path d="M0 89 C90 42 126 80 203 49 S354 64 512 18" fill="none" stroke="#d7b27b" stroke-width="2"/>
      <path d="M-20 151 C97 112 167 151 249 116 S417 139 535 88" fill="none" stroke="#d7b27b"/>
    </g>

    <rect y="360" width="512" height="152" fill="url(#table)"/>
    <path d="M0 374 C138 361 373 365 512 377" fill="none" stroke="#8d6a4a" stroke-opacity=".22"/>
    <path d="M0 451 C136 439 337 463 512 446" fill="none" stroke="#bc8a55" stroke-opacity=".08"/>
    <rect y="360" width="512" height="152" fill="transparent" filter="url(#grain)"/>

    <ellipse cx="255" cy="469" rx="100" ry="21" fill="#000" opacity=".72" filter="url(#shadow)"/>
    <ellipse cx="104" cy="479" rx="67" ry="17" fill="#000" opacity=".7" filter="url(#shadow)"/>
    <ellipse cx="409" cy="479" rx="66" ry="17" fill="#000" opacity=".7" filter="url(#shadow)"/>

    <!-- Bottle -->
    <g>
      <path d="M205 146 C210 137 221 131 225 120 L225 74 L289 74 L289 120 C293 132 306 138 311 147 C321 166 328 185 328 211 L328 443 C328 462 318 473 300 477 L214 477 C196 473 186 462 186 443 L186 211 C186 185 194 164 205 146Z"
            fill="url(#bottleGlass)" stroke="#180b05" stroke-width="3"/>

      <g clip-path="url(#bottleClip)">
        <rect x="186" y="180" width="142" height="296" fill="#6e2708" opacity=".34"/>
        <path d="M188 222 Q257 210 327 222 L327 476 L188 476Z" fill="#411304" opacity=".42"/>
        <rect x="186" y="70" width="142" height="410" fill="url(#bottleLight)"/>
        <path d="M206 146 C197 185 199 410 210 459" fill="none" stroke="#ffdc9d" stroke-opacity=".18" stroke-width="8" filter="url(#soft)"/>
        <path d="M305 151 C320 210 316 410 304 456" fill="none" stroke="#e2822b" stroke-opacity=".14" stroke-width="5"/>
        <ellipse cx="257" cy="452" rx="57" ry="17" fill="#e8771f" opacity=".12"/>
      </g>

      <path d="M225 119 L225 73 L289 73 L289 119 C276 124 238 124 225 119Z"
            fill="url(#neck)" stroke="#241006" stroke-width="2"/>
      <ellipse cx="257" cy="119" rx="32" ry="6" fill="#7d300a" opacity=".6"/>
      <rect x="220" y="47" width="74" height="31" rx="3" fill="url(#foil)" stroke="#0c0b09" stroke-width="2"/>
      <rect x="223" y="53" width="68" height="3" fill="#c1a884" opacity=".27"/>
      <rect x="223" y="66" width="68" height="2" fill="#060504" opacity=".65"/>
      <ellipse cx="257" cy="47" rx="36" ry="7" fill="#383027" stroke="#0c0b09" stroke-width="2"/>
      <ellipse cx="257" cy="46" rx="28" ry="4" fill="#89745a" opacity=".42"/>
      <path d="M229 81 L285 81" stroke="#d6a86a" stroke-opacity=".3"/>

      <!-- embossed shoulder -->
      <path d="M211 153 Q257 139 303 153" fill="none" stroke="#f3b965" stroke-opacity=".15" stroke-width="2"/>
      <text x="257" y="166" text-anchor="middle" font-size="10" font-family="Georgia,serif"
            fill="#d9913d" opacity=".34" letter-spacing="2">VERMONT</text>

      <!-- label shadow -->
      <rect x="198" y="210" width="121" height="205" rx="2" fill="#000" opacity=".46" filter="url(#smallShadow)"/>
      <path d="M198 207 Q257 202 316 207 L316 413 Q257 420 198 413Z"
            fill="url(#paper)" stroke="#2b241b" stroke-width="2"/>
      <path d="M203 214 Q257 209 311 214 L311 406 Q257 412 203 406Z"
            fill="none" stroke="#6e5d43" stroke-width="1"/>
      <path d="M207 219 Q257 215 307 219" fill="none" stroke="#8a7759" stroke-width=".8"/>
      <path d="M207 400 Q257 405 307 400" fill="none" stroke="#8a7759" stroke-width=".8"/>

      <!-- pig seal -->
      <ellipse cx="257" cy="242" rx="29" ry="22" fill="#211c17"/>
      <ellipse cx="257" cy="242" rx="26" ry="19" fill="none" stroke="#d8c9ad"/>
      <path d="M244 241 C244 232 251 228 260 230 C268 230 273 234 274 240
               C270 241 267 244 266 249 L260 247 L254 251 L250 247
               C245 247 242 245 244 241Z"
            fill="#d8c9ad"/>
      <path d="M246 233 L241 227 L249 229 M268 232 L274 227 L272 235"
            fill="none" stroke="#d8c9ad" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="260" cy="240" rx="5" ry="3.5" fill="#28221b"/>
      <circle cx="258" cy="240" r="1" fill="#d8c9ad"/>
      <circle cx="262" cy="240" r="1" fill="#d8c9ad"/>

      <text x="257" y="282" text-anchor="middle" font-size="9" font-weight="bold"
            fill="#29231d" letter-spacing="3.2">VERMONT</text>
      <line x1="216" y1="288" x2="298" y2="288" stroke="#3c3327"/>
      <text x="257" y="310" text-anchor="middle" font-family="Arial,Helvetica,sans-serif"
            font-size="17.5" font-weight="900" fill="#191714" letter-spacing=".7">WHISTLEPIG</text>
      <text x="257" y="326" text-anchor="middle" font-size="8.5" font-weight="bold"
            fill="#3b3023" letter-spacing="2.1">SMOKED</text>
      <text x="257" y="340" text-anchor="middle" font-size="8" font-weight="bold"
            fill="#3b3023" letter-spacing="1.25">BARREL-AGED RYE</text>
      <path d="M219 350 C239 346 275 346 295 350" fill="none" stroke="#76664c"/>
      <text x="257" y="367" text-anchor="middle" font-size="7.5" font-style="italic" fill="#4d412f">
        Small Batch Rye Whiskey
      </text>
      <text x="257" y="383" text-anchor="middle" font-size="7" fill="#4d412f" letter-spacing=".8">
        HANDCRAFTED • VERMONT
      </text>
      <text x="257" y="397" text-anchor="middle" font-family="Arial,sans-serif" font-size="6.7" fill="#514532">
        45% ALC./VOL. &nbsp; 750 ML
      </text>

      <path d="M202 222 C207 274 205 356 203 399" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2"/>
      <path d="M313 221 C309 280 310 352 312 399" fill="none" stroke="#604d35" stroke-opacity=".25"/>
      <path d="M193 206 C190 284 191 400 196 445" fill="none" stroke="#ffe2aa" stroke-opacity=".22" stroke-width="3"/>
      <path d="M322 209 C325 289 324 400 320 449" fill="none" stroke="#e48d3d" stroke-opacity=".16" stroke-width="3"/>
    </g>

    <!-- Left glass -->
    <g>
      <path d="M48 309 L157 309 L146 463 Q144 478 130 482 L77 482 Q62 479 60 463Z"
            fill="#bcd1d8" fill-opacity=".045" stroke="url(#glassEdge)" stroke-width="3"/>
      <g clip-path="url(#leftGlassClip)">
        <path d="M59 377 Q103 368 148 377 L142 462 Q140 470 129 473 L78 473 Q68 470 67 461Z"
              fill="url(#whiskey)"/>
        <ellipse cx="103" cy="377" rx="45" ry="9" fill="url(#liquidTop)" stroke="#efad4e" stroke-opacity=".62"/>
        <ellipse cx="103" cy="462" rx="36" ry="8" fill="#5f2105" opacity=".58"/>
        <path d="M67 388 C76 416 76 448 81 464" fill="none" stroke="#ffd27c" stroke-opacity=".34" stroke-width="5"/>
        <path d="M137 386 C132 415 134 445 130 465" fill="none" stroke="#ffb84f" stroke-opacity=".14" stroke-width="4"/>
        <ellipse cx="86" cy="400" rx="10" ry="7" fill="#e8ad60" opacity=".26" transform="rotate(-18 86 400)"/>
      </g>
      <ellipse cx="102.5" cy="309" rx="54.5" ry="9" fill="#d8e4e7" fill-opacity=".055"
               stroke="#edf4f5" stroke-opacity=".68" stroke-width="2.5"/>
      <ellipse cx="103" cy="311" rx="47" ry="5.5" fill="none" stroke="#fff" stroke-opacity=".16"/>
      <path d="M54 321 L65 459 Q67 470 79 474" fill="none" stroke="#fff" stroke-opacity=".36" stroke-width="2"/>
      <path d="M151 321 L142 458 Q141 469 130 474" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="2"/>
      <path d="M68 474 Q102 481 138 474" fill="none" stroke="#eaf0ef" stroke-opacity=".52" stroke-width="4"/>
      <circle cx="77" cy="347" r="2" fill="#fff" opacity=".48"/>
      <circle cx="73" cy="356" r="1" fill="#fff" opacity=".35"/>
    </g>

    <!-- Right glass -->
    <g>
      <path d="M354 324 L464 324 L450 465 Q448 479 435 482 L382 482 Q368 479 366 465Z"
            fill="#cce0e3" fill-opacity=".045" stroke="url(#glassEdge)" stroke-width="3"/>
      <g clip-path="url(#rightGlassClip)">
        <path d="M363 391 Q409 382 455 391 L448 464 Q446 472 435 475 L383 475 Q373 472 372 463Z"
              fill="url(#whiskey)"/>
        <ellipse cx="409" cy="391" rx="46" ry="9" fill="url(#liquidTop)" stroke="#efad4e" stroke-opacity=".62"/>
        <ellipse cx="410" cy="464" rx="37" ry="8" fill="#5e1e04" opacity=".58"/>
        <path d="M375 400 C384 423 382 448 388 468" fill="none" stroke="#ffd481" stroke-opacity=".34" stroke-width="5"/>
        <path d="M446 401 C440 426 442 449 436 469" fill="none" stroke="#ffbd58" stroke-opacity=".15" stroke-width="4"/>
        <ellipse cx="425" cy="414" rx="11" ry="7" fill="#efb869" opacity=".24" transform="rotate(19 425 414)"/>
      </g>
      <ellipse cx="409" cy="324" rx="55" ry="9" fill="#dce9eb" fill-opacity=".055"
               stroke="#f4f8f8" stroke-opacity=".68" stroke-width="2.5"/>
      <ellipse cx="409" cy="326" rx="47" ry="5.5" fill="none" stroke="#fff" stroke-opacity=".16"/>
      <path d="M360 336 L371 461 Q373 472 384 476" fill="none" stroke="#fff" stroke-opacity=".36" stroke-width="2"/>
      <path d="M458 336 L447 461 Q446 472 435 476" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="2"/>
      <path d="M375 475 Q409 482 444 475" fill="none" stroke="#eef4f3" stroke-opacity=".52" stroke-width="4"/>
      <circle cx="378" cy="359" r="2" fill="#fff" opacity=".5"/>
      <circle cx="375" cy="368" r="1" fill="#fff" opacity=".34"/>
    </g>

    <!-- foreground reflections -->
    <path d="M74 490 Q103 484 135 490" fill="none" stroke="#d78a3d" stroke-opacity=".17" stroke-width="3" filter="url(#soft)"/>
    <path d="M380 491 Q410 485 441 491" fill="none" stroke="#d78a3d" stroke-opacity=".16" stroke-width="3" filter="url(#soft)"/>
    <path d="M208 488 Q257 479 306 488" fill="none" stroke="#bd6725" stroke-opacity=".12" stroke-width="5" filter="url(#soft)"/>

    <rect width="512" height="512" fill="none" stroke="#000" stroke-opacity=".55" stroke-width="18"/>
  `;

  stage.appendChild(svg);
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
}