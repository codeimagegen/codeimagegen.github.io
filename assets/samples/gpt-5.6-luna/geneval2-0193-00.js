async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#b8dbe0;";
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.innerHTML = `
    <defs>
      <linearGradient id="sky" x2="0" y2="1">
        <stop offset="0" stop-color="#a9d9e6"/>
        <stop offset=".6" stop-color="#d8eef0"/>
        <stop offset="1" stop-color="#edf4e8"/>
      </linearGradient>
      <linearGradient id="water" x2="0" y2="1">
        <stop stop-color="#9ecdd0"/>
        <stop offset="1" stop-color="#6ca8ae"/>
      </linearGradient>
      <linearGradient id="pigSkin" x2=".8" y2="1">
        <stop stop-color="#f7b2a7"/>
        <stop offset=".55" stop-color="#db827e"/>
        <stop offset="1" stop-color="#b95e62"/>
      </linearGradient>
      <linearGradient id="pigLight" x2="0" y2="1">
        <stop stop-color="#ffd3c4"/>
        <stop offset="1" stop-color="#df8b87"/>
      </linearGradient>
      <linearGradient id="flamingoPink" x2=".8" y2="1">
        <stop stop-color="#f79b9e"/>
        <stop offset=".55" stop-color="#e76576"/>
        <stop offset="1" stop-color="#b94062"/>
      </linearGradient>
      <linearGradient id="flamingoLight" x2="0" y2="1">
        <stop stop-color="#ffc0ae"/>
        <stop offset="1" stop-color="#ed6d7b"/>
      </linearGradient>
      <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="4"/>
      </filter>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
        <feOffset dy="3"/>
        <feComponentTransfer><feFuncA type="linear" slope=".28"/></feComponentTransfer>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <pattern id="ripples" width="78" height="18" patternUnits="userSpaceOnUse">
        <path d="M4 9 C18 4 30 4 44 9 S68 14 76 8" fill="none" stroke="#d2eeee" stroke-width="1.2" opacity=".42"/>
      </pattern>
    </defs>

    <rect width="512" height="512" fill="url(#sky)"/>
    <path d="M0 230 Q90 191 178 225 T355 215 T512 223 V285 H0Z" fill="#a9c99d" opacity=".75"/>
    <path d="M0 269 Q100 240 205 264 T390 253 T512 269 V512 H0Z" fill="url(#water)"/>
    <rect y="295" width="512" height="217" fill="url(#ripples)" opacity=".82"/>
    <path d="M0 290 Q90 274 177 288 T350 284 T512 291" fill="none" stroke="#e8eee0" stroke-width="5" opacity=".7"/>
    <g opacity=".5" fill="#6f9e7d">
      <path d="M33 281 Q39 239 45 281 M41 282 Q62 245 56 283 M71 283 Q77 237 83 282 M83 282 Q101 252 96 285"/>
      <path d="M438 285 Q445 237 450 285 M450 285 Q470 247 466 285 M476 285 Q488 239 492 285"/>
    </g>

    <!-- flamingo 1 -->
    <g filter="url(#shadow)">
      <ellipse cx="299" cy="298" rx="34" ry="18" fill="url(#flamingoPink)" transform="rotate(-8 299 298)"/>
      <path d="M279 298 C263 282 268 261 283 246 C297 232 298 207 286 192 C278 182 281 171 291 169 C307 167 314 181 309 195 C303 212 305 235 316 248 C327 261 323 287 312 298Z" fill="url(#flamingoLight)"/>
      <path d="M286 192 Q278 174 290 163 Q302 154 315 161 Q298 164 298 179 L302 194Z" fill="#e87885"/>
      <path d="M313 161 Q331 157 341 166 Q327 174 310 169Z" fill="#342b35"/>
      <path d="M292 164 Q297 160 301 164" stroke="#35242d" stroke-width="2" fill="none"/>
      <path d="M290 313 L285 381 M308 313 L315 381" stroke="#d75466" stroke-width="4" fill="none"/>
      <path d="M283 381 Q286 386 296 382 M312 381 Q320 386 326 381" stroke="#d75466" stroke-width="3" fill="none"/>
      <path d="M281 296 Q298 279 319 287" fill="none" stroke="#a94364" stroke-width="5" opacity=".55"/>
    </g>

    <!-- flamingo 2 -->
    <g filter="url(#shadow)">
      <ellipse cx="354" cy="287" rx="35" ry="19" fill="url(#flamingoPink)" transform="rotate(5 354 287)"/>
      <path d="M333 287 C318 271 322 245 338 231 C352 218 357 198 349 183 C343 171 347 160 358 159 C373 158 380 172 374 186 C367 204 370 224 382 239 C394 254 386 279 371 289Z" fill="url(#flamingoLight)"/>
      <path d="M349 183 Q343 166 356 155 Q368 147 381 155 Q364 158 363 173 L367 185Z" fill="#e87784"/>
      <path d="M379 155 Q398 152 407 161 Q394 169 376 164Z" fill="#302933"/>
      <circle cx="364" cy="157" r="2" fill="#30202b"/>
      <path d="M345 301 L342 375 M366 304 L374 375" stroke="#d24c63" stroke-width="4" fill="none"/>
      <path d="M338 375 Q346 381 353 376 M370 375 Q380 381 386 376" stroke="#d24c63" stroke-width="3" fill="none"/>
      <path d="M337 282 Q355 267 378 276" fill="none" stroke="#a94364" stroke-width="5" opacity=".55"/>
    </g>

    <!-- flamingo 3 -->
    <g filter="url(#shadow)">
      <ellipse cx="409" cy="304" rx="35" ry="18" fill="url(#flamingoPink)" transform="rotate(-4 409 304)"/>
      <path d="M388 303 C375 286 380 264 396 249 C411 235 414 214 406 198 C400 186 404 175 415 174 C431 174 437 188 431 202 C424 221 429 239 440 253 C451 267 444 291 426 304Z" fill="url(#flamingoLight)"/>
      <path d="M406 198 Q400 181 412 170 Q424 162 437 170 Q421 174 420 188 L424 200Z" fill="#e27182"/>
      <path d="M435 170 Q453 166 463 175 Q448 183 432 178Z" fill="#302a34"/>
      <circle cx="421" cy="171" r="2" fill="#32212b"/>
      <path d="M399 320 L395 389 M421 320 L428 389" stroke="#cf4f65" stroke-width="4" fill="none"/>
      <path d="M391 389 Q400 394 407 390 M425 389 Q435 395 441 389" stroke="#cf4f65" stroke-width="3" fill="none"/>
      <path d="M391 299 Q410 283 433 293" fill="none" stroke="#a94364" stroke-width="5" opacity=".55"/>
    </g>

    <!-- flamingo 4 -->
    <g filter="url(#shadow)">
      <ellipse cx="452" cy="268" rx="31" ry="17" fill="url(#flamingoPink)" transform="rotate(7 452 268)"/>
      <path d="M434 269 C421 254 425 232 439 217 C452 204 454 184 447 171 C441 159 445 150 455 149 C469 149 476 161 471 175 C465 191 468 208 479 221 C490 235 484 256 469 269Z" fill="url(#flamingoLight)"/>
      <path d="M447 171 Q442 155 453 146 Q466 138 477 146 Q462 150 461 163 L465 174Z" fill="#e57683"/>
      <path d="M475 146 Q491 143 500 151 Q487 159 472 154Z" fill="#302933"/>
      <circle cx="459" cy="147" r="2" fill="#31212c"/>
      <path d="M442 282 L439 348 M461 283 L468 348" stroke="#d04b63" stroke-width="4" fill="none"/>
      <path d="M435 348 Q443 353 450 349 M465 348 Q474 354 481 348" stroke="#d04b63" stroke-width="3" fill="none"/>
    </g>

    <!-- flamingo 5 -->
    <g filter="url(#shadow)">
      <ellipse cx="271" cy="347" rx="36" ry="19" fill="url(#flamingoPink)" transform="rotate(3 271 347)"/>
      <path d="M251 347 C237 329 241 307 257 292 C271 279 274 257 266 242 C260 230 264 219 275 218 C290 218 297 232 291 246 C284 264 288 282 299 296 C311 311 304 335 288 347Z" fill="url(#flamingoLight)"/>
      <path d="M266 242 Q260 225 272 215 Q284 207 297 215 Q281 219 280 233 L284 244Z" fill="#e47684"/>
      <path d="M295 215 Q313 211 323 220 Q309 228 292 223Z" fill="#302a34"/>
      <circle cx="281" cy="216" r="2" fill="#31212b"/>
      <path d="M260 363 L257 436 M282 364 L290 436" stroke="#cb4d64" stroke-width="4" fill="none"/>
      <path d="M253 436 Q262 441 269 437 M286 436 Q296 442 302 436" stroke="#cb4d64" stroke-width="3" fill="none"/>
      <path d="M253 342 Q272 325 296 335" fill="none" stroke="#a94364" stroke-width="5" opacity=".55"/>
    </g>

    <!-- pig shadow -->
    <ellipse cx="112" cy="432" rx="92" ry="18" fill="#416d70" opacity=".3" filter="url(#soft)"/>

    <!-- pig -->
    <g filter="url(#shadow)">
      <ellipse cx="116" cy="367" rx="82" ry="62" fill="url(#pigSkin)"/>
      <ellipse cx="77" cy="349" rx="41" ry="38" fill="url(#pigLight)"/>
      <path d="M52 323 Q31 306 42 289 Q62 294 74 311 Q66 323 52 323Z" fill="#d87878"/>
      <path d="M91 317 Q109 293 126 302 Q132 321 116 333Z" fill="#d87878"/>
      <path d="M53 307 Q62 312 70 317" fill="none" stroke="#a9505d" stroke-width="3" opacity=".6"/>
      <path d="M99 310 Q112 315 120 322" fill="none" stroke="#a9505d" stroke-width="3" opacity=".6"/>
      <ellipse cx="51" cy="360" rx="26" ry="20" fill="#c66e72"/>
      <ellipse cx="44" cy="359" rx="6" ry="8" fill="#7d3e4a"/>
      <ellipse cx="61" cy="359" rx="6" ry="8" fill="#7d3e4a"/>
      <ellipse cx="71" cy="340" rx="5" ry="7" fill="#3b2831"/>
      <circle cx="69" cy="338" r="1.8" fill="#fff"/>
      <path d="M110 372 Q125 381 139 371" fill="none" stroke="#9f4c59" stroke-width="3" opacity=".65"/>
      <path d="M83 410 L82 448 Q91 455 101 448 L102 407 M145 409 L148 447 Q157 454 168 446 L163 399" fill="url(#pigSkin)"/>
      <path d="M81 448 Q92 455 103 448 M147 447 Q158 453 169 446" fill="none" stroke="#924653" stroke-width="5"/>
      <path d="M173 357 Q205 335 192 312 Q181 297 169 315 Q184 320 176 334" fill="none" stroke="#c96770" stroke-width="8" stroke-linecap="round"/>
      <path d="M105 328 Q138 314 170 337" fill="none" stroke="#f7c2af" stroke-width="7" opacity=".45"/>
    </g>

    <g opacity=".45" stroke="#e9ffff" stroke-width="2" fill="none">
      <path d="M18 465 Q61 454 103 465 T190 465"/>
      <path d="M316 456 Q362 445 410 456 T502 456"/>
      <path d="M210 402 Q237 394 263 402"/>
    </g>
  `;
  stage.appendChild(svg);
}