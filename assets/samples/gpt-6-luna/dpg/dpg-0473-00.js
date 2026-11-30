async function render(stage) {
  stage.style.overflow = "hidden";
  stage.style.position = "relative";
  stage.style.background = "#86b8c6";

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "100%");
  svg.setAttribute("height", "100%");
  svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
  svg.innerHTML = `
  <defs>
    <linearGradient id="sky" x2="0" y2="1">
      <stop stop-color="#b8d8db"/>
      <stop offset="1" stop-color="#e1e3d1"/>
    </linearGradient>
    <linearGradient id="lake" x2=".2" y2="1">
      <stop stop-color="#4d9eae"/>
      <stop offset=".4" stop-color="#287f99"/>
      <stop offset="1" stop-color="#12566f"/>
    </linearGradient>
    <linearGradient id="boatWood" x2="0" y2="1">
      <stop stop-color="#392b22"/>
      <stop offset=".45" stop-color="#211b18"/>
      <stop offset="1" stop-color="#100f0e"/>
    </linearGradient>
    <linearGradient id="insideWood" x2="0" y2="1">
      <stop stop-color="#72553a"/>
      <stop offset=".55" stop-color="#493626"/>
      <stop offset="1" stop-color="#211a15"/>
    </linearGradient>
    <linearGradient id="reflection" x2="0" y2="1">
      <stop stop-color="#33494a" stop-opacity=".4"/>
      <stop offset="1" stop-color="#173e50" stop-opacity="0"/>
    </linearGradient>
    <filter id="soft" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="5"/>
    </filter>
    <filter id="shadow" x="-30%" y="-50%" width="160%" height="200%">
      <feGaussianBlur stdDeviation="3"/>
    </filter>
    <pattern id="waterTexture" width="52" height="27" patternUnits="userSpaceOnUse">
      <path d="M3 8 Q14 5 24 8 M31 20 Q39 18 49 20" fill="none" stroke="#c1e0d8" stroke-opacity=".16" stroke-width="1"/>
      <path d="M10 25 Q17 23 23 25" fill="none" stroke="#d0e8d9" stroke-opacity=".09" stroke-width="1"/>
    </pattern>
  </defs>

  <rect width="512" height="512" fill="url(#sky)"/>
  <path d="M0 106 Q71 91 139 105 T279 100 T414 103 T512 95 L512 163 Q438 151 364 161 T218 155 T75 160 T0 153Z" fill="#879b78"/>
  <path d="M0 123 Q67 108 124 119 T251 117 T383 120 T512 111 L512 169 Q436 160 356 169 T202 164 T62 169 T0 163Z" fill="#617b5e"/>
  <path d="M0 145 Q53 130 115 143 T241 138 T374 145 T512 134 L512 183 Q432 171 349 182 T197 176 T65 181 T0 175Z" fill="#3f6651"/>
  <path d="M0 157 Q59 145 116 154 T234 151 T362 158 T512 148 L512 180 Q427 172 346 179 T191 175 T55 181 T0 175Z" fill="#294d3d"/>

  <rect y="157" width="512" height="355" fill="url(#lake)"/>
  <rect y="157" width="512" height="355" fill="url(#waterTexture)" opacity=".8"/>

  <path d="M0 154 Q45 142 91 151 Q74 164 94 178 Q58 184 0 176Z" fill="#294b38"/>
  <path d="M512 145 Q471 140 432 151 Q451 166 425 179 Q468 184 512 174Z" fill="#294b38"/>
  <path d="M0 169 Q34 161 72 167 M512 162 Q478 160 448 169" fill="none" stroke="#b2a878" stroke-opacity=".6" stroke-width="3"/>

  <g opacity=".95">
    <path d="M12 145 Q3 122 13 106 M29 149 Q23 120 35 99 M47 148 Q44 124 58 109 M75 152 Q70 127 86 115" fill="none" stroke="#4d5940" stroke-width="5"/>
    <path d="M480 148 Q492 120 484 102 M458 151 Q469 126 456 107 M439 153 Q446 129 429 114" fill="none" stroke="#4b5b40" stroke-width="5"/>
    <g fill="#466346">
      <circle cx="13" cy="111" r="13"/><circle cx="34" cy="105" r="15"/><circle cx="59" cy="115" r="13"/>
      <circle cx="84" cy="119" r="12"/><circle cx="487" cy="108" r="15"/><circle cx="460" cy="113" r="14"/>
      <circle cx="435" cy="119" r="12"/><circle cx="500" cy="128" r="13"/>
    </g>
    <g fill="#71815a" opacity=".8">
      <circle cx="9" cy="105" r="6"/><circle cx="28" cy="98" r="7"/><circle cx="52" cy="109" r="6"/>
      <circle cx="478" cy="101" r="7"/><circle cx="453" cy="107" r="6"/><circle cx="433" cy="114" r="5"/>
    </g>
  </g>

  <g fill="none" stroke-linecap="round">
    <path d="M38 190 Q102 185 164 190 M320 184 Q384 179 470 187" stroke="#d1e8dc" stroke-opacity=".35" stroke-width="2"/>
    <path d="M110 217 Q158 214 197 218 M359 209 Q410 206 467 211" stroke="#b7ded6" stroke-opacity=".25" stroke-width="2"/>
    <path d="M17 251 Q66 247 104 251 M397 247 Q441 242 493 246" stroke="#b4d9d2" stroke-opacity=".24" stroke-width="2"/>
    <path d="M35 286 Q83 282 126 286 M389 276 Q440 273 493 278" stroke="#d5e7d8" stroke-opacity=".22" stroke-width="2"/>
    <path d="M22 423 Q81 419 137 424 M392 412 Q446 409 492 414" stroke="#b7d8d2" stroke-opacity=".25" stroke-width="2"/>
    <path d="M43 462 Q103 458 162 463 M354 451 Q414 447 478 453" stroke="#d5e5d9" stroke-opacity=".2" stroke-width="2"/>
  </g>

  <g opacity=".3" filter="url(#soft)">
    <path d="M124 182 Q253 194 386 181 L383 244 Q260 263 130 240Z" fill="url(#reflection)"/>
  </g>
  <path d="M60 177 Q74 199 68 218 M85 176 Q92 197 87 210 M434 174 Q425 196 430 213 M455 175 Q445 195 452 208" stroke="#405f48" stroke-opacity=".3" stroke-width="7" fill="none"/>

  <g id="boatBack" transform="translate(95 246) rotate(-5 85 22) scale(.88)">
    <ellipse cx="86" cy="39" rx="91" ry="13" fill="#123b4b" opacity=".38" filter="url(#shadow)"/>
    <path d="M4 19 Q20 7 83 7 Q147 7 168 19 Q151 38 86 45 Q24 38 4 19Z" fill="url(#boatWood)" stroke="#120f0d" stroke-width="2"/>
    <path d="M14 18 Q31 11 84 11 Q139 11 157 18 Q140 30 85 35 Q31 30 14 18Z" fill="url(#insideWood)" stroke="#927251" stroke-width="1.8"/>
    <path d="M20 18 Q55 14 84 15 Q117 14 151 18" fill="none" stroke="#b18b5d" stroke-opacity=".6" stroke-width="1.3"/>
    <path d="M28 19 Q29 26 34 30 M47 17 Q49 25 52 32 M70 16 L72 34 M96 16 L97 34 M119 16 Q117 25 115 32 M140 18 Q137 26 133 30" fill="none" stroke="#2c2119" stroke-width="2"/>
    <path d="M5 19 Q30 35 85 40 Q142 35 167 19" fill="none" stroke="#8a6845" stroke-width="1.5" opacity=".85"/>
    <path d="M46 17 L124 29 M120 17 L43 29" stroke="#c7b28d" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M44 16 L125 29 M121 16 L42 29" stroke="#332a20" stroke-width="1"/>
    <path d="M5 19 Q17 16 22 16 M150 16 Q160 17 167 19" stroke="#c4a276" stroke-width="2"/>
    <path d="M15 21 Q45 31 84 34 Q124 31 157 21" fill="none" stroke="#d0a56c" stroke-opacity=".45" stroke-width="1"/>
  </g>

  <g id="boatMiddle" transform="translate(255 284) rotate(4 85 22) scale(.94)">
    <ellipse cx="86" cy="40" rx="93" ry="14" fill="#103a4a" opacity=".45" filter="url(#shadow)"/>
    <path d="M4 19 Q20 7 83 7 Q147 7 168 19 Q151 38 86 45 Q24 38 4 19Z" fill="url(#boatWood)" stroke="#100e0d" stroke-width="2"/>
    <path d="M14 18 Q31 11 84 11 Q139 11 157 18 Q140 30 85 35 Q31 30 14 18Z" fill="url(#insideWood)" stroke="#a2825a" stroke-width="1.8"/>
    <path d="M19 18 Q52 13 84 14 Q119 13 152 18" fill="none" stroke="#c4a276" stroke-opacity=".65" stroke-width="1.4"/>
    <path d="M29 18 Q30 26 35 30 M50 17 Q50 25 54 32 M72 16 L74 34 M98 16 L99 34 M119 16 Q117 25 114 32 M139 18 Q136 26 132 30" fill="none" stroke="#2b211a" stroke-width="2"/>
    <path d="M5 19 Q30 35 85 40 Q142 35 167 19" fill="none" stroke="#9a7148" stroke-width="1.6"/>
    <path d="M42 16 L124 29 M122 16 L43 29" stroke="#c9b38d" stroke-width="2.7" stroke-linecap="round"/>
    <path d="M41 15 L125 29 M121 15 L42 29" stroke="#30261e" stroke-width="1"/>
    <path d="M5 19 Q17 16 22 16 M150 16 Q160 17 167 19" stroke="#d1ae7d" stroke-width="2"/>
    <path d="M14 21 Q45 31 84 34 Q124 31 158 21" fill="none" stroke="#d2aa70" stroke-opacity=".5" stroke-width="1"/>
  </g>

  <g id="boatFront" transform="translate(159 344) rotate(-2 92 23) scale(1.05)">
    <ellipse cx="94" cy="43" rx="101" ry="15" fill="#103545" opacity=".48" filter="url(#shadow)"/>
    <path d="M4 20 Q22 7 91 7 Q161 7 183 20 Q164 41 93 47 Q27 40 4 20Z" fill="url(#boatWood)" stroke="#100e0d" stroke-width="2.2"/>
    <path d="M15 19 Q34 11 92 11 Q151 11 171 19 Q151 32 93 37 Q36 32 15 19Z" fill="url(#insideWood)" stroke="#a18158" stroke-width="2"/>
    <path d="M20 19 Q52 14 92 14 Q132 14 165 19" fill="none" stroke="#c3a477" stroke-opacity=".7" stroke-width="1.5"/>
    <path d="M31 20 Q31 28 37 33 M54 18 Q55 27 59 34 M79 17 L80 36 M105 17 L106 36 M131 18 Q129 27 126 34 M153 20 Q149 28 144 33" fill="none" stroke="#2b2119" stroke-width="2"/>
    <path d="M5 20 Q34 37 93 42 Q155 37 182 20" fill="none" stroke="#9b754b" stroke-width="1.7"/>
    <path d="M48 18 L136 31 M135 18 L47 31" stroke="#d0bb96" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M47 17 L137 31 M134 17 L46 31" stroke="#30261e" stroke-width="1.1"/>
    <path d="M5 20 Q17 17 23 17 M164 17 Q175 17 183 20" stroke="#d1ad7a" stroke-width="2.2"/>
    <path d="M16 22 Q49 33 92 36 Q139 33 171 22" fill="none" stroke="#ddb47b" stroke-opacity=".45" stroke-width="1"/>
    <path d="M24 17 Q40 13 55 13 M127 13 Q147 14 162 17" fill="none" stroke="#e0c494" stroke-opacity=".55" stroke-width="1"/>
  </g>

  <g fill="none" stroke-linecap="round">
    <path d="M138 300 Q205 296 265 301 M238 321 Q322 316 386 321" stroke="#d0e8dd" stroke-opacity=".48" stroke-width="1.5"/>
    <path d="M100 332 Q147 328 183 332 M352 346 Q413 342 463 347" stroke="#c0e4dd" stroke-opacity=".36" stroke-width="1.5"/>
    <path d="M106 392 Q151 387 194 392 M350 398 Q405 393 453 398" stroke="#d0e7dc" stroke-opacity=".34" stroke-width="1.5"/>
    <path d="M46 375 Q94 371 130 376 M396 371 Q443 367 486 372" stroke="#b8dbd5" stroke-opacity=".3" stroke-width="1.4"/>
    <path d="M73 437 Q123 432 165 438 M333 430 Q390 426 446 431" stroke="#d3e8dd" stroke-opacity=".28" stroke-width="1.4"/>
    <path d="M18 484 Q87 479 142 484 M369 476 Q430 472 496 477" stroke="#bfded7" stroke-opacity=".22" stroke-width="1.4"/>
  </g>

  <path d="M0 495 Q85 486 166 497 T326 493 T512 496 L512 512 L0 512Z" fill="#16475a" opacity=".4"/>
  <rect width="512" height="512" fill="none" stroke="#d7e4d4" stroke-opacity=".15" stroke-width="2"/>
  `;
  stage.replaceChildren(svg);
}