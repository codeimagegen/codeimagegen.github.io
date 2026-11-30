async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#a98d72;";

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.style.display = "block";

  svg.innerHTML = `
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ded7cc"/>
        <stop offset=".72" stop-color="#d2c8ba"/>
        <stop offset="1" stop-color="#b7a996"/>
      </linearGradient>
      <linearGradient id="floor" x1="0" y1="0" x2=".14" y2="1">
        <stop offset="0" stop-color="#b98d62"/>
        <stop offset=".45" stop-color="#9d6d48"/>
        <stop offset="1" stop-color="#755039"/>
      </linearGradient>
      <linearGradient id="skin" x1=".2" y1="0" x2=".8" y2="1">
        <stop offset="0" stop-color="#d7a17e"/>
        <stop offset=".45" stop-color="#bd795b"/>
        <stop offset="1" stop-color="#8c4e3d"/>
      </linearGradient>
      <linearGradient id="shirt" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#526f7d"/>
        <stop offset=".5" stop-color="#354f5b"/>
        <stop offset="1" stop-color="#203944"/>
      </linearGradient>
      <linearGradient id="pants" x1="0" y1="0" x2="1" y2=".8">
        <stop offset="0" stop-color="#32383c"/>
        <stop offset=".5" stop-color="#20282c"/>
        <stop offset="1" stop-color="#12191d"/>
      </linearGradient>
      <filter id="blur"><feGaussianBlur stdDeviation="7"/></filter>
      <filter id="soft"><feGaussianBlur stdDeviation="2.2"/></filter>
      <radialGradient id="light" cx=".48" cy=".08" r=".9">
        <stop offset="0" stop-color="#fff" stop-opacity=".4"/>
        <stop offset="1" stop-color="#fff" stop-opacity="0"/>
      </radialGradient>
    </defs>

    <rect width="512" height="304" fill="url(#wall)"/>
    <rect y="298" width="512" height="214" fill="url(#floor)"/>
    <rect y="292" width="512" height="10" fill="#87634c"/>
    <rect y="302" width="512" height="4" fill="#d4ac7b" opacity=".45"/>
    <rect width="512" height="512" fill="url(#light)"/>

    <g opacity=".42">
      <path d="M0 326 L512 313" stroke="#613f2d" stroke-width="2"/>
      <path d="M0 368 L512 348" stroke="#603e2c" stroke-width="3"/>
      <path d="M0 417 L512 390" stroke="#5e3b2a" stroke-width="3"/>
      <path d="M0 475 L512 440" stroke="#583827" stroke-width="4"/>
      <path d="M46 304 L13 512 M157 304 L142 512 M273 304 L267 512 M391 304 L402 512 M489 304 L518 512" stroke="#6b432d" stroke-width="2"/>
      <path d="M93 307 L67 512 M220 306 L210 512 M334 305 L334 512 M446 304 L458 512" stroke="#daa16f" stroke-width="1.4" opacity=".55"/>
    </g>

    <ellipse cx="274" cy="424" rx="189" ry="54" fill="#3c2820" opacity=".32" filter="url(#blur)"/>
    <ellipse cx="237" cy="380" rx="93" ry="30" fill="#3f2921" opacity=".28" filter="url(#soft)"/>

    <!-- rear supporting arm -->
    <path d="M250 262 C226 284 206 312 180 350 C169 365 157 379 146 390
             L159 400 C178 388 193 372 207 351 C229 321 249 297 274 280Z"
          fill="url(#skin)"/>
    <path d="M151 388 C142 391 133 397 126 403 C120 408 123 414 129 412
             L143 405 L132 416 C128 421 134 425 139 421 L150 411
             L141 423 C138 428 144 431 148 426 L158 414
             C165 404 169 397 167 392Z"
          fill="url(#skin)"/>
    <path d="M153 391 C147 399 144 406 143 414" fill="none" stroke="#744133" stroke-width="1.2" opacity=".65"/>

    <!-- torso -->
    <path d="M239 185 C260 172 302 176 324 202 C342 224 347 260 338 291
             C326 319 296 338 257 328 C230 320 209 299 208 268
             C207 235 216 205 239 185Z"
          fill="url(#shirt)"/>
    <path d="M234 196 C248 209 258 217 280 218 C299 218 316 207 324 199"
          fill="none" stroke="#78909a" stroke-width="3" opacity=".35"/>
    <path d="M239 296 C262 309 296 312 326 290" fill="none" stroke="#142b34" stroke-width="8" opacity=".34"/>
    <path d="M226 216 C218 243 219 269 229 286" fill="none" stroke="#9cb2b6" stroke-width="3" opacity=".2"/>

    <!-- neck -->
    <path d="M258 190 L259 157 L288 153 L298 195 C285 207 270 206 258 190Z" fill="url(#skin)"/>
    <path d="M260 174 C270 185 283 188 294 179" fill="none" stroke="#824938" stroke-width="2" opacity=".45"/>

    <!-- head tipped upward -->
    <path d="M254 118 C258 93 277 76 300 80 C322 84 337 104 334 129
             C332 147 321 162 305 169 C289 175 269 166 260 151
             C254 141 252 129 254 118Z" fill="url(#skin)"/>
    <path d="M258 111 C263 91 278 78 299 80 C312 82 324 90 329 102
             C320 98 312 92 300 91 C281 90 270 102 263 118Z" fill="#302a28"/>
    <path d="M257 117 C250 113 246 117 247 124 C248 131 253 134 258 133" fill="url(#skin)"/>
    <path d="M297 113 C304 110 311 111 316 114" fill="none" stroke="#63382f" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M304 120 C308 119 312 120 315 122" fill="none" stroke="#2f2726" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M318 136 C313 139 307 140 301 138" fill="none" stroke="#8d4e43" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M282 123 C281 133 278 138 274 141 L280 143" fill="none" stroke="#965746" stroke-width="1.3" opacity=".7"/>
    <ellipse cx="305" cy="121" rx="1.5" ry="1.2" fill="#272221"/>

    <!-- right arm extended behind -->
    <path d="M328 220 C350 241 368 270 389 308 C400 328 409 346 423 363
             L410 373 C389 354 377 336 363 313 C346 284 328 261 307 245Z"
          fill="url(#skin)"/>
    <path d="M421 359 C429 364 439 371 447 380 C452 386 448 391 443 388
             L430 377 L440 391 C444 397 438 400 434 394 L425 383
             L431 397 C433 403 427 405 424 399 L418 385
             L420 400 C420 405 414 406 412 400
             C407 383 405 373 410 365Z"
          fill="url(#skin)"/>
    <path d="M338 237 C350 259 361 283 373 305" fill="none" stroke="#814738" stroke-width="2" opacity=".45"/>

    <!-- hips -->
    <path d="M242 303 C267 291 306 291 329 307 C341 318 339 334 329 346
             C304 358 269 355 240 340Z" fill="url(#pants)"/>

    <!-- folded left leg -->
    <path d="M256 329 C233 333 208 347 187 367 C169 383 159 397 147 414
             L169 431 C190 415 205 399 222 386 C240 372 257 364 276 358Z"
          fill="url(#pants)"/>
    <path d="M149 412 C139 421 127 433 118 445 C112 453 113 462 122 465
             C136 469 154 465 170 455 L179 440 L168 426Z" fill="url(#skin)"/>
    <path d="M118 455 C126 456 137 453 148 447" fill="none" stroke="#7f4838" stroke-width="1.5" opacity=".6"/>

    <!-- extended right leg -->
    <path d="M314 329 C340 338 365 355 390 377 C410 394 430 409 455 422
             L444 447 C411 438 380 421 351 402 C321 382 295 365 273 354Z"
          fill="url(#pants)"/>
    <path d="M448 419 C462 423 477 430 490 440 C498 447 496 456 487 459
             C471 464 452 458 438 450 L438 435Z" fill="url(#skin)"/>
    <path d="M452 448 C464 452 477 453 487 451" fill="none" stroke="#794334" stroke-width="1.5" opacity=".6"/>

    <!-- clothing seams/highlights -->
    <path d="M187 369 C207 365 224 354 243 340" fill="none" stroke="#596166" stroke-width="2" opacity=".45"/>
    <path d="M315 345 C345 364 374 392 407 410" fill="none" stroke="#566067" stroke-width="2" opacity=".4"/>
    <path d="M260 326 C278 337 300 338 320 331" fill="none" stroke="#4c5559" stroke-width="2" opacity=".55"/>

    <rect x="0" y="0" width="512" height="512" fill="none" stroke="#ffffff" stroke-opacity=".14" stroke-width="8"/>
  `;
  stage.appendChild(svg);
}