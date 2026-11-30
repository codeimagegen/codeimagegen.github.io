async function render(stage) {
  stage.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512" role="img" aria-label="A person seated on a wooden floor, leaning back on their hands and looking upward">
      <defs>
        <linearGradient id="wall" x2="0" y2="1">
          <stop stop-color="#e8e2d8"/>
          <stop offset="1" stop-color="#d8d0c3"/>
        </linearGradient>
        <linearGradient id="floor" x2="0" y2="1">
          <stop stop-color="#b98250"/>
          <stop offset="1" stop-color="#8e5937"/>
        </linearGradient>
        <linearGradient id="shirt" x2="0.9" y2="1">
          <stop stop-color="#588b83"/>
          <stop offset=".55" stop-color="#386b66"/>
          <stop offset="1" stop-color="#28524f"/>
        </linearGradient>
        <linearGradient id="pants" x2=".8" y2="1">
          <stop stop-color="#465264"/>
          <stop offset=".55" stop-color="#303b4e"/>
          <stop offset="1" stop-color="#252f40"/>
        </linearGradient>
        <linearGradient id="skin" x2="1" y2="1">
          <stop stop-color="#e3b18e"/>
          <stop offset=".55" stop-color="#c98e6c"/>
          <stop offset="1" stop-color="#a96f55"/>
        </linearGradient>
        <radialGradient id="skinLight" cx=".35" cy=".25" r=".85">
          <stop stop-color="#efc19d"/>
          <stop offset="1" stop-color="#bd8061"/>
        </radialGradient>
        <filter id="softShadow" x="-30%" y="-30%" width="160%" height="170%">
          <feGaussianBlur stdDeviation="7"/>
        </filter>
      </defs>

      <!-- Quiet, uncluttered room -->
      <rect width="512" height="270" fill="url(#wall)"/>
      <rect y="267" width="512" height="245" fill="url(#floor)"/>
      <path d="M0 267H512" stroke="#b8aa96" stroke-width="4"/>
      <path d="M0 275H512" stroke="#eee4d6" stroke-width="2" opacity=".55"/>
      <g opacity=".28" stroke="#633f2c" stroke-width="1">
        <path d="M0 323H512M0 379H512M0 440H512M0 495H512"/>
        <path d="M95 275V323M340 275V323M205 323V379M450 323V379M75 379V440M325 379V440M190 440V495M430 440V495"/>
      </g>
      <g opacity=".12" stroke="#f4cf9e" stroke-width="3">
        <path d="M0 307H512M0 411H512M0 470H512"/>
        <path d="M155 275V323M405 323V379M260 379V440M80 440V495"/>
      </g>

      <!-- Ground shadow -->
      <ellipse cx="267" cy="430" rx="171" ry="24" fill="#34271f" opacity=".27" filter="url(#softShadow)"/>

      <!-- Legs, behind the torso -->
      <path d="M235 287
        C214 299 193 314 177 335
        C162 354 165 372 185 382
        C203 391 223 378 239 365
        L274 337
        C288 325 295 309 288 296
        C278 280 254 277 235 287Z" fill="url(#pants)"/>
      <path d="M180 353
        C165 367 148 385 132 402
        C117 418 105 435 104 450
        C103 460 112 467 124 466
        C142 465 159 448 174 432
        L220 386
        C231 374 229 358 217 350
        C205 342 191 343 180 353Z" fill="url(#pants)"/>
      <path d="M127 440
        C120 450 112 454 99 457
        C89 460 83 467 87 473
        C92 481 116 482 136 476
        C150 472 162 461 165 451
        C168 442 161 434 151 434Z" fill="url(#skin)"/>
      <path d="M147 445C136 455 126 462 107 466" fill="none" stroke="#875741" stroke-width="2" opacity=".45"/>
      <path d="M191 368C202 373 210 377 219 381" fill="none" stroke="#778091" stroke-width="2" opacity=".35"/>
      <path d="M172 355C180 361 184 367 186 376" fill="none" stroke="#202b3b" stroke-width="3" opacity=".35"/>

      <!-- Right leg, less folded and extending farther outward -->
      <path d="M270 289
        C296 286 320 299 336 319
        C352 339 359 357 367 373
        C375 391 363 408 344 409
        C326 410 313 396 301 380
        L269 344
        C253 326 247 310 253 299
        C256 294 262 291 270 289Z" fill="url(#pants)"/>
      <path d="M347 379
        C367 385 388 398 407 415
        C424 430 438 444 443 456
        C447 466 441 474 431 474
        C415 474 399 460 383 448
        L340 416
        C324 404 324 389 334 382
        C338 379 342 378 347 379Z" fill="url(#pants)"/>
      <path d="M429 449
        C439 455 449 458 460 461
        C470 464 476 470 472 476
        C466 484 443 482 427 477
        C414 473 404 464 402 456
        C400 448 408 441 417 442Z" fill="url(#skin)"/>
      <path d="M415 451C427 461 440 467 459 470" fill="none" stroke="#875741" stroke-width="2" opacity=".45"/>
      <path d="M332 391C345 394 355 399 363 406" fill="none" stroke="#778091" stroke-width="2" opacity=".35"/>

      <!-- Arms reaching back to the floor -->
      <path d="M222 222
        C207 226 194 235 185 249
        C176 263 170 279 163 295
        C157 308 150 317 141 326
        C134 333 135 340 142 343
        C149 346 157 339 165 332
        C178 320 187 306 196 291
        L227 257Z" fill="url(#skin)"/>
      <path d="M291 222
        C308 224 322 233 331 247
        C341 261 348 279 356 295
        C362 308 370 317 379 326
        C387 333 386 340 379 343
        C372 346 364 339 356 332
        C343 320 334 306 325 291
        L289 256Z" fill="url(#skin)"/>
      <path d="M194 246C188 259 181 276 174 290" fill="none" stroke="#f1c09a" stroke-width="3" opacity=".48"/>
      <path d="M322 246C331 260 338 276 345 290" fill="none" stroke="#f1c09a" stroke-width="3" opacity=".42"/>

      <!-- Open, splayed hands resting on the floor -->
      <path d="M145 324
        C139 319 132 313 127 308
        C123 304 119 306 121 311
        L131 326
        L116 317
        C111 314 108 318 112 322
        L129 336
        L112 331
        C106 329 104 334 110 338
        L130 346
        C139 350 149 345 154 337Z" fill="url(#skinLight)" stroke="#a96f55" stroke-width="1.2"/>
      <path d="M375 324
        C381 319 388 313 393 308
        C397 304 401 306 399 311
        L389 326
        L404 317
        C409 314 412 318 408 322
        L391 336
        L408 331
        C414 329 416 334 410 338
        L390 346
        C381 350 371 345 366 337Z" fill="url(#skinLight)" stroke="#a96f55" stroke-width="1.2"/>
      <g fill="none" stroke="#9d654d" stroke-width="1" opacity=".75">
        <path d="M125 315L137 329M118 322L134 335M116 335L136 341"/>
        <path d="M395 315L383 329M402 322L386 335M404 335L384 341"/>
      </g>

      <!-- Seated torso -->
      <path d="M218 188
        C224 177 235 170 249 168
        L269 168
        C283 172 296 180 303 193
        L313 231
        C318 250 310 273 300 293
        C291 310 278 321 257 320
        C238 319 222 307 214 291
        C205 273 202 249 207 229Z" fill="url(#shirt)"/>
      <path d="M218 194C227 185 238 181 248 180" fill="none" stroke="#8bb2a7" stroke-width="3" opacity=".45"/>
      <path d="M273 181C288 188 296 201 300 216" fill="none" stroke="#7ba39a" stroke-width="2" opacity=".45"/>
      <path d="M210 231C230 241 280 244 310 230" fill="none" stroke="#244b49" stroke-width="2" opacity=".5"/>
      <path d="M235 275C250 282 278 282 295 273" fill="none" stroke="#2c5a56" stroke-width="2" opacity=".55"/>
      <path d="M252 184C253 205 252 224 257 242" fill="none" stroke="#234d4b" stroke-width="1.5" opacity=".35"/>
      <path d="M226 250C235 256 241 258 248 260" fill="none" stroke="#80a69c" stroke-width="1.5" opacity=".25"/>

      <!-- Neck and face tilted upward -->
      <path d="M238 161L239 184
        C242 195 255 201 267 194
        L274 177L269 156Z" fill="url(#skin)"/>
      <path d="M239 174C248 182 263 184 273 174L272 187C260 198 245 192 239 184Z" fill="#a96f55" opacity=".35"/>
      <path d="M226 117
        C226 96 239 81 258 80
        C278 79 291 94 290 115
        L287 140
        C285 158 272 171 256 171
        C240 170 229 157 227 141Z" fill="url(#skinLight)"/>
      <!-- Ear -->
      <path d="M284 124C294 120 298 129 292 137C289 141 285 141 283 137" fill="#c98e6c" stroke="#a96f55" stroke-width="1"/>
      <!-- Hair -->
      <path d="M226 124
        C219 110 222 91 233 81
        C243 70 261 67 275 74
        C289 80 295 92 293 108
        C292 115 288 120 285 124
        C282 114 278 107 272 101
        C263 108 249 112 236 111
        C234 117 232 122 230 129Z" fill="#3d302b"/>
      <path d="M230 97C239 78 259 73 274 81" fill="none" stroke="#725348" stroke-width="3" opacity=".7"/>
      <path d="M227 121C225 129 226 138 229 143" fill="none" stroke="#4a342d" stroke-width="2"/>
      <!-- Upward-looking facial features -->
      <path d="M237 125C242 121 248 121 252 124" fill="none" stroke="#754b3c" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M263 121C268 118 274 120 278 123" fill="none" stroke="#754b3c" stroke-width="1.8" stroke-linecap="round"/>
      <ellipse cx="246" cy="122" rx="2.2" ry="2.8" fill="#40352f"/>
      <ellipse cx="271" cy="120" rx="2.2" ry="2.8" fill="#40352f"/>
      <path d="M257 124C255 133 252 138 256 140C258 141 260 140 261 139" fill="none" stroke="#a96f55" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M248 150C254 153 262 153 268 149" fill="none" stroke="#8b5348" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M248 148C254 150 261 150 267 147" fill="none" stroke="#f0c2a2" stroke-width="1" opacity=".65"/>
      <path d="M236 132C239 135 242 136 245 137M272 133C275 132 277 130 279 128" fill="none" stroke="#f3c5a3" stroke-width="1" opacity=".45"/>
    </svg>`;
}