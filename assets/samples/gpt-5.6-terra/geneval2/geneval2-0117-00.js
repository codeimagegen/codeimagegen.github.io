async function render(stage) {
  stage.innerHTML = `
  <svg viewBox="0 0 512 512" width="512" height="512" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#4d9cbe"/>
        <stop offset=".5" stop-color="#b9d9d6"/>
        <stop offset="1" stop-color="#f4c778"/>
      </linearGradient>
      <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#c89343"/>
        <stop offset="1" stop-color="#6b4727"/>
      </linearGradient>
      <radialGradient id="lionFur" cx=".35" cy=".25" r=".9">
        <stop offset="0" stop-color="#ffd47a"/>
        <stop offset=".48" stop-color="#d99637"/>
        <stop offset="1" stop-color="#9b561e"/>
      </radialGradient>
      <linearGradient id="mane" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#4a2114"/>
        <stop offset=".45" stop-color="#8c421b"/>
        <stop offset="1" stop-color="#c56e25"/>
      </linearGradient>
      <radialGradient id="dogFur" cx=".36" cy=".15" r=".9">
        <stop stop-color="#fff9df"/>
        <stop offset=".45" stop-color="#d6b57b"/>
        <stop offset="1" stop-color="#70472e"/>
      </radialGradient>
      <filter id="blur"><feGaussianBlur stdDeviation="9"/></filter>
      <filter id="soft"><feGaussianBlur stdDeviation="2"/></filter>
      <filter id="glow" x="-80%" y="-80%" width="260%" height="260%">
        <feGaussianBlur stdDeviation="3" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="shadow" x="-30%" y="-30%" width="170%" height="180%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="5"/>
        <feOffset dy="6"/>
        <feComponentTransfer><feFuncA type="linear" slope=".35"/></feComponentTransfer>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>

    <rect width="512" height="512" fill="url(#sky)"/>
    <ellipse cx="390" cy="90" rx="65" ry="38" fill="#fff7c8" opacity=".4" filter="url(#blur)"/>
    <path d="M0 238 C62 212 97 231 146 220 C202 208 246 230 302 216 C365 199 430 218 512 197 L512 336 L0 336Z" fill="#9e773e" opacity=".42"/>
    <path d="M0 276 C74 247 129 270 181 257 C253 242 315 271 379 243 C432 221 483 240 512 232 L512 350 L0 350Z" fill="#785b36" opacity=".34"/>
    <rect y="302" width="512" height="210" fill="url(#ground)"/>
    <path d="M0 337 C110 315 185 338 272 321 S411 313 512 338 L512 512 L0 512Z" fill="#8e5b2f" opacity=".58"/>
    <g opacity=".48" stroke="#5a3d24" stroke-width="2">
      <path d="M17 412l15-13m-8 19 21-3m42-34 12-18m-3 25 18-13m62 57 5-22m2 21 18-16m68-38 15-17m-4 27 24-6m82 28 12-20m-4 25 22-11m57 15 11-17"/>
    </g>

    <ellipse cx="270" cy="420" rx="186" ry="30" fill="#382719" opacity=".35" filter="url(#soft)"/>

    <!-- sparkling aura around dog -->
    <g filter="url(#glow)">
      <g fill="#fffce5">
        <path d="M96 302 l4 12 12 4-12 4-4 12-4-12-12-4 12-4z"/>
        <path d="M142 262 l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/>
        <path d="M366 299 l4 13 13 4-13 4-4 13-4-13-13-4 13-4z"/>
        <path d="M411 351 l3 10 10 3-10 3-3 10-3-10-10-3 10-3z"/>
        <path d="M75 375 l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/>
        <path d="M326 382 l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/>
      </g>
      <g fill="#9ff8ff">
        <circle cx="117" cy="335" r="4"/><circle cx="157" cy="301" r="3"/>
        <circle cx="339" cy="343" r="4"/><circle cx="386" cy="324" r="3"/>
        <circle cx="120" cy="396" r="3"/><circle cx="363" cy="403" r="3"/>
      </g>
      <g fill="#ffdf66">
        <circle cx="104" cy="354" r="2.5"/><circle cx="181" cy="332" r="3"/>
        <circle cx="307" cy="327" r="2.5"/><circle cx="399" cy="376" r="3"/>
      </g>
    </g>

    <!-- dog -->
    <g filter="url(#shadow)">
      <path d="M136 375 C132 337 151 314 195 309 C237 304 277 320 300 344
               C326 338 353 347 367 369 C376 383 367 399 344 398
               L303 395 C278 416 223 424 176 411 C149 403 137 391 136 375Z"
            fill="url(#dogFur)" stroke="#583b2b" stroke-width="3"/>
      <path d="M159 352 C178 329 218 322 245 332 C262 338 273 348 278 362
               C247 350 213 353 185 370Z" fill="#f6e5b9" opacity=".72"/>
      <path d="M294 351 C312 342 337 344 355 359 C339 358 323 366 311 377Z" fill="#62402b"/>
      <path d="M173 401 C165 419 166 438 180 441 C194 442 199 435 198 417
               M253 405 C249 427 257 440 270 439 C281 437 282 428 278 407
               M305 393 C310 415 322 424 334 419 C343 413 336 397 331 386"
            fill="none" stroke="#68432d" stroke-width="13" stroke-linecap="round"/>
      <path d="M166 435 C175 440 191 440 201 435 M255 434 C264 438 279 437 285 432 M318 417 C327 421 340 417 344 410"
            fill="none" stroke="#35241c" stroke-width="5" stroke-linecap="round"/>
      <path d="M139 360 C119 357 105 343 107 326 C109 311 123 304 137 313
               L158 332Z" fill="#71452c" stroke="#493022" stroke-width="3"/>
      <path d="M145 354 C128 343 120 331 124 318 C129 319 144 329 157 341Z" fill="#d08e62"/>
      <path d="M151 357 C144 328 157 299 181 287 C201 277 221 285 228 304
               L232 331 C218 347 195 364 171 369Z" fill="url(#dogFur)" stroke="#583b2b" stroke-width="3"/>
      <path d="M175 300 C160 286 153 272 162 260 C174 264 188 278 193 292Z" fill="#65412c" stroke="#493022" stroke-width="3"/>
      <path d="M205 297 C211 278 224 268 237 270 C239 283 230 298 221 309Z" fill="#65412c" stroke="#493022" stroke-width="3"/>
      <path d="M162 332 C181 337 208 328 229 316 C238 319 244 327 241 337
               C228 356 203 367 179 364Z" fill="#f7edce"/>
      <ellipse cx="215" cy="313" rx="5" ry="6" fill="#241b16"/>
      <circle cx="217" cy="311" r="1.5" fill="white"/>
      <ellipse cx="165" cy="339" rx="8" ry="6" fill="#2d211b"/>
      <path d="M170 349 C181 356 193 356 202 349" fill="none" stroke="#4b3023" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M143 373 C159 383 178 383 190 378" fill="none" stroke="#fff7da" stroke-width="3" opacity=".7"/>
      <path d="M279 363 C288 373 293 379 305 382" fill="none" stroke="#fff5d8" stroke-width="3" opacity=".7"/>
    </g>

    <!-- lion airborne -->
    <g filter="url(#shadow)">
      <path d="M171 152 C209 115 279 109 332 138 C365 156 390 178 414 185
               C431 190 442 204 435 216 C425 228 407 220 390 211
               C367 199 345 188 324 179 C293 200 261 207 227 196
               C201 188 183 177 171 152Z"
            fill="url(#lionFur)" stroke="#754018" stroke-width="3"/>
      <path d="M313 169 C346 177 373 192 400 208 C418 219 432 222 442 213
               C448 208 453 210 455 216 C459 230 444 243 427 240
               C397 234 368 211 335 198Z" fill="url(#lionFur)" stroke="#754018" stroke-width="3"/>
      <path d="M447 214 C461 207 471 214 471 225 C471 235 462 240 454 235
               C464 232 464 222 457 220Z" fill="#603116"/>
      <path d="M256 184 C242 210 226 230 201 250 C191 258 181 257 176 249
               C172 242 178 236 188 229 C204 216 214 196 220 180Z"
            fill="url(#lionFur)" stroke="#754018" stroke-width="3"/>
      <path d="M184 245 C177 249 171 255 174 261 C178 269 190 267 197 260
               L205 248Z" fill="#643419"/>
      <path d="M310 185 C303 213 300 238 313 257 C319 266 315 276 306 278
               C296 279 290 269 287 258 C279 231 279 210 286 184Z"
            fill="url(#lionFur)" stroke="#754018" stroke-width="3"/>
      <path d="M304 272 C296 277 290 283 294 289 C300 296 313 291 318 281
               L319 269Z" fill="#643419"/>
      <path d="M216 129 C199 105 175 98 153 108 C132 118 122 143 132 164
               C141 183 164 190 187 181 C205 174 222 157 216 129Z" fill="url(#mane)" stroke="#512817" stroke-width="3"/>
      <path d="M145 120 C135 112 124 115 119 124 C115 134 121 143 132 144Z" fill="#82421d"/>
      <path d="M187 111 C194 100 207 100 213 109 C218 118 211 126 201 128Z" fill="#82421d"/>
      <path d="M143 129 C151 113 177 109 193 123 C207 135 204 156 189 170
               C174 184 149 179 140 162 C135 151 137 138 143 129Z" fill="url(#lionFur)" stroke="#754018" stroke-width="2"/>
      <path d="M140 157 C151 159 166 159 180 154 C187 159 189 168 185 174
               C172 184 152 180 143 169Z" fill="#f5d18a"/>
      <ellipse cx="176" cy="137" rx="5" ry="5.5" fill="#25170e"/>
      <circle cx="178" cy="135" r="1.4" fill="#fff5c7"/>
      <path d="M148 135 Q158 128 168 134" fill="none" stroke="#563019" stroke-width="3" stroke-linecap="round"/>
      <path d="M143 155 C149 149 157 149 162 154 C158 161 149 163 143 155Z" fill="#342016"/>
      <path d="M153 165 Q164 171 175 164" fill="none" stroke="#5a301b" stroke-width="2" stroke-linecap="round"/>
      <path d="M205 151 C230 139 264 135 289 144" fill="none" stroke="#ffe09a" stroke-width="5" opacity=".45" stroke-linecap="round"/>
      <path d="M231 178 C255 190 285 191 310 177" fill="none" stroke="#8f4a1c" stroke-width="4" opacity=".55"/>
      <path d="M201 146 C195 163 188 177 178 188" fill="none" stroke="#f6c563" stroke-width="3" opacity=".6"/>
      <g stroke="#5c3017" stroke-width="2" opacity=".65">
        <path d="M269 131l8 16"/><path d="M280 128l8 16"/><path d="M291 132l7 15"/>
        <path d="M236 193l-8 13"/><path d="M252 196l-6 12"/><path d="M267 198l-4 12"/>
      </g>
    </g>

    <g opacity=".55" fill="#f8d88c">
      <circle cx="47" cy="302" r="2"/><circle cx="61" cy="279" r="1.5"/><circle cx="455" cy="293" r="2"/>
      <circle cx="481" cy="313" r="1.4"/><circle cx="36" cy="350" r="1.6"/>
    </g>
  </svg>`;
}