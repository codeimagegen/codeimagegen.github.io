async function render(stage) {
  stage.replaceChildren();
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";

  stage.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512" role="img" aria-label="A bright white bathroom with a freestanding bathtub and pedestal sink">
      <defs>
        <linearGradient id="backWall" x2="0" y2="1">
          <stop offset="0" stop-color="#fbfbf8"/>
          <stop offset="1" stop-color="#e9e9e4"/>
        </linearGradient>
        <linearGradient id="sideWall" x2="1" y2=".25">
          <stop offset="0" stop-color="#eeeeea"/>
          <stop offset="1" stop-color="#d8d9d5"/>
        </linearGradient>
        <linearGradient id="floor" x2=".2" y2="1">
          <stop stop-color="#deded9"/>
          <stop offset="1" stop-color="#c8c9c5"/>
        </linearGradient>
        <linearGradient id="tubBody" x2=".8" y2="1">
          <stop stop-color="#ffffff"/>
          <stop offset=".48" stop-color="#f6f7f5"/>
          <stop offset="1" stop-color="#d9dcd9"/>
        </linearGradient>
        <linearGradient id="porcelain" x2=".8" y2="1">
          <stop stop-color="#fff"/>
          <stop offset=".55" stop-color="#f5f6f4"/>
          <stop offset="1" stop-color="#dfe1df"/>
        </linearGradient>
        <linearGradient id="chrome" x2="1" y2=".2">
          <stop stop-color="#727a7d"/>
          <stop offset=".18" stop-color="#fff"/>
          <stop offset=".35" stop-color="#aeb5b7"/>
          <stop offset=".56" stop-color="#f9ffff"/>
          <stop offset=".78" stop-color="#737b7e"/>
          <stop offset="1" stop-color="#e5e9e9"/>
        </linearGradient>
        <linearGradient id="windowGlass" x2="1" y2="1">
          <stop stop-color="#c8e1e8"/>
          <stop offset=".52" stop-color="#eff8f7"/>
          <stop offset="1" stop-color="#a9c9d0"/>
        </linearGradient>
        <radialGradient id="sunGlow">
          <stop stop-color="#fff9df" stop-opacity=".65"/>
          <stop offset="1" stop-color="#fff9df" stop-opacity="0"/>
        </radialGradient>
        <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
          <feGaussianBlur stdDeviation="7"/>
        </filter>
        <filter id="softShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feGaussianBlur stdDeviation="3"/>
        </filter>
        <clipPath id="floorClip">
          <path d="M0 334 389 329 512 353 512 512 0 512Z"/>
        </clipPath>
      </defs>

      <!-- Room planes -->
      <path fill="url(#backWall)" d="M0 0H390V335L0 342Z"/>
      <path fill="url(#sideWall)" d="M390 0 512 45V354L390 335Z"/>
      <path fill="#d1d1cc" d="M0 336 390 329 512 351 512 365 0 352Z"/>
      <path fill="url(#floor)" d="M0 352 390 338 512 359V512H0Z"/>

      <!-- Soft daylight -->
      <ellipse cx="132" cy="171" rx="170" ry="190" fill="url(#sunGlow)"/>
      <path d="M99 121 185 121 365 401 214 425Z" fill="#fff6d9" opacity=".16"/>
      <path d="M113 127 156 127 291 363 228 371Z" fill="#fff" opacity=".13"/>

      <!-- Window and casing -->
      <path d="M42 52h153v154H42z" fill="#fff" opacity=".76"/>
      <path d="M49 59h139v139H49z" fill="#b5bdba"/>
      <path d="M54 64h129v129H54z" fill="url(#windowGlass)"/>
      <path d="M54 151c32-18 54-17 78 0 20-17 33-19 51-9v51H54Z" fill="#d9e7e1" opacity=".55"/>
      <path d="M54 160c33-9 61-3 78 10 18-14 35-18 51-15v38H54Z" fill="#eef4ef" opacity=".75"/>
      <path d="M54 128h129M118 64v129" stroke="#fff" stroke-width="7"/>
      <path d="M46 54h146M45 202h151" stroke="#d3d4d0" stroke-width="3"/>
      <path d="M39 48h160v7H39zM39 202h160v6H39z" fill="#fff"/>
      <path d="M58 67 111 67M58 72 102 72" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>

      <!-- Minimal framed artwork -->
      <rect x="256" y="71" width="75" height="97" rx="1" fill="#b9b9b4" opacity=".16"/>
      <rect x="252" y="66" width="75" height="98" fill="#fff" stroke="#d4d4cf" stroke-width="3"/>
      <rect x="260" y="74" width="59" height="82" fill="#f5f4ef"/>
      <path d="M270 136c10-15 17-28 22-45 4 17 10 30 17 45" fill="none" stroke="#aeb4ae" stroke-width="1.4"/>
      <path d="M270 137h40" stroke="#c5c8c2" stroke-width="1"/>
      <circle cx="291" cy="91" r="4" fill="#d8d7ce"/>

      <!-- Wall trim and corner -->
      <path d="M389 0v336" stroke="#d0d1cd" stroke-width="2"/>
      <path d="M0 342 390 335 512 354" fill="none" stroke="#c7c8c3" stroke-width="2"/>
      <path d="M390 20 512 63" stroke="#f8f8f5" stroke-width="2" opacity=".6"/>

      <!-- Floor tile grid in perspective -->
      <g clip-path="url(#floorClip)" opacity=".63" fill="none" stroke="#f8f8f5" stroke-width="2">
        <path d="M-150 512 178 337M-30 512 235 337M92 512 286 337M214 512 336 337M336 512 385 337M458 512 435 344M580 512 484 352"/>
        <path d="M-30 390 512 380M-40 428 512 419M-40 471 512 464M-40 510 512 510"/>
      </g>
      <g clip-path="url(#floorClip)" fill="none" stroke="#bfc1bd" stroke-width="1" opacity=".45">
        <path d="M-100 512 202 338M50 512 260 338M170 512 313 338M290 512 365 338M410 512 419 341M530 512 469 350"/>
        <path d="M-30 400 512 390M-30 447 512 438M-30 489 512 483"/>
      </g>

      <!-- Tub shadow -->
      <ellipse cx="216" cy="392" rx="136" ry="20" fill="#666a68" opacity=".22" filter="url(#shadow)"/>
      <ellipse cx="204" cy="385" rx="121" ry="12" fill="#9b9e9a" opacity=".18" filter="url(#softShadow)"/>

      <!-- Freestanding bathtub -->
      <path d="M82 300c4-10 20-17 39-18h174c20 1 36 8 40 19l-9 66c-3 24-21 40-45 43-50 7-103 7-153 0-26-4-43-19-46-43Z"
            fill="url(#tubBody)" stroke="#c9cdca" stroke-width="1.5"/>
      <path d="M91 306c4-9 18-14 34-15h170c17 1 31 6 35 15l-7 54c-3 21-17 34-38 37-48 7-100 7-149 0-21-3-35-16-38-37Z"
            fill="#f4f6f4" opacity=".73"/>
      <path d="M83 300c9-13 21-18 39-19 56-4 119-4 175 0 19 1 31 7 39 19-5 11-17 16-37 18-58 6-121 6-179 0-19-2-31-7-37-18Z"
            fill="#fff" stroke="#d4d8d5" stroke-width="2"/>
      <ellipse cx="209" cy="301" rx="117" ry="13" fill="#f5f7f5" stroke="#d2d5d2" stroke-width="1.2"/>
      <ellipse cx="209" cy="303" rx="103" ry="8.5" fill="#e7eae7" opacity=".9"/>
      <path d="M119 316c-4 18-7 36-6 54M300 315c5 21 7 36 5 52" fill="none" stroke="#fff" stroke-width="4" opacity=".78"/>
      <path d="M131 377c48 7 107 7 155 0" fill="none" stroke="#c9cdca" stroke-width="1.5" opacity=".75"/>
      <ellipse cx="209" cy="304" rx="5" ry="2.3" fill="#aeb4b1"/>
      <circle cx="209" cy="304" r="1.4" fill="#737a78"/>

      <!-- Tub chrome floor-mounted faucet -->
      <path d="M316 286v-20c0-9 5-14 12-14h4c6 0 10 4 10 10v8" fill="none" stroke="#777f81" stroke-width="7" stroke-linecap="round"/>
      <path d="M316 286v-20c0-9 5-14 12-14h4c6 0 10 4 10 10v8" fill="none" stroke="url(#chrome)" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M340 269h-18" stroke="url(#chrome)" stroke-width="5" stroke-linecap="round"/>
      <path d="M340 269v9" stroke="url(#chrome)" stroke-width="4" stroke-linecap="round"/>
      <path d="M313 286h8" stroke="#fff" stroke-width="1.2" opacity=".8"/>
      <path d="M319 282c-3 3-4 7-3 11" fill="none" stroke="#727a7c" stroke-width="2"/>
      <ellipse cx="318" cy="290" rx="8" ry="3" fill="#c5c9c7" stroke="#8a9293" stroke-width="1"/>
      <path d="M329 251v-7h11v5" fill="none" stroke="url(#chrome)" stroke-width="3" stroke-linecap="round"/>
      <circle cx="335" cy="245" r="2.4" fill="#eef1f0" stroke="#9aa1a1" stroke-width="1"/>

      <!-- White pedestal sink -->
      <ellipse cx="432" cy="405" rx="63" ry="15" fill="#686d6a" opacity=".2" filter="url(#softShadow)"/>
      <path d="M409 322c0-8 8-13 20-13s20 5 20 13l-5 76c-1 9-6 14-15 14s-14-5-15-14Z"
            fill="url(#porcelain)" stroke="#c8ccca" stroke-width="1.3"/>
      <path d="M416 333c2 15 2 43 0 62M442 334c-2 20-2 43 0 61" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>
      <path d="M375 291c0-11 10-18 26-20 19-3 49-3 68 0 16 2 26 9 26 20l-3 23c-2 15-12 23-30 26-18 3-39 3-57 0-18-3-28-11-30-26Z"
            fill="url(#porcelain)" stroke="#c7cbc9" stroke-width="1.5"/>
      <path d="M375 291c2-11 13-17 29-19 19-3 48-3 67 0 14 2 22 8 24 17-4 9-14 13-29 15-22 3-42 3-64 0-15-2-23-5-27-13Z"
            fill="#fff" stroke="#d4d7d4" stroke-width="1.5"/>
      <ellipse cx="423" cy="290" rx="47" ry="11" fill="#f4f6f4" stroke="#d1d5d2" stroke-width="1"/>
      <ellipse cx="423" cy="291" rx="35" ry="6.5" fill="#dfe4e2"/>
      <ellipse cx="423" cy="292" rx="28" ry="4.5" fill="#e8ecea"/>
      <circle cx="423" cy="292" r="2.1" fill="#8c9493"/>
      <path d="M382 292c1 10 9 16 24 18M463 292c-2 11-9 16-23 18" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>

      <!-- Sink mixer -->
      <path d="M420 273v-12c0-8 4-13 11-13h3c7 0 10 5 10 11v6" fill="none" stroke="#71797b" stroke-width="7" stroke-linecap="round"/>
      <path d="M420 273v-12c0-8 4-13 11-13h3c7 0 10 5 10 11v6" fill="none" stroke="url(#chrome)" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M444 266h-21" stroke="url(#chrome)" stroke-width="4" stroke-linecap="round"/>
      <path d="M415 274h10" stroke="#92999a" stroke-width="2"/>
      <path d="M431 249v-5h7" stroke="url(#chrome)" stroke-width="3" stroke-linecap="round"/>

      <!-- Folded towel on tub-side wall -->
      <path d="M26 250h43v49H26Z" fill="#dddeda" opacity=".5"/>
      <path d="M22 243h47v41H22Z" fill="#fafbf9" stroke="#e1e3df" stroke-width="1"/>
      <path d="M27 248h37v33H27Z" fill="#f5f6f3"/>
      <path d="M29 252h32M29 257h32M29 262h32" stroke="#e5e7e3" stroke-width="1"/>
      <path d="M36 284v12M58 284v12" stroke="#c6cac6" stroke-width="2"/>

      <!-- Small chrome details and reflected highlights -->
      <path d="M92 304c12-7 25-9 39-9M154 291c35-3 75-3 108 0" fill="none" stroke="#fff" stroke-width="2" opacity=".88"/>
      <path d="M382 285c12-9 27-11 41-11M461 278c13 2 21 7 24 13" fill="none" stroke="#fff" stroke-width="2" opacity=".75"/>
      <path d="M481 336v17M488 339v15" stroke="#f9faf8" stroke-width="2" opacity=".45"/>
      <path d="M20 335 73 334" stroke="#fff" stroke-width="2" opacity=".55"/>
    </svg>
  `;
}