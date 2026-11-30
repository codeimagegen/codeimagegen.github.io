async function render(stage) {
  stage.innerHTML = "";
  Object.assign(stage.style, {
    position: "relative",
    overflow: "hidden",
    background: "#a9d6df"
  });

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "100%");
  svg.setAttribute("height", "100%");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "The copper-clad Statue of Liberty rising above New York Harbor");
  svg.innerHTML = `
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#477f9b"/>
        <stop offset=".43" stop-color="#9ec4c9"/>
        <stop offset=".72" stop-color="#d8c6a6"/>
        <stop offset="1" stop-color="#b88a68"/>
      </linearGradient>
      <radialGradient id="sunGlow">
        <stop offset="0" stop-color="#fffce0" stop-opacity=".95"/>
        <stop offset=".19" stop-color="#ffd36a" stop-opacity=".55"/>
        <stop offset="1" stop-color="#f6b33d" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#71939b"/>
        <stop offset=".35" stop-color="#3c6c78"/>
        <stop offset="1" stop-color="#173d4b"/>
      </linearGradient>
      <linearGradient id="stone" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#d1c8ad"/>
        <stop offset=".28" stop-color="#99927c"/>
        <stop offset=".65" stop-color="#c4bda6"/>
        <stop offset="1" stop-color="#696859"/>
      </linearGradient>
      <linearGradient id="stoneDark" x1="0" y1="0" x2="1" y2="0">
        <stop stop-color="#5d6054"/>
        <stop offset=".42" stop-color="#a9a48e"/>
        <stop offset="1" stop-color="#55594e"/>
      </linearGradient>
      <linearGradient id="copper" x1="0" y1="0" x2="1" y2=".55">
        <stop stop-color="#174e4e"/>
        <stop offset=".16" stop-color="#4e8b7d"/>
        <stop offset=".35" stop-color="#91b6a2"/>
        <stop offset=".48" stop-color="#5c9584"/>
        <stop offset=".73" stop-color="#286c68"/>
        <stop offset="1" stop-color="#113f45"/>
      </linearGradient>
      <linearGradient id="copperLight" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#c0d2b5"/>
        <stop offset=".25" stop-color="#7fb29c"/>
        <stop offset=".62" stop-color="#397c71"/>
        <stop offset="1" stop-color="#164f52"/>
      </linearGradient>
      <linearGradient id="copperDark" x1="0" y1="0" x2="1" y2="0">
        <stop stop-color="#123c43"/>
        <stop offset=".58" stop-color="#39766d"/>
        <stop offset="1" stop-color="#102f38"/>
      </linearGradient>
      <linearGradient id="flame" x1="0" y1="1" x2=".5" y2="0">
        <stop stop-color="#ce6d10"/>
        <stop offset=".42" stop-color="#ffbf24"/>
        <stop offset=".72" stop-color="#fff1a0"/>
        <stop offset="1" stop-color="#fffbdc"/>
      </linearGradient>
      <filter id="cloudBlur">
        <feGaussianBlur stdDeviation="8"/>
      </filter>
      <filter id="statueShadow" x="-30%" y="-20%" width="170%" height="160%">
        <feDropShadow dx="5" dy="7" stdDeviation="6" flood-color="#102f38" flood-opacity=".42"/>
      </filter>
      <filter id="texture" x="-15%" y="-15%" width="130%" height="130%">
        <feTurbulence type="fractalNoise" baseFrequency=".035 .12" numOctaves="3" seed="7" result="noise"/>
        <feColorMatrix in="noise" values="1 0 0 0 0
                                                 0 1 0 0 0
                                                 0 0 1 0 0
                                                 0 0 0 .16 0" result="grain"/>
        <feBlend in="SourceGraphic" in2="grain" mode="multiply"/>
      </filter>
      <filter id="glow">
        <feGaussianBlur stdDeviation="4" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <clipPath id="bodyClip">
        <path d="M246 198 C225 205 218 222 220 247 L212 291 205 342 190 383
                 L329 383 319 340 315 287 321 237 C319 214 306 199 289 195 Z"/>
      </clipPath>
    </defs>

    <rect width="512" height="512" fill="url(#sky)"/>
    <circle cx="375" cy="92" r="102" fill="url(#sunGlow)"/>

    <g opacity=".37" filter="url(#cloudBlur)" fill="#f5f0df">
      <path d="M-30 104 C28 76 76 93 111 112 C153 86 204 97 226 122 C174 136 103 132 41 129 C11 128-14 121-30 104Z"/>
      <path d="M327 170 C366 148 402 154 426 174 C461 159 495 166 536 194 L536 218 C465 211 389 207 327 170Z"/>
      <path d="M-24 235 C27 207 72 216 105 241 C139 221 177 229 197 251 C132 263 58 260-24 258Z"/>
    </g>

    <g opacity=".65" fill="#eff0e2">
      <path d="M26 80 Q38 72 50 81 Q38 77 26 80Z"/>
      <path d="M69 67 Q78 60 88 67 Q78 64 69 67Z"/>
      <path d="M422 117 Q433 108 445 117 Q433 113 422 117Z"/>
    </g>

    <path d="M0 350 C88 341 156 350 231 345 C335 339 407 346 512 337 L512 512 0 512Z" fill="url(#water)"/>

    <g opacity=".35" fill="none" stroke-linecap="round">
      <path d="M0 372 Q55 364 112 371 T231 369 T355 369 T512 361" stroke="#dce2cf" stroke-width="2"/>
      <path d="M16 401 Q84 393 147 401 T279 398 T420 394 T526 397" stroke="#c2d3cd" stroke-width="1.5"/>
      <path d="M-13 447 Q66 438 144 445 T303 443 T462 438" stroke="#77a2a6" stroke-width="2"/>
      <path d="M38 476 Q106 468 169 475 M352 469 Q417 459 492 466" stroke="#a5c1bc" stroke-width="1.4"/>
    </g>

    <g opacity=".55" fill="#264e57">
      <path d="M0 335 L0 319 11 319 11 326 20 326 20 312 26 312 26 326 41 326 41 306 48 306 48 328 64 328 64 316 72 316 72 330 96 330 96 311 104 311 104 329 117 329 117 321 129 321 129 333Z"/>
      <path d="M381 329 L391 329 391 311 398 311 398 323 409 323 409 302 416 302 416 327 429 327 429 316 439 316 439 329 452 329 452 305 459 305 459 324 470 324 470 315 479 315 479 328 512 324 512 341 381 341Z"/>
    </g>

    <g filter="url(#statueShadow)">
      <!-- Pedestal -->
      <path d="M181 455 L333 455 349 485 162 485Z" fill="#4d554e"/>
      <path d="M170 441 L342 441 348 458 163 458Z" fill="url(#stoneDark)"/>
      <path d="M190 373 L322 373 333 444 179 444Z" fill="url(#stone)"/>
      <path d="M206 374 L306 374 314 433 196 433Z" fill="#aaa38e" opacity=".52"/>
      <path d="M184 363 L328 363 337 381 175 381Z" fill="url(#stoneDark)"/>
      <path d="M196 348 L316 348 326 365 186 365Z" fill="#a9a58f"/>
      <path d="M204 337 L308 337 315 350 197 350Z" fill="#77796b"/>
      <g opacity=".32" stroke="#4b5049">
        <path d="M191 397 L327 397 M187 419 L331 419 M218 375 L214 441 M260 375 L260 441 M301 375 L307 441"/>
      </g>

      <!-- Statue silhouette and robe -->
      <path d="M246 198 C225 205 218 222 220 247 L212 291 205 342 190 383
               L329 383 319 340 315 287 321 237 C319 214 306 199 289 195Z"
            fill="url(#copper)" filter="url(#texture)"/>

      <!-- Drapery modeling -->
      <g clip-path="url(#bodyClip)" fill="none" stroke-linecap="round">
        <path d="M254 203 C247 242 248 280 231 367" stroke="#b3c8ac" stroke-width="8" opacity=".68"/>
        <path d="M275 202 C264 241 277 284 266 377" stroke="#225e5c" stroke-width="12" opacity=".9"/>
        <path d="M293 207 C280 244 303 286 299 374" stroke="#7baa94" stroke-width="9" opacity=".64"/>
        <path d="M227 227 C239 255 224 293 215 349" stroke="#164b51" stroke-width="8" opacity=".75"/>
        <path d="M311 226 C294 256 322 306 313 349" stroke="#143f47" stroke-width="8" opacity=".77"/>
        <path d="M234 303 C251 317 275 319 310 306" stroke="#a5c0a5" stroke-width="4" opacity=".6"/>
        <path d="M210 359 C244 342 287 352 325 335" stroke="#214f51" stroke-width="5" opacity=".72"/>
      </g>

      <!-- Left shoulder and tablet arm -->
      <path d="M247 205 C225 201 213 213 209 231 C205 251 213 273 224 285
               L245 270 C237 251 236 229 253 217Z" fill="url(#copperDark)"/>
      <path d="M205 226 C195 242 194 270 205 286 C211 294 221 296 228 288
               C233 281 227 273 221 263 C216 253 218 239 224 229Z" fill="url(#copperLight)"/>
      <path d="M200 231 L236 218 254 285 218 300Z" fill="#245d5d" stroke="#a7bea3" stroke-width="2"/>
      <path d="M205 234 L232 224 247 280 220 291Z" fill="#397872"/>
      <path d="M208 239 L233 230 M211 247 L235 238 M214 255 L238 246" stroke="#a8bba0" stroke-width="1" opacity=".65"/>
      <path d="M213 286 C217 277 228 275 234 281 C239 287 235 298 226 301
               C217 303 209 296 213 286Z" fill="url(#copperLight)"/>

      <!-- Raised right shoulder and arm -->
      <path d="M288 206 C294 192 301 182 307 167 L318 115
               C320 105 330 103 338 109 C343 113 343 121 340 130
               L329 176 C327 194 321 216 309 227Z" fill="url(#copperLight)"/>
      <path d="M307 170 C314 164 326 166 332 173 C329 193 322 213 309 227
               L294 213 C300 199 303 184 307 170Z" fill="url(#copper)"/>
      <path d="M319 116 C319 101 321 88 324 76 L339 79 C337 92 337 106 340 119
               C335 126 326 126 319 116Z" fill="url(#copperDark)"/>
      <path d="M320 121 C324 127 335 128 340 120" fill="none" stroke="#b1c7aa" stroke-width="2" opacity=".55"/>

      <!-- Neck -->
      <path d="M264 189 L267 172 L294 172 L296 200 C289 211 270 211 264 189Z" fill="url(#copperLight)"/>
      <path d="M270 181 C280 188 289 187 295 179 L296 199 C286 207 274 205 265 196Z" fill="#27645f" opacity=".75"/>

      <!-- Crown spikes behind head -->
      <g fill="url(#copperLight)" stroke="#235d5a" stroke-width="1.4">
        <path d="M263 157 L242 135 L267 144Z"/>
        <path d="M268 143 L258 111 L279 139Z"/>
        <path d="M280 139 L280 102 L291 140Z"/>
        <path d="M292 142 L307 109 L302 149Z"/>
        <path d="M301 150 L327 128 L307 160Z"/>
        <path d="M263 166 L233 157 L265 155Z"/>
        <path d="M304 161 L335 154 L306 171Z"/>
      </g>

      <!-- Head -->
      <path d="M261 142 C267 128 290 124 302 138 C310 149 307 171 297 182
               C289 191 272 188 265 177 C259 168 256 153 261 142Z"
            fill="url(#copperLight)"/>
      <path d="M261 143 C270 134 289 130 302 139 L304 149
               C291 143 276 146 260 153Z" fill="#245e5b"/>
      <path d="M260 147 C262 133 274 126 286 127 C299 128 307 138 306 150
               C294 143 276 144 260 153Z" fill="url(#copper)" stroke="#194c50" stroke-width="1.3"/>
      <path d="M267 153 Q274 149 280 153 M288 152 Q295 149 300 153"
            fill="none" stroke="#18454a" stroke-width="2"/>
      <path d="M281 153 C279 161 278 166 282 168 L287 167" fill="none" stroke="#346b63" stroke-width="1.7"/>
      <path d="M274 175 Q284 179 294 173" fill="none" stroke="#194a4c" stroke-width="2"/>
      <path d="M264 160 C260 161 260 169 265 173" fill="none" stroke="#a7c0a7" stroke-width="2"/>
      <path d="M302 157 C307 157 307 165 302 169" fill="none" stroke="#1b5555" stroke-width="2"/>

      <!-- Crown band and windows -->
      <path d="M259 145 C271 137 294 136 306 146 L305 155 C291 149 274 149 260 155Z"
            fill="#39786f" stroke="#a0baa0" stroke-width="1.5"/>
      <g fill="#153f44">
        <path d="M264 146 L269 143 269 151 264 153Z"/>
        <path d="M274 141 L279 140 279 150 274 150Z"/>
        <path d="M285 140 L290 141 290 150 285 150Z"/>
        <path d="M296 143 L301 146 301 153 296 151Z"/>
      </g>

      <!-- Torch -->
      <path d="M316 77 L343 77 L339 94 L320 94Z" fill="url(#copper)" stroke="#123f43" stroke-width="1.5"/>
      <path d="M313 70 L346 70 L342 80 L317 80Z" fill="#9b8d56"/>
      <path d="M320 61 L340 61 L345 72 L314 72Z" fill="#53776a"/>
      <g stroke="#163f43" stroke-width="1.3">
        <path d="M319 62 L317 76 M325 61 L324 77 M331 61 L331 77 M337 62 L339 76"/>
      </g>
      <ellipse cx="330" cy="59" rx="21" ry="18" fill="url(#sunGlow)" filter="url(#glow)" opacity=".75"/>
      <path d="M330 61 C318 53 322 44 328 39 C327 48 335 47 335 35
               C347 46 343 56 330 64 C326 62 327 61 330 61Z"
            fill="url(#flame)" filter="url(#glow)"/>
      <path d="M331 57 C327 51 332 47 334 43 C338 50 337 54 331 57Z" fill="#fffbd2"/>

      <!-- Patina seams -->
      <g fill="none" stroke="#c0ccb0" stroke-width="1" opacity=".37">
        <path d="M258 218 C270 225 292 224 307 216"/>
        <path d="M221 278 C242 286 289 286 315 275"/>
        <path d="M214 326 C242 336 293 334 320 320"/>
        <path d="M254 202 L247 349"/>
        <path d="M292 205 L301 350"/>
      </g>
    </g>

    <g opacity=".34" fill="#efe1bd">
      <path d="M0 365 C90 354 143 365 201 360 L201 367 C123 374 58 365 0 374Z"/>
      <path d="M328 349 C389 341 445 344 512 335 L512 344 C447 353 387 356 328 357Z"/>
    </g>

    <rect width="512" height="512" fill="none" stroke="#17333b" stroke-opacity=".28" stroke-width="14"/>
  `;

  stage.appendChild(svg);
}