async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";

  const birds = [
    [267, 303, 0.78, -3],
    [319, 320, 0.74, 2],
    [369, 298, 0.82, -1],
    [421, 316, 0.76, 3],
    [474, 301, 0.81, 0]
  ].map(([x, y, s, tilt], i) => `
    <g transform="translate(${x} ${y}) scale(${s}) rotate(${tilt})">
      <ellipse cx="3" cy="103" rx="18" ry="3" fill="#555c46" opacity=".15"/>
      <path d="M-7 16 C-8 39 -12 64 -10 101" fill="none" stroke="#b95f6e" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M9 15 C10 38 7 49 13 57 L12 101" fill="none" stroke="#c66c78" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M-10 101 l-4 2 M12 101 l-4 2" fill="none" stroke="#665b4b" stroke-width="1.8" stroke-linecap="round"/>
      <ellipse cx="0" cy="0" rx="24" ry="15" fill="url(#feather${i})"/>
      <path d="M-20 -2 C-12 -15 6 -16 18 -6 C11 -7 2 -4 -4 4 C-10 10 -16 9 -21 5Z" fill="#f8a0a8" opacity=".84"/>
      <path d="M-17 4 C-7 13 8 12 18 3 C13 15 -2 19 -15 11Z" fill="#d76f7e" opacity=".62"/>
      <path d="M-12 -5 C-27 -13 -27 -25 -18 -35 C-12 -42 -14 -49 -21 -53
               C-25 -56 -23 -61 -18 -60 C-4 -57 -2 -47 -8 -39
               C-16 -28 -17 -20 -6 -13 C-2 -10 -2 -7 0 -5Z"
            fill="#ee8897"/>
      <path d="M-19 -54 C-15 -59 -7 -58 -4 -53 C-1 -49 -3 -44 -8 -42
               C-13 -40 -19 -43 -21 -47Z" fill="#f29aa4"/>
      <path d="M-21 -50 C-27 -51 -33 -49 -36 -46 C-33 -44 -28 -43 -22 -44
               C-18 -45 -17 -48 -21 -50Z" fill="#303139"/>
      <path d="M-36 -46 C-34 -44 -29 -43 -25 -44" fill="none" stroke="#17191e" stroke-width="1.2"/>
      <circle cx="-11" cy="-51" r="1.35" fill="#242126"/>
      <path d="M-13 -54 C-9 -55 -6 -53 -5 -51" fill="none" stroke="#ffd0cc" stroke-width="1.2" opacity=".8"/>
      <path d="M-19 1 C-8 -7 5 -8 15 -3" fill="none" stroke="#ffd0cc" stroke-width="1" opacity=".5"/>
    </g>
  `).join("");

  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img" aria-label="A pig beside five flamingos">
    <defs>
      <linearGradient id="sky" x2="0" y2="1">
        <stop stop-color="#b9d7d4"/>
        <stop offset=".58" stop-color="#e6e1cc"/>
        <stop offset="1" stop-color="#d4d0b5"/>
      </linearGradient>
      <linearGradient id="water" x2="0" y2="1">
        <stop stop-color="#8faea4"/>
        <stop offset=".48" stop-color="#b5c1aa"/>
        <stop offset="1" stop-color="#778f83"/>
      </linearGradient>
      <linearGradient id="pigSkin" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#f4b4a5"/>
        <stop offset=".48" stop-color="#df8f82"/>
        <stop offset="1" stop-color="#bd6f69"/>
      </linearGradient>
      <linearGradient id="snout" x2=".8" y2="1">
        <stop stop-color="#f8c0b1"/>
        <stop offset="1" stop-color="#d88279"/>
      </linearGradient>
      <linearGradient id="feather0" x2=".8" y2="1">
        <stop stop-color="#ffb3b2"/><stop offset=".52" stop-color="#ea8995"/><stop offset="1" stop-color="#c96376"/>
      </linearGradient>
      <linearGradient id="feather1" x2=".8" y2="1">
        <stop stop-color="#ffc0b8"/><stop offset=".55" stop-color="#e88b98"/><stop offset="1" stop-color="#bd6375"/>
      </linearGradient>
      <linearGradient id="feather2" x2=".8" y2="1">
        <stop stop-color="#ffc0b4"/><stop offset=".5" stop-color="#e98191"/><stop offset="1" stop-color="#c15e72"/>
      </linearGradient>
      <linearGradient id="feather3" x2=".8" y2="1">
        <stop stop-color="#ffb5b3"/><stop offset=".5" stop-color="#e88392"/><stop offset="1" stop-color="#bb5e70"/>
      </linearGradient>
      <linearGradient id="feather4" x2=".8" y2="1">
        <stop stop-color="#ffc2b7"/><stop offset=".55" stop-color="#e98897"/><stop offset="1" stop-color="#bd6375"/>
      </linearGradient>
      <filter id="softShadow" x="-30%" y="-40%" width="160%" height="200%">
        <feGaussianBlur stdDeviation="4"/>
      </filter>
      <filter id="haze">
        <feGaussianBlur stdDeviation="1.8"/>
      </filter>
    </defs>

    <rect width="512" height="512" fill="url(#sky)"/>
    <circle cx="414" cy="91" r="37" fill="#fff3d5" opacity=".36"/>
    <path d="M0 219 C73 199 126 213 193 201 C270 187 359 205 512 183 L512 283 L0 283Z" fill="#9aaf9d" opacity=".48"/>
    <path d="M0 246 C85 226 151 244 231 226 C319 207 411 233 512 211 L512 291 L0 291Z" fill="#809a8b" opacity=".42"/>
    <g opacity=".32" filter="url(#haze)" fill="#627d70">
      <path d="M30 264 Q33 229 28 202 Q42 235 37 264Z"/>
      <path d="M43 263 Q50 231 64 216 Q55 240 51 265Z"/>
      <path d="M222 263 Q217 228 224 207 Q232 237 229 266Z"/>
      <path d="M236 261 Q248 231 263 224 Q248 246 246 266Z"/>
      <path d="M491 263 Q484 225 491 202 Q501 239 497 265Z"/>
    </g>

    <rect y="270" width="512" height="242" fill="url(#water)"/>
    <path d="M0 279 C99 268 172 285 250 275 C337 263 419 279 512 267 L512 297 C406 309 330 291 244 303 C157 315 81 296 0 309Z" fill="#c6c6a7" opacity=".55"/>
    <path d="M0 306 C90 294 157 315 246 301 C338 286 413 310 512 294 L512 512 L0 512Z" fill="#9eae98" opacity=".28"/>

    ${birds}

    <g opacity=".20">
      <path d="M264 421 Q267 390 267 357 Q275 393 272 424Z" fill="#d9808c"/>
      <path d="M316 425 Q320 392 319 365 Q327 399 324 427Z" fill="#d9808c"/>
      <path d="M366 422 Q370 384 369 352 Q378 390 375 424Z" fill="#d9808c"/>
      <path d="M419 426 Q421 392 421 370 Q430 401 426 429Z" fill="#d9808c"/>
      <path d="M472 423 Q474 387 474 356 Q482 394 479 425Z" fill="#d9808c"/>
    </g>

    <g opacity=".52" fill="none" stroke-linecap="round">
      <path d="M15 365 q32 -5 58 0 M230 388 q25 -4 47 0 M359 448 q27 -4 53 0 M434 372 q22 -3 42 1" stroke="#e0d9b6" stroke-width="2"/>
      <path d="M38 410 q18 -3 37 0 M287 456 q22 -4 43 0 M384 339 q20 -3 31 0 M473 458 q15 -3 28 0" stroke="#718e80" stroke-width="2"/>
    </g>

    <ellipse cx="116" cy="432" rx="76" ry="12" fill="#46594d" opacity=".25" filter="url(#softShadow)"/>
    <g>
      <path d="M76 365 C67 348 69 334 77 324 C84 337 88 344 93 351Z" fill="#d8867d" stroke="#b96864" stroke-width="2"/>
      <path d="M81 348 C78 338 78 331 79 328 C85 336 87 341 88 346Z" fill="#b96365" opacity=".65"/>
      <path d="M132 355 C141 337 155 331 166 340 C174 346 170 360 164 370Z" fill="#df9185" stroke="#b96864" stroke-width="2"/>
      <path d="M146 348 C152 340 159 339 164 342 C158 348 154 352 150 359Z" fill="#b96365" opacity=".55"/>

      <path d="M49 374 C47 351 63 340 87 341 C103 329 134 335 150 350
               C165 363 161 394 149 410 C134 429 89 430 66 414
               C52 405 46 391 49 374Z" fill="url(#pigSkin)" stroke="#a95f5b" stroke-width="2"/>
      <path d="M70 355 C89 342 119 343 139 355 C123 351 101 354 88 367 C77 378 75 395 80 407 C61 397 57 370 70 355Z" fill="#ffd0bf" opacity=".34"/>
      <path d="M57 390 C75 400 94 400 108 394 C124 387 141 390 155 383 C152 404 133 420 106 420 C81 420 62 409 57 390Z" fill="#b96863" opacity=".28"/>

      <path d="M131 349 C141 337 151 329 163 331 C177 333 187 347 186 361
               C185 377 174 390 157 392 C144 392 132 382 128 369Z" fill="url(#pigSkin)" stroke="#a95f5b" stroke-width="2"/>
      <path d="M151 338 C157 332 167 334 172 342 C163 340 157 345 153 351Z" fill="#ffd2c1" opacity=".55"/>
      <ellipse cx="180" cy="359" rx="17" ry="13" fill="url(#snout)" stroke="#ae655f" stroke-width="1.7"/>
      <ellipse cx="184" cy="357" rx="2.4" ry="4.2" fill="#754646"/>
      <ellipse cx="174" cy="357" rx="2.1" ry="3.8" fill="#754646"/>
      <path d="M168 367 Q179 373 190 366" fill="none" stroke="#bd7069" stroke-width="1.3" opacity=".65"/>

      <path d="M157 349 C160 345 165 345 168 348" fill="none" stroke="#8b4f4d" stroke-width="1.7" stroke-linecap="round"/>
      <ellipse cx="163" cy="351" rx="2.2" ry="2.5" fill="#29272a"/>
      <circle cx="163.7" cy="350.2" r=".7" fill="#fff1dc"/>
      <path d="M146 344 C150 341 155 341 158 343" fill="none" stroke="#f8c6b5" stroke-width="1.5" opacity=".75"/>

      <path d="M57 405 C55 419 57 429 67 430 L76 430 C80 427 78 420 76 414Z" fill="#c4746c" stroke="#a45a56" stroke-width="1.5"/>
      <path d="M104 414 C102 424 103 433 112 434 L122 434 C126 431 124 423 122 415Z" fill="#c4746c" stroke="#a45a56" stroke-width="1.5"/>
      <path d="M66 428 L77 428 M111 432 L123 432" stroke="#734947" stroke-width="2" stroke-linecap="round"/>
      <path d="M58 413 C64 418 70 419 77 417 M104 421 C110 425 117 425 124 422" fill="none" stroke="#f4b3a1" stroke-width="1.2" opacity=".65"/>

      <path d="M51 372 C42 369 39 375 43 381 C46 386 51 384 53 379" fill="none" stroke="#bd7169" stroke-width="2.3" stroke-linecap="round"/>
      <path d="M51 373 C47 371 45 374 47 377" fill="none" stroke="#f1b2a0" stroke-width="1.2"/>
      <path d="M89 346 C106 339 127 344 139 353" fill="none" stroke="#ffd4c3" stroke-width="1.5" opacity=".55"/>
    </g>

    <g opacity=".33" fill="none" stroke="#526f61" stroke-linecap="round">
      <path d="M18 471 Q25 439 21 421 M21 448 Q34 438 38 426 M204 466 Q212 435 210 415 M213 449 Q228 438 231 424"/>
      <path d="M245 483 Q251 450 247 433 M249 461 Q261 449 265 435 M489 477 Q484 444 489 425 M489 451 Q500 440 503 429"/>
    </g>
  </svg>`;
}