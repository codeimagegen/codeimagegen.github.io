async function render(stage) {
  stage.innerHTML = "";
  stage.style.margin = "0";
  stage.style.overflow = "hidden";
  stage.style.width = "512px";
  stage.style.height = "512px";

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("xmlns", svgNS);

  svg.innerHTML = `
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#120d31"/>
      <stop offset=".42" stop-color="#442265"/>
      <stop offset=".73" stop-color="#8b4c9c"/>
      <stop offset="1" stop-color="#e19ad2"/>
    </linearGradient>
    <radialGradient id="moonGlow">
      <stop offset="0" stop-color="#fff5ff" stop-opacity=".92"/>
      <stop offset=".25" stop-color="#e5bdfb" stop-opacity=".55"/>
      <stop offset="1" stop-color="#c276d8" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#392047"/>
      <stop offset="1" stop-color="#120e20"/>
    </linearGradient>
    <radialGradient id="mane" cx=".5" cy=".35">
      <stop offset="0" stop-color="#dd9cff"/>
      <stop offset=".38" stop-color="#994bc1"/>
      <stop offset=".72" stop-color="#552268"/>
      <stop offset="1" stop-color="#27132f"/>
    </radialGradient>
    <linearGradient id="fur" x1="0" y1="0" x2=".8" y2="1">
      <stop stop-color="#e7b9ff"/>
      <stop offset=".35" stop-color="#b568dc"/>
      <stop offset=".72" stop-color="#713a97"/>
      <stop offset="1" stop-color="#3c1e55"/>
    </linearGradient>
    <linearGradient id="muzzle" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#f2cdfd"/>
      <stop offset="1" stop-color="#a15fbd"/>
    </linearGradient>
    <linearGradient id="guitar" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#ffd363"/>
      <stop offset=".32" stop-color="#ee813d"/>
      <stop offset=".72" stop-color="#a22941"/>
      <stop offset="1" stop-color="#481130"/>
    </linearGradient>
    <linearGradient id="guitarDark" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#5a1838"/>
      <stop offset=".5" stop-color="#b43b50"/>
      <stop offset="1" stop-color="#341027"/>
    </linearGradient>
    <filter id="blur"><feGaussianBlur stdDeviation="8"/></filter>
    <filter id="soft"><feGaussianBlur stdDeviation="2"/></filter>
    <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="5"/>
      <feOffset dy="7"/>
      <feComponentTransfer><feFuncA type="linear" slope=".55"/></feComponentTransfer>
      <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="furTexture">
      <feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="8" result="n"/>
      <feColorMatrix in="n" type="saturate" values="0" result="g"/>
      <feBlend in="SourceGraphic" in2="g" mode="soft-light"/>
    </filter>
  </defs>

  <rect width="512" height="512" fill="url(#sky)"/>
  <circle cx="270" cy="112" r="130" fill="url(#moonGlow)" filter="url(#blur)"/>
  <circle cx="270" cy="112" r="47" fill="#f9e8ff" opacity=".8"/>
  <circle cx="252" cy="96" r="9" fill="#d6b7e8" opacity=".35"/>
  <circle cx="288" cy="127" r="12" fill="#d6b7e8" opacity=".28"/>
  <circle cx="282" cy="89" r="5" fill="#d6b7e8" opacity=".35"/>

  <g fill="#f8c8ff" opacity=".8">
    <circle cx="53" cy="74" r="1.4"/><circle cx="115" cy="38" r="1.1"/>
    <circle cx="169" cy="81" r="1.6"/><circle cx="366" cy="49" r="1.2"/>
    <circle cx="431" cy="98" r="1.4"/><circle cx="474" cy="51" r="1"/>
    <circle cx="83" cy="137" r="1"/><circle cx="404" cy="159" r="1.4"/>
    <circle cx="20" cy="169" r=".9"/><circle cx="487" cy="190" r=".9"/>
  </g>

  <path d="M0 278 C75 230 117 262 171 247 C246 225 285 273 354 245 C414 221 461 238 512 209 L512 512 L0 512Z" fill="url(#ground)"/>
  <path d="M0 362 C95 330 157 354 234 333 C330 307 402 351 512 317 L512 512 L0 512Z" fill="#1a1429" opacity=".8"/>
  <ellipse cx="253" cy="460" rx="225" ry="39" fill="#090712" opacity=".72" filter="url(#soft)"/>

  <!-- Left lion body -->
  <g filter="url(#shadow)">
    <path d="M37 448 C39 378 51 294 111 277 C165 262 205 301 213 364
             C222 419 211 463 204 482 L53 483 C48 469 42 458 37 448Z"
          fill="url(#fur)" filter="url(#furTexture)"/>
    <path d="M63 477 C64 424 76 390 104 386 C133 385 148 414 151 480Z" fill="#6e378d"/>
    <path d="M144 479 C143 421 154 390 181 394 C205 401 207 438 201 481Z" fill="#54266e"/>
    <ellipse cx="101" cy="482" rx="48" ry="14" fill="#251332"/>
    <ellipse cx="178" cy="482" rx="40" ry="13" fill="#251332"/>

    <!-- mane -->
    <path d="M43 278 C25 222 53 171 105 158 C151 141 202 168 222 214
             C243 263 214 330 181 347 C134 373 72 350 46 312Z"
          fill="url(#mane)" filter="url(#furTexture)"/>
    <path d="M55 239 C26 238 35 193 65 197 C59 166 98 151 112 173
             C130 145 172 160 173 183 C205 169 227 201 207 226"
          fill="#6d358b" opacity=".9"/>
    <!-- ears -->
    <path d="M67 207 C52 177 76 162 98 190Z" fill="#b76ed7"/>
    <path d="M175 190 C197 161 220 187 204 213Z" fill="#b76ed7"/>
    <path d="M72 201 C66 185 78 180 89 194Z" fill="#4d205f"/>
    <path d="M184 196 C198 179 207 191 199 205Z" fill="#4d205f"/>

    <!-- face -->
    <path d="M77 205 C90 179 160 177 185 208 C203 233 194 290 171 314
             C146 340 101 335 77 306 C58 282 61 230 77 205Z"
          fill="url(#fur)" filter="url(#furTexture)"/>
    <path d="M93 268 C100 252 122 252 132 267 C140 251 165 254 173 271
             C181 292 164 315 133 316 C101 315 84 291 93 268Z"
          fill="url(#muzzle)"/>
    <path d="M118 273 Q132 264 147 273 L140 284 Q132 290 124 284Z" fill="#35142f"/>
    <path d="M132 286 Q131 299 117 301 M132 286 Q135 299 150 300" fill="none" stroke="#401635" stroke-width="2.3" stroke-linecap="round"/>
    <path d="M79 246 Q99 229 118 244" fill="none" stroke="#42204e" stroke-width="6" stroke-linecap="round"/>
    <path d="M147 243 Q170 227 184 246" fill="none" stroke="#42204e" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="101" cy="248" rx="10" ry="7" fill="#171123"/>
    <ellipse cx="164" cy="247" rx="10" ry="7" fill="#171123"/>
    <ellipse cx="103" cy="246" rx="3" ry="3.5" fill="#ffe8a1"/>
    <ellipse cx="162" cy="245" rx="3" ry="3.5" fill="#ffe8a1"/>
    <circle cx="104" cy="245" r="1" fill="#fff"/>
    <circle cx="163" cy="244" r="1" fill="#fff"/>
    <path d="M82 278 L105 273 M80 285 L106 280 M179 277 L157 273 M181 285 L158 280"
          stroke="#f6d9ff" stroke-width="1.2" opacity=".75"/>
    <path d="M89 217 Q111 205 121 218 M145 217 Q166 204 178 220"
          stroke="#edb8ff" stroke-width="2" fill="none" opacity=".6"/>
  </g>

  <!-- Right lion body -->
  <g filter="url(#shadow)">
    <path d="M300 483 C301 423 301 326 347 289 C395 251 460 281 480 337
             C494 378 488 437 480 483Z" fill="url(#fur)" filter="url(#furTexture)"/>
    <path d="M333 480 C334 419 347 391 373 389 C397 394 401 431 399 482Z" fill="#603078"/>
    <path d="M414 481 C413 425 429 394 452 398 C475 406 476 440 471 482Z" fill="#55276d"/>
    <ellipse cx="365" cy="482" rx="42" ry="14" fill="#251332"/>
    <ellipse cx="448" cy="482" rx="42" ry="14" fill="#251332"/>

    <!-- large mane right -->
    <path d="M303 258 C294 202 325 161 374 150 C425 135 470 163 484 213
             C500 270 475 327 432 345 C380 365 325 331 307 291Z"
          fill="url(#mane)" filter="url(#furTexture)"/>
    <path d="M309 220 C287 197 312 171 337 185 C338 151 383 143 396 171
             C421 145 460 165 455 191 C486 180 502 216 477 235"
          fill="#6c3488"/>
    <path d="M326 198 C312 170 336 157 355 185Z" fill="#bd72dd"/>
    <path d="M428 184 C450 158 472 181 458 207Z" fill="#bd72dd"/>
    <path d="M331 192 C327 179 337 176 346 187Z" fill="#4a205b"/>
    <path d="M438 190 C450 177 458 187 452 200Z" fill="#4a205b"/>

    <!-- face -->
    <path d="M337 197 C360 174 420 174 447 204 C466 230 459 287 438 309
             C410 339 364 336 337 309 C315 284 317 222 337 197Z"
          fill="url(#fur)" filter="url(#furTexture)"/>
    <path d="M349 267 C357 250 379 250 391 266 C401 250 424 253 432 270
             C440 292 422 316 391 317 C360 317 340 291 349 267Z"
          fill="url(#muzzle)"/>
    <path d="M377 272 Q390 263 405 272 L398 284 Q390 290 383 284Z" fill="#35142f"/>
    <path d="M390 286 Q390 300 375 302 M390 286 Q392 300 407 301" fill="none" stroke="#401635" stroke-width="2.3" stroke-linecap="round"/>
    <path d="M333 241 Q351 225 373 242" fill="none" stroke="#42204e" stroke-width="6" stroke-linecap="round"/>
    <path d="M405 242 Q428 225 445 243" fill="none" stroke="#42204e" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="355" cy="246" rx="10" ry="7" fill="#171123"/>
    <ellipse cx="425" cy="246" rx="10" ry="7" fill="#171123"/>
    <ellipse cx="357" cy="244" rx="3" ry="3.5" fill="#ffe8a1"/>
    <ellipse cx="423" cy="244" rx="3" ry="3.5" fill="#ffe8a1"/>
    <circle cx="358" cy="243" r="1" fill="#fff"/>
    <circle cx="424" cy="243" r="1" fill="#fff"/>
    <path d="M339 276 L363 272 M338 284 L364 280 M441 276 L418 272 M443 284 L417 280"
          stroke="#f6d9ff" stroke-width="1.2" opacity=".75"/>
  </g>

  <!-- Guitar 1 -->
  <g transform="translate(204 245) rotate(-10)" filter="url(#shadow)">
    <path d="M45 25 L57 26 L65 158 L46 160Z" fill="#4d2535"/>
    <path d="M46 29 L51 158 M51 28 L57 157" stroke="#f5c46a" stroke-width=".8"/>
    <path d="M40 20 L63 20 L65 34 L39 34Z" fill="#3c1830"/>
    <circle cx="44" cy="23" r="2" fill="#d9b7a7"/><circle cx="59" cy="23" r="2" fill="#d9b7a7"/>
    <path d="M44 151 C20 136 13 160 20 179 C26 195 43 202 55 194
             C65 206 87 200 91 181 C95 160 79 142 62 152
             C59 147 50 146 44 151Z" fill="url(#guitar)" stroke="#f0a962" stroke-width="2"/>
    <circle cx="55" cy="172" r="13" fill="#35142b" stroke="#ffc973" stroke-width="3"/>
    <circle cx="55" cy="172" r="8" fill="#150e20"/>
    <path d="M49 156 L49 191 M52 156 L52 191 M55 156 L55 191 M58 156 L58 191 M61 156 L61 191"
          stroke="#ffe8ad" stroke-width=".65" opacity=".92"/>
    <path d="M37 183 Q55 193 76 182" fill="none" stroke="#ffce76" stroke-width="1.5"/>
  </g>

  <!-- Guitar 2 -->
  <g transform="translate(255 264) rotate(10)" filter="url(#shadow)">
    <path d="M45 7 L57 8 L63 137 L46 138Z" fill="#50223b"/>
    <path d="M47 10 L51 138 M51 9 L55 137 M55 9 L59 137" stroke="#f7d588" stroke-width=".7"/>
    <path d="M42 2 L63 3 L64 16 L41 16Z" fill="#321126"/>
    <circle cx="45" cy="5" r="2" fill="#e6c8bb"/><circle cx="60" cy="6" r="2" fill="#e6c8bb"/>
    <path d="M43 130 C20 117 10 141 18 160 C24 177 40 183 53 177
             C64 189 86 181 89 163 C94 143 77 125 61 132
             C58 126 49 125 43 130Z" fill="url(#guitarDark)" stroke="#eb8c63" stroke-width="2"/>
    <ellipse cx="54" cy="151" rx="13" ry="12" fill="#24101f" stroke="#ecb35b" stroke-width="3"/>
    <circle cx="54" cy="151" r="7" fill="#110b17"/>
    <path d="M48 136 L48 170 M51 136 L51 170 M54 136 L54 170 M57 136 L57 170 M60 136 L60 170"
          stroke="#ffe7ae" stroke-width=".65"/>
    <path d="M34 164 Q53 176 75 164" fill="none" stroke="#ec9b65" stroke-width="1.5"/>
  </g>

  <path d="M0 486 C74 472 103 494 175 481 C263 465 350 492 430 478 C464 472 490 475 512 481 L512 512 L0 512Z"
        fill="#0d0918" opacity=".72"/>
  `;

  stage.appendChild(svg);
}