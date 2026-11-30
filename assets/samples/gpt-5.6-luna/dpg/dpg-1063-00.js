async function render(stage) {
  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img" aria-label="Pristine white modern bathroom">
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset="0.72" stop-color="#f7f8f8"/>
        <stop offset="1" stop-color="#eceff0"/>
      </linearGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#e4e7e7"/>
        <stop offset="1" stop-color="#bfc5c7"/>
      </linearGradient>
      <linearGradient id="tubBody" x1="0" y1="0" x2="0.15" y2="1">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset="0.45" stop-color="#f7f8f7"/>
        <stop offset="1" stop-color="#cdd2d2"/>
      </linearGradient>
      <linearGradient id="tubRim" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset="1" stop-color="#dfe3e3"/>
      </linearGradient>
      <linearGradient id="ceramic" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset="0.55" stop-color="#f4f5f4"/>
        <stop offset="1" stop-color="#c8cecf"/>
      </linearGradient>
      <linearGradient id="chrome" x1="0" y1="0" x2="0.9" y2="1">
        <stop offset="0" stop-color="#6e7779"/>
        <stop offset="0.14" stop-color="#f9ffff"/>
        <stop offset="0.3" stop-color="#8b9698"/>
        <stop offset="0.52" stop-color="#ffffff"/>
        <stop offset="0.72" stop-color="#697477"/>
        <stop offset="1" stop-color="#dce5e6"/>
      </linearGradient>
      <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#ffffff" stop-opacity=".35"/>
        <stop offset=".5" stop-color="#d7e6e9" stop-opacity=".18"/>
        <stop offset="1" stop-color="#8ba4a8" stop-opacity=".32"/>
      </linearGradient>
      <radialGradient id="lightPool">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".8"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
      </radialGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
        <feGaussianBlur stdDeviation="6"/>
      </filter>
      <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="2"/>
      </filter>
      <pattern id="smallTile" width="58" height="35" patternUnits="userSpaceOnUse">
        <rect width="58" height="35" fill="#d7dbdc"/>
        <path d="M0 0H58M0 35H58M0 0V35M58 0V35" stroke="#f4f6f6" stroke-width="2"/>
        <path d="M2 33L55 2" stroke="#c5cbcc" stroke-width=".7" opacity=".65"/>
      </pattern>
    </defs>

    <!-- architectural shell -->
    <rect width="512" height="512" fill="#f4f5f5"/>
    <path d="M0 0H512V328L438 344H0Z" fill="url(#wall)"/>
    <path d="M0 328L438 344L512 325V512H0Z" fill="url(#floor)"/>
    <path d="M0 328L438 344L512 325V512H0Z" fill="url(#smallTile)" opacity=".54"/>
    
    <!-- subtle wall panels and corners -->
    <path d="M0 88H512M0 238H512" stroke="#e8ebeb" stroke-width="1"/>
    <path d="M382 0V339" stroke="#e3e7e7" stroke-width="2"/>
    <path d="M5 0V329" stroke="#eef0f0" stroke-width="5"/>
    <path d="M0 327L438 343L512 324" fill="none" stroke="#c8cdce" stroke-width="3"/>
    
    <!-- perspective floor grout -->
    <g stroke="#b8bec0" stroke-width="1.2" opacity=".75" fill="none">
      <path d="M0 384L473 397"/>
      <path d="M0 443L502 449"/>
      <path d="M0 492L512 495"/>
      <path d="M72 330L34 512"/>
      <path d="M177 334L170 512"/>
      <path d="M283 338L310 512"/>
      <path d="M390 341L451 512"/>
    </g>

    <!-- window -->
    <rect x="53" y="39" width="164" height="174" rx="2" fill="#cbd4d5" opacity=".3" filter="url(#soft)"/>
    <rect x="58" y="31" width="154" height="171" fill="#f9ffff" stroke="#d7dddd" stroke-width="7"/>
    <rect x="65" y="38" width="140" height="157" fill="url(#glass)"/>
    <path d="M65 124H205M135 38V195" stroke="#d1dadb" stroke-width="5"/>
    <path d="M67 42L201 190M199 43L69 190" stroke="#ffffff" opacity=".55" stroke-width="2"/>
    <path d="M79 164C99 142 107 119 119 145C130 169 148 146 162 119C175 95 188 111 203 92V195H65Z" fill="#bed1ca" opacity=".6"/>
    <path d="M65 38H205" stroke="#ffffff" stroke-width="5"/>
    
    <!-- sunlight -->
    <path d="M69 201L205 201L370 440L126 426Z" fill="#fffde8" opacity=".12"/>
    <ellipse cx="292" cy="402" rx="190" ry="63" fill="url(#lightPool)" opacity=".5"/>
    
    <!-- minimal wall art -->
    <rect x="269" y="72" width="66" height="88" fill="#fdfdfc" stroke="#d9dddd" stroke-width="3"/>
    <path d="M282 143C287 113 299 112 305 126C311 141 320 105 328 89" fill="none" stroke="#8fa19e" stroke-width="2"/>
    <path d="M280 139C295 132 303 136 315 126" fill="none" stroke="#bdcbc8" stroke-width="1"/>
    <rect x="348" y="81" width="13" height="78" rx="6" fill="#d7dddd"/>
    <path d="M354 88V151" stroke="#aab7b7" stroke-width="2"/>
    
    <!-- floor shadows -->
    <ellipse cx="285" cy="437" rx="142" ry="22" fill="#606b6d" opacity=".2" filter="url(#shadow)"/>
    <ellipse cx="437" cy="447" rx="57" ry="13" fill="#647072" opacity=".23" filter="url(#shadow)"/>

    <!-- freestanding bathtub -->
    <path d="M135 286C145 273 166 269 200 269H346C370 269 385 280 389 298L386 356C380 387 351 405 309 410L207 410C166 406 139 391 132 365Z" fill="#899395" opacity=".26" filter="url(#shadow)"/>
    <path d="M130 286C146 275 164 269 199 269H344C369 269 383 279 388 296L386 346C383 376 359 396 323 404C286 412 207 410 176 397C147 385 133 367 130 343Z" fill="url(#tubBody)" stroke="#c7cdcd" stroke-width="2"/>
    <ellipse cx="260" cy="290" rx="126" ry="28" fill="url(#tubRim)" stroke="#cbd1d1" stroke-width="2"/>
    <ellipse cx="260" cy="290" rx="109" ry="19" fill="#e1e6e5"/>
    <ellipse cx="260" cy="290" rx="103" ry="16" fill="#b9c2c1" opacity=".42"/>
    <path d="M148 296C160 309 186 316 245 318C306 320 359 309 375 296" fill="none" stroke="#fff" stroke-width="5" opacity=".68"/>
    <path d="M160 352C183 379 227 385 294 382C338 380 365 365 376 346" fill="none" stroke="#b8c0c0" stroke-width="2" opacity=".7"/>
    <path d="M164 367L157 424M349 369L355 422" stroke="url(#chrome)" stroke-width="7"/>
    <path d="M150 421L170 421M346 420L365 420" stroke="#758082" stroke-width="4" stroke-linecap="round"/>
    <!-- tub faucet -->
    <path d="M369 281V234C369 222 377 215 387 215H397" fill="none" stroke="url(#chrome)" stroke-width="7" stroke-linecap="round"/>
    <path d="M386 215V205" stroke="url(#chrome)" stroke-width="5"/>
    <ellipse cx="390" cy="204" rx="9" ry="3" fill="#d6dddd" stroke="#707a7c" stroke-width="1"/>
    <circle cx="369" cy="254" r="5" fill="url(#chrome)"/>

    <!-- vanity -->
    <path d="M391 333H488L495 351H388Z" fill="#b3bcbd" opacity=".32" filter="url(#shadow)"/>
    <path d="M390 322H490V354H390Z" fill="url(#ceramic)" stroke="#c7cece" stroke-width="2"/>
    <path d="M399 322C407 310 425 307 441 307H474C484 308 488 314 490 322Z" fill="#fff" stroke="#d2d8d8" stroke-width="2"/>
    <ellipse cx="441" cy="317" rx="31" ry="7" fill="#d5dbda"/>
    <ellipse cx="441" cy="316" rx="27" ry="5" fill="#aab5b4" opacity=".5"/>
    <path d="M389 354H489V430C468 440 417 440 390 430Z" fill="url(#ceramic)" stroke="#c5cccc" stroke-width="2"/>
    <path d="M400 367H478M400 400H478" stroke="#d0d5d5" stroke-width="2"/>
    <path d="M441 363V376M441 396V409" stroke="#9ca7a8" stroke-width="2"/>
    <path d="M430 307V291C430 282 437 278 445 278C453 278 458 284 458 292V306" fill="none" stroke="url(#chrome)" stroke-width="6" stroke-linecap="round"/>
    <path d="M435 292H454" stroke="#778284" stroke-width="2"/>
    
    <!-- towel rail -->
    <path d="M410 229H486" stroke="url(#chrome)" stroke-width="5" stroke-linecap="round"/>
    <path d="M410 225V236M486 225V236" stroke="#7b8586" stroke-width="3"/>
    <path d="M420 233V273C432 280 463 280 476 271V233" fill="#edf2f0" stroke="#d1d9d7" stroke-width="2"/>
    <path d="M426 238V269M434 238V273M466 238V273" stroke="#d5dfdc" stroke-width="1"/>

    <!-- small plant -->
    <path d="M31 321H87L81 371H37Z" fill="url(#ceramic)" stroke="#c6cece" stroke-width="2"/>
    <path d="M58 322C51 296 37 291 29 278M59 322C62 296 78 279 88 272M58 322C47 302 48 279 53 263" fill="none" stroke="#759388" stroke-width="4" stroke-linecap="round"/>
    <path d="M29 278C22 264 32 253 45 267C47 279 39 285 29 278ZM88 272C96 258 107 266 99 280C95 286 88 282 88 272ZM53 263C48 247 60 242 66 255C66 264 59 268 53 263Z" fill="#9eb6a8"/>
    
    <!-- foreground highlights -->
    <path d="M24 498L117 498" stroke="#f6f8f7" stroke-width="3" opacity=".8"/>
    <path d="M394 475L492 475" stroke="#f5f7f7" stroke-width="3" opacity=".7"/>
  </svg>`;
}