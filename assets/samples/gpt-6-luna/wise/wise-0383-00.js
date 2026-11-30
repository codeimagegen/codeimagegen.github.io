async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#e7e4de;";
  stage.innerHTML = `
  <svg viewBox="0 0 512 512" width="512" height="512" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Human lungs">
    <defs>
      <radialGradient id="bg" cx="50%" cy="42%" r="75%">
        <stop offset="0" stop-color="#f5f2ec"/>
        <stop offset="1" stop-color="#d7d5d0"/>
      </radialGradient>
      <linearGradient id="lungL" x1="0" y1="0" x2="1" y2=".35">
        <stop stop-color="#a8434c"/>
        <stop offset=".22" stop-color="#d77a79"/>
        <stop offset=".52" stop-color="#e5a09a"/>
        <stop offset=".82" stop-color="#c96168"/>
        <stop offset="1" stop-color="#873d4a"/>
      </linearGradient>
      <linearGradient id="lungR" x1="1" y1="0" x2="0" y2=".35">
        <stop stop-color="#a8434c"/>
        <stop offset=".22" stop-color="#d77a79"/>
        <stop offset=".52" stop-color="#e5a09a"/>
        <stop offset=".82" stop-color="#c96168"/>
        <stop offset="1" stop-color="#873d4a"/>
      </linearGradient>
      <linearGradient id="trachea" x1="0" y1="0" x2="1" y2="0">
        <stop stop-color="#98696a"/>
        <stop offset=".2" stop-color="#e8b7a9"/>
        <stop offset=".52" stop-color="#f2d3c3"/>
        <stop offset=".82" stop-color="#dba79e"/>
        <stop offset="1" stop-color="#8b5c63"/>
      </linearGradient>
      <linearGradient id="bronchus" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#f2c6b5"/>
        <stop offset=".5" stop-color="#d58c82"/>
        <stop offset="1" stop-color="#994d58"/>
      </linearGradient>
      <filter id="shadow" x="-30%" y="-20%" width="160%" height="160%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="7"/>
        <feOffset dy="7"/>
        <feComponentTransfer><feFuncA type="linear" slope=".22"/></feComponentTransfer>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="soft">
        <feGaussianBlur stdDeviation="2"/>
      </filter>
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="2" seed="9"/>
        <feColorMatrix values="0.7 0 0 0 .18  0 .5 0 0 .12  0 0 .4 0 .12  0 0 0 .12 0"/>
      </filter>
      <clipPath id="clipL">
        <path d="M247 151 C224 143 192 149 169 168 C137 194 111 239 103 287 C95 331 104 370 126 396 C143 416 170 420 193 410 C218 398 236 373 244 344 C251 319 250 281 248 249 C246 215 252 179 247 151Z"/>
      </clipPath>
      <clipPath id="clipR">
        <path d="M265 151 C290 143 322 149 345 168 C377 194 401 239 409 287 C417 331 408 370 386 396 C369 416 342 420 319 410 C294 398 276 373 268 344 C261 319 262 281 264 249 C266 215 260 179 265 151Z"/>
      </clipPath>
    </defs>

    <rect width="512" height="512" fill="url(#bg)"/>
    <ellipse cx="256" cy="286" rx="174" ry="199" fill="#aaa19b" opacity=".16" filter="url(#soft)"/>

    <g filter="url(#shadow)">
      <!-- Lungs -->
      <path d="M247 151 C224 143 192 149 169 168 C137 194 111 239 103 287 C95 331 104 370 126 396 C143 416 170 420 193 410 C218 398 236 373 244 344 C251 319 250 281 248 249 C246 215 252 179 247 151Z"
            fill="url(#lungL)" stroke="#8e414a" stroke-width="2"/>
      <path d="M265 151 C290 143 322 149 345 168 C377 194 401 239 409 287 C417 331 408 370 386 396 C369 416 342 420 319 410 C294 398 276 373 268 344 C261 319 262 281 264 249 C266 215 260 179 265 151Z"
            fill="url(#lungR)" stroke="#8e414a" stroke-width="2"/>

      <!-- Soft surface mottling -->
      <rect x="90" y="140" width="170" height="285" clip-path="url(#clipL)" filter="url(#grain)" opacity=".32"/>
      <rect x="252" y="140" width="170" height="285" clip-path="url(#clipR)" filter="url(#grain)" opacity=".32"/>

      <!-- Pleural highlights -->
      <path d="M227 158 C188 159 149 194 127 239 C112 269 105 305 111 338" fill="none" stroke="#f0b5a8" stroke-width="5" opacity=".25" stroke-linecap="round"/>
      <path d="M285 158 C324 159 363 194 385 239 C400 269 407 305 401 338" fill="none" stroke="#f0b5a8" stroke-width="5" opacity=".25" stroke-linecap="round"/>

      <!-- Lobar fissures -->
      <path d="M112 292 C151 291 193 303 244 324" fill="none" stroke="#853e49" stroke-width="3" opacity=".47"/>
      <path d="M120 296 C157 297 200 309 239 326" fill="none" stroke="#f0a39a" stroke-width="1.3" opacity=".5"/>
      <path d="M270 284 C303 276 346 260 398 239" fill="none" stroke="#873d48" stroke-width="3" opacity=".42"/>
      <path d="M269 286 C311 275 355 259 394 242" fill="none" stroke="#f0a39a" stroke-width="1.3" opacity=".46"/>
      <path d="M270 332 C313 326 355 318 407 300" fill="none" stroke="#873d48" stroke-width="2.4" opacity=".35"/>
      <path d="M272 334 C322 328 368 317 402 304" fill="none" stroke="#f0a39a" stroke-width="1.2" opacity=".4"/>

      <!-- Trachea -->
      <path d="M232 57 C233 48 240 43 256 43 C272 43 279 48 280 57 L279 160
               C278 173 272 182 263 191 L256 198 L249 191 C240 182 234 173 233 160Z"
            fill="url(#trachea)" stroke="#91666a" stroke-width="2"/>
      <path d="M238 62 L238 157 C239 169 245 178 255 187" fill="none" stroke="#fff0df" stroke-width="4" opacity=".48"/>
      <path d="M274 62 L274 157 C273 168 268 177 258 187" fill="none" stroke="#81565e" stroke-width="3" opacity=".38"/>

      <!-- Tracheal cartilage rings -->
      <g fill="none" stroke="#f4d0bd" stroke-width="3" opacity=".75">
        <path d="M235 69 Q256 76 277 69"/><path d="M235 82 Q256 89 277 82"/>
        <path d="M235 95 Q256 102 277 95"/><path d="M235 108 Q256 115 277 108"/>
        <path d="M235 121 Q256 128 277 121"/><path d="M235 134 Q256 141 277 134"/>
        <path d="M235 147 Q256 154 277 147"/>
      </g>

      <!-- Main bronchi -->
      <g fill="none" stroke="url(#bronchus)" stroke-linecap="round" stroke-linejoin="round">
        <path d="M255 188 C246 197 232 202 218 210 C204 219 194 232 187 246" stroke-width="14"/>
        <path d="M257 188 C267 197 281 202 295 210 C310 219 321 232 328 246" stroke-width="14"/>
        <path d="M218 210 C206 207 193 204 181 199" stroke-width="8"/>
        <path d="M218 211 C220 226 219 241 214 255" stroke-width="8"/>
        <path d="M187 246 C173 250 161 259 151 272" stroke-width="7"/>
        <path d="M187 246 C190 262 187 278 181 292" stroke-width="7"/>
        <path d="M151 272 C138 277 130 286 123 298" stroke-width="5"/>
        <path d="M151 272 C155 288 153 302 148 316" stroke-width="5"/>
        <path d="M181 292 C169 301 162 313 159 328" stroke-width="5"/>
        <path d="M214 255 C204 267 197 282 194 296" stroke-width="6"/>
        <path d="M214 255 C222 269 226 283 226 298" stroke-width="5"/>
        <path d="M194 296 C183 307 179 321 178 336" stroke-width="4"/>
        <path d="M226 298 C220 313 219 329 221 344" stroke-width="4"/>

        <path d="M295 210 C307 207 320 204 332 199" stroke-width="8"/>
        <path d="M295 211 C293 226 294 241 299 255" stroke-width="8"/>
        <path d="M328 246 C342 250 354 259 364 272" stroke-width="7"/>
        <path d="M328 246 C325 262 328 278 334 292" stroke-width="7"/>
        <path d="M364 272 C377 277 385 286 392 298" stroke-width="5"/>
        <path d="M364 272 C360 288 362 302 367 316" stroke-width="5"/>
        <path d="M334 292 C346 301 353 313 356 328" stroke-width="5"/>
        <path d="M299 255 C309 267 316 282 319 296" stroke-width="6"/>
        <path d="M299 255 C291 269 287 283 287 298" stroke-width="5"/>
        <path d="M319 296 C330 307 334 321 335 336" stroke-width="4"/>
        <path d="M287 298 C293 313 294 329 292 344" stroke-width="4"/>
      </g>

      <!-- Fine distal airway branches -->
      <g fill="none" stroke="#e6b09e" stroke-linecap="round" stroke-width="2.2" opacity=".8">
        <path d="M123 298 L112 306 M123 298 L120 315 M148 316 L136 324 M148 316 L150 333"/>
        <path d="M159 328 L149 340 M159 328 L162 347 M178 336 L170 351 M178 336 L181 355"/>
        <path d="M194 296 L184 288 M194 296 L188 309 M221 344 L211 356 M221 344 L229 359"/>
        <path d="M392 298 L403 306 M392 298 L395 315 M367 316 L379 324 M367 316 L365 333"/>
        <path d="M356 328 L366 340 M356 328 L353 347 M335 336 L343 351 M335 336 L332 355"/>
        <path d="M319 296 L329 288 M319 296 L325 309 M292 344 L302 356 M292 344 L284 359"/>
        <path d="M181 199 L169 193 M181 199 L177 211 M332 199 L344 193 M332 199 L336 211"/>
        <path d="M214 255 L202 248 M214 255 L208 268 M299 255 L311 248 M299 255 L305 268"/>
      </g>

      <!-- Delicate vascular markings -->
      <g fill="none" stroke="#f3c1b0" stroke-linecap="round" opacity=".3">
        <path d="M132 350 C151 360 175 367 198 365" stroke-width="2"/>
        <path d="M139 367 C159 377 180 382 201 379" stroke-width="1.5"/>
        <path d="M380 350 C361 360 337 367 314 365" stroke-width="2"/>
        <path d="M373 367 C353 377 332 382 311 379" stroke-width="1.5"/>
      </g>
    </g>

    <rect x="1" y="1" width="510" height="510" fill="none" stroke="#ffffff" stroke-opacity=".24" stroke-width="2"/>
  </svg>`;
}