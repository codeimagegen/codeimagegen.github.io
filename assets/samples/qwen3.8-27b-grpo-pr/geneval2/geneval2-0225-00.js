async function render(stage) {
  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#d8c7b2"/>
        <stop offset="1" stop-color="#a98d73"/>
      </linearGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#8b6249"/>
        <stop offset="1" stop-color="#4b3027"/>
      </linearGradient>
      <radialGradient id="cookie" cx=".38" cy=".27">
        <stop offset="0" stop-color="#e8b866"/>
        <stop offset=".65" stop-color="#bd7130"/>
        <stop offset="1" stop-color="#713719"/>
      </radialGradient>
      <linearGradient id="pigSkin" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#ffd0c5"/>
        <stop offset=".55" stop-color="#e99591"/>
        <stop offset="1" stop-color="#a95659"/>
      </linearGradient>
      <linearGradient id="brownFur" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#b97543"/>
        <stop offset=".55" stop-color="#784025"/>
        <stop offset="1" stop-color="#352017"/>
      </linearGradient>
      <linearGradient id="creamFur" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#fff1cf"/>
        <stop offset=".65" stop-color="#c99b67"/>
        <stop offset="1" stop-color="#755035"/>
      </linearGradient>
      <filter id="softShadow" x="-30%" y="-30%" width="160%" height="180%">
        <feGaussianBlur stdDeviation="7"/>
      </filter>
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="8"/>
        <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 .10 0"/>
      </filter>
      <filter id="fur">
        <feTurbulence type="fractalNoise" baseFrequency=".18" numOctaves="3" seed="12" result="noise"/>
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="3"/>
      </filter>
    </defs>

    <rect width="512" height="512" fill="url(#wall)"/>
    <path d="M0 350 Q150 325 290 352 T512 338 V512 H0Z" fill="url(#floor)"/>
    <path d="M0 384 Q160 354 300 383 T512 370" fill="none" stroke="#d79b6b" stroke-opacity=".18" stroke-width="4"/>
    <ellipse cx="254" cy="454" rx="222" ry="35" fill="#1d120d" opacity=".45" filter="url(#softShadow)"/>

    <!-- giant cookie behind the animals -->
    <ellipse cx="266" cy="236" rx="194" ry="182" fill="#452010" opacity=".48" filter="url(#softShadow)"/>
    <circle cx="266" cy="216" r="176" fill="url(#cookie)" stroke="#6e3218" stroke-width="7"/>
    <circle cx="266" cy="216" r="160" fill="none" stroke="#f0bd6d" stroke-opacity=".38" stroke-width="5"/>
    <circle cx="266" cy="216" r="150" fill="#9b4f25" opacity=".18" filter="url(#grain)"/>
    <g fill="#4d2418" stroke="#2d150f" stroke-width="2">
      <ellipse cx="163" cy="128" rx="19" ry="14" transform="rotate(-27 163 128)"/>
      <ellipse cx="249" cy="96" rx="17" ry="13" transform="rotate(22 249 96)"/>
      <ellipse cx="337" cy="132" rx="21" ry="14" transform="rotate(37 337 132)"/>
      <ellipse cx="390" cy="212" rx="16" ry="20" transform="rotate(16 390 212)"/>
      <ellipse cx="300" cy="193" rx="20" ry="14" transform="rotate(-34 300 193)"/>
      <ellipse cx="208" cy="218" rx="16" ry="21" transform="rotate(44 208 218)"/>
      <ellipse cx="145" cy="247" rx="21" ry="13" transform="rotate(-18 145 247)"/>
      <ellipse cx="264" cy="299" rx="18" ry="14" transform="rotate(20 264 299)"/>
      <ellipse cx="352" cy="299" rx="18" ry="13" transform="rotate(-31 352 299)"/>
      <ellipse cx="247" cy="165" rx="10" ry="8"/>
      <ellipse cx="351" cy="244" rx="11" ry="8"/>
    </g>
    <g fill="#f0bc6f" opacity=".38">
      <ellipse cx="190" cy="105" rx="42" ry="13" transform="rotate(-28 190 105)"/>
      <ellipse cx="294" cy="57" rx="31" ry="10" transform="rotate(16 294 57)"/>
      <ellipse cx="377" cy="170" rx="28" ry="11" transform="rotate(-24 377 170)"/>
    </g>

    <!-- left dog -->
    <g filter="url(#fur)">
      <ellipse cx="111" cy="390" rx="77" ry="89" fill="#392016" opacity=".5"/>
      <path d="M59 391 Q42 337 57 290 Q67 259 103 256 Q145 254 165 293 Q179 329 166 390Z" fill="url(#brownFur)" stroke="#301b13" stroke-width="5"/>
      <path d="M65 276 Q29 244 40 205 Q48 184 70 204 L99 254Z" fill="#69361f" stroke="#301b13" stroke-width="6"/>
      <path d="M139 269 Q170 224 193 231 Q207 237 188 267 L153 298Z" fill="#60301d" stroke="#301b13" stroke-width="6"/>
      <ellipse cx="113" cy="270" rx="58" ry="51" fill="url(#brownFur)" stroke="#301b13" stroke-width="5"/>
      <path d="M83 306 Q110 326 139 304 Q136 345 111 348 Q84 345 83 306Z" fill="#c48963"/>
      <ellipse cx="111" cy="310" rx="18" ry="13" fill="#251711"/>
      <ellipse cx="105" cy="306" rx="5" ry="3" fill="#fff" opacity=".75"/>
      <path d="M108 321 Q112 327 119 321" fill="none" stroke="#27140f" stroke-width="3"/>
      <ellipse cx="92" cy="271" rx="8" ry="11" fill="#16100d"/>
      <ellipse cx="135" cy="270" rx="8" ry="11" fill="#16100d"/>
      <circle cx="94" cy="268" r="2.8" fill="white"/>
      <circle cx="137" cy="267" r="2.8" fill="white"/>
      <path d="M63 372 Q45 401 65 416" fill="none" stroke="#7a4428" stroke-width="19" stroke-linecap="round"/>
      <path d="M149 363 Q170 395 158 415" fill="none" stroke="#704024" stroke-width="18" stroke-linecap="round"/>
      <path d="M75 411 Q65 445 75 456 M144 409 Q157 438 147 458" fill="none" stroke="#4a281a" stroke-width="20" stroke-linecap="round"/>
      <path d="M69 345 Q91 359 111 353" fill="none" stroke="#e1a06d" stroke-opacity=".45" stroke-width="6"/>
    </g>

    <!-- right dog -->
    <g filter="url(#fur)">
      <ellipse cx="398" cy="395" rx="73" ry="88" fill="#271a13" opacity=".55"/>
      <path d="M353 390 Q344 328 358 286 Q370 249 414 250 Q457 252 472 297 Q485 341 464 401Z" fill="url(#creamFur)" stroke="#38251b" stroke-width="5"/>
      <path d="M370 278 Q335 251 340 218 Q345 193 367 208 L398 254Z" fill="#85502d" stroke="#38251b" stroke-width="6"/>
      <path d="M443 274 Q478 231 496 250 Q506 263 480 294 L451 306Z" fill="#85502d" stroke="#38251b" stroke-width="6"/>
      <ellipse cx="415" cy="272" rx="58" ry="52" fill="url(#creamFur)" stroke="#38251b" stroke-width="5"/>
      <path d="M385 304 Q413 323 440 303 Q439 343 414 347 Q387 342 385 304Z" fill="#dca978"/>
      <ellipse cx="414" cy="309" rx="18" ry="13" fill="#271712"/>
      <ellipse cx="408" cy="305" rx="5" ry="3" fill="#fff" opacity=".8"/>
      <path d="M411 320 Q415 327 422 320" fill="none" stroke="#24140f" stroke-width="3"/>
      <ellipse cx="394" cy="271" rx="8" ry="11" fill="#18110d"/>
      <ellipse cx="437" cy="271" rx="8" ry="11" fill="#18110d"/>
      <circle cx="396" cy="268" r="2.8" fill="white"/>
      <circle cx="439" cy="268" r="2.8" fill="white"/>
      <path d="M358 376 Q342 397 355 418" fill="none" stroke="#aa7046" stroke-width="18" stroke-linecap="round"/>
      <path d="M457 369 Q475 394 465 417" fill="none" stroke="#a16b43" stroke-width="18" stroke-linecap="round"/>
      <path d="M376 411 Q363 443 374 460 M444 409 Q456 440 447 460" fill="none" stroke="#704329" stroke-width="20" stroke-linecap="round"/>
      <path d="M368 344 Q393 361 414 353" fill="none" stroke="#fff2cc" stroke-opacity=".6" stroke-width="7"/>
    </g>

    <!-- pig in front -->
    <g>
      <ellipse cx="266" cy="447" rx="108" ry="40" fill="#281411" opacity=".45" filter="url(#softShadow)"/>
      <path d="M185 405 Q174 357 198 329 Q224 302 268 310 Q315 303 344 332 Q366 356 348 410Z" fill="url(#pigSkin)" stroke="#713c3e" stroke-width="6"/>
      <path d="M196 346 Q168 317 181 283 Q190 264 213 286 L237 328Z" fill="#db8788" stroke="#713c3e" stroke-width="6"/>
      <path d="M331 343 Q354 300 382 307 Q400 313 379 345 L348 371Z" fill="#dc8889" stroke="#713c3e" stroke-width="6"/>
      <ellipse cx="268" cy="356" rx="78" ry="67" fill="url(#pigSkin)" stroke="#713c3e" stroke-width="6"/>
      <ellipse cx="269" cy="391" rx="48" ry="31" fill="#eeaaa3" stroke="#9e5a5b" stroke-width="4"/>
      <ellipse cx="250" cy="390" rx="11" ry="14" fill="#87484b"/>
      <ellipse cx="287" cy="390" rx="11" ry="14" fill="#87484b"/>
      <ellipse cx="245" cy="349" rx="9" ry="12" fill="#321c1c"/>
      <ellipse cx="293" cy="348" rx="9" ry="12" fill="#321c1c"/>
      <circle cx="247" cy="346" r="3" fill="white"/>
      <circle cx="295" cy="345" r="3" fill="white"/>
      <path d="M263 424 Q268 431 274 424" fill="none" stroke="#733c3e" stroke-width="4"/>
      <ellipse cx="208" cy="419" rx="20" ry="31" fill="#d98783" stroke="#713c3e" stroke-width="4"/>
      <ellipse cx="326" cy="420" rx="20" ry="31" fill="#d98783" stroke="#713c3e" stroke-width="4"/>
      <path d="M188 443 Q181 465 194 475 M340 443 Q347 465 334 475" fill="none" stroke="#713c3e" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="230" cy="374" rx="18" ry="9" fill="#f5b4a7" opacity=".55"/>
      <ellipse cx="306" cy="373" rx="18" ry="9" fill="#f5b4a7" opacity=".55"/>
    </g>
  </svg>`;
}