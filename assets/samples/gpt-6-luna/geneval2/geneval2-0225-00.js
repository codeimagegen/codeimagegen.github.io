async function render(stage) {
  stage.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="100%" height="100%" role="img" aria-label="Two dogs and a pig in front of a large chocolate-chip cookie">
      <defs>
        <linearGradient id="bg" x2="0" y2="1">
          <stop stop-color="#f8e9d5"/><stop offset="1" stop-color="#e6c9a7"/>
        </linearGradient>
        <radialGradient id="cookie" cx=".38" cy=".28" r=".8">
          <stop stop-color="#f4cc81"/><stop offset=".68" stop-color="#d99a50"/><stop offset="1" stop-color="#a95e2d"/>
        </radialGradient>
        <linearGradient id="brownFur" x2=".8" y2="1">
          <stop stop-color="#b96d39"/><stop offset="1" stop-color="#71381f"/>
        </linearGradient>
        <linearGradient id="goldFur" x2=".75" y2="1">
          <stop stop-color="#efbd69"/><stop offset="1" stop-color="#b87536"/>
        </linearGradient>
        <linearGradient id="pinkFur" x2=".8" y2="1">
          <stop stop-color="#ffc1b5"/><stop offset="1" stop-color="#e67f78"/>
        </linearGradient>
        <radialGradient id="muzzle" cx=".4" cy=".25" r=".85">
          <stop stop-color="#fff2dc"/><stop offset="1" stop-color="#d9b995"/>
        </radialGradient>
        <filter id="shadow" x="-40%" y="-40%" width="180%" height="190%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="5"/>
          <feOffset dy="5"/>
          <feComponentTransfer><feFuncA type="linear" slope=".24"/></feComponentTransfer>
          <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="soft"><feGaussianBlur stdDeviation="1.2"/></filter>
      </defs>

      <rect width="512" height="512" fill="url(#bg)"/>
      <path d="M0 392 Q128 370 256 391 T512 382 V512 H0Z" fill="#d8b895" opacity=".42"/>
      <ellipse cx="256" cy="450" rx="212" ry="27" fill="#76533b" opacity=".2" filter="url(#soft)"/>

      <!-- oversized cookie behind the animals -->
      <g filter="url(#shadow)">
        <path d="M256 43
          C284 42 304 53 325 52 C348 50 365 60 375 79
          C393 86 404 102 404 121 C423 136 427 154 420 174
          C436 194 434 214 424 231 C432 254 423 273 409 286
          C412 309 399 326 379 334 C372 355 353 366 331 365
          C314 382 293 384 274 376 C252 390 231 385 216 373
          C193 381 173 373 162 356 C139 354 123 339 121 318
          C101 306 94 286 102 266 C88 247 90 226 103 210
          C94 188 101 168 118 155 C117 132 131 115 153 109
          C163 88 182 79 204 82 C219 62 239 56 256 62Z"
          fill="url(#cookie)" stroke="#a95f32" stroke-width="7"/>
        <path d="M145 130 Q210 75 276 83 M330 93 Q382 122 389 171 M110 230 Q120 281 150 305"
          fill="none" stroke="#ffe0a0" stroke-width="5" opacity=".35" stroke-linecap="round"/>
        <g fill="#60351f">
          <path d="M185 116l12-5 9 9-3 12-13 3-9-8z"/>
          <path d="M271 102l14-3 8 10-4 12-14 2-8-9z"/>
          <path d="M344 128l12 2 5 11-7 9-12-2-4-11z"/>
          <path d="M126 177l12-5 9 8-2 12-12 4-8-8z"/>
          <path d="M226 165l13-5 10 8-3 13-13 4-9-9z"/>
          <path d="M300 184l11-5 10 7-1 13-12 5-9-8z"/>
          <path d="M382 220l12-4 8 10-5 11-13 1-7-9z"/>
          <path d="M160 247l12-5 9 8-2 13-12 3-8-9z"/>
          <path d="M255 260l13-5 9 9-3 12-13 3-8-9z"/>
          <path d="M340 277l12-4 8 9-4 12-12 2-7-9z"/>
          <path d="M205 326l13-5 9 9-4 12-13 2-7-9z"/>
          <path d="M292 334l12-4 9 9-4 11-12 2-8-8z"/>
        </g>
        <g fill="#8a4b29" opacity=".42">
          <circle cx="220" cy="111" r="3"/><circle cx="316" cy="118" r="3"/>
          <circle cx="171" cy="188" r="2.5"/><circle cx="367" cy="190" r="3"/>
          <circle cx="205" cy="287" r="3"/><circle cx="312" cy="226" r="2.5"/>
          <circle cx="250" cy="350" r="3"/><circle cx="137" cy="277" r="2"/>
        </g>
      </g>

      <!-- left dog -->
      <g filter="url(#shadow)">
        <!-- tail -->
        <path d="M83 345 Q45 329 54 302 Q61 286 76 298 Q88 310 99 327"
          fill="none" stroke="#8e4c2c" stroke-width="16" stroke-linecap="round"/>
        <path d="M81 341 Q57 327 61 309" fill="none" stroke="#c17a45" stroke-width="5" stroke-linecap="round"/>
        <!-- body and paws -->
        <path d="M71 365 Q74 322 108 310 Q139 297 165 318 Q188 337 183 390
          L177 421 Q174 434 159 434 L93 434 Q76 432 74 417Z"
          fill="url(#brownFur)" stroke="#66351f" stroke-width="3"/>
        <path d="M101 378 Q124 365 146 379 Q157 394 151 428 L108 429 Q97 412 101 378Z"
          fill="#e9c7a0"/>
        <path d="M82 402 Q92 391 106 400 L108 428 L83 428 Q75 417 82 402Z" fill="#9a5731"/>
        <path d="M145 399 Q161 390 175 402 L174 423 Q169 431 151 429Z" fill="#8b4929"/>
        <path d="M79 421 Q95 416 109 423 Q114 433 104 438 L82 438 Q73 434 79 421Z" fill="#e1b98f"/>
        <path d="M145 422 Q160 416 175 423 Q180 433 169 438 L148 438 Q140 433 145 422Z" fill="#e1b98f"/>
        <!-- ears, head -->
        <path d="M81 245 Q57 236 61 275 Q63 296 84 300 L103 275Z" fill="#63341f" stroke="#66351f" stroke-width="3"/>
        <path d="M135 246 Q161 232 160 270 Q158 293 139 299 L119 273Z" fill="#713a22" stroke="#66351f" stroke-width="3"/>
        <path d="M72 255 Q68 272 81 282" fill="none" stroke="#b16c47" stroke-width="5" stroke-linecap="round"/>
        <path d="M146 255 Q151 271 139 282" fill="none" stroke="#a96341" stroke-width="5" stroke-linecap="round"/>
        <path d="M77 255 Q78 224 109 217 Q142 218 151 251
          Q159 280 139 299 Q124 313 103 303 Q77 294 77 255Z"
          fill="url(#brownFur)" stroke="#66351f" stroke-width="3"/>
        <!-- forehead blaze -->
        <path d="M108 222 Q119 224 121 242 Q120 256 108 270 Q101 253 102 240Z" fill="#f1ddc1"/>
        <!-- eyes -->
        <ellipse cx="94" cy="258" rx="5.4" ry="7" fill="#241a15"/>
        <ellipse cx="135" cy="258" rx="5.4" ry="7" fill="#241a15"/>
        <circle cx="96" cy="256" r="1.8" fill="white"/><circle cx="137" cy="256" r="1.8" fill="white"/>
        <!-- muzzle -->
        <path d="M87 275 Q108 263 133 275 Q145 284 137 297 Q124 309 106 307 Q89 304 83 292 Q80 283 87 275Z"
          fill="url(#muzzle)"/>
        <ellipse cx="111" cy="282" rx="10" ry="7" fill="#38251e"/>
        <path d="M111 288 L111 295 Q105 301 99 296 M111 295 Q118 302 124 296"
          fill="none" stroke="#694634" stroke-width="2" stroke-linecap="round"/>
        <path d="M87 287 Q95 284 100 288 M126 288 Q133 284 138 287"
          fill="none" stroke="#fff4e5" stroke-width="2" opacity=".75"/>
      </g>

      <!-- right dog -->
      <g filter="url(#shadow)">
        <path d="M433 345 Q466 328 458 302 Q453 286 438 298 Q425 310 417 328"
          fill="none" stroke="#c18443" stroke-width="16" stroke-linecap="round"/>
        <path d="M436 340 Q455 326 452 309" fill="none" stroke="#f0c77b" stroke-width="5" stroke-linecap="round"/>
        <path d="M333 365 Q335 326 363 311 Q394 296 420 317 Q443 337 440 390
          L435 419 Q432 434 418 434 L352 434 Q336 432 334 417Z"
          fill="url(#goldFur)" stroke="#96602f" stroke-width="3"/>
        <path d="M362 378 Q383 364 405 378 Q414 396 408 429 L369 429 Q356 410 362 378Z"
          fill="#f2e4cc"/>
        <path d="M340 400 Q354 392 367 401 L369 428 L345 429 Q336 417 340 400Z" fill="#d49a52"/>
        <path d="M404 400 Q421 391 435 403 L433 425 Q427 432 409 429Z" fill="#c78943"/>
        <path d="M341 421 Q356 416 370 423 Q374 433 364 438 L343 438 Q335 434 341 421Z" fill="#f0d6b1"/>
        <path d="M403 422 Q419 416 434 423 Q439 433 428 438 L407 438 Q399 433 403 422Z" fill="#f0d6b1"/>
        <!-- floppy ears -->
        <path d="M355 240 Q330 231 326 268 Q324 294 345 303 Q359 295 367 270Z"
          fill="#a86537" stroke="#96602f" stroke-width="3"/>
        <path d="M410 240 Q435 230 439 267 Q440 292 420 303 Q406 293 399 270Z"
          fill="#a86537" stroke="#96602f" stroke-width="3"/>
        <path d="M338 255 Q335 273 347 285 M427 254 Q432 272 419 285"
          fill="none" stroke="#d79b61" stroke-width="5" stroke-linecap="round"/>
        <path d="M350 252 Q352 220 384 216 Q418 219 426 251
          Q431 281 411 300 Q397 311 377 303 Q352 294 350 252Z"
          fill="url(#goldFur)" stroke="#96602f" stroke-width="3"/>
        <!-- face blaze -->
        <path d="M382 220 Q393 222 395 240 Q396 254 385 269 Q376 253 377 239Z" fill="#fff1d7"/>
        <ellipse cx="369" cy="258" rx="5.2" ry="6.8" fill="#241a15"/>
        <ellipse cx="410" cy="258" rx="5.2" ry="6.8" fill="#241a15"/>
        <circle cx="371" cy="256" r="1.8" fill="white"/><circle cx="412" cy="256" r="1.8" fill="white"/>
        <path d="M365 276 Q383 265 407 276 Q419 283 412 296 Q401 309 383 307 Q367 305 360 293 Q357 284 365 276Z"
          fill="url(#muzzle)"/>
        <ellipse cx="385" cy="282" rx="10" ry="7" fill="#392820"/>
        <path d="M385 288 L385 295 Q379 301 373 296 M385 295 Q392 302 398 296"
          fill="none" stroke="#694634" stroke-width="2" stroke-linecap="round"/>
        <path d="M362 287 Q369 284 374 288 M397 288 Q404 284 411 287"
          fill="none" stroke="#fff7e9" stroke-width="2" opacity=".8"/>
      </g>

      <!-- pig in the foreground -->
      <g filter="url(#shadow)">
        <path d="M204 373 Q204 336 225 322 Q243 310 272 316 Q304 320 315 347
          Q322 366 315 410 L308 434 L208 434Z"
          fill="url(#pinkFur)" stroke="#bd6965" stroke-width="3"/>
        <path d="M216 404 Q230 397 242 404 L242 431 L214 431Z" fill="#e77e78"/>
        <path d="M278 404 Q292 397 305 405 L305 431 L278 431Z" fill="#e77e78"/>
        <path d="M210 422 Q227 418 243 424 Q248 435 237 440 L214 440 Q206 435 210 422Z" fill="#b95e5c"/>
        <path d="M276 422 Q293 418 309 424 Q313 435 302 440 L280 440 Q272 435 276 422Z" fill="#b95e5c"/>
        <!-- ears -->
        <path d="M226 282 Q208 252 215 236 Q220 226 232 239 L251 261Z"
          fill="#f28e89" stroke="#bd6965" stroke-width="3"/>
        <path d="M280 261 Q298 232 310 238 Q322 243 307 276 L294 289Z"
          fill="#f28e89" stroke="#bd6965" stroke-width="3"/>
        <path d="M222 246 Q225 244 239 264 M304 248 Q298 252 291 269"
          fill="none" stroke="#d46f70" stroke-width="4" stroke-linecap="round"/>
        <!-- head -->
        <path d="M220 270 Q223 240 256 237 Q290 237 302 267
          Q312 292 297 315 Q283 335 257 335 Q229 333 216 312 Q207 294 220 270Z"
          fill="url(#pinkFur)" stroke="#bd6965" stroke-width="3"/>
        <path d="M228 259 Q239 245 253 246" fill="none" stroke="#ffd3c7" stroke-width="5" stroke-linecap="round" opacity=".8"/>
        <ellipse cx="239" cy="278" rx="4.2" ry="5.5" fill="#38211e"/>
        <ellipse cx="276" cy="278" rx="4.2" ry="5.5" fill="#38211e"/>
        <circle cx="240" cy="276" r="1.5" fill="white"/><circle cx="277" cy="276" r="1.5" fill="white"/>
        <!-- snout -->
        <ellipse cx="257" cy="298" rx="25" ry="18" fill="#f28d88" stroke="#d77473" stroke-width="2"/>
        <ellipse cx="248" cy="298" rx="4" ry="6" fill="#9f4d50"/>
        <ellipse cx="266" cy="298" rx="4" ry="6" fill="#9f4d50"/>
        <path d="M246 316 Q257 323 269 316" fill="none" stroke="#a95355" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M229 305 Q234 310 239 309 M275 309 Q281 310 285 305" fill="none" stroke="#d96f70" stroke-width="2" stroke-linecap="round"/>
        <ellipse cx="231" cy="293" rx="4" ry="2.5" fill="#ffcfbf" opacity=".8"/>
        <ellipse cx="283" cy="293" rx="4" ry="2.5" fill="#ffcfbf" opacity=".8"/>
      </g>

      <ellipse cx="256" cy="447" rx="155" ry="12" fill="#73513a" opacity=".16"/>
    </svg>`;
}