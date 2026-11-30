async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.position = "relative";

  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img" aria-label="A white egret beside a towering green dinosaur sculpture in a leafy grove">
    <defs>
      <linearGradient id="sky" x2="0" y2="1">
        <stop stop-color="#a9c5bc"/>
        <stop offset=".55" stop-color="#d3d8c4"/>
        <stop offset="1" stop-color="#e1d9bf"/>
      </linearGradient>
      <linearGradient id="grass" x2="0" y2="1">
        <stop stop-color="#81906a"/>
        <stop offset=".28" stop-color="#687653"/>
        <stop offset="1" stop-color="#3e503c"/>
      </linearGradient>
      <linearGradient id="trunk" x2="1" y2=".2">
        <stop stop-color="#344338"/>
        <stop offset=".5" stop-color="#655b43"/>
        <stop offset="1" stop-color="#897552"/>
      </linearGradient>
      <linearGradient id="dinoSkin" x1=".15" y1=".1" x2=".9" y2=".9">
        <stop stop-color="#8b9c53"/>
        <stop offset=".32" stop-color="#536d3d"/>
        <stop offset=".72" stop-color="#354e35"/>
        <stop offset="1" stop-color="#263d31"/>
      </linearGradient>
      <linearGradient id="dinoLight" x2="1" y2=".8">
        <stop stop-color="#a0a15d"/>
        <stop offset=".55" stop-color="#6d8047"/>
        <stop offset="1" stop-color="#40583a"/>
      </linearGradient>
      <linearGradient id="feather" x2=".85" y2="1">
        <stop stop-color="#fff"/>
        <stop offset=".7" stop-color="#eef0e9"/>
        <stop offset="1" stop-color="#cfd5cc"/>
      </linearGradient>
      <linearGradient id="neck" x2=".85" y2=".1">
        <stop stop-color="#e3e6de"/>
        <stop offset=".4" stop-color="#fff"/>
        <stop offset="1" stop-color="#f8f8f2"/>
      </linearGradient>
      <radialGradient id="canopy">
        <stop stop-color="#667a51"/>
        <stop offset=".72" stop-color="#536b4b"/>
        <stop offset="1" stop-color="#405b44"/>
      </radialGradient>
      <pattern id="scales" width="16" height="13" patternUnits="userSpaceOnUse">
        <path d="M1 5 Q4 1 8 5 Q12 1 15 5 M-3 12 Q1 8 5 12 Q9 8 13 12 Q17 8 20 12" fill="none" stroke="#263d30" stroke-width="1" opacity=".4"/>
        <circle cx="4" cy="4" r="1" fill="#c0b96e" opacity=".25"/>
        <circle cx="12" cy="10" r=".8" fill="#c0b96e" opacity=".22"/>
      </pattern>
      <pattern id="featherLines" width="18" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(-10)">
        <path d="M3 22 Q8 9 15 0 M7 21 Q10 11 15 5" fill="none" stroke="#c8cec7" stroke-width=".7" opacity=".62"/>
      </pattern>
      <filter id="softShadow" x="-30%" y="-30%" width="170%" height="180%">
        <feGaussianBlur stdDeviation="5"/>
      </filter>
      <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="1.4"/>
      </filter>
      <filter id="grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="2" seed="12"/>
        <feColorMatrix values="0 0 0 0 .45  0 0 0 0 .45  0 0 0 0 .4  0 0 0 .08 0"/>
      </filter>
      <clipPath id="frame"><rect width="512" height="512"/></clipPath>
    </defs>
    <g clip-path="url(#frame)">
      <rect width="512" height="512" fill="url(#sky)"/>
      <path d="M0 215 Q70 179 139 213 Q214 181 285 213 Q370 174 512 215 L512 386 0 386Z" fill="#8c9877" opacity=".26"/>
      <path d="M0 283 Q81 255 153 279 Q246 248 329 278 Q425 245 512 277 L512 405 0 405Z" fill="#7c896d" opacity=".31"/>

      <!-- distant trunks and foliage -->
      <g opacity=".42" fill="url(#trunk)">
        <path d="M54 0h18l-6 231-15 18z"/>
        <path d="M130 0h13l10 214-12 18z"/>
        <path d="M404 0h17l-13 226-17 17z"/>
        <path d="M470 0h12l-3 208-15 20z"/>
      </g>
      <g opacity=".78">
        <ellipse cx="28" cy="38" rx="92" ry="72" fill="url(#canopy)"/>
        <ellipse cx="105" cy="31" rx="86" ry="62" fill="#56714d"/>
        <ellipse cx="214" cy="3" rx="89" ry="63" fill="#64794e"/>
        <ellipse cx="450" cy="35" rx="106" ry="81" fill="url(#canopy)"/>
        <ellipse cx="356" cy="8" rx="76" ry="55" fill="#60784d"/>
      </g>
      <g fill="#87915a" opacity=".28">
        <ellipse cx="47" cy="67" rx="38" ry="16"/><ellipse cx="134" cy="25" rx="35" ry="13"/>
        <ellipse cx="224" cy="39" rx="43" ry="15"/><ellipse cx="433" cy="75" rx="40" ry="16"/>
        <ellipse cx="489" cy="25" rx="36" ry="13"/>
      </g>
      <!-- prominent grove trees -->
      <g>
        <path d="M20 0 Q37 68 29 163 Q25 214 8 294 L48 294 Q45 213 49 164 Q56 61 43 0Z" fill="url(#trunk)"/>
        <path d="M31 128 Q64 99 76 73 M35 166 Q8 132 -1 111 M39 90 Q54 55 58 29" fill="none" stroke="#6d684b" stroke-width="8" stroke-linecap="round"/>
        <path d="M452 0 Q444 85 454 161 Q463 220 443 300 L480 300 Q472 220 477 156 Q484 76 475 0Z" fill="url(#trunk)"/>
        <path d="M458 122 Q423 88 418 55 M466 170 Q493 133 509 122 M461 92 Q445 56 444 27" fill="none" stroke="#5a5b42" stroke-width="8" stroke-linecap="round"/>
      </g>
      <g fill="#536c48" opacity=".88">
        <ellipse cx="27" cy="29" rx="62" ry="51"/><ellipse cx="82" cy="49" rx="57" ry="44"/>
        <ellipse cx="468" cy="30" rx="68" ry="59"/><ellipse cx="416" cy="56" rx="55" ry="42"/>
      </g>
      <g fill="#91a06a" opacity=".38">
        <ellipse cx="25" cy="14" rx="25" ry="11"/><ellipse cx="76" cy="32" rx="22" ry="9"/>
        <ellipse cx="463" cy="19" rx="32" ry="11"/><ellipse cx="420" cy="47" rx="24" ry="10"/>
      </g>

      <!-- soft distance haze -->
      <path d="M0 258 Q142 237 264 260 Q381 236 512 258 L512 320 Q365 299 244 319 Q114 299 0 322Z" fill="#d4d5bb" opacity=".22" filter="url(#soft)"/>

      <!-- dinosaur sculpture shadow -->
      <ellipse cx="265" cy="389" rx="153" ry="19" fill="#24352f" opacity=".34" filter="url(#softShadow)"/>
      <!-- dinosaur body, tail, legs and raised head -->
      <g stroke="#2c4332" stroke-linejoin="round">
        <!-- long tail -->
        <path d="M206 247 C169 235 142 230 117 240 C91 250 69 263 39 261 C69 277 96 280 127 273 C160 266 182 270 211 283Z"
              fill="url(#dinoSkin)" stroke-width="3"/>
        <path d="M198 251 Q143 245 91 265 Q143 259 197 270Z" fill="#a09b5a" opacity=".55" stroke="none"/>
        <!-- rear leg -->
        <path d="M212 279 Q190 313 190 349 L177 382 Q176 393 187 395 L235 395 Q244 391 235 384 L224 375 L246 326 L259 287Z"
              fill="url(#dinoSkin)" stroke-width="3"/>
        <!-- front leg -->
        <path d="M296 280 Q320 307 316 345 L327 379 Q323 388 332 393 L378 393 Q386 389 376 383 L354 372 L353 339 Q361 305 345 278Z"
              fill="url(#dinoSkin)" stroke-width="3"/>
        <!-- broad torso -->
        <path d="M174 204 Q191 183 229 185 Q258 166 294 184 Q330 188 350 217 Q365 240 350 277 Q334 305 288 309 Q243 318 203 294 Q177 280 169 247 Q165 224 174 204Z"
              fill="url(#dinoSkin)" stroke-width="3.5"/>
        <!-- chest and belly -->
        <path d="M260 225 Q299 216 338 235 Q348 255 334 278 Q314 294 283 292 Q270 267 260 225Z"
              fill="url(#dinoLight)" opacity=".84" stroke="#40543a" stroke-width="1.5"/>
        <!-- upright neck -->
        <path d="M276 208 Q286 177 289 152 Q287 130 298 112 L323 109 Q331 128 319 147 Q310 166 315 196 L324 218Z"
              fill="url(#dinoSkin)" stroke-width="3"/>
        <!-- head and jaw -->
        <path d="M295 115 Q287 99 297 82 Q310 66 336 72 Q354 76 360 91 L352 104 Q341 111 328 108 L318 119Z"
              fill="url(#dinoLight)" stroke-width="3"/>
        <path d="M321 105 Q344 100 359 91 L365 99 Q354 113 335 116 L315 117Z"
              fill="#52663b" stroke-width="2"/>
        <!-- small arms -->
        <path d="M283 217 Q266 224 265 241 L273 248 Q282 237 294 239 L300 230Z" fill="url(#dinoLight)" stroke-width="2"/>
        <path d="M307 217 Q324 222 327 237 L320 243 Q313 235 302 238 L298 230Z" fill="url(#dinoLight)" stroke-width="2"/>
        <!-- sculpted dorsal ridges -->
        <path d="M188 201 Q196 191 204 190 L209 181 L218 189 L229 177 L238 188 L251 178 L260 188 L273 181 L282 192"
              fill="none" stroke="#9ca05e" stroke-width="5" stroke-linecap="round" opacity=".9"/>
      </g>
      <!-- scale texture over dinosaur forms -->
      <g fill="url(#scales)" opacity=".78">
        <path d="M40 240 Q119 218 201 245 L204 278 Q123 294 45 273Z"/>
        <path d="M173 190 Q250 157 332 190 Q368 226 352 277 Q330 311 246 306 Q177 291 168 244Z"/>
        <path d="M281 105 Q285 68 339 67 Q374 78 363 112 L317 125Z"/>
        <path d="M287 176 Q281 131 297 106 L328 109 Q310 161 326 208Z"/>
        <path d="M190 279 L253 285 L237 396 L177 399Z"/>
        <path d="M292 275 L354 280 L382 396 L322 398Z"/>
      </g>
      <!-- dinosaur facial details -->
      <ellipse cx="344" cy="88" rx="3.2" ry="3.8" fill="#1c2c26"/>
      <circle cx="345" cy="87" r="1" fill="#d3c27c"/>
      <path d="M348 102 Q358 100 363 96" fill="none" stroke="#27392e" stroke-width="1.5"/>
      <path d="M337 110 l3 5 M345 106 l3 5 M354 101 l3 4" stroke="#d3c47a" stroke-width="1.3" stroke-linecap="round"/>
      <g fill="#c6bd76" opacity=".6">
        <circle cx="292" cy="196" r="2"/><circle cx="308" cy="185" r="1.7"/><circle cx="325" cy="202" r="1.8"/>
        <circle cx="218" cy="218" r="1.8"/><circle cx="237" cy="205" r="1.4"/><circle cx="263" cy="202" r="1.5"/>
        <circle cx="306" cy="259" r="1.7"/><circle cx="326" cy="273" r="1.5"/>
      </g>

      <!-- ground -->
      <path d="M0 347 Q88 335 168 352 Q269 332 350 348 Q440 330 512 347 L512 512 0 512Z" fill="url(#grass)"/>
      <path d="M0 359 Q112 349 186 367 Q304 346 512 365 L512 410 Q380 390 258 406 Q108 390 0 408Z" fill="#9b9a69" opacity=".2"/>
      <g stroke="#c0b782" stroke-width="1" opacity=".47">
        <path d="M24 438l-5-14 M30 441l7-17 M76 424l-2-12 M107 455l-6-17 M138 430l5-13 M177 444l-4-12 M401 436l-3-15 M449 449l7-19 M486 423l-4-13"/>
      </g>
      <g fill="#d5c58c" opacity=".64">
        <ellipse cx="84" cy="392" rx="2" ry="1"/><ellipse cx="152" cy="420" rx="2" ry="1"/>
        <ellipse cx="393" cy="402" rx="2.5" ry="1"/><ellipse cx="463" cy="389" rx="2" ry="1"/>
      </g>

      <!-- broad broken sunlight patches -->
      <g fill="#e4d69c" opacity=".17">
        <path d="M34 348 Q75 327 111 350 L97 379 Q62 376 34 388Z"/>
        <path d="M157 352 Q194 335 222 352 L211 378 Q180 377 151 389Z"/>
        <path d="M375 351 Q416 333 452 350 L442 380 Q410 375 377 387Z"/>
      </g>

      <!-- bird cast shadow -->
      <ellipse cx="376" cy="448" rx="54" ry="9" fill="#202f29" opacity=".4" filter="url(#softShadow)"/>
      <!-- egret legs -->
      <g fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M371 375 Q369 405 365 435 L360 458" stroke="#b77d3d" stroke-width="4"/>
        <path d="M398 374 Q399 404 395 428 L400 457" stroke="#c28a43" stroke-width="4"/>
        <path d="M359 458 Q351 462 345 460 M360 458 Q365 464 369 464 M399 457 Q392 461 386 460 M400 457 Q405 462 410 462"
              stroke="#b77d3d" stroke-width="2.5"/>
        <path d="M369 393 Q375 398 380 396 M398 399 Q391 404 389 402" stroke="#a56c37" stroke-width="1.3"/>
      </g>
      <!-- bird body -->
      <path d="M331 313 Q344 292 375 294 Q407 295 422 320 Q433 344 415 368 Q399 387 365 382 Q337 379 323 354 Q315 333 331 313Z"
            fill="url(#feather)" stroke="#d5d9d1" stroke-width="1.2"/>
      <!-- wing -->
      <path d="M339 319 Q357 299 385 305 Q407 311 414 332 Q403 352 385 363 Q359 365 334 349 Q326 336 339 319Z"
            fill="#f8f9f5" stroke="#d5d9d1" stroke-width="1"/>
      <path d="M337 316 Q366 301 405 328 Q397 350 377 361 Q353 357 334 344Z" fill="url(#featherLines)" opacity=".8"/>
      <!-- layered wing feathers -->
      <g fill="none" stroke-linecap="round">
        <path d="M340 331 Q360 343 391 350" stroke="#d0d5ce" stroke-width="1.1"/>
        <path d="M341 336 Q363 350 388 355" stroke="#e0e3dc" stroke-width="1.5"/>
        <path d="M345 323 Q368 337 400 342" stroke="#d5dad3" stroke-width="1"/>
        <path d="M350 316 Q371 328 405 334" stroke="#e2e5df" stroke-width="1"/>
        <path d="M355 311 Q377 322 407 327" stroke="#d0d5ce" stroke-width=".9"/>
        <path d="M350 346 Q369 360 384 361 M357 350 Q372 363 380 364 M365 353 Q376 365 384 364"
              stroke="#c7cec6" stroke-width=".9"/>
      </g>
      <!-- graceful S-curved neck -->
      <path d="M352 321
               C358 306 371 292 379 274
               C389 253 382 234 366 222
               C348 208 341 192 350 175
               C357 160 372 151 378 136
               C383 124 380 113 376 104
               L392 102
               C400 118 400 134 393 148
               C385 167 365 178 365 191
               C364 203 378 213 390 224
               C408 243 406 267 394 287
               C385 302 374 315 372 327Z"
            fill="url(#neck)" stroke="#d9ddd6" stroke-width="1.3"/>
      <path d="M356 310 Q377 286 387 262 Q394 241 378 225 M353 188 Q362 168 379 158"
            fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>
      <!-- head -->
      <path d="M369 104 Q375 91 389 91 Q403 93 405 104 Q402 115 388 119 Q376 118 369 111Z"
            fill="#fafbf7" stroke="#d9ddd6" stroke-width="1"/>
      <path d="M398 101 Q421 96 442 100 Q426 106 401 108Z" fill="#d89532" stroke="#a96c28" stroke-width="1"/>
      <path d="M400 103 Q419 101 438 100" fill="none" stroke="#f3bd5a" stroke-width="1"/>
      <circle cx="393" cy="101" r="2.4" fill="#20271f"/>
      <circle cx="393.6" cy="100.3" r=".7" fill="#fff"/>
      <path d="M382 94 Q389 89 396 94" fill="none" stroke="#e4e7df" stroke-width="1.2"/>
      <!-- breast and fine feather accents -->
      <path d="M333 344 Q345 358 362 365 M338 351 Q347 365 359 370 M344 356 Q352 370 363 374"
            fill="none" stroke="#c7cec7" stroke-width="1" opacity=".8"/>
      <path d="M329 326 Q321 335 327 346 M332 319 Q323 324 322 333" fill="none" stroke="#fff" stroke-width="2" opacity=".75"/>

      <!-- scattered foreground leaves and dapple -->
      <g fill="#354d3b" opacity=".84">
        <path d="M41 487q15-18 22-10-7 15-22 10z"/><path d="M75 504q13-21 20-12-5 16-20 12z"/>
        <path d="M446 495q14-19 21-10-6 15-21 10z"/><path d="M482 474q12-17 19-9-4 13-19 9z"/>
        <path d="M286 492q11-15 17-7-4 12-17 7z"/>
      </g>
      <g fill="#bdad72" opacity=".32">
        <ellipse cx="53" cy="416" rx="11" ry="5" transform="rotate(-24 53 416)"/>
        <ellipse cx="118" cy="468" rx="15" ry="5" transform="rotate(13 118 468)"/>
        <ellipse cx="438" cy="420" rx="13" ry="5" transform="rotate(-16 438 420)"/>
        <ellipse cx="291" cy="435" rx="10" ry="4" transform="rotate(24 291 435)"/>
      </g>

      <!-- subtle photographic texture and edge shading -->
      <rect width="512" height="512" filter="url(#grain)" opacity=".14"/>
      <rect x="1" y="1" width="510" height="510" fill="none" stroke="#26352f" stroke-opacity=".22" stroke-width="2"/>
    </g>
  </svg>`;
}