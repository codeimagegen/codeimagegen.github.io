async function render(stage) {
  stage.replaceChildren();
  Object.assign(stage.style, {
    width: "512px",
    height: "512px",
    overflow: "hidden",
    background: "#fbfaf7"
  });

  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"
       role="img" aria-label="Black and white architectural sketch of a traditional two-story house">
    <defs>
      <filter id="paperNoise" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" seed="19" result="noise"/>
        <feColorMatrix in="noise" type="saturate" values="0" result="gray"/>
        <feComponentTransfer in="gray" result="faint">
          <feFuncA type="table" tableValues="0 .055"/>
        </feComponentTransfer>
        <feBlend in="SourceGraphic" in2="faint" mode="multiply"/>
      </filter>
      <filter id="inkRough" x="-3%" y="-3%" width="106%" height="106%">
        <feTurbulence type="fractalNoise" baseFrequency=".025 .17" numOctaves="2" seed="7" result="warp"/>
        <feDisplacementMap in="SourceGraphic" in2="warp" scale=".75" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <filter id="pencil" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency=".04 .22" numOctaves="1" seed="12" result="t"/>
        <feDisplacementMap in="SourceGraphic" in2="t" scale=".45"/>
      </filter>
      <pattern id="brick" width="20" height="10" patternUnits="userSpaceOnUse">
        <path d="M0 1H20M0 9H20M10 1V9M0 9V10M20 1V0" fill="none" stroke="#303030"
              stroke-width=".65" opacity=".72"/>
      </pattern>
      <pattern id="siding" width="8" height="9" patternUnits="userSpaceOnUse">
        <path d="M0 1.2H8M0 7.8H8" fill="none" stroke="#363636" stroke-width=".62" opacity=".75"/>
        <path d="M3 1.2v6.6" fill="none" stroke="#4b4b4b" stroke-width=".25" opacity=".35"/>
      </pattern>
      <pattern id="paving" width="38" height="16" patternUnits="userSpaceOnUse" patternTransform="skewX(-34)">
        <path d="M0 0H38M0 16H38M19 0V16" fill="none" stroke="#393939" stroke-width=".65" opacity=".58"/>
      </pattern>
      <linearGradient id="sky" x2="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity=".12"/>
        <stop offset="1" stop-color="#bdbdbd" stop-opacity=".14"/>
      </linearGradient>
    </defs>

    <rect width="512" height="512" fill="#fbfaf7"/>
    <rect x="7" y="7" width="498" height="498" rx="2" fill="url(#sky)" stroke="#242424" stroke-width="1.2"/>

    <!-- faint drafting grid and title -->
    <g fill="none" stroke="#191919" opacity=".22">
      <path d="M16 92H496M16 420H496" stroke-width=".5" stroke-dasharray="1 7"/>
      <circle cx="25" cy="91" r="3"/>
      <circle cx="487" cy="420" r="3"/>
    </g>
    <g fill="#252525" font-family="Georgia, 'Times New Roman', serif" text-anchor="middle" opacity=".78">
      <text x="256" y="25" font-size="12" letter-spacing="3">TRADITIONAL RESIDENCE</text>
      <text x="256" y="42" font-size="7.5" letter-spacing="1.7">FRONT ELEVATION</text>
      <path d="M163 48H349" stroke="#333" stroke-width=".6"/>
    </g>

    <!-- distant landscape -->
    <g fill="none" stroke-linecap="round" filter="url(#pencil)">
      <path d="M13 403C38 389 55 391 78 384C104 376 116 382 139 378"
            stroke="#424242" stroke-width="1.1" opacity=".62"/>
      <path d="M373 379C401 371 420 383 440 376C466 368 482 384 501 374"
            stroke="#424242" stroke-width="1.1" opacity=".62"/>
      <path d="M19 413C65 402 95 410 129 405M384 407C420 401 455 411 495 399"
            stroke="#737373" stroke-width=".55"/>
    </g>

    <!-- trees -->
    <g fill="none" stroke="#272727" stroke-linecap="round" stroke-linejoin="round" filter="url(#pencil)">
      <path d="M51 393C50 361 54 329 45 299M52 353L36 334M51 342L68 320M48 324L59 305M46 314L33 295"
            stroke-width="1.5"/>
      <path d="M460 398C463 363 458 332 468 300M463 350L446 328M464 343L481 320M466 324L454 306M467 312L482 292"
            stroke-width="1.5"/>
      <g fill="#f7f6f2" opacity=".97">
        <path d="M45 304C29 304 25 290 35 284C26 274 37 263 47 269C48 256 64 255 68 266C78 258 91 269 85 281C98 287 90 303 77 303C76 316 58 318 54 307C49 307 47 306 45 304Z"/>
        <path d="M466 306C449 305 446 291 456 285C446 274 459 264 468 271C471 258 486 261 488 272C499 266 509 278 502 288C513 296 504 309 491 307C489 318 473 320 469 309Z"/>
      </g>
      <g opacity=".72">
        <path d="M37 282q12 14 27 5M32 292q18 8 34-3M52 269q10 18 25 18M449 283q14 13 30 2M449 294q18 8 37-4M469 271q8 18 24 19"
              stroke-width=".65"/>
      </g>
    </g>

    <!-- main structure -->
    <g filter="url(#inkRough)">
      <!-- body fill -->
      <path d="M88 161L111 136H401L424 161V390H88Z" fill="#f8f7f3" stroke="#181818" stroke-width="2"/>
      <path d="M108 180H404V382H108Z" fill="url(#siding)" opacity=".88"/>
      <path d="M205 170H307V382H205Z" fill="url(#brick)" opacity=".9"/>

      <!-- roof -->
      <path d="M68 166L111 117L205 77L256 103L307 77L401 117L444 166Z"
            fill="#eeece7" stroke="#161616" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M68 166L111 117L205 77L256 103L307 77L401 117L444 166
               L433 173L397 132L308 94L256 121L204 94L115 132L79 173Z"
            fill="#151515" opacity=".88"/>
      <path d="M77 160L113 121L205 84L256 110L307 84L399 121L435 160"
            fill="none" stroke="#f8f7f2" stroke-width="3.1"/>
      <g fill="none" stroke="#777" stroke-width=".55" opacity=".65">
        <path d="M91 153l175-102 18 11-169 101M105 148l169-101 18 11-169 100M315 90l120 72-7 5-119-72"/>
      </g>

      <!-- chimney -->
      <path d="M337 106V58L368 64V121" fill="#e9e7e1" stroke="#171717" stroke-width="2"/>
      <path d="M332 57L372 63L372 72L331 67Z" fill="#242424" stroke="#151515" stroke-width="1.2"/>
      <g fill="none" stroke="#3c3c3c" stroke-width=".7">
        <path d="M338 70h29M338 81h29M338 93h29M338 105h29"/>
        <path d="M352 69v11M345 81v12M361 93v12M344 106v11"/>
      </g>

      <!-- gable front -->
      <path d="M194 164L256 116L318 164Z" fill="#eeece7" stroke="#171717" stroke-width="2.1"/>
      <path d="M203 159L256 122L309 159Z" fill="url(#brick)" opacity=".74"/>
      <path d="M194 164H318" stroke="#101010" stroke-width="3"/>
      <path d="M205 158L256 125L307 158" fill="none" stroke="#f8f7f2" stroke-width="2.5"/>

      <!-- gable window -->
      <rect x="240" y="132" width="32" height="30" fill="#f8f7f3" stroke="#171717" stroke-width="2"/>
      <path d="M256 133V161M241 147H271" stroke="#222" stroke-width="1.2"/>
      <path d="M236 162h40" stroke="#111" stroke-width="2"/>
      <path d="M243 159l13-14 16 14M244 150l12-7 17 8" fill="none" stroke="#666" stroke-width=".55"/>
    </g>

    <!-- corner quoins -->
    <g fill="#efede7" stroke="#222" stroke-width=".9">
      <path d="M88 184h13v18H88Z M88 220h13v18H88Z M88 256h13v18H88Z M88 292h13v18H88Z M88 328h13v18H88Z M88 364h13v18H88Z"/>
      <path d="M411 184h13v18h-13Z M411 220h13v18h-13Z M411 256h13v18h-13Z M411 292h13v18h-13Z M411 328h13v18h-13Z M411 364h13v18h-13Z"/>
    </g>

    <!-- windows helper pattern -->
    <g id="window" stroke="#171717" stroke-linejoin="round">
      <path d="M-2 -3H34V43H-2Z" fill="#efede7" stroke-width="2"/>
      <rect x="2" y="2" width="30" height="37" fill="#f8f8f5" stroke-width="1.7"/>
      <path d="M17 2V39M2 20H32" fill="none" stroke-width="1.25"/>
      <path d="M17 2v18M2 2h15M17 20v19M17 20h15" fill="none" stroke="#888" stroke-width=".42"/>
      <path d="M-6 44H40" stroke-width="3"/>
      <path d="M-2 41H34" stroke="#656565" stroke-width=".55"/>
    </g>

    <g filter="url(#pencil)">
      <use href="#window" x="111" y="178"/>
      <use href="#window" x="157" y="178"/>
      <use href="#window" x="321" y="178"/>
      <use href="#window" x="367" y="178"/>
      <use href="#window" x="111" y="275"/>
      <use href="#window" x="157" y="275"/>
      <use href="#window" x="321" y="275"/>
      <use href="#window" x="367" y="275"/>
    </g>

    <!-- window trim details -->
    <g fill="none" stroke="#565656" stroke-width=".55">
      <path d="M112 181h32M158 181h32M322 181h32M368 181h32"/>
      <path d="M112 278h32M158 278h32M322 278h32M368 278h32"/>
      <path d="M111 216l34-34M157 216l34-34M321 216l34-34M367 216l34-34"/>
    </g>

    <!-- floor and foundation -->
    <path d="M101 382H411" stroke="#101010" stroke-width="3"/>
    <path d="M105 390H407V400H105Z" fill="#ddd9d0" stroke="#222" stroke-width="1.5"/>
    <path d="M105 394h302" stroke="#555" stroke-width=".6"/>

    <!-- porch -->
    <g filter="url(#pencil)">
      <path d="M181 382L195 343L317 343L331 382" fill="#efede7" stroke="#171717" stroke-width="2"/>
      <path d="M174 382H338" stroke="#0d0d0d" stroke-width="3.5"/>
      <path d="M186 364H326" stroke="#252525" stroke-width="1.2"/>
      <path d="M194 381V335M318 381V335" stroke="#161616" stroke-width="3"/>
      <path d="M191 336H321" stroke="#111" stroke-width="4"/>
      <path d="M190 332H322" stroke="#555" stroke-width=".8"/>
      <path d="M211 381V346M229 381V346M283 381V346M301 381V346" stroke="#292929" stroke-width="2"/>
      <path d="M205 380l21-34M224 380l22-34M307 380l-22-34M288 380l-22-34" stroke="#656565" stroke-width=".6"/>

      <!-- entrance -->
      <rect x="236" y="273" width="40" height="61" fill="#d9d6cf" stroke="#111" stroke-width="2"/>
      <rect x="241" y="279" width="30" height="55" fill="#f8f7f2" stroke="#202020" stroke-width="1.4"/>
      <path d="M256 279V334M241 306H271" stroke="#292929" stroke-width="1"/>
      <path d="M245 282l9 10M267 282l-8 10M245 329l10-13M267 329l-9-13" stroke="#777" stroke-width=".45"/>
      <circle cx="253" cy="307" r="1.3" fill="#111"/>
      <circle cx="259" cy="307" r="1.3" fill="#111"/>
      <path d="M230 334H282" stroke="#101010" stroke-width="2.5"/>
      <path d="M230 334L236 324H276L282 334Z" fill="#f7f5f0" stroke="#222"/>
      <path d="M231 340h50M236 346h40M241 352h30M246 358h20M250 364h12" stroke="#222" stroke-width="1.4"/>

      <!-- lamp -->
      <path d="M219 285h11M224.5 285v7" stroke="#111" stroke-width="1.6"/>
      <path d="M220 292h9l-2 9h-5Z" fill="#efede7" stroke="#111" stroke-width="1"/>
      <path d="M427 286h-9M422.5 286v7M418 293h9l-2 9h-5Z" fill="#efede7" stroke="#111" stroke-width="1"/>
    </g>

    <!-- walkway -->
    <path d="M246 364L226 424H356L266 364Z" fill="#eae7df" stroke="#292929" stroke-width="1.4"/>
    <path d="M246 364L226 424H356L266 364Z" fill="url(#paving)" opacity=".65"/>

    <!-- shrubs and foreground -->
    <g fill="#f6f5f1" stroke="#252525" stroke-linecap="round" stroke-linejoin="round" filter="url(#pencil)">
      <path d="M118 397C104 398 101 386 111 381C104 370 119 366 127 373C132 360 147 366 145 379C158 380 160 394 146 397C139 404 125 402 118 397Z" stroke-width="1.2"/>
      <path d="M364 398C350 397 348 385 358 379C352 368 367 364 376 371C381 358 396 364 395 377C409 378 412 393 398 398C388 404 373 403 364 398Z" stroke-width="1.2"/>
      <path d="M161 400C151 396 154 385 162 383C158 373 170 369 177 377C184 369 194 378 189 386C199 392 191 402 180 400Z" stroke-width="1"/>
      <path d="M326 401C318 394 324 384 332 383C328 373 340 369 347 378C354 370 364 380 358 388C367 394 358 403 347 401Z" stroke-width="1"/>
    </g>
    <g fill="none" stroke="#555" stroke-width=".65">
      <path d="M111 386q17 5 33-2M119 376q11 12 25 9M359 383q16 7 33-3M367 374q12 12 27 8"/>
      <path d="M157 387q14 6 28-1M323 388q15 6 29-2"/>
    </g>
    <g fill="#181818">
      <circle cx="121" cy="386" r="1.5"/><circle cx="132" cy="378" r="1.2"/>
      <circle cx="139" cy="390" r="1.4"/><circle cx="374" cy="387" r="1.5"/>
      <circle cx="385" cy="378" r="1.2"/><circle cx="394" cy="392" r="1.4"/>
      <circle cx="168" cy="389" r="1.1"/><circle cx="178" cy="393" r="1.2"/>
      <circle cx="337" cy="390" r="1.1"/><circle cx="348" cy="393" r="1.2"/>
    </g>

    <!-- lawn and perspective strokes -->
    <g fill="none" stroke-linecap="round" opacity=".62">
      <path d="M16 425C74 416 113 432 181 421C229 414 276 433 333 420C392 408 439 428 497 416"
            stroke="#272727" stroke-width="1.1"/>
      <path d="M24 438c29-9 55 2 83-5m201 1c25 7 49-3 74 2m39-12c15 4 28 1 44-5"
            stroke="#555" stroke-width=".75"/>
      <path d="M39 457l17-16m4 19l19-23m-60 33l23-28m409 7l18-21m-43 28l23-29"
            stroke="#333" stroke-width=".8"/>
    </g>

    <!-- scale bar and notes -->
    <g stroke="#222" stroke-width=".8">
      <path d="M49 461H183"/>
      <path d="M49 456V466M85 457V465M121 457V465M157 457V465M183 456V466"/>
      <rect x="49" y="457" width="36" height="8" fill="#171717"/>
      <rect x="85" y="457" width="36" height="8" fill="#f8f7f3"/>
      <rect x="121" y="457" width="36" height="8" fill="#171717"/>
      <rect x="157" y="457" width="26" height="8" fill="#f8f7f3"/>
    </g>
    <g fill="#252525" font-family="Georgia, serif" text-anchor="middle">
      <text x="49" y="477" font-size="6">0</text>
      <text x="85" y="477" font-size="6">10</text>
      <text x="121" y="477" font-size="6">20</text>
      <text x="157" y="477" font-size="6">30</text>
      <text x="183" y="477" font-size="6">40</text>
      <text x="115" y="489" font-size="6" letter-spacing="1">SCALE IN FEET</text>
    </g>
    <g fill="#252525" font-family="Georgia, serif" text-anchor="end">
      <text x="473" y="454" font-size="7" letter-spacing="1.2">ARCHITECTURAL STUDY</text>
      <text x="473" y="466" font-size="6.5" letter-spacing=".8">HAND-DRAWN ELEVATION</text>
      <text x="473" y="479" font-size="6.5">NO. 12 / A—1</text>
    </g>

    <!-- paper grain overlay -->
    <rect x="7" y="7" width="498" height="498" fill="transparent" filter="url(#paperNoise)" pointer-events="none"/>
  </svg>`;
}