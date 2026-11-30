<script>
async function render(stage) {
  stage.innerHTML = `
  <svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fde7c3"/>
        <stop offset="0.55" stop-color="#f6cf95"/>
        <stop offset="1" stop-color="#eec182"/>
      </linearGradient>
      <radialGradient id="cookieG" cx="0.4" cy="0.35" r="0.9">
        <stop offset="0" stop-color="#f3cf8e"/>
        <stop offset="0.55" stop-color="#dda05c"/>
        <stop offset="1" stop-color="#b4733a"/>
      </radialGradient>
      <radialGradient id="chip" cx="0.35" cy="0.3" r="1">
        <stop offset="0" stop-color="#6b4530"/>
        <stop offset="1" stop-color="#3a2318"/>
      </radialGradient>
      <radialGradient id="ground" cx="0.5" cy="0" r="1">
        <stop offset="0" stop-color="#e9b96f"/>
        <stop offset="1" stop-color="#d9a257"/>
      </radialGradient>
      <linearGradient id="dogBody1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#b8905e"/>
        <stop offset="1" stop-color="#8a6238"/>
      </linearGradient>
      <linearGradient id="dogBody2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f2f2f2"/>
        <stop offset="1" stop-color="#c9c9c9"/>
      </linearGradient>
      <linearGradient id="pigBody" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f7b8c4"/>
        <stop offset="1" stop-color="#e289a0"/>
      </linearGradient>
      <filter id="soft" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="6"/>
      </filter>
    </defs>

    <rect width="512" height="512" fill="url(#bg)"/>

    <!-- floor -->
    <rect y="360" width="512" height="152" fill="url(#ground)"/>
    <g stroke="#c98f47" stroke-width="3" opacity="0.5">
      <line x1="0" y1="380" x2="512" y2="380"/>
      <line x1="0" y1="420" x2="512" y2="420"/>
      <line x1="0" y1="465" x2="512" y2="465"/>
      <line x1="120" y1="360" x2="80" y2="512"/>
      <line x1="300" y1="360" x2="290" y2="512"/>
      <line x1="450" y1="360" x2="490" y2="512"/>
    </g>

    <!-- giant cookie backdrop -->
    <g>
      <ellipse cx="330" cy="395" rx="235" ry="42" fill="#7a4a20" opacity="0.25" filter="url(#soft)"/>
      <path d="M120 180 Q90 250 105 310 Q120 365 190 378 Q280 398 380 385 Q465 375 478 300 Q490 230 460 175 Q425 110 330 100 Q220 92 175 130 Q135 150 120 180 Z" fill="url(#cookieG)" stroke="#8a5426" stroke-width="6"/>
      <path d="M140 195 Q118 250 130 300 Q142 348 200 358 Q285 375 372 364 Q448 355 458 292 Q468 232 442 188 Q410 135 330 128 Q235 122 185 152 Q155 168 140 195 Z" fill="none" stroke="#c98a48" stroke-width="5" opacity="0.6"/>
      <g fill="url(#chip)" stroke="#241209" stroke-width="2">
        <ellipse cx="200" cy="200" rx="21" ry="17" transform="rotate(-15 200 200)"/>
        <ellipse cx="300" cy="160" rx="18" ry="15" transform="rotate(10 300 160)"/>
        <ellipse cx="400" cy="210" rx="22" ry="18" transform="rotate(-8 400 210)"/>
        <ellipse cx="255" cy="265" rx="20" ry="16" transform="rotate(20 255 265)"/>
        <ellipse cx="350" cy="300" rx="19" ry="15" transform="rotate(-12 350 300)"/>
        <ellipse cx="160" cy="300" rx="17" ry="14" transform="rotate(6 160 300)"/>
        <ellipse cx="430" cy="300" rx="15" ry="13" transform="rotate(-20 430 300)"/>
      </g>
      <g fill="#8a6a4a" opacity="0.7">
        <ellipse cx="240" cy="210" rx="4" ry="3"/>
        <ellipse cx="370" cy="180" rx="4" ry="3"/>
        <ellipse cx="190" cy="255" rx="3" ry="3"/>
        <ellipse cx="310" cy="235" rx="3.5" ry="2.5"/>
        <ellipse cx="440" cy="160" rx="3" ry="3"/>
      </g>
      <!-- chips highlights -->
      <g fill="#9c7a5e" opacity="0.8">
        <ellipse cx="194" cy="194" rx="6" ry="4" transform="rotate(-15 194 194)"/>
        <ellipse cx="295" cy="155" rx="5" ry="3.5" transform="rotate(10 295 155)"/>
        <ellipse cx="393" cy="204" rx="6" ry="4" transform="rotate(-8 393 204)"/>
      </g>
      <!-- steam -->
      <g stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity="0.35">
        <path d="M250 80 q-12 -22 4 -40 q14 -16 4 -34"/>
        <path d="M330 65 q-12 -22 4 -40 q14 -16 4 -30"/>
      </g>
    </g>

    <!-- ===== DOG 1 : tall shepherd-like, left ===== -->
    <g>
      <ellipse cx="150" cy="470" rx="105" ry="22" fill="#5a3416" opacity="0.28" filter="url(#soft)"/>
      <!-- tail -->
      <path d="M92 380 Q40 350 48 300 Q52 280 68 288 Q56 330 100 362 Z" fill="url(#dogBody1)" stroke="#6e4c26" stroke-width="4"/>
      <!-- hind leg -->
      <path d="M118 440 q-14 -50 12 -70 q26 -14 34 20 l6 50 Z" fill="url(#dogBody1)" stroke="#6e4c26" stroke-width="4"/>
      <ellipse cx="136" cy="462" rx="24" ry="11" fill="#5a3a1c"/>
      <!-- body -->
      <path d="M108 350 Q105 260 170 240 Q250 220 275 290 Q288 350 275 440 L125 440 Q100 400 108 350 Z" fill="url(#dogBody1)" stroke="#6e4c26" stroke-width="5"/>
      <!-- chest patch -->
      <path d="M196 292 Q216 320 210 430 L172 430 Q166 330 182 296 Z" fill="#e8d3ae" opacity="0.9"/>
      <!-- front legs -->
      <path d="M188 340 q-4 60 -2 100 l30 0 q6 -60 4 -100 Z" fill="url(#dogBody1)" stroke="#6e4c26" stroke-width="4"/>
      <ellipse cx="202" cy="445" rx="21" ry="10" fill="#5a3a1c"/>
      <path d="M232 340 q-2 60 0 100 l28 0 q4 -60 2 -100 Z" fill="url(#dogBody1)" stroke="#6e4c26" stroke-width="4"/>
      <ellipse cx="248" cy="445" rx="20" ry="10" fill="#5a3a1c"/>
      <g stroke="#4a2f14" stroke-width="2.5">
        <line x1="196" y1="443" x2="196" y2="452"/><line x1="208" y1="443" x2="208" y2="453"/>
        <line x1="242" y1="443" x2="242" y2="452"/><line x1="254" y1="443" x2="254" y2="453"/>
      </g>
      <!-- head -->
      <ellipse cx="240" cy="220" rx="66" ry="58" fill="url(#dogBody1)" stroke="#6e4c26" stroke-width="5"/>
      <!-- ears -->
      <path d="M196 182 Q172 118 200 108 Q224 104 232 168 Z" fill="#7a5630" stroke="#5e411f" stroke-width="4"/>
      <path d="M204 176 Q190 136 202 128 Q216 126 220 170 Z" fill="#c99a68"/>
      <path d="M278 172 Q306 112 280 100 Q256 96 244 160 Z" fill="#7a5630" stroke="#5e411f" stroke-width="4"/>
      <path d="M274 166 Q290 128 278 120 Q264 118 258 162 Z" fill="#c99a68"/>
      <!-- muzzle -->
      <ellipse cx="252" cy="252" rx="34" ry="26" fill="#e8d3ae" stroke="#6e4c26" stroke-width="4"/>
      <ellipse cx="266" cy="242" rx="13" ry="10" fill="#3a2412"/>
      <path d="M252 256 q0 14 12 16" stroke="#4a2f14" stroke-width="4" fill="none" stroke-linecap="round"/>
      <!-- eyes -->
      <circle cx="222" cy="212" r="9" fill="#3a2412"/>
      <circle cx="225" cy="209" r="3" fill="#fff"/>
      <circle cx="268" cy="212" r="9" fill="#3a2412"/>
      <circle cx="271" cy="209" r="3" fill="#fff"/>
      <!-- collar -->
      <path d="M192 268 Q240 288 288 264 L284 284 Q238 304 196 286 Z" fill="#2e6da4" stroke="#1d4a73" stroke-width="3"/>
      <circle cx="242" cy="292" r="9" fill="#f2c14e" stroke="#a8842e" stroke-width="3"/>
    </g>

    <!-- ===== DOG 2 : small golden floof, right ===== -->
    <g>
      <ellipse cx="440" cy="470" rx="85" ry="20" fill="#5a3416" opacity="0.28" filter="url(#soft)"/>
      <!-- tail -->
      <path d="M462 380 Q505 355 502 315 Q498 296 484 306 Q492 344 456 366 Z" fill="#e0a54e" stroke="#b37c2e" stroke-width="4"/>
      <!-- body -->
      <path d="M390 350 Q388 288 442 278 Q494 284 492 350 Q492 410 480 442 L398 442 Q386 400 390 350 Z" fill="#f0bc5e" stroke="#b37c2e" stroke-width="5"/>
      <path d="M420 320 Q438 335 436 436 L462 436 Q466 330 452 314 Z" fill="#f8dfa8" opacity="0.9"/>
      <!-- legs -->
      <path d="M404 420 l-2 22 l26 0 l2 -22 Z" fill="#e8b052" stroke="#b37c2e" stroke-width="3.5"/>
      <ellipse cx="416" cy="446" rx="18" ry="8" fill="#8a5f24"/>
      <path d="M452 420 l0 22 l26 0 l0 -22 Z" fill="#e8b052" stroke="#b37c2e" stroke-width="3.5"/>
      <ellipse cx="465" cy="446" rx="17" ry="8" fill="#8a5f24"/>
      <!-- head -->
      <ellipse cx="440" cy="240" rx="60" ry="54" fill="#f0bc5e" stroke="#b37c2e" stroke-width="5"/>
      <!-- floppy ears -->
      <path d="M392 210 Q366 200 366 250 Q366 296 396 300 Q410 298 406 250 Z" fill="#d1913a" stroke="#a06a24" stroke-width="4"/>
      <path d="M488 210 Q514 200 514 250 Q514 296 484 300 Q470 298 474 250 Z" fill="#d1913a" stroke="#a06a24" stroke-width="4"/>
      <!-- top fluff -->
      <path d="M404 196 q20 -20 40 -8 q6 -14 22 -8 q16 -6 20 12 q-40 10 -82 4 Z" fill="#f8dfa8"/>
      <!-- muzzle -->
      <ellipse cx="440" cy="272" rx="32" ry="24" fill="#f8dfa8" stroke="#b37c2e" stroke-width="4"/>
      <ellipse cx="440" cy="260" rx="12" ry="9" fill="#4a2f14"/>
      <path d="M440 268 q0 12 10 14 M440 268 q0 12 -10 14" stroke="#7a5424" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <!-- eyes -->
      <circle cx="418" cy="232" r="9" fill="#3a2412"/>
      <circle cx="421" cy="229" r="3" fill="#fff"/>
      <circle cx="462" cy="232" r="9" fill="#3a2412"/>
      <circle cx="465" cy="229" r="3" fill="#fff"/>
      <circle cx="404" cy="252" r="5" fill="#e89ab0" opacity="0.6"/>
      <!-- collar -->
      <path d="M404 282 Q440 298 478 280 L476 298 Q440 314 406 300 Z" fill="#c0392b" stroke="#8a2418" stroke-width="3"/>
      <circle cx="440" cy="304" r="8" fill="#f2c14e" stroke="#a8842e" stroke-width="3"/>
    </g>

    <!-- ===== PIG : front center ===== -->
    <g>
      <ellipse cx="290" cy="486" rx="95" ry="18" fill="#5a3416" opacity="0.3" filter="url(#soft)"/>
      <!-- curly tail -->
      <path d="M372 400 q22 -6 20 -22 q-2 -12 -14 -10 q-10 2 -6 12" stroke="#d4738c" stroke-width="7" fill="none" stroke-linecap="round"/>
      <!-- body -->
      <path d="M212 380 Q210 300 290 296 Q368 300 366 380 Q368 442 350 476 L228 476 Q210 440 212 380 Z" fill="url(#pigBody)" stroke="#b05a72" stroke-width="5"/>
      <!-- legs -->
      <path d="M236 440 l-2 34 l26 0 l2 -34 Z" fill="#ef9fb2" stroke="#b05a72" stroke-width="3.5"/>
      <path d="M318 440 l2 34 l26 0 l-2 -34 Z" fill="#ef9fb2" stroke="#b05a72" stroke-width="3.5"/>
      <path d="M244 470 l0 6 M256 470 l0 6" stroke="#8a4458" stroke-width="3"/>
      <path d="M326 470 l0 6 M338 470 l0 6" stroke="#8a4458" stroke-width="3"/>
      <!-- ears -->
      <path d="M238 316 Q222 288 248 282 Q268 280 266 312 Z" fill="#e88ca2" stroke="#b05a72" stroke-width="4"/>
      <path d="M246 310 Q238 294 250 292 Q260 292 258 308 Z" fill="#f7c9d3"/>
      <path d="M340 316 Q356 288 330 282 Q310 280 312 312 Z" fill="#e88ca2" stroke="#b05a72" stroke-width="4"/>
      <path d="M332 310 Q340 294 328 292 Q318 292 320 308 Z" fill="#f7c9d3"/>
      <!-- head -->
      <ellipse cx="290" cy="352" rx="62" ry="54" fill="url(#pigBody)" stroke="#b05a72" stroke-width="5"/>
      <!-- snout -->
      <ellipse cx="290" cy="368" rx="28" ry="21" fill="#d4738c" stroke="#a84a62" stroke-width="4"/>
      <ellipse cx="280" cy="368" rx="5" ry="8" fill="#8a3a52"/>
      <ellipse cx="300" cy="368" rx="5" ry="8" fill="#8a3a52"/>
      <!-- eyes -->
      <circle cx="262" cy="330" r="9" fill="#3a2412"/>
      <circle cx="265" cy="327" r="3" fill="#fff"/>
      <circle cx="318" cy="330" r="9" fill="#3a2412"/>
      <circle cx="321" cy="327" r="3" fill="#fff"/>
      <!-- blush -->
      <ellipse cx="240" cy="360" rx="10" ry="6" fill="#e2607e" opacity="0.45"/>
      <ellipse cx="340" cy="360" rx="10" ry="6" fill="#e2607e" opacity="0.45"/>
      <!-- smile -->
      <path d="M272 394 q18 12 36 0" stroke="#a84a62" stroke-width="4" fill="none" stroke-linecap="round"/>
    </g>
  </svg>`;
}
</script>