async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.position = "relative";

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("xmlns", svgNS);
  svg.style.display = "block";
  stage.appendChild(svg);

  svg.innerHTML = `
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#abcad1"/>
        <stop offset=".52" stop-color="#dce9d8"/>
        <stop offset="1" stop-color="#8d9d67"/>
      </linearGradient>
      <radialGradient id="sunlight" cx=".35" cy=".12" r=".85">
        <stop offset="0" stop-color="#fffde8" stop-opacity=".88"/>
        <stop offset=".52" stop-color="#fff8d0" stop-opacity=".25"/>
        <stop offset="1" stop-color="#4f5c38" stop-opacity=".18"/>
      </radialGradient>
      <linearGradient id="ground" x1="0" y1="0" x2=".15" y2="1">
        <stop offset="0" stop-color="#889455"/>
        <stop offset=".42" stop-color="#536337"/>
        <stop offset="1" stop-color="#313d27"/>
      </linearGradient>
      <linearGradient id="dinoSkin" x1=".1" y1=".1" x2=".85" y2=".9">
        <stop offset="0" stop-color="#718c52"/>
        <stop offset=".28" stop-color="#426538"/>
        <stop offset=".65" stop-color="#193d2a"/>
        <stop offset="1" stop-color="#122e24"/>
      </linearGradient>
      <linearGradient id="dinoNeck" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#173326"/>
        <stop offset=".38" stop-color="#4d7143"/>
        <stop offset=".7" stop-color="#789357"/>
        <stop offset="1" stop-color="#315237"/>
      </linearGradient>
      <linearGradient id="feather" x1="0" y1="0" x2=".8" y2="1">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset=".36" stop-color="#f5f5eb"/>
        <stop offset=".72" stop-color="#c7d1c4"/>
        <stop offset="1" stop-color="#8f9b91"/>
      </linearGradient>
      <linearGradient id="neckWhite" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#aebcb6"/>
        <stop offset=".28" stop-color="#fefef9"/>
        <stop offset=".62" stop-color="#ffffff"/>
        <stop offset="1" stop-color="#b8c4ba"/>
      </linearGradient>
      <linearGradient id="beak" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#333d32"/>
        <stop offset=".42" stop-color="#e3bd55"/>
        <stop offset="1" stop-color="#8e652a"/>
      </linearGradient>
      <filter id="blur"><feGaussianBlur stdDeviation="4"/></filter>
      <filter id="soft"><feGaussianBlur stdDeviation="1.3"/></filter>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="5"/>
        <feOffset dx="3" dy="7" result="o"/>
        <feColorMatrix in="o" type="matrix" values="0 0 0 0 0 0 0 0 0 .08 0 0 0 0 .04 0 0 0 .45 0"/>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <pattern id="skinTexture" width="16" height="16" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="3" r="1.5" fill="#9aa76b" opacity=".22"/>
        <circle cx="10" cy="4" r="2.2" fill="#061e18" opacity=".23"/>
        <ellipse cx="5" cy="11" rx="2.7" ry="1.7" fill="#a1ae6a" opacity=".13"/>
        <circle cx="14" cy="13" r="1.6" fill="#081d16" opacity=".28"/>
        <path d="M0 8 Q4 6 8 8T16 7" fill="none" stroke="#adc07a" stroke-opacity=".12" stroke-width=".8"/>
      </pattern>
      <clipPath id="dinoClip">
        <path d="M208 327 C210 284 225 243 245 205 C263 171 286 142 305 117 C313 106 315 93 316 74 C317 42 335 23 365 22 C390 21 409 38 406 58 C404 73 393 84 380 90 C389 107 388 128 375 145 C363 160 345 172 327 182 C309 192 299 212 296 239 C293 267 297 300 308 336 Z"/>
      </clipPath>
      <clipPath id="swanClip">
        <path d="M164 510 C137 487 133 451 148 421 C161 395 182 377 192 345 C203 311 205 272 193 237 C185 215 166 198 165 169 C164 136 184 111 212 105 C243 98 269 115 274 139 C278 161 267 177 251 186 C241 192 234 202 235 218 C237 245 259 267 280 290 C304 316 324 347 328 385 C332 426 315 474 283 512 Z"/>
      </clipPath>
    </defs>

    <rect width="512" height="512" fill="url(#sky)"/>
    <rect width="512" height="512" fill="url(#sunlight)"/>

    <g opacity=".55" filter="url(#blur)">
      <path d="M0 130 C40 93 69 105 102 139 C133 171 171 168 208 123 L221 206 L0 240Z" fill="#6f8d61"/>
      <path d="M329 163 C372 115 410 118 450 145 C480 165 498 155 512 141 L512 255 L329 242Z" fill="#57784b"/>
      <circle cx="52" cy="99" r="56" fill="#6b914d"/>
      <circle cx="108" cy="87" r="45" fill="#71935b"/>
      <circle cx="446" cy="97" r="63" fill="#6a8c51"/>
    </g>

    <g opacity=".82">
      <path d="M35 0 C43 92 51 179 48 314" stroke="#493f28" stroke-width="15" fill="none"/>
      <path d="M473 0 C460 98 459 197 469 329" stroke="#4a402a" stroke-width="18" fill="none"/>
      <path d="M100 0 C108 68 119 128 145 194" stroke="#55482d" stroke-width="10" fill="none"/>
      <path d="M30 61 C69 47 98 58 126 94 M470 72 C427 54 397 61 363 103" stroke="#50452c" stroke-width="6" fill="none"/>
    </g>

    <g fill="#466f3a">
      <circle cx="15" cy="32" r="33"/><circle cx="53" cy="47" r="34"/><circle cx="91" cy="27" r="39"/>
      <circle cx="124" cy="70" r="38"/><circle cx="80" cy="97" r="39"/><circle cx="22" cy="99" r="34"/>
      <circle cx="497" cy="34" r="41"/><circle cx="456" cy="46" r="34"/><circle cx="416" cy="23" r="34"/>
      <circle cx="392" cy="80" r="39"/><circle cx="447" cy="106" r="45"/><circle cx="505" cy="111" r="37"/>
    </g>
    <g fill="#83a65b" opacity=".65">
      <circle cx="34" cy="35" r="17"/><circle cx="72" cy="69" r="21"/><circle cx="113" cy="39" r="16"/>
      <circle cx="425" cy="41" r="19"/><circle cx="475" cy="67" r="20"/><circle cx="403" cy="100" r="17"/>
    </g>

    <path d="M0 287 C82 251 140 270 202 284 C292 304 399 244 512 279 L512 512 L0 512Z" fill="url(#ground)"/>
    <g opacity=".42" filter="url(#soft)" stroke-linecap="round">
      <path d="M0 369 Q96 328 181 367 T350 356 T512 339" fill="none" stroke="#b9bf77" stroke-width="11"/>
      <path d="M1 449 Q98 411 199 444 T397 425 T512 442" fill="none" stroke="#1e3425" stroke-width="17"/>
      <path d="M0 320 Q76 299 148 325 T290 327 T430 304 T512 315" fill="none" stroke="#d4d088" stroke-width="7"/>
    </g>

    <!-- Dinosaur shadow -->
    <ellipse cx="298" cy="378" rx="132" ry="28" fill="#172a20" opacity=".5" filter="url(#blur)"/>

    <!-- Dinosaur -->
    <g filter="url(#shadow)">
      <path d="M208 327 C210 284 225 243 245 205 C263 171 286 142 305 117 C313 106 315 93 316 74 C317 42 335 23 365 22 C390 21 409 38 406 58 C404 73 393 84 380 90 C389 107 388 128 375 145 C363 160 345 172 327 182 C309 192 299 212 296 239 C293 267 297 300 308 336 C335 329 363 338 383 355 L389 403 C365 408 341 400 322 385 L307 365 C286 365 261 358 239 346 Z" fill="url(#dinoSkin)"/>
      <path d="M208 327 C210 284 225 243 245 205 C263 171 286 142 305 117 C313 106 315 93 316 74 C317 42 335 23 365 22 C390 21 409 38 406 58 C404 73 393 84 380 90 C389 107 388 128 375 145 C363 160 345 172 327 182 C309 192 299 212 296 239 C293 267 297 300 308 336 Z" fill="url(#skinTexture)" opacity=".72"/>
      <path d="M229 330 C234 274 248 224 278 180 C299 149 331 122 342 81 C350 52 365 41 389 50" fill="none" stroke="url(#dinoNeck)" stroke-width="22" opacity=".78"/>
      <path d="M313 75 C332 73 353 77 379 69 C392 65 399 55 397 47" fill="none" stroke="#a6b96e" stroke-opacity=".4" stroke-width="3"/>
      <path d="M322 99 C343 102 362 98 381 87" fill="none" stroke="#0b281c" stroke-opacity=".7" stroke-width="3"/>
      <ellipse cx="378" cy="49" rx="5.4" ry="5.1" fill="#d9c65e"/>
      <circle cx="379" cy="49" r="2.5" fill="#101b13"/>
      <path d="M391 63 Q382 70 369 69" fill="none" stroke="#10291d" stroke-width="2"/>
      <path d="M246 341 C235 370 232 402 235 428 L257 428 C259 397 265 375 277 354" fill="#244b31"/>
      <path d="M347 357 C352 378 354 404 351 430 L373 430 C378 398 375 370 366 350" fill="#1c402c"/>
      <path d="M229 428 L263 428 Q258 438 241 438" fill="#152e23"/>
      <path d="M347 430 L379 430 Q373 440 355 439" fill="#132d21"/>
      <path d="M224 316 C241 300 270 299 291 315" fill="none" stroke="#a7b76d" stroke-opacity=".28" stroke-width="3"/>
      <path d="M241 334 C264 323 286 326 302 340" fill="none" stroke="#081f18" stroke-opacity=".42" stroke-width="3"/>
    </g>

    <!-- foreground foliage -->
    <g opacity=".7">
      <path d="M0 410 C45 370 77 397 111 426 C143 451 151 469 171 512 L0 512Z" fill="#29472e"/>
      <path d="M512 387 C466 377 431 405 398 448 C382 468 381 489 372 512 L512 512Z" fill="#25452d"/>
      <g fill="#698249">
        <ellipse cx="24" cy="416" rx="17" ry="7" transform="rotate(-35 24 416)"/>
        <ellipse cx="56" cy="400" rx="18" ry="8" transform="rotate(31 56 400)"/>
        <ellipse cx="83" cy="435" rx="22" ry="8" transform="rotate(-20 83 435)"/>
        <ellipse cx="473" cy="407" rx="21" ry="8" transform="rotate(-30 473 407)"/>
        <ellipse cx="445" cy="442" rx="22" ry="8" transform="rotate(32 445 442)"/>
      </g>
    </g>

    <!-- Swan -->
    <g filter="url(#shadow)">
      <path d="M164 510 C137 487 133 451 148 421 C161 395 182 377 192 345 C203 311 205 272 193 237 C185 215 166 198 165 169 C164 136 184 111 212 105 C243 98 269 115 274 139 C278 161 267 177 251 186 C241 192 234 202 235 218 C237 245 259 267 280 290 C304 316 324 347 328 385 C332 426 315 474 283 512 Z" fill="url(#feather)"/>
      <path d="M164 510 C137 487 133 451 148 421 C161 395 182 377 192 345 C203 311 205 272 193 237 C185 215 166 198 165 169 C164 136 184 111 212 105 C243 98 269 115 274 139 C278 161 267 177 251 186 C241 192 234 202 235 218 C237 245 259 267 280 290 C304 316 324 347 328 385 C332 426 315 474 283 512 Z" fill="url(#neckWhite)" opacity=".77"/>
      <g clip-path="url(#swanClip)" fill="none" stroke-linecap="round">
        <path d="M173 484 C207 443 213 390 209 340 C205 283 191 246 183 210" stroke="#9daea7" stroke-width="2.1" opacity=".72"/>
        <path d="M198 510 C243 456 249 393 238 337 C228 283 214 238 204 196" stroke="#c3ccc3" stroke-width="2"/>
        <path d="M230 511 C278 457 282 400 263 342 C248 297 227 257 225 218" stroke="#9eada5" stroke-width="1.8"/>
        <path d="M148 447 Q194 415 250 442 T327 421" stroke="#ffffff" stroke-width="4" opacity=".73"/>
        <path d="M152 468 Q202 436 271 467 T315 459" stroke="#afbbb1" stroke-width="2"/>
        <path d="M158 490 Q212 458 288 487" stroke="#ffffff" stroke-width="3" opacity=".72"/>
        <path d="M198 347 Q253 324 302 365 M185 377 Q245 349 316 397 M163 416 Q236 378 323 425" stroke="#aebbb1" stroke-width="1.25" opacity=".72"/>
      </g>

      <!-- wing -->
      <path d="M158 456 C165 405 190 365 226 347 C261 329 299 345 310 377 C317 400 300 435 274 464 C243 498 198 510 164 508 C174 485 180 462 185 441 C204 454 232 453 252 438 C271 424 276 397 267 378 C247 386 226 406 210 430 C195 451 181 462 158 456Z" fill="#f9faf5"/>
      <path d="M164 493 C194 477 205 437 227 405 C245 380 265 367 282 369 M178 503 C215 486 232 453 251 425 M197 505 C237 484 259 451 278 416" fill="none" stroke="#aebbb1" stroke-width="1.5" opacity=".82"/>
      <path d="M165 459 C192 466 229 461 258 437" fill="none" stroke="#ffffff" stroke-width="4" opacity=".9"/>

      <!-- head -->
      <path d="M180 153 C181 127 199 109 221 109 C242 109 260 122 264 140 C268 158 258 171 243 180 C228 187 216 184 204 178 C190 171 181 164 180 153Z" fill="#fbfcf6"/>
      <path d="M184 145 C194 126 211 117 226 118" fill="none" stroke="#ffffff" stroke-width="6" opacity=".9"/>
      <path d="M178 151 C166 148 154 146 143 151 L164 160 C170 164 176 162 184 158Z" fill="url(#beak)"/>
      <path d="M144 151 L158 154 L163 160 L149 162 L137 156Z" fill="#222b27"/>
      <circle cx="229" cy="140" r="4.6" fill="#1e2924"/>
      <circle cx="230.5" cy="138.6" r="1.25" fill="#fff"/>
      <path d="M245 159 Q235 166 224 164" fill="none" stroke="#a8b3aa" stroke-width="1.2"/>
    </g>

    <!-- Dappled sunlight -->
    <g fill="#fff8c8" opacity=".22" filter="url(#soft)">
      <ellipse cx="133" cy="257" rx="16" ry="7" transform="rotate(-26 133 257)"/>
      <ellipse cx="349" cy="222" rx="15" ry="6" transform="rotate(26 349 222)"/>
      <ellipse cx="336" cy="286" rx="19" ry="8" transform="rotate(-18 336 286)"/>
      <ellipse cx="93" cy="340" rx="23" ry="8" transform="rotate(-15 93 340)"/>
      <ellipse cx="401" cy="357" rx="18" ry="7" transform="rotate(22 401 357)"/>
      <ellipse cx="57" cy="472" rx="21" ry="7" transform="rotate(-20 57 472)"/>
    </g>

    <rect x="0" y="0" width="512" height="512" fill="none" stroke="#edf2df" stroke-opacity=".24" stroke-width="5"/>
  `;
}