async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#f7f8f7;font-family:Arial,sans-serif;";

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.innerHTML = `
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset=".62" stop-color="#fafbfa"/>
        <stop offset="1" stop-color="#f2f3f1"/>
      </linearGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#e9ebe9"/>
        <stop offset="1" stop-color="#cdd1d0"/>
      </linearGradient>
      <linearGradient id="tub" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset=".4" stop-color="#fdfdfd"/>
        <stop offset="1" stop-color="#dfe3e2"/>
      </linearGradient>
      <linearGradient id="insideTub" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#dfe4e4"/>
        <stop offset=".35" stop-color="#f9fafa"/>
        <stop offset="1" stop-color="#eef0ef"/>
      </linearGradient>
      <linearGradient id="chrome" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#8f9b9c"/>
        <stop offset=".23" stop-color="#f9ffff"/>
        <stop offset=".48" stop-color="#aebabc"/>
        <stop offset=".72" stop-color="#ffffff"/>
        <stop offset="1" stop-color="#758284"/>
      </linearGradient>
      <linearGradient id="sink" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset=".7" stop-color="#fbfcfc"/>
        <stop offset="1" stop-color="#dfe5e4"/>
      </linearGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="6"/>
        <feOffset dx="1" dy="5"/>
        <feComponentTransfer><feFuncA type="linear" slope=".22"/></feComponentTransfer>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="3"/>
      </filter>
      <clipPath id="floorClip"><path d="M0 310 L512 310 L512 512 L0 512Z"/></clipPath>
    </defs>

    <!-- bright architectural wall -->
    <rect width="512" height="329" fill="url(#wall)"/>
    <rect y="309" width="512" height="203" fill="url(#floor)"/>
    <path d="M0 309H512" stroke="#d9dddd" stroke-width="2"/>

    <!-- window and natural daylight -->
    <rect x="44" y="31" width="148" height="185" rx="1" fill="#e7eeee"/>
    <rect x="49" y="36" width="138" height="175" fill="#f9ffff"/>
    <rect x="55" y="41" width="126" height="165" fill="#dceced"/>
    <path d="M55 41H181V206H55Z" fill="#e9f2ef"/>
    <path d="M55 99H181M118 41V206" stroke="#fbffff" stroke-width="6"/>
    <path d="M59 46 C82 62 105 50 122 67 C141 86 165 58 179 78 L179 46Z" fill="#e8f3f3" opacity=".85"/>
    <path d="M58 160 C89 133 121 149 149 128 C160 120 171 125 180 119V205H58Z" fill="#d5e5e1" opacity=".6"/>
    <rect x="41" y="27" width="154" height="193" fill="none" stroke="#ffffff" stroke-width="7"/>
    <path d="M0 106 L219 201 L219 309 L0 309Z" fill="#fff" opacity=".19"/>

    <!-- subtle decor -->
    <rect x="246" y="65" width="74" height="96" fill="#fbfcfb" stroke="#e0e4e2" stroke-width="2"/>
    <rect x="252" y="71" width="62" height="84" fill="#eef1ee"/>
    <path d="M264 135 C271 118 270 101 282 88 C291 104 294 112 300 130" fill="none" stroke="#798984" stroke-width="2"/>
    <path d="M271 115 C261 109 260 100 265 94 M279 103 C284 94 291 91 298 94 M286 115 C296 108 304 109 307 114" fill="none" stroke="#9caaa5" stroke-width="2"/>
    <rect x="352" y="74" width="49" height="67" fill="#fcfcfb" stroke="#e2e5e3" stroke-width="2"/>
    <rect x="358" y="80" width="37" height="55" fill="#f1f3f1"/>
    <circle cx="376" cy="105" r="12" fill="none" stroke="#aab4b0" stroke-width="2"/>
    <path d="M366 120 L386 91" stroke="#d2d8d5" stroke-width="2"/>

    <!-- floor tile perspective -->
    <g clip-path="url(#floorClip)" stroke="#bcc3c2" stroke-width="1" opacity=".72">
      <path d="M-65 512 L120 309 M53 512 L198 309 M174 512 L278 309 M295 512 L358 309 M416 512 L438 309 M537 512 L518 309"/>
      <path d="M0 341H512 M0 380H512 M0 429H512 M0 487H512"/>
    </g>
    <path d="M0 310H512" stroke="#c6cbca"/>
    <ellipse cx="278" cy="456" rx="190" ry="29" fill="#838e8d" opacity=".16" filter="url(#soft)"/>
    <ellipse cx="403" cy="424" rx="90" ry="17" fill="#8d9897" opacity=".14" filter="url(#soft)"/>

    <!-- freestanding chrome tub filler -->
    <g filter="url(#shadow)">
      <ellipse cx="111" cy="301" rx="11" ry="4" fill="#758184" opacity=".35"/>
      <rect x="106" y="192" width="10" height="106" rx="5" fill="url(#chrome)"/>
      <rect x="101" y="294" width="21" height="8" rx="4" fill="url(#chrome)"/>
      <path d="M111 194 C111 169 126 164 143 166 C157 167 161 177 160 189 L160 207 L149 207 L149 189 C149 180 146 177 139 177 C129 177 123 181 123 194Z" fill="url(#chrome)"/>
      <rect x="145" y="201" width="22" height="8" rx="4" fill="url(#chrome)"/>
      <rect x="97" y="180" width="27" height="7" rx="3.5" fill="url(#chrome)"/>
      <path d="M109 180V170" stroke="#829092" stroke-width="5" stroke-linecap="round"/>
    </g>

    <!-- bathtub -->
    <g filter="url(#shadow)">
      <path d="M111 289 C114 254 129 230 157 219 C193 205 325 205 363 220 C390 231 402 253 404 289 C407 343 377 392 337 411 C294 431 203 431 161 411 C126 395 102 343 111 289Z" fill="url(#tub)"/>
      <path d="M124 278 C127 247 145 229 172 221 C217 208 316 209 351 222 C375 231 389 249 390 277 C391 301 381 324 370 340 C348 365 319 376 259 378 C198 378 162 365 142 340 C130 324 121 301 124 278Z" fill="url(#insideTub)" stroke="#d9dfde" stroke-width="2"/>
      <path d="M136 271 C148 250 176 241 211 237 C258 231 327 237 362 250 C373 254 380 262 382 272 C355 289 167 292 136 271Z" fill="#f8fbfb"/>
      <ellipse cx="258" cy="271" rx="121" ry="21" fill="none" stroke="#cfd7d6" stroke-width="3"/>
      <ellipse cx="258" cy="272" rx="112" ry="15" fill="#f9fbfb"/>
      <ellipse cx="258" cy="282" rx="9" ry="3.5" fill="#a7b1b0"/>
      <ellipse cx="258" cy="281" rx="5" ry="1.7" fill="#5d6a6b"/>
      <path d="M132 329 C143 380 183 404 249 408 C313 412 366 391 385 340" fill="none" stroke="#ffffff" stroke-width="3" opacity=".8"/>
      <path d="M157 398 L151 416 M354 398 L360 415" stroke="#b8c1c0" stroke-width="5" stroke-linecap="round"/>
    </g>

    <!-- sink cabinet -->
    <g filter="url(#shadow)">
      <rect x="396" y="226" width="98" height="174" fill="#fcfdfc"/>
      <path d="M398 291H492M445 228V398" stroke="#e4e8e7" stroke-width="2"/>
      <path d="M402 397H489" stroke="#d8dddd" stroke-width="3"/>
      <rect x="405" y="301" width="33" height="3" rx="1.5" fill="#b6c0bf"/>
      <rect x="452" y="301" width="33" height="3" rx="1.5" fill="#b6c0bf"/>
      <path d="M401 402V416 M490 402V416" stroke="#9fa9a8" stroke-width="4"/>
    </g>

    <!-- sink basin -->
    <g filter="url(#shadow)">
      <path d="M384 224 C385 210 394 203 407 202 H484 C497 202 505 211 505 224 L500 251 C498 263 490 270 478 271 H411 C399 270 391 263 389 251Z" fill="url(#sink)"/>
      <path d="M394 221 C396 213 401 210 410 210H482 C491 210 496 214 496 221 C494 237 491 245 481 249 C465 255 426 255 409 249 C400 246 396 237 394 221Z" fill="#e7eded"/>
      <ellipse cx="445" cy="225" rx="40" ry="11" fill="#fafdfe"/>
      <ellipse cx="445" cy="228" rx="7" ry="3" fill="#93a09f"/>
      <ellipse cx="445" cy="227" rx="3.5" ry="1.4" fill="#4c5d60"/>
    </g>

    <!-- sink faucet -->
    <g filter="url(#shadow)">
      <rect x="437" y="174" width="10" height="35" rx="4" fill="url(#chrome)"/>
      <path d="M442 177 C442 157 452 151 465 151 C477 151 482 159 482 170V185H472V171C472 164 469 161 464 161 C457 161 452 166 452 177Z" fill="url(#chrome)"/>
      <rect x="468" y="181" width="20" height="7" rx="3.5" fill="url(#chrome)"/>
      <rect x="428" y="174" width="28" height="6" rx="3" fill="url(#chrome)"/>
    </g>

    <!-- towel and small plant -->
    <path d="M350 211H375V279H350Z" fill="#f1f3f1"/>
    <path d="M351 212H374V242C366 246 359 246 351 242Z" fill="#ffffff"/>
    <rect x="337" y="203" width="50" height="4" rx="2" fill="#aeb8b6"/>
    <rect x="331" y="180" width="23" height="24" rx="2" fill="#e5e8e4"/>
    <path d="M342 181 C337 171 339 164 344 157 M344 183 C349 173 355 170 360 168 M342 181 C334 178 330 173 329 168" stroke="#71897a" stroke-width="2" fill="none"/>
    <ellipse cx="342" cy="188" rx="14" ry="3" fill="#c9d0cc"/>

    <!-- light glints -->
    <path d="M462 159 L465 151 L468 159 L476 162 L468 165 L465 173 L462 165 L454 162Z" fill="#fff" opacity=".9"/>
    <path d="M94 147 L96 142 L98 147 L103 149 L98 151 L96 156 L94 151 L89 149Z" fill="#fff" opacity=".75"/>
  `;
  stage.appendChild(svg);
}