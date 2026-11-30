async function render(stage) {
  stage.innerHTML = "";
  Object.assign(stage.style, {
    width: "512px",
    height: "512px",
    overflow: "hidden",
    position: "relative",
    background: "#d7bd83"
  });

  stage.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"
         viewBox="0 0 512 512" role="img" aria-label="A giraffe beside a large mushroom carved from stone">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#9fc4d1"/>
          <stop offset=".52" stop-color="#d9c78f"/>
          <stop offset="1" stop-color="#c59754"/>
        </linearGradient>
        <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#aa8247"/>
          <stop offset=".55" stop-color="#72552f"/>
          <stop offset="1" stop-color="#3b2f24"/>
        </linearGradient>
        <linearGradient id="stoneCap" x1=".2" y1="0" x2=".72" y2="1">
          <stop offset="0" stop-color="#b8b4a8"/>
          <stop offset=".25" stop-color="#88867d"/>
          <stop offset=".57" stop-color="#696861"/>
          <stop offset=".82" stop-color="#4b4b47"/>
          <stop offset="1" stop-color="#343632"/>
        </linearGradient>
        <linearGradient id="stoneStem" x1=".1" y1=".1" x2=".9" y2=".85">
          <stop offset="0" stop-color="#a7a398"/>
          <stop offset=".28" stop-color="#77756d"/>
          <stop offset=".66" stop-color="#565750"/>
          <stop offset="1" stop-color="#343a35"/>
        </linearGradient>
        <linearGradient id="giraffeHide" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#efc66c"/>
          <stop offset=".45" stop-color="#d99a37"/>
          <stop offset="1" stop-color="#ad6b24"/>
        </linearGradient>
        <linearGradient id="giraffeShade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f1cb75"/>
          <stop offset=".55" stop-color="#c6862e"/>
          <stop offset="1" stop-color="#87501f"/>
        </linearGradient>
        <radialGradient id="sunGlow">
          <stop offset="0" stop-color="#fff6c4" stop-opacity=".75"/>
          <stop offset=".3" stop-color="#ffe6a2" stop-opacity=".3"/>
          <stop offset="1" stop-color="#fff2be" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="vignette">
          <stop offset=".55" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#191812" stop-opacity=".38"/>
        </radialGradient>

        <filter id="atmosphere">
          <feGaussianBlur stdDeviation="12"/>
        </filter>
        <filter id="softShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feGaussianBlur stdDeviation="8"/>
        </filter>
        <filter id="stoneTexture" x="-15%" y="-15%" width="130%" height="130%">
          <feTurbulence type="fractalNoise" baseFrequency=".018 .08" numOctaves="4" seed="17" result="noise"/>
          <feColorMatrix in="noise" type="saturate" values="0" result="gray"/>
          <feBlend in="SourceGraphic" in2="gray" mode="multiply"/>
          <feSpecularLighting in="noise" surfaceScale="3" specularConstant=".28"
                              specularExponent="18" lighting-color="#f0eadb" result="spec">
            <feDistantLight azimuth="225" elevation="50"/>
          </feSpecularLighting>
          <feComposite in="spec" in2="SourceAlpha" operator="in" result="specCut"/>
          <feBlend in="SourceGraphic" in2="specCut" mode="screen"/>
        </filter>
        <filter id="hideTexture" x="-15%" y="-15%" width="130%" height="130%">
          <feTurbulence baseFrequency=".12" numOctaves="2" seed="8" result="fur"/>
          <feColorMatrix in="fur" values=".18 0 0 0 .65  0 .14 0 0 .5  0 0 .08 0 .2  0 0 0 .18 0"/>
          <feBlend in="SourceGraphic" mode="multiply"/>
        </filter>
        <filter id="blur2"><feGaussianBlur stdDeviation="2"/></filter>

        <clipPath id="bodyClip">
          <path d="M328 315 C340 292 375 281 418 288 C446 292 461 310 454 335
                   C447 356 411 363 374 354 C346 348 319 339 328 315Z"/>
        </clipPath>
        <clipPath id="neckClip">
          <path d="M399 307 C395 270 398 222 411 175 C417 151 427 128 441 109
                   L463 118 C448 144 444 174 444 210 C443 255 451 288 447 318Z"/>
        </clipPath>
      </defs>

      <!-- atmosphere -->
      <rect width="512" height="512" fill="url(#sky)"/>
      <circle cx="87" cy="87" r="128" fill="url(#sunGlow)"/>
      <path d="M0 222 C69 195 125 205 183 218 C245 232 307 198 367 207
               C426 215 462 202 512 185 L512 300 L0 300Z"
            fill="#8c825c" opacity=".25" filter="url(#atmosphere)"/>
      <path d="M0 259 C70 238 122 247 183 254 C251 263 313 232 369 239
               C429 247 470 227 512 223 L512 316 L0 316Z"
            fill="#665d42" opacity=".36"/>

      <!-- distant acacias -->
      <g fill="#494a36" opacity=".68">
        <path d="M57 266 h4 v54 h-4z"/>
        <path d="M59 271 C37 270 27 261 36 255 C20 250 31 240 47 243
                 C49 231 67 232 70 243 C90 239 98 251 83 258
                 C95 267 76 272 59 271Z"/>
        <path d="M470 245 h3 v60 h-3z"/>
        <path d="M471 250 C448 251 439 242 450 235 C440 228 453 220 465 225
                 C468 210 485 214 487 225 C505 222 512 234 498 241
                 C502 248 485 252 471 250Z"/>
      </g>

      <path d="M0 289 C70 277 136 286 206 282 C293 278 363 266 433 278
               C468 284 493 278 512 273 L512 512 L0 512Z" fill="url(#ground)"/>

      <!-- grasses behind -->
      <g stroke="#5f4b29" stroke-width="2" opacity=".72">
        <path d="M20 356 l-8-36 M23 355 l10-31 M27 357 l22-26 M91 341 l-12-39
                 M93 343 l8-45 M97 346 l21-36 M283 349 l-6-42 M285 347 l14-38
                 M480 351 l-2-48 M483 352 l19-37"/>
      </g>

      <!-- cast shadows -->
      <ellipse cx="189" cy="430" rx="147" ry="28" fill="#1c201b" opacity=".5"
               filter="url(#softShadow)" transform="rotate(-5 189 430)"/>
      <ellipse cx="399" cy="431" rx="86" ry="17" fill="#1c1b16" opacity=".55"
               filter="url(#softShadow)"/>

      <!-- stone mushroom stem -->
      <path d="M137 257
               C144 278 143 309 134 340
               C127 369 119 399 127 422
               C135 444 165 453 206 448
               C242 444 258 429 251 407
               C242 379 229 356 224 326
               C219 295 224 273 237 252
               C209 238 163 239 137 257Z"
            fill="url(#stoneStem)" stroke="#383b36" stroke-width="3"
            filter="url(#stoneTexture)"/>

      <!-- stem sculptural ridges and cracks -->
      <g fill="none" stroke-linecap="round">
        <path d="M153 276 C164 310 147 347 151 383 C153 406 166 422 163 442"
              stroke="#c3bfb2" stroke-opacity=".28" stroke-width="6"/>
        <path d="M214 274 C201 312 215 348 221 374 C227 397 226 421 209 444"
              stroke="#282c28" stroke-opacity=".55" stroke-width="8"/>
        <path d="M177 303 l-12 19 11 17 -7 18" stroke="#343834" stroke-width="2"/>
        <path d="M212 376 l-15 8 -5 20 -14 8" stroke="#2f322f" stroke-width="2"/>
        <path d="M142 408 l20-5 10 12" stroke="#d1cabe" stroke-opacity=".25" stroke-width="2"/>
      </g>

      <!-- stone mushroom cap underside -->
      <path d="M65 248 C95 224 139 211 186 209 C238 207 288 222 310 248
               C290 275 245 288 187 288 C129 288 86 275 65 248Z"
            fill="#3a3d39" stroke="#30332f" stroke-width="3"/>
      <g fill="none" stroke="#71716a" stroke-width="2" opacity=".65">
        <path d="M185 216 Q171 251 170 283"/>
        <path d="M185 216 Q145 248 133 279"/>
        <path d="M185 216 Q116 242 96 268"/>
        <path d="M185 216 Q205 250 210 283"/>
        <path d="M185 216 Q240 246 255 277"/>
        <path d="M185 216 Q271 240 289 258"/>
      </g>

      <!-- stone mushroom cap -->
      <path d="M63 246
               C68 210 93 176 127 158
               C164 138 215 137 252 155
               C286 172 307 205 311 244
               C286 256 249 260 190 259
               C133 259 90 255 63 246Z"
            fill="url(#stoneCap)" stroke="#444640" stroke-width="4"
            filter="url(#stoneTexture)"/>

      <!-- cap erosion -->
      <g fill="none" stroke-linecap="round">
        <path d="M91 222 C130 235 173 238 213 233 C253 228 275 219 294 214"
              stroke="#d8d1c1" stroke-opacity=".18" stroke-width="5"/>
        <path d="M113 181 C143 164 185 157 220 163"
              stroke="#ece6d7" stroke-opacity=".2" stroke-width="7"/>
        <path d="M262 178 l-15 19 7 15 -15 11" stroke="#393c37" stroke-width="3"/>
        <path d="M143 161 l8 13 -13 12 6 19" stroke="#4a4b45" stroke-width="2"/>
        <path d="M87 228 l18-4 10 11 20-4" stroke="#343733" stroke-width="2"/>
      </g>
      <g fill="#343832" opacity=".55">
        <ellipse cx="117" cy="202" rx="10" ry="6"/>
        <ellipse cx="222" cy="181" rx="7" ry="5"/>
        <ellipse cx="271" cy="226" rx="12" ry="4"/>
        <ellipse cx="167" cy="231" rx="6" ry="4"/>
      </g>
      <g fill="#879168" opacity=".36">
        <path d="M92 232 q17-15 35 1 q-14 9-35-1z"/>
        <path d="M224 164 q18-8 29 7 q-17 7-29-7z"/>
        <circle cx="144" cy="174" r="8"/>
      </g>

      <!-- giraffe far legs -->
      <g stroke="#59401f" stroke-width="2">
        <path d="M420 338 C420 368 417 405 421 447 L436 447
                 C438 401 440 365 441 335Z" fill="url(#giraffeShade)"/>
        <path d="M355 337 C352 369 346 407 347 449 L362 449
                 C367 408 374 371 379 342Z" fill="url(#giraffeShade)"/>
      </g>

      <!-- giraffe body -->
      <path d="M328 315 C340 292 375 281 418 288 C446 292 461 310 454 335
               C447 356 411 363 374 354 C346 348 319 339 328 315Z"
            fill="url(#giraffeHide)" stroke="#68471f" stroke-width="2"
            filter="url(#hideTexture)"/>

      <!-- body spots -->
      <g clip-path="url(#bodyClip)" fill="#70421f" stroke="#875526" stroke-width="1">
        <path d="M335 294 l19-5 13 12 -6 16 -20 2 -11-12z"/>
        <path d="M378 289 l18 0 8 12 -10 15 -19-3 -4-12z"/>
        <path d="M416 291 l20 7 4 17 -15 9 -17-10 -1-14z"/>
        <path d="M346 325 l17-6 12 11 -5 18 -20-2 -10-10z"/>
        <path d="M386 321 l18-4 12 15 -9 18 -20-3 -8-14z"/>
        <path d="M428 327 l19-8 11 13 -8 20 -20-2 -8-12z"/>
      </g>

      <!-- neck -->
      <path d="M399 307 C395 270 398 222 411 175 C417 151 427 128 441 109
               L463 118 C448 144 444 174 444 210 C443 255 451 288 447 318Z"
            fill="url(#giraffeHide)" stroke="#67471f" stroke-width="2"
            filter="url(#hideTexture)"/>
      <g clip-path="url(#neckClip)" fill="#71431f">
        <path d="M410 281 l17-10 17 8 2 21 -18 9 -17-10z"/>
        <path d="M406 238 l19-9 17 9 -1 21 -19 7 -17-11z"/>
        <path d="M410 196 l16-9 17 7 2 19 -17 11 -18-8z"/>
        <path d="M421 153 l14-11 16 6 -1 20 -17 8 -15-9z"/>
        <path d="M434 119 l13-8 17 9 -4 17 -18 3 -10-10z"/>
      </g>

      <!-- mane -->
      <path d="M446 119 C438 144 432 172 429 202 C426 230 429 262 425 286"
            fill="none" stroke="#56351f" stroke-width="8" stroke-linecap="round"
            stroke-dasharray="3 5"/>

      <!-- near legs -->
      <g stroke="#5d401e" stroke-width="2">
        <path d="M394 342 C393 370 388 407 390 453 L406 453
                 C410 406 416 371 416 346Z" fill="url(#giraffeHide)"/>
        <path d="M337 333 C334 366 327 406 329 451 L345 451
                 C348 410 356 373 363 340Z" fill="url(#giraffeHide)"/>
      </g>
      <g fill="#70421f">
        <path d="M330 360 l19-2 -2 24 -17 4z"/>
        <path d="M326 402 l18-2 1 22 -18 3z"/>
        <path d="M391 371 l20-1 -3 23 -18 1z"/>
        <path d="M389 416 l18-2 0 22 -18 2z"/>
        <path d="M347 374 l17-3 -3 23 -18 2z" opacity=".75"/>
        <path d="M420 371 l18 1 -1 24 -18-1z" opacity=".75"/>
      </g>
      <g fill="#2f2920">
        <path d="M327 448 h20 q5 8-2 12 h-18z"/>
        <path d="M389 449 h19 q5 8-2 12 h-17z"/>
        <path d="M346 446 h18 q5 7-2 11 h-16z"/>
        <path d="M420 444 h18 q5 7-2 11 h-16z"/>
      </g>

      <!-- tail -->
      <path d="M446 310 C471 323 477 345 474 371" fill="none"
            stroke="#9a6326" stroke-width="6" stroke-linecap="round"/>
      <path d="M475 366 q12 11 1 27 q-12-8-8-23z" fill="#402e20"/>

      <!-- giraffe head -->
      <path d="M431 104 C438 92 458 86 477 94 C492 100 498 111 492 122
               C484 135 464 139 448 133 C436 129 426 117 431 104Z"
            fill="url(#giraffeHide)" stroke="#64441f" stroke-width="2"
            filter="url(#hideTexture)"/>
      <path d="M478 108 C494 105 504 111 503 119 C501 129 488 135 474 131Z"
            fill="#c38331" stroke="#62421f" stroke-width="2"/>
      <ellipse cx="494" cy="119" rx="2.5" ry="2" fill="#2a2119"/>

      <!-- ears -->
      <path d="M438 99 C423 91 416 80 423 77 C433 76 442 85 447 96Z"
            fill="#c88633" stroke="#62421f" stroke-width="2"/>
      <path d="M469 94 C476 79 489 72 493 78 C497 86 486 96 473 102Z"
            fill="#c88633" stroke="#62421f" stroke-width="2"/>
      <path d="M426 80 q10 2 16 13" fill="none" stroke="#7b4a25" stroke-width="2"/>
      <path d="M489 80 q-8 5-14 15" fill="none" stroke="#7b4a25" stroke-width="2"/>

      <!-- ossicones -->
      <path d="M445 94 l-2-24 M469 94 l5-23" stroke="#8c5824"
            stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="443" cy="69" rx="6" ry="5" fill="#50351f"/>
      <ellipse cx="475" cy="70" rx="6" ry="5" fill="#50351f"/>

      <!-- head markings -->
      <path d="M438 103 l12-8 11 8 -5 12 -14 0z" fill="#71411f"/>
      <path d="M460 116 l12-10 13 6 -3 13 -15 4z" fill="#71411f"/>
      <ellipse cx="468" cy="105" rx="4.5" ry="5" fill="#171713"/>
      <circle cx="469" cy="103.5" r="1.3" fill="#f7e7b4"/>
      <path d="M456 126 Q469 131 483 125" fill="none" stroke="#57371f"
            stroke-width="2" stroke-linecap="round"/>

      <!-- foreground stones and grass -->
      <g>
        <path d="M33 448 q15-22 35 0z" fill="#4c4a3e"/>
        <path d="M258 459 q13-18 29 0z" fill="#5f5a48"/>
        <path d="M469 469 q9-15 22 0z" fill="#48453a"/>
      </g>
      <g fill="none" stroke-linecap="round">
        <g stroke="#b2934e" stroke-width="2">
          <path d="M13 481 l10-48 M21 481 l-2-55 M27 482 l20-48
                   M287 486 l-7-54 M291 484 l14-49 M301 488 l29-43
                   M455 480 l-3-47 M460 482 l16-42 M466 481 l30-34"/>
        </g>
        <g stroke="#403a25" stroke-width="3">
          <path d="M73 490 l-4-39 M78 490 l15-34 M240 493 l7-44
                   M246 491 l25-34 M438 489 l-10-39"/>
        </g>
      </g>

      <!-- subtle dust -->
      <g fill="#efd99d" opacity=".23" filter="url(#blur2)">
        <circle cx="316" cy="390" r="4"/>
        <circle cx="300" cy="411" r="7"/>
        <circle cx="454" cy="408" r="5"/>
        <circle cx="107" cy="432" r="6"/>
      </g>

      <rect width="512" height="512" fill="url(#vignette)" pointer-events="none"/>
    </svg>
  `;

  await new Promise(resolve => requestAnimationFrame(resolve));
}