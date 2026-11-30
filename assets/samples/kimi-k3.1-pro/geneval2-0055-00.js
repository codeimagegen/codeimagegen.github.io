async function render(stage) {
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#d9c9a8";
  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img" aria-label="A weathered stone mushroom beside a giraffe in a quiet savanna">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#809ca6"/>
        <stop offset=".46" stop-color="#c4c4b2"/>
        <stop offset=".78" stop-color="#ead2a7"/>
        <stop offset="1" stop-color="#d4b482"/>
      </linearGradient>
      <radialGradient id="sunGlow">
        <stop offset="0" stop-color="#fff8d5" stop-opacity=".92"/>
        <stop offset=".22" stop-color="#ffe8b0" stop-opacity=".48"/>
        <stop offset="1" stop-color="#f7d79e" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="earth" x1="0" y1="0" x2=".15" y2="1">
        <stop offset="0" stop-color="#b7a075"/>
        <stop offset=".4" stop-color="#a78b60"/>
        <stop offset="1" stop-color="#725b3f"/>
      </linearGradient>
      <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#ead6ad" stop-opacity=".65"/>
        <stop offset="1" stop-color="#d2b383" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="rockTop" cx="30%" cy="18%" r="85%">
        <stop offset="0" stop-color="#c9c2ae"/>
        <stop offset=".34" stop-color="#aaa594"/>
        <stop offset=".7" stop-color="#85857a"/>
        <stop offset="1" stop-color="#656861"/>
      </radialGradient>
      <linearGradient id="rockSide" x1="0" y1="0" x2="1" y2=".15">
        <stop stop-color="#777a70"/>
        <stop offset=".22" stop-color="#b1ad9b"/>
        <stop offset=".47" stop-color="#999789"/>
        <stop offset=".78" stop-color="#73766d"/>
        <stop offset="1" stop-color="#565c56"/>
      </linearGradient>
      <linearGradient id="underRock" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#484e49"/>
        <stop offset=".55" stop-color="#707168"/>
        <stop offset="1" stop-color="#969184"/>
      </linearGradient>
      <linearGradient id="coat" gradientUnits="userSpaceOnUse" x1="300" y1="150" x2="465" y2="390">
        <stop stop-color="#e2b96d"/>
        <stop offset=".42" stop-color="#d3a055"/>
        <stop offset=".77" stop-color="#bd8442"/>
        <stop offset="1" stop-color="#9f6a38"/>
      </linearGradient>
      <linearGradient id="faceCoat" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#e5c17d"/>
        <stop offset=".58" stop-color="#c99953"/>
        <stop offset="1" stop-color="#a77543"/>
      </linearGradient>
      <linearGradient id="legShade" x1="0" y1="0" x2="1" y2="0">
        <stop stop-color="#9c6838"/>
        <stop offset=".38" stop-color="#d4a45d"/>
        <stop offset="1" stop-color="#a6733d"/>
      </linearGradient>
      <pattern id="spots" width="47" height="51" patternUnits="userSpaceOnUse" patternTransform="rotate(-7)">
        <path d="M4 5 L14 1 L23 5 L25 14 L19 21 L8 20 L2 13 Z" fill="#754426"/>
        <path d="M31 2 L42 4 L47 12 L43 22 L34 23 L28 16 Z" fill="#87502b"/>
        <path d="M26 29 L36 25 L44 31 L42 42 L34 48 L24 43 L21 35 Z" fill="#6f4025"/>
        <path d="M3 31 L12 26 L20 31 L18 42 L10 48 L1 43 Z" fill="#89522d"/>
        <path d="M16 22 L22 20 L26 24 L23 29 L17 28 Z" fill="#986038" opacity=".8"/>
      </pattern>
      <pattern id="fineSpots" width="25" height="29" patternUnits="userSpaceOnUse">
        <path d="M3 3 L11 1 L16 6 L14 13 L6 14 L1 9 Z" fill="#80502f"/>
        <path d="M18 18 L24 16 L27 23 L22 28 L16 25 Z" fill="#71452a"/>
      </pattern>
      <filter id="rock" x="-12%" y="-12%" width="124%" height="124%">
        <feTurbulence type="fractalNoise" baseFrequency=".045 .09" numOctaves="4" seed="17" result="n"/>
        <feColorMatrix in="n" type="saturate" values="0" result="g"/>
        <feComponentTransfer in="g" result="t">
          <feFuncA type="linear" slope=".36"/>
        </feComponentTransfer>
        <feComposite in="t" in2="SourceAlpha" operator="in" result="tx"/>
        <feBlend in="SourceGraphic" in2="tx" mode="soft-light"/>
      </filter>
      <filter id="blur6"><feGaussianBlur stdDeviation="6"/></filter>
      <filter id="blur2"><feGaussianBlur stdDeviation="2"/></filter>
      <filter id="animalShadow" x="-20%" y="-20%" width="150%" height="150%">
        <feDropShadow dx="2" dy="3" stdDeviation="1.8" flood-color="#382c20" flood-opacity=".28"/>
      </filter>
      <filter id="grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="3" seed="4"/>
        <feColorMatrix type="saturate" values="0"/>
      </filter>
      <radialGradient id="vignette">
        <stop offset=".57" stop-color="#2f281e" stop-opacity="0"/>
        <stop offset="1" stop-color="#241d16" stop-opacity=".32"/>
      </radialGradient>

      <path id="stem" d="M166 204 C174 244 169 277 161 316 C155 350 158 382 145 411 C140 423 132 434 128 441 C151 457 231 461 267 439 C253 421 245 400 242 374 C237 338 247 306 242 270 C239 245 237 224 246 205 Z"/>
      <path id="cap" d="M73 198 C80 169 103 145 137 130 C168 116 204 113 237 121 C276 130 307 151 323 178 C330 189 327 199 315 207 C266 225 142 225 83 208 C75 206 71 203 73 198 Z"/>
      <path id="neck" d="M349 154 C352 192 358 240 363 282 C366 307 365 325 376 338 C384 344 398 336 401 325 C390 287 382 244 375 204 C371 181 368 163 363 151 Z"/>
      <path id="body" d="M374 317 C395 307 427 309 449 320 C462 327 468 343 463 359 C459 375 445 383 423 383 L392 380 C378 378 369 368 365 352 C361 337 364 325 374 317 Z"/>
      <path id="head" d="M345 126 C334 124 328 131 322 139 L309 142 C301 144 299 152 305 158 L325 162 C338 166 350 158 356 148 C361 139 355 130 345 126 Z"/>
      <path id="frontFar" d="M382 365 C383 390 388 408 385 428 L382 459 L389 460 L395 428 C398 406 395 385 395 369 Z"/>
      <path id="hindFar" d="M435 369 C441 391 440 412 445 432 L448 458 L455 459 L454 429 C453 405 456 385 451 364 Z"/>
      <path id="frontNear" d="M370 359 C369 387 373 408 369 430 L362 462 L372 464 L380 431 C385 407 387 382 385 360 Z"/>
      <path id="hindNear" d="M446 358 C454 382 460 401 455 421 L443 441 L439 466 L449 467 L452 443 L465 425 C470 403 466 378 460 355 Z"/>
      <clipPath id="capClip"><use href="#cap"/></clipPath>
      <clipPath id="stemClip"><use href="#stem"/></clipPath>
    </defs>

    <!-- atmosphere and distant savanna -->
    <rect width="512" height="350" fill="url(#sky)"/>
    <circle cx="92" cy="91" r="116" fill="url(#sunGlow)"/>
    <circle cx="92" cy="91" r="24" fill="#fff5cf" opacity=".32" filter="url(#blur6)"/>
    <g fill="none" stroke="#f4ead5" stroke-linecap="round" opacity=".16" filter="url(#blur2)">
      <path d="M22 126 C75 116 117 124 161 119" stroke-width="8"/>
      <path d="M348 85 C389 78 431 84 481 75" stroke-width="6"/>
      <path d="M281 117 C322 110 350 114 375 109" stroke-width="4"/>
    </g>
    <path d="M0 286 L43 272 L76 274 L112 251 L146 260 L179 245 L224 265 L258 255 L300 271 L340 250 L384 257 L421 241 L462 256 L512 246 L512 349 L0 349 Z" fill="#7d8375" opacity=".35"/>
    <path d="M0 309 C56 291 97 301 137 289 C184 276 222 304 264 293 C315 279 347 290 386 280 C432 268 466 282 512 271 L512 356 L0 356 Z" fill="#777965" opacity=".48"/>
    <path d="M0 323 C65 304 112 318 159 306 C217 291 259 321 310 304 C361 288 421 310 512 289 L512 363 L0 363 Z" fill="#8b8669" opacity=".66"/>
    <g fill="#565d4e" stroke="#565d4e" opacity=".43">
      <path d="M46 311 L49 270 L52 311 Z"/>
      <path d="M49 282 L36 268 M50 278 L62 263" fill="none" stroke-width="2"/>
      <path d="M19 265 C25 255 41 254 50 257 C59 247 78 251 82 260 C70 266 33 270 19 265 Z" stroke="none"/>
      <path d="M466 303 L467 269 L470 303 Z"/>
      <path d="M468 278 L457 267 M468 274 L478 261" fill="none" stroke-width="1.6"/>
      <path d="M443 261 C451 253 461 254 468 256 C477 247 492 251 498 259 C483 264 457 266 443 261 Z" stroke="none"/>
    </g>
    <rect y="320" width="512" height="192" fill="url(#earth)"/>
    <rect y="302" width="512" height="74" fill="url(#haze)"/>
    <path d="M0 365 C82 343 130 363 194 349 C267 333 325 351 388 340 C441 331 480 341 512 334 L512 383 C427 375 374 388 303 376 C219 361 151 388 78 375 C47 370 22 374 0 379 Z" fill="#c0a476" opacity=".32"/>
    <path d="M0 424 C72 404 115 423 164 410 C239 389 288 419 347 402 C406 385 467 405 512 394 L512 512 L0 512 Z" fill="#806a49" opacity=".23"/>
    <g fill="none" stroke="#625d42" stroke-linecap="round" opacity=".44">
      <path d="M11 354 l5 -14 m-3 10 l-8 -7 M28 358 l2 -11 M295 357 l4 -13 m-2 8 l8 -6 M488 352 l-2 -15 M480 355 l-8 -10"/>
      <path d="M71 395 l8 -18 m-5 12 l-9 -8 M278 399 l-3 -15 M299 390 l9 -14 M496 421 l-5 -20"/>
    </g>

    <!-- cast shadows -->
    <ellipse cx="198" cy="448" rx="101" ry="18" fill="#332f26" opacity=".34" filter="url(#blur6)"/>
    <path d="M183 438 C248 441 312 461 363 483 C289 477 218 466 155 453 Z" fill="#3d372b" opacity=".2" filter="url(#blur6)"/>
    <ellipse cx="412" cy="465" rx="72" ry="10" fill="#342d23" opacity=".28" filter="url(#blur2)"/>
    <path d="M378 457 C421 457 467 469 506 488 C457 480 407 474 365 468 Z" fill="#382f23" opacity=".2" filter="url(#blur6)"/>

    <!-- stone mushroom stem -->
    <use href="#stem" fill="url(#rockSide)" stroke="#5d6159" stroke-width="1.2" filter="url(#rock)"/>
    <g clip-path="url(#stemClip)">
      <path d="M174 207 C185 260 174 306 174 345 C174 389 160 422 151 447 L128 445 L148 202 Z" fill="#d0c8b2" opacity=".17"/>
      <path d="M222 205 C211 260 228 291 216 340 C208 380 224 420 241 451 L274 448 L253 201 Z" fill="#343e39" opacity=".2"/>
      <path d="M157 289 C176 281 199 288 213 279 C225 272 235 275 244 280" fill="none" stroke="#555b54" stroke-width="2" opacity=".55"/>
      <path d="M159 292 C181 286 198 292 214 283" fill="none" stroke="#d4cdb8" stroke-width=".8" opacity=".45"/>
      <path d="M199 218 L193 249 L201 266 L194 294 L201 315 L194 337" fill="none" stroke="#4f554f" stroke-width="1.8" opacity=".75"/>
      <path d="M194 294 L179 305 M200 265 L214 256 M194 337 L183 349" fill="none" stroke="#50564f" stroke-width="1.1" opacity=".68"/>
      <path d="M228 351 L218 367 L224 387 L213 407 L219 437" fill="none" stroke="#464e48" stroke-width="1.4" opacity=".62"/>
      <path d="M148 410 C169 402 180 413 199 405 C215 398 231 405 247 397" fill="none" stroke="#c0b9a6" stroke-width="1.2" opacity=".35"/>
      <g fill="#6e7857" opacity=".63">
        <path d="M145 405 C153 396 162 399 166 407 C174 403 181 410 177 418 C163 422 153 418 145 421 Z"/>
        <path d="M225 428 C232 419 243 422 246 429 C254 428 259 435 255 442 L231 444 Z"/>
        <circle cx="158" cy="392" r="4"/><circle cx="168" cy="397" r="3"/><circle cx="237" cy="416" r="3"/>
      </g>
      <g fill="#d2cbb6" opacity=".35">
        <ellipse cx="183" cy="240" rx="5" ry="2"/><ellipse cx="214" cy="326" rx="4" ry="2"/>
        <ellipse cx="175" cy="368" rx="6" ry="2.5"/><ellipse cx="203" cy="425" rx="5" ry="2"/>
      </g>
    </g>

    <!-- heavy carved underside -->
    <path d="M78 194 C133 210 262 215 324 190 L316 211 C265 239 143 238 86 212 Z" fill="url(#underRock)" stroke="#5c6058" stroke-width="1" filter="url(#rock)"/>
    <g fill="none" stroke-linecap="round">
      <path d="M197 207 Q149 208 91 202 M198 208 Q150 218 105 217 M199 208 Q169 224 137 229 M201 208 Q190 224 181 233 M204 208 Q222 225 231 232 M205 207 Q252 223 276 224 M207 206 Q269 214 310 204" stroke="#3f4742" stroke-width="2.2" opacity=".65"/>
      <path d="M196 210 Q150 213 99 207 M199 211 Q165 226 141 230 M207 210 Q251 226 278 224 M210 209 Q271 216 306 208" stroke="#b2ad9c" stroke-width=".8" opacity=".48"/>
    </g>

    <!-- cap -->
    <use href="#cap" fill="url(#rockTop)" stroke="#64675f" stroke-width="1.2" filter="url(#rock)"/>
    <g clip-path="url(#capClip)">
      <path d="M76 190 C104 146 152 126 200 124 C247 122 288 145 316 177 C274 152 237 148 198 151 C150 154 111 169 76 190 Z" fill="#e0d7bf" opacity=".16"/>
      <path d="M74 199 C142 211 255 216 324 188 L323 211 L78 224 Z" fill="#454d48" opacity=".2"/>
      <path d="M110 159 L129 153 L145 157 L160 149 L178 153" fill="none" stroke="#d8d0bb" stroke-width="1.3" opacity=".5"/>
      <path d="M221 121 L214 139 L224 151 L215 169 L224 184 L217 207" fill="none" stroke="#4e554f" stroke-width="2" opacity=".76"/>
      <path d="M215 169 L196 176 L187 190 M224 151 L241 147 L250 154 M217 207 L233 213" fill="none" stroke="#505750" stroke-width="1.2" opacity=".7"/>
      <path d="M118 139 L126 155 L120 171 L132 183 L126 204" fill="none" stroke="#5c6057" stroke-width="1.5" opacity=".68"/>
      <path d="M120 171 L105 179 M132 183 L147 178" fill="none" stroke="#5c6057" stroke-width="1" opacity=".64"/>
      <path d="M278 150 L267 166 L274 180 L263 197" fill="none" stroke="#515850" stroke-width="1.4" opacity=".65"/>
      <path d="M82 197 C127 210 179 211 218 211" fill="none" stroke="#d2cbb7" stroke-width="1" opacity=".34"/>
      <g fill="#727b59" opacity=".7">
        <path d="M106 163 C113 153 125 154 131 160 C140 155 151 161 148 169 C139 175 125 169 118 174 C110 174 103 170 106 163 Z"/>
        <path d="M250 135 C259 132 267 138 266 145 C276 143 282 150 278 157 C264 158 253 153 245 155 C240 147 243 139 250 135 Z"/>
        <path d="M173 188 C182 181 193 184 195 191 C203 188 211 193 208 201 C194 204 181 199 170 202 C165 197 167 191 173 188 Z"/>
      </g>
      <g fill="#a5a77a" opacity=".62">
        <circle cx="116" cy="158" r="3"/><circle cx="137" cy="165" r="2.5"/><circle cx="257" cy="143" r="3"/>
        <circle cx="184" cy="190" r="2.5"/><circle cx="199" cy="197" r="2"/><circle cx="96" cy="184" r="2"/>
      </g>
      <g fill="#414a45" opacity=".38">
        <ellipse cx="160" cy="137" rx="5" ry="2.3"/><ellipse cx="292" cy="177" rx="6" ry="2.6"/>
        <ellipse cx="147" cy="195" rx="4" ry="2"/><ellipse cx="238" cy="181" rx="5" ry="2"/>
        <ellipse cx="190" cy="160" rx="3.5" ry="1.7"/><ellipse cx="102" cy="192" rx="3" ry="1.5"/>
      </g>
    </g>

    <!-- fallen fragments and base growth -->
    <g filter="url(#rock)">
      <path d="M107 446 L120 432 L140 435 L145 450 L127 456 L111 453 Z" fill="#7c7d70"/>
      <path d="M250 448 L263 435 L281 439 L286 451 L271 458 L254 455 Z" fill="#686e64"/>
      <path d="M91 454 L98 447 L109 450 L111 458 L98 461 Z" fill="#99917c"/>
    </g>
    <path d="M111 445 L124 439 L137 442" fill="none" stroke="#c3bba6" opacity=".45"/>
    <g stroke="#5b6042" stroke-width="1.5" fill="none" stroke-linecap="round">
      <path d="M124 449 Q119 435 121 426 M126 448 Q132 432 137 428 M131 450 Q140 440 146 439"/>
      <path d="M268 451 Q270 435 277 428 M264 452 Q258 439 259 432"/>
    </g>

    <!-- giraffe: rear appendages -->
    <g filter="url(#animalShadow)">
      <path d="M451 326 C470 340 469 363 478 386" fill="none" stroke="#a97940" stroke-width="5" stroke-linecap="round"/>
      <path d="M451 326 C470 341 469 363 478 386" fill="none" stroke="#dfaf64" stroke-width="1.5" stroke-linecap="round" opacity=".6"/>
      <path d="M477 382 C484 384 487 394 482 402 C475 399 471 391 474 385 Z" fill="#493529"/>
      <path d="M363 154 C371 204 383 268 400 325" fill="none" stroke="#4b3525" stroke-width="7" stroke-dasharray="2 2" stroke-linecap="round"/>
      <path d="M363 157 C372 210 384 270 399 321" fill="none" stroke="#79502d" stroke-width="2" opacity=".8"/>

      <use href="#frontFar" fill="url(#legShade)" stroke="#765033" stroke-width=".7"/>
      <use href="#frontFar" fill="url(#fineSpots)" opacity=".82"/>
      <use href="#hindFar" fill="url(#legShade)" stroke="#765033" stroke-width=".7"/>
      <use href="#hindFar" fill="url(#fineSpots)" opacity=".82"/>

      <!-- neck and body -->
      <use href="#neck" fill="url(#coat)" stroke="#785033" stroke-width=".8"/>
      <use href="#neck" fill="url(#spots)"/>
      <path d="M356 163 C359 211 368 275 375 316 C377 326 380 332 384 335" fill="none" stroke="#f2d28d" stroke-width="3" opacity=".26"/>
      <path d="M365 158 C373 209 383 269 397 320 C397 327 391 333 386 336 C382 303 374 265 369 225 Z" fill="#69452d" opacity=".15"/>

      <use href="#body" fill="url(#coat)" stroke="#765033" stroke-width=".9"/>
      <use href="#body" fill="url(#spots)"/>
      <path d="M374 322 C394 312 426 314 447 323" fill="none" stroke="#f4d28a" stroke-width="3" opacity=".3" stroke-linecap="round"/>
      <path d="M368 352 C385 369 407 369 429 372 C444 374 455 367 462 355 C459 375 445 383 423 383 L392 380 C378 378 370 367 368 352 Z" fill="#71452b" opacity=".18"/>
      <path d="M389 321 C380 332 379 347 385 360" fill="none" stroke="#8e5c33" stroke-width="1.2" opacity=".5"/>
      <path d="M446 326 C452 338 451 352 445 361" fill="none" stroke="#f0c476" stroke-width="1.3" opacity=".22"/>

      <!-- near legs -->
      <use href="#frontNear" fill="url(#coat)" stroke="#714a30" stroke-width=".8"/>
      <use href="#frontNear" fill="url(#fineSpots)"/>
      <path d="M374 378 C375 398 377 412 373 431 L367 458" fill="none" stroke="#edc17a" stroke-width="2" opacity=".34"/>
      <path d="M366 427 L379 430" stroke="#705039" stroke-width="2" opacity=".55"/>
      <use href="#hindNear" fill="url(#coat)" stroke="#714a30" stroke-width=".8"/>
      <use href="#hindNear" fill="url(#fineSpots)"/>
      <path d="M454 376 C461 397 460 409 456 420 L446 441 L444 461" fill="none" stroke="#e9ba70" stroke-width="2" opacity=".3"/>
      <path d="M443 439 L453 443" stroke="#6b4932" stroke-width="2" opacity=".6"/>

      <!-- hooves -->
      <path d="M381 456 L390 457 L390 463 L380 463 Z M447 455 L456 455 L457 462 L447 462 Z" fill="#40372e"/>
      <path d="M361 458 L372 459 L373 466 L360 465 Z M438 462 L449 463 L450 470 L437 469 Z" fill="#38332c"/>
      <path d="M362 459 L371 460 M439 463 L448 464" stroke="#85735a" stroke-width="1" opacity=".65"/>

      <!-- ears and ossicones -->
      <path d="M340 130 L337 112 M352 128 L358 111" fill="none" stroke="#b38448" stroke-width="4" stroke-linecap="round"/>
      <path d="M340 129 L337 113 M353 127 L358 112" fill="none" stroke="#e0b66e" stroke-width="1.2"/>
      <path d="M332 109 C333 104 340 103 343 108 C343 113 337 116 333 113 Z" fill="#4c3728"/>
      <path d="M353 108 C355 103 362 104 364 109 C362 114 356 115 353 112 Z" fill="#4c3728"/>
      <path d="M335 130 C323 129 313 121 316 115 C326 113 337 119 341 126 Z" fill="#c39251" stroke="#815b39" stroke-width=".7"/>
      <path d="M320 117 C327 118 333 121 337 126 C329 125 324 122 320 117 Z" fill="#72513a" opacity=".7"/>
      <path d="M351 130 C359 118 370 115 374 121 C370 130 361 135 353 135 Z" fill="#d1a15c" stroke="#815b39" stroke-width=".7"/>
      <path d="M358 129 C362 123 367 120 371 121 C368 127 363 130 358 129 Z" fill="#79533a" opacity=".72"/>

      <!-- head -->
      <use href="#head" fill="url(#faceCoat)" stroke="#79543a" stroke-width=".8"/>
      <path d="M306 142 C300 145 299 152 305 158 L318 161 C321 155 320 148 316 141 Z" fill="#8d7054"/>
      <path d="M305 145 C301 148 302 153 306 155" fill="none" stroke="#c2a17a" stroke-width="1.4" opacity=".65"/>
      <path d="M337 127 C344 128 350 132 352 138 C345 135 339 135 333 137 Z" fill="#8a552f"/>
      <path d="M343 153 L351 149 L348 157 L339 161 Z" fill="#81502e" opacity=".85"/>
      <path d="M322 141 L327 135 L332 137 L330 143 Z" fill="#93603a" opacity=".8"/>
      <ellipse cx="334" cy="140" rx="3.4" ry="3" fill="#2c2722"/>
      <circle cx="333.2" cy="139.1" r=".85" fill="#fff4d7"/>
      <path d="M329 136 Q334 132 339 136" fill="none" stroke="#5b3b29" stroke-width="1.3" stroke-linecap="round"/>
      <ellipse cx="307.5" cy="149" rx="2.1" ry="1.4" fill="#3e342c"/>
      <path d="M304 157 Q311 159 318 157" fill="none" stroke="#493b31" stroke-width=".9" stroke-linecap="round"/>
      <path d="M323 160 Q335 163 344 156" fill="none" stroke="#edcb8d" stroke-width="1" opacity=".45"/>
    </g>

    <!-- hoof contacts, pebbles and foreground grasses -->
    <g fill="#3f372a" opacity=".45">
      <ellipse cx="366" cy="466" rx="10" ry="2.2"/>
      <ellipse cx="444" cy="470" rx="10" ry="2.2"/>
      <ellipse cx="385" cy="463" rx="7" ry="1.7"/>
      <ellipse cx="452" cy="462" rx="7" ry="1.7"/>
    </g>
    <g fill="#61543f">
      <ellipse cx="314" cy="454" rx="7" ry="3"/><ellipse cx="326" cy="471" rx="4" ry="2"/>
      <ellipse cx="52" cy="458" rx="8" ry="3"/><ellipse cx="298" cy="430" rx="3" ry="1.5"/>
      <ellipse cx="475" cy="474" rx="6" ry="2.5"/><ellipse cx="42" cy="413" rx="4" ry="2"/>
    </g>
    <g fill="#b6a17a" opacity=".65">
      <ellipse cx="312" cy="453" rx="4" ry="1"/><ellipse cx="50" cy="457" rx="5" ry="1"/>
      <ellipse cx="473" cy="473" rx="3.5" ry=".8"/>
    </g>
    <g fill="none" stroke-linecap="round">
      <g stroke="#494b34" stroke-width="1.8">
        <path d="M20 503 Q23 477 16 459 M23 503 Q33 475 42 465 M25 503 Q18 480 7 474 M31 503 Q42 486 55 482"/>
        <path d="M477 508 Q475 480 483 457 M481 508 Q491 477 502 467 M473 508 Q464 484 452 476 M487 508 Q498 492 510 488"/>
        <path d="M91 512 Q88 490 94 477 M94 512 Q104 490 112 485"/>
      </g>
      <g stroke="#a08c58" stroke-width="1" opacity=".8">
        <path d="M24 501 Q30 479 37 472 M479 505 Q485 482 494 473 M19 498 Q16 481 11 476"/>
      </g>
      <g stroke="#57583b" stroke-width="1.3" opacity=".8">
        <path d="M301 492 l3 -16 m-2 9 l-7 -6 M337 502 l-2 -13 M155 485 l5 -12 M71 478 l-4 -11"/>
      </g>
    </g>

    <!-- subtle optical finish -->
    <rect width="512" height="512" fill="url(#vignette)" pointer-events="none"/>
    <rect width="512" height="512" filter="url(#grain)" opacity=".075" style="mix-blend-mode:soft-light" pointer-events="none"/>
  </svg>`;
}