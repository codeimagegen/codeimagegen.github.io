async function render(stage) {
  stage.replaceChildren();
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#d7c5a5;";
  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img" aria-label="A stone mushroom beside a giraffe">
    <defs>
      <linearGradient id="sky" x2="0" y2="1">
        <stop stop-color="#a8c2c0"/><stop offset=".63" stop-color="#e7d6b5"/><stop offset="1" stop-color="#d5bb91"/>
      </linearGradient>
      <linearGradient id="rockStem" x1="0" x2="1" y2=".2">
        <stop stop-color="#736f63"/><stop offset=".24" stop-color="#c6bda8"/><stop offset=".57" stop-color="#aaa28f"/><stop offset="1" stop-color="#69665d"/>
      </linearGradient>
      <linearGradient id="rockCap" x1=".15" y1="0" x2=".8" y2="1">
        <stop stop-color="#d0c7b2"/><stop offset=".28" stop-color="#999281"/><stop offset=".65" stop-color="#6c6a61"/><stop offset="1" stop-color="#484a46"/>
      </linearGradient>
      <linearGradient id="capUnderside" x2="0" y2="1">
        <stop stop-color="#625f55"/><stop offset=".5" stop-color="#a49a83"/><stop offset="1" stop-color="#777364"/>
      </linearGradient>
      <linearGradient id="hide" x1="0" y1="0" x2="1" y2=".3">
        <stop stop-color="#9c5c2e"/><stop offset=".35" stop-color="#d49a50"/><stop offset=".68" stop-color="#c1813f"/><stop offset="1" stop-color="#784727"/>
      </linearGradient>
      <linearGradient id="leg" x2="1">
        <stop stop-color="#784b2d"/><stop offset=".45" stop-color="#dda354"/><stop offset="1" stop-color="#8a542f"/>
      </linearGradient>
      <radialGradient id="sunlight">
        <stop stop-color="#f2e6c7" stop-opacity=".8"/><stop offset="1" stop-color="#f2e6c7" stop-opacity="0"/>
      </radialGradient>
      <filter id="softShadow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="7"/>
      </filter>
      <filter id="grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="2" seed="8" result="noise"/>
        <feColorMatrix in="noise" type="saturate" values="0" result="mono"/>
        <feComponentTransfer in="mono" result="faint">
          <feFuncA type="table" tableValues="0 .12"/>
        </feComponentTransfer>
        <feBlend in="SourceGraphic" in2="faint" mode="soft-light"/>
      </filter>
      <clipPath id="bodyClip"><path d="M339 292 C350 276 387 270 414 283 C432 292 437 313 425 328 C412 343 367 344 345 329 C333 321 331 305 339 292Z"/></clipPath>
      <clipPath id="neckClip"><path d="M369 294 C369 263 368 225 367 191 C366 158 371 128 384 112 C393 101 409 104 413 117 C418 132 406 152 402 174 C398 199 405 239 403 289Z"/></clipPath>
    </defs>

    <rect width="512" height="512" fill="url(#sky)"/>
    <ellipse cx="374" cy="178" rx="164" ry="128" fill="url(#sunlight)"/>
    <path d="M0 285 Q63 258 126 281 T255 277 T390 276 T512 265 L512 390 L0 390Z" fill="#a8a286" opacity=".58"/>
    <path d="M0 326 Q91 307 164 325 T311 317 T512 321 L512 420 L0 420Z" fill="#7f8069" opacity=".52"/>
    <path d="M0 378 Q110 359 221 378 T512 366 L512 512 L0 512Z" fill="#80785f"/>
    <path d="M0 419 Q125 397 250 416 T512 404 L512 512 L0 512Z" fill="#686a55" opacity=".55"/>
    <g fill="#535d4b" opacity=".5">
      <path d="M18 327q3-33 7-48 8 20 8 48zm16 4q8-28 20-37-3 19-7 39z"/>
      <path d="M469 323q5-36 12-54 7 25 5 54zm-18 5q-2-23-14-35 1 21 6 38z"/>
      <path d="M105 339q3-24 11-34 5 18 1 36z"/>
    </g>

    <!-- The broad, weathered stone cap -->
    <ellipse cx="201" cy="397" rx="134" ry="18" fill="#3d4039" opacity=".45" filter="url(#softShadow)"/>
    <path d="M158 211 C155 235 151 264 154 296 L142 367 Q141 381 157 386 Q193 399 238 384 Q251 379 247 365 L237 296 C241 264 240 236 234 211Z" fill="url(#rockStem)" filter="url(#grain)"/>
    <path d="M160 233 Q188 246 235 229 M155 270 Q188 282 239 266 M151 320 Q192 331 244 314 M146 359 Q191 369 247 354" fill="none" stroke="#5b5a50" stroke-width="3" opacity=".35"/>
    <path d="M169 221 Q173 270 166 334 M222 230 Q217 283 229 345" fill="none" stroke="#e1d4bb" stroke-width="4" opacity=".2"/>
    <path d="M88 204 C95 161 145 133 204 132 C268 130 318 161 329 198 C336 222 313 245 282 254 C240 266 151 260 111 242 C92 234 83 221 88 204Z" fill="url(#rockCap)" filter="url(#grain)"/>
    <path d="M89 205 C112 223 147 229 205 230 C261 231 302 220 329 198 C325 224 304 243 279 250 C230 265 153 258 111 241 C96 235 88 221 89 205Z" fill="url(#capUnderside)" opacity=".94"/>
    <path d="M100 205 Q202 238 318 202 M117 218 Q205 247 298 218 M143 228 Q210 250 274 230" fill="none" stroke="#d2c4a7" stroke-width="2" opacity=".48"/>
    <path d="M119 176 Q145 148 182 146 M224 145 Q267 151 292 176" fill="none" stroke="#e5dbc4" stroke-width="5" opacity=".3"/>
    <g fill="#4f5048" opacity=".48">
      <ellipse cx="133" cy="192" rx="9" ry="4"/><ellipse cx="168" cy="164" rx="6" ry="3"/>
      <ellipse cx="244" cy="174" rx="10" ry="4"/><ellipse cx="286" cy="197" rx="7" ry="4"/>
      <ellipse cx="207" cy="213" rx="8" ry="3"/><ellipse cx="188" cy="146" rx="4" ry="3"/>
    </g>
    <g fill="#d3c8b2" opacity=".55">
      <circle cx="112" cy="198" r="2"/><circle cx="152" cy="181" r="2.5"/><circle cx="270" cy="188" r="2"/>
      <circle cx="224" cy="156" r="2"/><circle cx="302" cy="210" r="2.5"/><circle cx="174" cy="238" r="2"/>
    </g>

    <!-- Giraffe shadow and legs -->
    <ellipse cx="383" cy="383" rx="76" ry="13" fill="#333a30" opacity=".45" filter="url(#softShadow)"/>
    <path d="M348 319 C349 342 345 365 343 383 L355 383 C362 359 367 342 370 328Z" fill="url(#leg)"/>
    <path d="M378 329 C380 350 378 368 377 386 L390 386 C396 363 398 343 396 326Z" fill="url(#leg)"/>
    <path d="M407 326 C413 347 420 367 423 383 L435 380 C434 356 427 335 420 318Z" fill="url(#leg)"/>
    <path d="M339 380 Q347 376 357 381 L359 389 Q348 393 339 389Z M374 383 Q384 379 393 384 L394 392 Q383 396 374 391Z M420 379 Q429 376 437 379 L440 387 Q430 392 422 388Z" fill="#47382c"/>
    <!-- Body -->
    <path d="M339 292 C350 276 387 270 414 283 C432 292 437 313 425 328 C412 343 367 344 345 329 C333 321 331 305 339 292Z" fill="url(#hide)"/>
    <g clip-path="url(#bodyClip)" fill="#68452d" opacity=".93">
      <path d="M343 290l17-8 12 8-4 13-18 4-10-7z"/><path d="M378 281l17-4 10 10-5 13-19 2-8-10z"/>
      <path d="M409 291l17 5 3 13-13 8-11-8z"/><path d="M343 312l14-7 14 8-2 15-18 5-10-9z"/>
      <path d="M376 310l16-8 13 8-2 14-19 7-10-9z"/><path d="M408 316l17-7 7 12-12 14-13-6z"/>
    </g>
    <!-- Long neck -->
    <path d="M369 294 C369 263 368 225 367 191 C366 158 371 128 384 112 C393 101 409 104 413 117 C418 132 406 152 402 174 C398 199 405 239 403 289Z" fill="url(#hide)"/>
    <g clip-path="url(#neckClip)" fill="#68452d">
      <path d="M369 160l12-9 12 6-2 17-14 6-9-8z"/><path d="M397 125l15 3 5 13-12 9-12-8z"/>
      <path d="M370 188l15-7 12 8-2 15-16 6-9-9z"/><path d="M391 216l12-7 9 9-5 15-13 3-7-10z"/>
      <path d="M371 246l14-8 14 8-2 15-17 7-10-9z"/><path d="M389 272l14-6 9 12-8 13-15-4-6-8z"/>
    </g>
    <!-- Head, muzzle, ears and ossicones -->
    <path d="M386 117 C381 108 375 100 368 98 Q376 95 389 105 M407 113 Q416 102 427 103 Q420 112 412 120" fill="#b77a40" stroke="#754a2d" stroke-width="2"/>
    <path d="M388 111 L385 96 Q384 91 388 90 Q392 90 392 96 L394 108 M405 110 L408 95 Q409 90 413 91 Q416 93 413 98 L410 114" fill="#bc8144" stroke="#70462d" stroke-width="2"/>
    <circle cx="388" cy="89" r="4" fill="#5a4634"/><circle cx="413" cy="90" r="4" fill="#5a4634"/>
    <path d="M383 113 C390 104 404 103 411 112 C416 120 412 132 405 138 C399 143 388 138 384 131 C380 125 380 118 383 113Z" fill="url(#hide)"/>
    <path d="M384 124 C374 126 367 132 368 138 C369 144 381 145 393 140 L402 134 L398 125Z" fill="#c58b50"/>
    <path d="M369 136 Q379 140 391 135" fill="none" stroke="#72462d" stroke-width="2"/>
    <ellipse cx="371" cy="137" rx="2.3" ry="1.5" fill="#372d25"/>
    <circle cx="391" cy="117" r="2.2" fill="#251f1a"/><circle cx="391.5" cy="116.5" r=".7" fill="#fff2d6"/>
    <path d="M385 124 Q391 128 397 125" fill="none" stroke="#69462f" stroke-width="1.4"/>
    <path d="M390 112l7-5 7 6-3 9-9 1-5-5z" fill="#70472e" opacity=".9"/>
    <path d="M353 300 Q364 286 379 286" fill="none" stroke="#f0bd75" stroke-width="4" opacity=".35"/>

    <!-- Small stones and foreground grasses -->
    <g fill="#b9ad91" opacity=".8">
      <ellipse cx="72" cy="391" rx="13" ry="5"/><ellipse cx="286" cy="389" rx="10" ry="4"/>
      <ellipse cx="463" cy="401" rx="16" ry="5"/><ellipse cx="311" cy="403" rx="7" ry="3"/>
    </g>
    <g stroke="#4d5943" stroke-width="2" fill="none" opacity=".8">
      <path d="M24 403q-3-20 3-30m-3 30q8-16 15-19m-15 19q-7-12-12-14"/>
      <path d="M483 405q1-24 8-32m-8 32q-2-16-11-21m11 21q8-14 16-16"/>
      <path d="M301 402q-1-14 4-22m-4 22q-6-9-11-10"/>
    </g>
    <rect width="512" height="512" fill="transparent" stroke="#594f40" stroke-opacity=".18" stroke-width="2"/>
  </svg>`;
}