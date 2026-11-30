async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.position = "relative";
  stage.style.background = "#b9e2f3";

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("xmlns", svgNS);
  svg.style.display = "block";

  svg.innerHTML = `
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8fd3ed"/>
      <stop offset=".65" stop-color="#d8eff4"/>
      <stop offset="1" stop-color="#eef6dd"/>
    </linearGradient>
    <linearGradient id="house" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#ffd96a"/>
      <stop offset=".52" stop-color="#f5bd3e"/>
      <stop offset="1" stop-color="#dea02a"/>
    </linearGradient>
    <linearGradient id="roof" x1="0" x2=".7" y1="0" y2="1">
      <stop offset="0" stop-color="#8c3a28"/>
      <stop offset=".65" stop-color="#b95332"/>
      <stop offset="1" stop-color="#6e2c24"/>
    </linearGradient>
    <linearGradient id="skin" x1="0" x2=".7" y1="0" y2="1">
      <stop offset="0" stop-color="#ffd2b0"/>
      <stop offset=".55" stop-color="#efad88"/>
      <stop offset="1" stop-color="#cc805e"/>
    </linearGradient>
    <linearGradient id="dress" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="#39a5ca"/>
      <stop offset=".5" stop-color="#1977ae"/>
      <stop offset="1" stop-color="#11518c"/>
    </linearGradient>
    <linearGradient id="sign" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#fffef4"/>
      <stop offset="1" stop-color="#e7e2cf"/>
    </linearGradient>
    <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="4"/>
      <feOffset dx="2" dy="5" result="o"/>
      <feColorMatrix in="o" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .28 0"/>
      <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="soft">
      <feGaussianBlur stdDeviation="1.2"/>
    </filter>
  </defs>

  <rect width="512" height="512" fill="url(#sky)"/>
  <circle cx="446" cy="67" r="32" fill="#fff3ad" opacity=".82"/>
  <g fill="#fff" opacity=".7" filter="url(#soft)">
    <ellipse cx="79" cy="69" rx="42" ry="13"/>
    <ellipse cx="112" cy="63" rx="26" ry="16"/>
    <ellipse cx="328" cy="84" rx="51" ry="15"/>
    <ellipse cx="360" cy="75" rx="28" ry="19"/>
  </g>

  <path d="M0 344 C80 324 139 340 218 330 C313 319 396 347 512 319 L512 512 L0 512Z" fill="#82b957"/>
  <path d="M0 381 C95 351 183 375 273 354 C363 334 431 357 512 342 L512 512 L0 512Z" fill="#65a94c"/>
  <path d="M0 432 C108 400 157 432 245 411 C357 384 421 414 512 395 L512 512 L0 512Z" fill="#4b963d"/>

  <g filter="url(#shadow)">
    <path d="M59 216 L184 102 L315 216 Z" fill="url(#roof)"/>
    <path d="M155 121 L184 93 L323 216 L302 222 Z" fill="#783324"/>
    <rect x="78" y="207" width="222" height="197" rx="2" fill="url(#house)"/>
    <rect x="78" y="207" width="222" height="15" fill="#e1a329"/>
    <path d="M70 404 H310" stroke="#9b6c28" stroke-width="10"/>
    <path d="M77 405 H301" stroke="#f0cd66" stroke-width="5"/>

    <rect x="106" y="251" width="62" height="70" rx="3" fill="#7e5234"/>
    <rect x="112" y="257" width="50" height="58" fill="#a6d4e5"/>
    <path d="M137 257V315 M112 286H162" stroke="#fff7d2" stroke-width="5"/>
    <path d="M105 248 H169" stroke="#8b5731" stroke-width="7"/>
    <rect x="215" y="253" width="56" height="151" rx="3" fill="#75442d"/>
    <path d="M221 261 H265 V400 H221Z" fill="#a96a3b"/>
    <circle cx="255" cy="331" r="4" fill="#e8cc72"/>
    <path d="M206 247 H280" stroke="#8b5731" stroke-width="8"/>

    <rect x="96" y="229" width="180" height="10" fill="#fff0a1" opacity=".75"/>
    <path d="M194 208 V155" stroke="#743527" stroke-width="13"/>
    <path d="M184 157 H205 L194 140 Z" fill="#f8e7ab"/>
    <g opacity=".58">
      <rect x="88" y="334" width="26" height="7" fill="#ca8d25"/>
      <rect x="276" y="336" width="17" height="7" fill="#ca8d25"/>
      <rect x="87" y="359" width="40" height="7" fill="#ca8d25"/>
    </g>
  </g>

  <g>
    <path d="M10 419 C22 384 41 380 57 405 C67 370 95 379 95 419Z" fill="#347d3c"/>
    <path d="M20 423 C36 390 53 397 62 423 M43 426 C51 388 74 389 84 425" stroke="#73bb55" stroke-width="5" fill="none"/>
    <path d="M396 422 C406 385 430 380 443 407 C459 370 488 389 501 423Z" fill="#347d3c"/>
    <circle cx="419" cy="393" r="7" fill="#f7d863"/>
    <circle cx="470" cy="401" r="8" fill="#e46459"/>
  </g>

  <!-- woman shadow -->
  <ellipse cx="350" cy="474" rx="108" ry="20" fill="#245f36" opacity=".28"/>

  <!-- rear arm and RENT board -->
  <g filter="url(#shadow)">
    <path d="M365 308 C394 287 410 273 428 257 C439 248 449 258 442 270 C420 295 403 318 378 337Z" fill="url(#skin)"/>
    <path d="M426 261 C439 252 449 258 445 270 C442 278 433 279 427 275Z" fill="#eaa37d"/>
    <g transform="rotate(8 420 219)">
      <rect x="360" y="159" width="125" height="86" rx="5" fill="url(#sign)" stroke="#6d553f" stroke-width="5"/>
      <rect x="367" y="166" width="111" height="72" rx="2" fill="#f7b93d"/>
      <path d="M369 230 H476" stroke="#d99022" stroke-width="7"/>
      <text x="422" y="215" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-size="33" font-weight="900" fill="#614027">RENT</text>
    </g>
  </g>

  <!-- legs -->
  <g filter="url(#shadow)">
    <path d="M318 418 L352 418 L346 476 L315 476 Z" fill="#293c69"/>
    <path d="M360 416 L390 413 L411 472 L382 478 Z" fill="#26365f"/>
    <path d="M312 471 H348 C354 475 354 482 347 485 H305 C302 480 306 475 312 471Z" fill="#473430"/>
    <path d="M377 472 H414 C421 476 420 483 413 486 H373 C369 481 372 476 377 472Z" fill="#473430"/>
  </g>

  <!-- body -->
  <g filter="url(#shadow)">
    <path d="M305 306 C324 285 373 283 393 309 C405 340 402 384 397 425 C375 438 326 435 298 421 C299 375 288 332 305 306Z" fill="url(#dress)"/>
    <path d="M327 300 C333 322 367 324 377 299 L384 310 C368 336 336 336 319 310Z" fill="#f5f7f1"/>
    <path d="M327 341 C347 352 373 352 397 337" fill="none" stroke="#6dd0e1" opacity=".55" stroke-width="4"/>
    <path d="M309 385 C334 397 371 398 398 384" fill="none" stroke="#0d5794" opacity=".4" stroke-width="5"/>
  </g>

  <!-- left arm holding buy board -->
  <g filter="url(#shadow)">
    <path d="M310 315 C282 308 267 293 249 274 C241 265 229 271 233 283 C245 309 267 332 298 346Z" fill="url(#skin)"/>
    <path d="M237 273 C228 265 220 272 224 281 C228 291 237 294 244 288Z" fill="#efac86"/>
    <g transform="rotate(-7 210 211)">
      <rect x="137" y="157" width="138" height="92" rx="5" fill="url(#sign)" stroke="#68533c" stroke-width="5"/>
      <rect x="144" y="164" width="124" height="78" rx="2" fill="#ec7253"/>
      <path d="M146 234 H266" stroke="#c64e39" stroke-width="7"/>
      <text x="205" y="218" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-size="39" font-weight="900" fill="#fff9e3">BUY</text>
    </g>
  </g>

  <!-- neck and head -->
  <g filter="url(#shadow)">
    <path d="M333 274 L334 250 L365 247 L368 278 C360 291 344 292 333 274Z" fill="url(#skin)"/>
    <ellipse cx="349" cy="217" rx="43" ry="54" fill="url(#skin)"/>
    <ellipse cx="307" cy="220" rx="8" ry="13" fill="#e9a07c"/>
    <ellipse cx="391" cy="220" rx="8" ry="13" fill="#e9a07c"/>
    <!-- hair -->
    <path d="M307 216 C298 170 318 139 353 139 C392 139 406 171 397 225 L386 244 L380 202 C367 211 331 211 315 192 L314 239 C301 234 300 224 307 216Z" fill="#56382c"/>
    <path d="M311 193 C314 154 344 139 370 151 C335 154 326 174 322 205Z" fill="#704637"/>
    <path d="M382 165 C398 182 395 222 384 247" fill="none" stroke="#3d2925" stroke-width="10" stroke-linecap="round"/>
    <!-- facial features -->
    <path d="M323 218 Q331 214 339 219" fill="none" stroke="#57352d" stroke-width="3" stroke-linecap="round"/>
    <path d="M360 219 Q368 214 376 219" fill="none" stroke="#57352d" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="332" cy="221" rx="3" ry="4" fill="#49342e"/>
    <ellipse cx="368" cy="221" rx="3" ry="4" fill="#49342e"/>
    <path d="M348 222 L345 237 L352 238" fill="none" stroke="#bb715c" stroke-width="2"/>
    <path d="M330 247 Q348 265 369 246 Q349 278 330 247Z" fill="#a9464d"/>
    <path d="M337 250 Q349 255 362 249" fill="none" stroke="#fff5e9" stroke-width="3"/>
    <ellipse cx="321" cy="237" rx="8" ry="4" fill="#df816f" opacity=".45"/>
    <ellipse cx="375" cy="237" rx="8" ry="4" fill="#df816f" opacity=".45"/>
  </g>

  <!-- foreground grass -->
  <path d="M0 478 C39 465 80 477 114 470 C157 458 205 483 253 470 C299 455 333 482 385 467 C440 451 480 473 512 461 V512 H0Z" fill="#3d913d" opacity=".82"/>
  <g stroke="#6db14d" stroke-width="2" opacity=".85">
    <path d="M23 493 l5 -14 M29 494 l-2 -13 M74 500 l5 -17 M91 498 l-3 -13 M445 495 l6 -16 M455 500 l-2 -14 M481 486 l5 -13"/>
  </g>
  `;

  stage.appendChild(svg);
}