async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#d9eff7;";
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
  svg.innerHTML = `
  <defs>
    <linearGradient id="sky" x2="0" y2="1">
      <stop stop-color="#73b8dc"/><stop offset=".62" stop-color="#d4e8dc"/><stop offset="1" stop-color="#f4d69e"/>
    </linearGradient>
    <radialGradient id="sun"><stop stop-color="#fff9c8" stop-opacity=".95"/><stop offset="1" stop-color="#fff9c8" stop-opacity="0"/></radialGradient>
    <linearGradient id="grass" x2="0" y2="1"><stop stop-color="#91b86b"/><stop offset="1" stop-color="#315d38"/></linearGradient>
    <linearGradient id="mane" x2=".8" y2="1"><stop stop-color="#7f351d"/><stop offset=".5" stop-color="#bd6030"/><stop offset="1" stop-color="#63271c"/></linearGradient>
    <linearGradient id="lionFur" x2="0" y2="1"><stop stop-color="#e9a34f"/><stop offset=".62" stop-color="#c8752e"/><stop offset="1" stop-color="#8c4527"/></linearGradient>
    <linearGradient id="dogFur" x2="0" y2="1"><stop stop-color="#f5d8a4"/><stop offset=".55" stop-color="#b87548"/><stop offset="1" stop-color="#704231"/></linearGradient>
    <filter id="shadow"><feGaussianBlur stdDeviation="7"/></filter>
    <filter id="glow"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  <rect width="512" height="512" fill="url(#sky)"/>
  <circle cx="392" cy="92" r="88" fill="url(#sun)"/>
  <path d="M0 250 Q92 196 175 242 T350 224 T512 241 V345 H0Z" fill="#91ad89" opacity=".5"/>
  <path d="M0 305 Q120 270 238 310 T512 292 V512 H0Z" fill="url(#grass)"/>
  <path d="M0 393 Q100 368 210 397 T512 383" fill="none" stroke="#c6d885" stroke-width="5" opacity=".55"/>
  <g opacity=".55" stroke="#397048" stroke-width="3">
    <path d="M35 407l-8-20m12 20l12-24M83 435l-3-27m7 25l15-22M450 411l-5-26m12 26l13-20M481 448l-8-28"/>
  </g>

  <!-- airborne lion shadow -->
  <ellipse cx="257" cy="337" rx="151" ry="19" fill="#173d2c" opacity=".27" filter="url(#shadow)"/>

  <!-- lion tail -->
  <path d="M104 188 C63 150 47 164 63 190 C70 202 83 203 91 191" fill="none" stroke="#a95c2d" stroke-width="14" stroke-linecap="round"/>
  <path d="M62 173 C47 151 62 141 75 155 C83 164 75 180 62 187Z" fill="#633021"/>

  <!-- rear body -->
  <path d="M103 154 C127 125 193 123 236 148 C259 161 274 184 267 214 C259 247 218 260 167 249 C125 240 95 210 103 154Z" fill="url(#lionFur)" stroke="#763721" stroke-width="3"/>
  <path d="M142 143 C132 180 139 224 165 249" fill="none" stroke="#f4bd6c" stroke-width="7" opacity=".55"/>
  <!-- rear leg stretched backward -->
  <path d="M128 222 C111 238 91 255 70 270 C62 276 66 288 78 288 L99 279 C125 267 151 250 164 235Z" fill="#c97732" stroke="#763721" stroke-width="3"/>
  <path d="M70 269 Q56 278 62 288 Q72 296 92 284 L101 278Z" fill="#562d24"/>
  <!-- front body and shoulder -->
  <path d="M210 145 C238 124 282 130 301 153 C323 179 311 211 285 229 C262 244 224 231 205 207 C187 184 188 158 210 145Z" fill="url(#lionFur)" stroke="#763721" stroke-width="3"/>
  <!-- mane -->
  <path d="M229 132 C214 113 220 91 239 91 C232 69 252 60 268 75 C279 48 303 54 307 77 C332 62 348 82 338 101 C363 101 367 124 349 139 C359 159 342 177 323 174 C315 199 289 205 276 184 C251 200 231 184 238 163 C213 163 207 145 229 132Z" fill="url(#mane)" stroke="#652b20" stroke-width="4"/>
  <!-- lion face -->
  <path d="M260 91 C279 78 314 87 326 108 C336 125 323 149 305 157 C283 166 252 151 247 128 C243 111 248 100 260 91Z" fill="url(#lionFur)" stroke="#763721" stroke-width="3"/>
  <path d="M255 99 L245 82 L269 91 M318 95 L332 79 L330 106" fill="#bd7037" stroke="#6b3020" stroke-width="4" stroke-linejoin="round"/>
  <path d="M270 111 Q277 105 284 111" fill="none" stroke="#38221d" stroke-width="4" stroke-linecap="round"/>
  <path d="M304 110 Q311 105 318 111" fill="none" stroke="#38221d" stroke-width="4" stroke-linecap="round"/>
  <ellipse cx="279" cy="132" rx="16" ry="12" fill="#6c3325"/>
  <ellipse cx="302" cy="132" rx="16" ry="12" fill="#6c3325"/>
  <path d="M284 126 Q292 131 300 126" stroke="#211817" stroke-width="4" fill="none"/>
  <path d="M290 138 Q292 146 283 149 M294 138 Q303 145 309 142" fill="none" stroke="#39211c" stroke-width="2.5"/>
  <!-- airborne front legs -->
  <path d="M280 199 C300 205 319 222 340 240 C347 246 343 258 332 257 L315 244 L281 226Z" fill="#d9893d" stroke="#763721" stroke-width="3"/>
  <path d="M334 239 Q351 240 355 250 Q350 261 334 257 L319 247Z" fill="#532d23"/>
  <path d="M237 213 C235 237 223 259 208 278 C202 286 207 296 218 295 L235 274 L257 237Z" fill="#d9893d" stroke="#763721" stroke-width="3"/>
  <path d="M210 274 Q197 278 199 290 Q209 300 224 289 L232 278Z" fill="#532d23"/>

  <!-- dog underneath -->
  <ellipse cx="278" cy="438" rx="102" ry="15" fill="#173d2c" opacity=".32" filter="url(#shadow)"/>
  <path d="M190 379 C207 350 257 345 300 362 C325 372 340 399 329 426 C316 455 263 461 216 445 C187 435 176 406 190 379Z" fill="url(#dogFur)" stroke="#5d392d" stroke-width="3"/>
  <path d="M204 382 Q195 348 216 332 Q239 337 244 365" fill="#a85f3b" stroke="#5d392d" stroke-width="3"/>
  <path d="M300 370 Q328 344 348 363 Q344 388 316 397" fill="#8f5237" stroke="#5d392d" stroke-width="3"/>
  <path d="M221 430 C218 451 215 469 207 483 L224 486 Q241 463 245 438 M292 435 Q294 463 307 482 L323 479 Q319 453 320 425" fill="#a86a43" stroke="#5d392d" stroke-width="3"/>
  <path d="M204 481 Q215 475 227 484 L226 490 L202 490Z M304 480 Q316 474 325 482 L326 489 L302 489Z" fill="#3f2b28"/>
  <path d="M249 390 Q272 376 298 390 L305 419 Q280 438 250 420Z" fill="#d5965e" opacity=".75"/>
  <path d="M259 386 Q271 380 282 386" stroke="#683d30" stroke-width="4" fill="none"/>
  <circle cx="257" cy="397" r="4" fill="#241c1b"/><circle cx="290" cy="397" r="4" fill="#241c1b"/>
  <path d="M269 410 Q275 415 282 410" fill="none" stroke="#4c2b26" stroke-width="3"/>
  <!-- collar -->
  <path d="M228 423 Q273 443 315 420" fill="none" stroke="#3c7891" stroke-width="9"/>
  <circle cx="273" cy="435" r="7" fill="#f4cf4c" stroke="#9c7025" stroke-width="2"/>
  <!-- sparkle field -->
  <g fill="#fffce0" stroke="#fff" filter="url(#glow)">
    <path d="M365 319 l5 17 17 5-17 5-5 18-5-18-17-5 17-5z"/>
    <path d="M397 373 l4 13 13 4-13 4-4 14-4-14-13-4 13-4z"/>
    <path d="M339 447 l4 14 14 4-14 4-4 14-4-14-14-4 14-4z"/>
    <path d="M424 421 l3 10 10 3-10 3-3 11-3-11-10-3 10-3z"/>
    <path d="M374 279 l3 10 10 3-10 3-3 11-3-11-10-3 10-3z"/>
    <path d="M169 332 l3 10 10 3-10 3-3 11-3-11-10-3 10-3z"/>
  </g>
  <g fill="none" stroke="#fffde8" stroke-width="2" opacity=".9">
    <path d="M408 337v28M394 351h28M408 337l14 14M408 337l-14 14"/>
    <path d="M353 295v20M343 305h20M353 295l10 10M353 295l-10 10"/>
  </g>
  <path d="M0 482 Q95 462 180 480 T350 475 T512 480 V512 H0Z" fill="#244b34"/>
  </svg>`;
  stage.appendChild(svg);
}