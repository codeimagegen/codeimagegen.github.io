async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#d8d8d4";

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("preserveAspectRatio", "xMidYMid slice");

  svg.innerHTML = `
  <defs>
    <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f0f0ec"/>
      <stop offset=".5" stop-color="#d7d8d3"/>
      <stop offset="1" stop-color="#bfc1bc"/>
    </linearGradient>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#a8aaa5"/>
      <stop offset="1" stop-color="#555854"/>
    </linearGradient>
    <linearGradient id="door" x1="0" y1="0" x2="1" y2="0">
      <stop stop-color="#126d35"/>
      <stop offset=".23" stop-color="#249848"/>
      <stop offset=".55" stop-color="#0c642f"/>
      <stop offset=".82" stop-color="#268e43"/>
      <stop offset="1" stop-color="#094b27"/>
    </linearGradient>
    <linearGradient id="doorEdge" x1="0" y1="0" x2="1" y2="0">
      <stop stop-color="#092e1c"/>
      <stop offset=".4" stop-color="#2b9145"/>
      <stop offset="1" stop-color="#06391e"/>
    </linearGradient>
    <radialGradient id="wheel" cx=".45" cy=".35">
      <stop offset=".5" stop-color="#111313"/>
      <stop offset=".83" stop-color="#050606"/>
      <stop offset="1" stop-color="#282a28"/>
    </radialGradient>
    <linearGradient id="leather" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#5c4337"/>
      <stop offset=".35" stop-color="#241b18"/>
      <stop offset="1" stop-color="#090909"/>
    </linearGradient>
    <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%">
      <feGaussianBlur stdDeviation="7"/>
    </filter>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5"/>
    </filter>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="8" result="n"/>
      <feColorMatrix in="n" type="saturate" values="0"/>
      <feComponentTransfer><feFuncA type="table" tableValues="0 .18"/></feComponentTransfer>
      <feBlend in="SourceGraphic" mode="multiply"/>
    </filter>
    <clipPath id="doorClip"><rect x="112" y="42" width="174" height="418" rx="2"/></clipPath>
  </defs>

  <rect width="512" height="512" fill="url(#wall)"/>
  <path d="M0 430 L512 405 L512 512 L0 512Z" fill="url(#floor)"/>
  <path d="M0 430 L512 405" stroke="#777a75" stroke-width="3" opacity=".7"/>
  <path d="M0 437 L512 414" stroke="#d0d0c9" stroke-width="1" opacity=".5"/>
  <g opacity=".5" fill="none" stroke-linecap="round">
    <path d="M17 68 C29 95 20 133 31 161 S22 221 38 252" stroke="#696c68" stroke-width="10"/>
    <path d="M45 138 C58 165 44 191 57 218" stroke="#858781" stroke-width="4"/>
    <path d="M72 20 C65 61 79 88 68 123" stroke="#777a75" stroke-width="8"/>
    <path d="M350 22 C335 53 350 86 339 116 S356 164 346 201" stroke="#777975" stroke-width="7"/>
    <path d="M389 40 C377 69 390 91 379 130" stroke="#9a9b94" stroke-width="12"/>
    <path d="M452 181 C464 224 449 255 463 298 S454 360 471 393" stroke="#686b67" stroke-width="11"/>
    <path d="M298 238 C313 263 299 292 314 320" stroke="#8b8d88" stroke-width="7"/>
    <path d="M8 304 C35 285 51 310 73 294 S104 309 124 294" stroke="#777a75" stroke-width="4"/>
    <path d="M293 408 C318 393 344 413 367 397 S409 410 432 393" stroke="#676a66" stroke-width="8"/>
    <path d="M405 442 C430 427 454 443 482 428" stroke="#454845" stroke-width="5"/>
  </g>
  <g opacity=".34" filter="url(#soft)" fill="#4d514d">
    <path d="M8 93 Q31 79 52 91 L46 99 Q27 90 9 106Z"/>
    <path d="M357 238 Q382 220 408 237 L401 245 Q378 231 360 249Z"/>
    <path d="M455 92 Q473 77 499 88 L492 100 Q471 90 455 104Z"/>
    <path d="M42 355 Q66 343 93 354 L87 363 Q63 353 44 366Z"/>
  </g>

  <ellipse cx="249" cy="460" rx="190" ry="25" fill="#171918" opacity=".38" filter="url(#shadow)"/>
  <rect x="101" y="28" width="198" height="438" rx="4" fill="#171c18" opacity=".55"/>
  <rect x="108" y="31" width="186" height="430" fill="#e1e1db"/>
  <rect x="112" y="38" width="178" height="422" rx="2" fill="#071c12" stroke="#4c504a" stroke-width="3"/>
  <rect x="117" y="43" width="168" height="417" fill="url(#door)"/>
  <g clip-path="url(#doorClip)">
    <path d="M127 39 L155 39 L151 466 L127 466Z" fill="#43b75c" opacity=".2"/>
    <path d="M255 41 L282 41 L284 460 L259 460Z" fill="#003d20" opacity=".28"/>
    <path d="M118 150 Q190 128 285 148 L285 164 Q190 145 118 168Z" fill="#061e13" opacity=".15"/>
    <path d="M112 303 Q190 285 285 302 L285 316 Q193 299 112 319Z" fill="#061e13" opacity=".15"/>
    <path d="M118 67 Q192 83 285 67" stroke="#74cc7a" opacity=".18" stroke-width="2" fill="none"/>
    <path d="M118 387 Q193 370 285 386" stroke="#002b18" opacity=".35" stroke-width="3" fill="none"/>
    <rect x="117" y="43" width="168" height="417" filter="url(#grain)" opacity=".6"/>
  </g>
  <path d="M117 43 L126 43 L126 460 L117 460Z" fill="#0b4425"/>
  <path d="M275 43 L285 43 L285 460 L275 460Z" fill="#06391f"/>
  <path d="M130 48 L142 48 L142 455 L130 455Z" fill="#55b862" opacity=".22"/>
  <path d="M118 459 L285 459" stroke="#07170f" stroke-width="7"/>
  <path d="M117 470 L286 470" stroke="#c3c5bd" stroke-width="2"/>

  <g>
    <circle cx="180" cy="404" r="72" fill="none" stroke="#080a09" stroke-width="11"/>
    <circle cx="180" cy="404" r="67" fill="none" stroke="#303331" stroke-width="2"/>
    <circle cx="366" cy="404" r="72" fill="none" stroke="#080a09" stroke-width="11"/>
    <circle cx="366" cy="404" r="67" fill="none" stroke="#303331" stroke-width="2"/>
    <circle cx="180" cy="404" r="4" fill="#a4a7a0"/>
    <circle cx="366" cy="404" r="4" fill="#a4a7a0"/>
    <g stroke="#878a84" stroke-width="1" opacity=".5">
      <path d="M180 337V471 M113 404H247 M133 357L227 451 M227 357L133 451"/>
      <path d="M366 337V471 M299 404H433 M319 357L413 451 M413 357L319 451"/>
    </g>

    <g fill="none" stroke="#090b0a" stroke-linecap="round" stroke-linejoin="round">
      <path d="M180 404 L225 287 L294 404 L180 404 L267 327 L366 404 L225 287 L266 327" stroke-width="7"/>
      <path d="M225 287 L244 264" stroke-width="6"/>
      <path d="M266 327 L286 316" stroke-width="6"/>
      <path d="M294 404 L322 352" stroke-width="5"/>
      <path d="M322 352 L366 404" stroke-width="5"/>
    </g>
    <g fill="none" stroke="#252827" stroke-width="2">
      <path d="M180 402 L226 288 L294 402"/>
      <path d="M226 288 L267 327 L366 402"/>
    </g>
    <path d="M224 288 Q238 278 252 285 L256 297 Q238 300 221 297Z" fill="url(#leather)" stroke="#090a09" stroke-width="4"/>
    <path d="M225 288 Q241 282 252 288" fill="none" stroke="#775749" stroke-width="2" opacity=".7"/>
    <path d="M245 264 Q254 252 268 250 Q278 249 283 255 L289 265" fill="none" stroke="#090b0a" stroke-width="8" stroke-linecap="round"/>
    <path d="M286 264 Q300 258 309 263" fill="none" stroke="#090b0a" stroke-width="6"/>
    <path d="M171 398 L157 401" stroke="#080a09" stroke-width="7"/>
    <path d="M357 398 L371 401" stroke="#080a09" stroke-width="7"/>
    <circle cx="225" cy="287" r="5" fill="#73766f"/>
    <circle cx="294" cy="404" r="7" fill="#0a0c0b" stroke="#656862" stroke-width="2"/>
    <path d="M288 410 L275 426 M300 408 L316 424" stroke="#0a0c0b" stroke-width="5"/>
    <path d="M270 426 L286 426 M309 424 L324 424" stroke="#0a0c0b" stroke-width="4"/>
    <path d="M180 404 L225 287 L266 327" fill="none" stroke="#454845" stroke-width="1.5" opacity=".8"/>
  </g>

  <g opacity=".32" filter="url(#soft)">
    <path d="M126 474 Q205 460 292 472" stroke="#111311" stroke-width="13" fill="none"/>
    <path d="M292 473 Q373 461 445 471" stroke="#111311" stroke-width="12" fill="none"/>
  </g>
  <rect x="0" y="0" width="512" height="512" fill="none" stroke="#858782" stroke-width="3" opacity=".35"/>
  `;

  stage.appendChild(svg);
}