async function render(stage) {
  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    <defs>
      <linearGradient id="bg" x2="0" y2="1">
        <stop stop-color="#170d29"/>
        <stop offset=".5" stop-color="#392052"/>
        <stop offset="1" stop-color="#100b1d"/>
      </linearGradient>
      <radialGradient id="halo">
        <stop stop-color="#bc83e2" stop-opacity=".28"/>
        <stop offset="1" stop-color="#7c3da3" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="mane" cx=".45" cy=".35">
        <stop stop-color="#c28ad5"/>
        <stop offset=".42" stop-color="#78418d"/>
        <stop offset=".8" stop-color="#44234f"/>
        <stop offset="1" stop-color="#24132d"/>
      </radialGradient>
      <linearGradient id="fur" x2=".8" y2="1">
        <stop stop-color="#d19be0"/>
        <stop offset=".45" stop-color="#9860ad"/>
        <stop offset="1" stop-color="#4c285e"/>
      </linearGradient>
      <linearGradient id="muzzle" x2="0" y2="1">
        <stop stop-color="#dcb0d8"/>
        <stop offset="1" stop-color="#8f5898"/>
      </linearGradient>
      <linearGradient id="wood" x2=".8" y2="1">
        <stop stop-color="#f2be6d"/>
        <stop offset=".45" stop-color="#ae5b2e"/>
        <stop offset=".75" stop-color="#71301f"/>
        <stop offset="1" stop-color="#35141a"/>
      </linearGradient>
      <linearGradient id="woodLight" x2="0" y2="1">
        <stop stop-color="#ffd28a"/>
        <stop offset=".5" stop-color="#cf7137"/>
        <stop offset="1" stop-color="#6e2d26"/>
      </linearGradient>
      <linearGradient id="neck" x2="1">
        <stop stop-color="#6e3525"/>
        <stop offset=".5" stop-color="#c17843"/>
        <stop offset="1" stop-color="#3b1a1d"/>
      </linearGradient>
      <filter id="shadow">
        <feGaussianBlur stdDeviation="6"/>
      </filter>
      <filter id="soft">
        <feGaussianBlur stdDeviation="1.4"/>
      </filter>
      <filter id="grain">
        <feTurbulence baseFrequency=".72" numOctaves="3" seed="8" result="n"/>
        <feColorMatrix in="n" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 .12 0"/>
        <feBlend in="SourceGraphic" mode="soft-light"/>
      </filter>
      <pattern id="strings" width="5" height="5" patternUnits="userSpaceOnUse">
        <path d="M1 0v5M3 0v5" stroke="#f7e3b4" stroke-width=".45" opacity=".8"/>
      </pattern>
    </defs>

    <rect width="512" height="512" fill="url(#bg)"/>
    <ellipse cx="256" cy="218" rx="238" ry="190" fill="url(#halo)"/>
    <path d="M0 430 Q115 398 210 438T512 425V512H0Z" fill="#0d0917"/>
    <ellipse cx="256" cy="462" rx="210" ry="25" fill="#020207" opacity=".7" filter="url(#shadow)"/>

    <!-- left lion -->
    <g transform="translate(148 30)" filter="url(#grain)">
      <path d="M-73 158
        C-98 133-91 94-65 83 C-82 47-53 21-25 28
        C-4-6 35 3 48 31 C86 22 105 56 88 83
        C119 105 103 145 78 160 C88 200 70 248 39 271
        L-42 270 C-74 239-82 197-73 158Z" fill="url(#mane)" stroke="#2b1636" stroke-width="5"/>
      <path d="M-62 115 C-55 76-28 53 3 52 C42 50 67 79 70 119
        C74 161 51 199 5 205 C-42 199-68 162-62 115Z" fill="url(#fur)"/>
      <path d="M-44 109 Q-27 82-5 91 Q-28 113-42 128Z" fill="#5b2e70"/>
      <path d="M48 109 Q30 82 8 91 Q31 113 45 128Z" fill="#5b2e70"/>
      <path d="M-39 126 Q-23 113-8 126 Q-24 143-41 143Z" fill="#211226"/>
      <path d="M13 126 Q29 113 44 126 Q28 143 11 143Z" fill="#211226"/>
      <ellipse cx="-24" cy="130" rx="7" ry="5" fill="#e9c6ff"/>
      <ellipse cx="29" cy="130" rx="7" ry="5" fill="#e9c6ff"/>
      <circle cx="-24" cy="131" r="2.5" fill="#190c25"/>
      <circle cx="29" cy="131" r="2.5" fill="#190c25"/>
      <path d="M-8 145 Q3 136 14 145 L8 158 H-3Z" fill="#32162d"/>
      <path d="M3 156 Q-5 172-22 169 M3 156 Q11 172 28 169" fill="none" stroke="#3a193e" stroke-width="3" stroke-linecap="round"/>
      <path d="M-40 176 Q3 150 44 176 Q40 209 3 215 Q-35 208-40 176Z" fill="url(#muzzle)"/>
      <ellipse cx="-17" cy="180" rx="15" ry="12" fill="#e0acd0" opacity=".65"/>
      <ellipse cx="22" cy="180" rx="15" ry="12" fill="#e0acd0" opacity=".65"/>
      <path d="M-31 179 Q3 193 34 179" fill="none" stroke="#633469" stroke-width="2"/>
      <path d="M-47 216 Q-70 276-49 324 M50 215 Q74 275 50 324" fill="none" stroke="#6d3e80" stroke-width="24" stroke-linecap="round"/>
      <path d="M-43 305 Q-57 338-26 345 Q-1 348 2 326 M44 305 Q58 338 28 345 Q4 348 1 326" fill="none" stroke="#a76ab5" stroke-width="18" stroke-linecap="round"/>
      <path d="M-73 91 Q-96 126-68 148 M78 90 Q101 126 73 148" fill="none" stroke="#b77bc9" stroke-width="7" opacity=".55"/>
      <path d="M-57 67 Q-39 39-17 39 M55 66 Q38 39 17 39" fill="none" stroke="#d49ce1" stroke-width="4" opacity=".45"/>
    </g>

    <!-- right lion -->
    <g transform="translate(361 35) scale(.92)" filter="url(#grain)">
      <path d="M-73 158 C-98 133-91 94-65 83 C-82 47-53 21-25 28 C-4-6 35 3 48 31 C86 22 105 56 88 83 C119 105 103 145 78 160 C88 200 70 248 39 271 L-42 270 C-74 239-82 197-73 158Z" fill="url(#mane)" stroke="#2b1636" stroke-width="5"/>
      <path d="M-62 115 C-55 76-28 53 3 52 C42 50 67 79 70 119 C74 161 51 199 5 205 C-42 199-68 162-62 115Z" fill="url(#fur)"/>
      <path d="M-44 109 Q-27 82-5 91 Q-28 113-42 128Z M48 109 Q30 82 8 91 Q31 113 45 128Z" fill="#5b2e70"/>
      <path d="M-39 126 Q-23 113-8 126 Q-24 143-41 143Z M13 126 Q29 113 44 126 Q28 143 11 143Z" fill="#211226"/>
      <ellipse cx="-24" cy="130" rx="7" ry="5" fill="#f0cfff"/><ellipse cx="29" cy="130" rx="7" ry="5" fill="#f0cfff"/>
      <circle cx="-24" cy="131" r="2.5" fill="#190c25"/><circle cx="29" cy="131" r="2.5" fill="#190c25"/>
      <path d="M-8 145 Q3 136 14 145 L8 158 H-3Z" fill="#32162d"/>
      <path d="M3 156 Q-5 172-22 169 M3 156 Q11 172 28 169" fill="none" stroke="#3a193e" stroke-width="3" stroke-linecap="round"/>
      <path d="M-40 176 Q3 150 44 176 Q40 209 3 215 Q-35 208-40 176Z" fill="url(#muzzle)"/>
      <ellipse cx="-17" cy="180" rx="15" ry="12" fill="#e0acd0" opacity=".65"/><ellipse cx="22" cy="180" rx="15" ry="12" fill="#e0acd0" opacity=".65"/>
      <path d="M-31 179 Q3 193 34 179" fill="none" stroke="#633469" stroke-width="2"/>
      <path d="M-47 216 Q-70 276-49 324 M50 215 Q74 275 50 324" fill="none" stroke="#6d3e80" stroke-width="24" stroke-linecap="round"/>
      <path d="M-43 305 Q-57 338-26 345 Q-1 348 2 326 M44 305 Q58 338 28 345 Q4 348 1 326" fill="none" stroke="#a76ab5" stroke-width="18" stroke-linecap="round"/>
    </g>

    <!-- rear guitar neck -->
    <g transform="rotate(-11 215 340)">
      <path d="M207 360 L230 105 L247 106 L232 362Z" fill="url(#neck)" stroke="#29131b" stroke-width="3"/>
      <path d="M211 350 L228 112 L232 112 L222 350Z" fill="#dca36a" opacity=".6"/>
      <path d="M218 142 L239 143 M216 165 L237 166 M215 190 L236 191 M213 218 L234 219 M211 247 L232 248 M209 277 L230 278" stroke="#43201f" stroke-width="2"/>
      <path d="M218 104 L239 105 L241 83 L217 82Z" fill="#4b2026"/>
      <path d="M220 87 l-5-12 M226 87 l-1-14 M233 88 l4-13 M239 89 l7-11" stroke="#d8a26c" stroke-width="2"/>
    </g>

    <!-- left guitar -->
    <g transform="rotate(-8 190 397)">
      <path d="M192 342 C164 330 137 348 143 376 C118 394 122 437 157 450 C177 460 207 454 219 433 C246 429 253 392 230 373 C230 349 211 337 192 342Z" fill="url(#wood)" stroke="#32171b" stroke-width="5"/>
      <path d="M189 350 C166 337 148 353 153 374 C136 392 140 425 163 437 C181 446 202 438 211 420 C231 413 236 389 216 374 C218 356 204 347 189 350Z" fill="url(#woodLight)" opacity=".9"/>
      <ellipse cx="187" cy="399" rx="25" ry="31" fill="#29131b"/>
      <ellipse cx="187" cy="399" rx="17" ry="23" fill="#9a4827"/>
      <circle cx="187" cy="399" r="10" fill="#21101a"/>
      <path d="M187 374v50" stroke="#edb86b" stroke-width="2"/>
      <path d="M215 350 L240 103 L257 104 L224 365Z" fill="url(#neck)" stroke="#29131b" stroke-width="3"/>
      <path d="M220 347 L244 108 L248 108 L227 350Z" fill="#e3ac6f" opacity=".58"/>
      <path d="M235 131 L253 132 M233 155 L250 156 M231 181 L247 182 M229 209 L245 210 M226 240 L242 241 M224 273 L239 274 M221 307 L236 308" stroke="#44201e" stroke-width="2"/>
      <path d="M240 104 L258 105 L261 83 L238 82Z" fill="#482027"/>
      <path d="M241 87 l-4-13 M247 88 l0-15 M253 88 l5-13 M259 89 l7-11" stroke="#d9a16b" stroke-width="2"/>
      <path d="M215 350 L240 103 M219 351 L244 104 M223 352 L248 105 M227 353 L252 106" stroke="#f4dfae" stroke-width="1" opacity=".9"/>
    </g>

    <!-- right guitar -->
    <g transform="rotate(10 328 397)">
      <path d="M321 341 C293 329 267 349 273 376 C247 394 253 436 286 450 C307 459 336 451 348 430 C374 426 382 390 359 372 C359 349 340 336 321 341Z" fill="url(#wood)" stroke="#32171b" stroke-width="5"/>
      <path d="M318 349 C295 337 278 353 283 374 C266 392 270 424 293 437 C311 446 333 438 341 419 C362 412 366 388 346 374 C348 355 333 346 318 349Z" fill="url(#woodLight)" opacity=".9"/>
      <ellipse cx="317" cy="398" rx="25" ry="31" fill="#29131b"/>
      <ellipse cx="317" cy="398" rx="17" ry="23" fill="#974626"/>
      <circle cx="317" cy="398" r="10" fill="#21101a"/>
      <path d="M317 373v50" stroke="#edb86b" stroke-width="2"/>
      <path d="M346 350 L320 104 L303 105 L337 365Z" fill="url(#neck)" stroke="#29131b" stroke-width="3"/>
      <path d="M332 347 L308 108 L304 108 L325 350Z" fill="#e3ac6f" opacity=".58"/>
      <path d="M316 131 L299 132 M318 155 L301 156 M320 181 L304 182 M322 209 L306 210 M325 240 L309 241 M327 273 L312 274 M330 307 L315 308" stroke="#44201e" stroke-width="2"/>
      <path d="M320 104 L302 105 L299 83 L322 82Z" fill="#482027"/>
      <path d="M319 87 l4-13 M313 88 l0-15 M307 88 l-5-13 M301 89 l-7-11" stroke="#d9a16b" stroke-width="2"/>
      <path d="M345 350 L320 103 M341 351 L316 104 M337 352 L312 105 M333 353 L308 106" stroke="#f4dfae" stroke-width="1" opacity=".9"/>
    </g>

    <path d="M0 480 Q105 465 186 481 T350 478 T512 482" fill="none" stroke="#8e58a2" stroke-opacity=".35"/>
  </svg>`;
}