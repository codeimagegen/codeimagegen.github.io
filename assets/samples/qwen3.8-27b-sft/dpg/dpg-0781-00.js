async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#b88a61";

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");

  svg.innerHTML = `
  <defs>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#b47d51"/>
      <stop offset=".48" stop-color="#a76e45"/>
      <stop offset="1" stop-color="#815033"/>
    </linearGradient>
    <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#d9d0c2"/>
      <stop offset="1" stop-color="#bcb1a3"/>
    </linearGradient>
    <linearGradient id="shirt" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#657c7a"/>
      <stop offset=".48" stop-color="#405b5d"/>
      <stop offset="1" stop-color="#263f43"/>
    </linearGradient>
    <linearGradient id="pants" x1="0" y1="0" x2=".8" y2="1">
      <stop stop-color="#314b65"/>
      <stop offset=".5" stop-color="#20374f"/>
      <stop offset="1" stop-color="#142638"/>
    </linearGradient>
    <linearGradient id="pantsLight" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#42607a"/>
      <stop offset=".55" stop-color="#263f58"/>
      <stop offset="1" stop-color="#172b40"/>
    </linearGradient>
    <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#e9b08a"/>
      <stop offset=".48" stop-color="#c88463"/>
      <stop offset="1" stop-color="#9b573f"/>
    </linearGradient>
    <linearGradient id="skinLight" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#f0bd98"/>
      <stop offset=".55" stop-color="#d28d6a"/>
      <stop offset="1" stop-color="#a85e46"/>
    </linearGradient>
    <radialGradient id="floorGlow" cx=".5" cy=".15" r=".85">
      <stop stop-color="#e0ac77" stop-opacity=".5"/>
      <stop offset="1" stop-color="#5b3524" stop-opacity=".32"/>
    </radialGradient>
    <filter id="blur18"><feGaussianBlur stdDeviation="18"/></filter>
    <filter id="blur7"><feGaussianBlur stdDeviation="7"/></filter>
    <filter id="shadow"><feGaussianBlur stdDeviation="4"/></filter>
    <pattern id="boards" width="128" height="84" patternUnits="userSpaceOnUse">
      <rect width="128" height="84" fill="url(#floor)"/>
      <path d="M0 83H128M0 41H128" stroke="#613d2b" stroke-width="2" opacity=".38"/>
      <path d="M0 81H128" stroke="#d29b6d" stroke-width="1" opacity=".3"/>
      <path d="M20 16c15-5 30-4 48 0s27 4 42-1M-5 62c22-5 41-4 60 1s35 4 57-2"
            fill="none" stroke="#70462f" stroke-width="2" opacity=".22"/>
      <path d="M8 7c20 2 33-1 46-3M73 29c13-3 25-3 39-1" stroke="#d9a071" stroke-width="1.4" opacity=".2"/>
    </pattern>
  </defs>

  <rect width="512" height="512" fill="url(#wall)"/>
  <rect y="86" width="512" height="426" fill="url(#boards)"/>
  <path d="M0 86H512" stroke="#786756" stroke-width="5" opacity=".45"/>
  <path d="M0 92H512" stroke="#e8ded0" stroke-width="2" opacity=".35"/>
  <rect width="512" height="512" fill="url(#floorGlow)" opacity=".52"/>

  <ellipse cx="258" cy="409" rx="173" ry="39" fill="#34251d" opacity=".28" filter="url(#blur18)"/>
  <ellipse cx="250" cy="397" rx="139" ry="21" fill="#472d20" opacity=".22" filter="url(#blur7)"/>

  <!-- left arm, extending behind and touching floor -->
  <path d="M202 224 C184 244 172 268 160 291 C151 307 140 323 130 340"
        fill="none" stroke="#7e493b" stroke-width="23" stroke-linecap="round" opacity=".45"/>
  <path d="M202 224 C183 246 173 271 160 294 C151 310 142 326 132 341"
        fill="none" stroke="url(#skinLight)" stroke-width="18" stroke-linecap="round"/>
  <path d="M135 339 C129 346 126 354 123 361" fill="none" stroke="#9d5d48" stroke-width="15" stroke-linecap="round"/>
  <path d="M122 355 C111 358 104 362 98 368 M124 358 C116 369 111 376 108 384 M128 359 C124 373 124 382 126 389 M132 357 C136 370 140 377 144 382"
        fill="none" stroke="#d89572" stroke-width="5" stroke-linecap="round"/>
  <path d="M99 368 C106 367 113 369 120 372 M108 384 C115 381 121 383 126 389 M126 389 C132 386 139 385 144 382"
        fill="none" stroke="#9d5c47" stroke-width="2" opacity=".65"/>

  <!-- right arm -->
  <path d="M313 224 C330 245 338 265 350 285 C360 302 372 320 386 340"
        fill="none" stroke="#784639" stroke-width="24" stroke-linecap="round" opacity=".42"/>
  <path d="M313 224 C329 245 339 268 351 290 C361 308 372 325 386 341"
        fill="none" stroke="url(#skin)" stroke-width="18" stroke-linecap="round"/>
  <path d="M384 339 C390 346 394 353 398 360" fill="none" stroke="#a86048" stroke-width="15" stroke-linecap="round"/>
  <path d="M399 357 C410 357 419 360 426 365 M397 361 C407 369 413 376 416 384 M393 360 C398 373 399 382 398 390 M389 357 C390 370 388 379 386 386"
        fill="none" stroke="#d89572" stroke-width="5" stroke-linecap="round"/>
  <path d="M426 365 C418 364 411 366 405 369 M416 384 C410 381 404 383 398 390 M386 386 C391 383 396 384 400 388"
        fill="none" stroke="#945340" stroke-width="2" opacity=".7"/>

  <!-- legs behind torso -->
  <path d="M232 296 C226 332 222 361 218 390 C214 419 207 447 196 470"
        fill="none" stroke="#101f31" stroke-width="47" stroke-linecap="round" opacity=".5"/>
  <path d="M232 296 C226 332 222 361 218 390 C214 419 207 447 196 470"
        fill="none" stroke="url(#pants)" stroke-width="42" stroke-linecap="round"/>
  <path d="M270 300 C281 328 290 352 305 372 C320 393 337 408 353 423"
        fill="none" stroke="#101f31" stroke-width="48" stroke-linecap="round" opacity=".5"/>
  <path d="M270 300 C281 328 290 352 305 372 C320 393 337 408 353 423"
        fill="none" stroke="url(#pantsLight)" stroke-width="43" stroke-linecap="round"/>

  <!-- left bent knee -->
  <path d="M218 365 C194 373 174 384 156 402 C143 415 133 430 126 446"
        fill="none" stroke="#172b40" stroke-width="44" stroke-linecap="round"/>
  <path d="M218 365 C194 373 174 384 156 402 C143 415 133 430 126 446"
        fill="none" stroke="url(#pants)" stroke-width="39" stroke-linecap="round"/>

  <!-- shoes -->
  <path d="M198 460 C185 465 175 477 164 486 C157 492 145 495 135 493 C130 492 128 487 133 483 C145 473 154 458 163 447 L183 443Z"
        fill="#26282c" stroke="#15191e" stroke-width="3"/>
  <path d="M352 414 C364 420 375 429 388 435 C398 440 403 447 398 452 C389 458 372 454 359 448 L335 434Z"
        fill="#24272c" stroke="#15191e" stroke-width="3"/>
  <path d="M138 485 C151 482 163 482 175 484 M361 440 C374 441 385 445 394 449"
        stroke="#68615d" stroke-width="3" fill="none" opacity=".7"/>

  <!-- torso -->
  <path d="M205 205 C214 193 235 187 256 191 C279 194 299 204 309 222 C321 243 319 282 302 309 C286 329 236 328 211 308 C193 292 188 243 205 205Z"
        fill="#263a3c" opacity=".4"/>
  <path d="M204 203 C218 193 237 188 256 192 C279 195 298 205 307 222 C318 244 314 279 300 305 C287 323 238 325 211 305 C195 286 190 239 204 203Z"
        fill="url(#shirt)" stroke="#294245" stroke-width="2"/>
  <path d="M226 199 C224 226 227 256 236 311 M285 205 C277 235 278 273 288 313"
        fill="none" stroke="#83928d" stroke-width="3" opacity=".28"/>
  <path d="M211 279 C231 290 274 294 303 277" fill="none" stroke="#172d32" stroke-width="4" opacity=".4"/>

  <!-- neck -->
  <path d="M243 192 L244 168 L276 166 L281 198 C270 207 253 206 243 192Z" fill="url(#skin)"/>
  <path d="M246 184 C254 191 270 193 280 184 L280 198 C268 207 252 205 243 194Z" fill="#a75f49" opacity=".45"/>

  <!-- head looking upward -->
  <path d="M236 144 C235 126 242 108 258 101 C274 94 291 101 298 115 C304 128 298 148 287 160 C277 170 256 169 246 159 C240 154 237 149 236 144Z"
        fill="url(#skinLight)" stroke="#a9644e" stroke-width="1.5"/>
  <!-- ear -->
  <ellipse cx="291" cy="135" rx="8" ry="12" fill="#c88465"/>
  <path d="M291 131 C296 132 296 138 292 142" fill="none" stroke="#9d5948" stroke-width="2"/>
  <!-- hair -->
  <path d="M236 137 C228 124 233 105 246 96 C258 87 278 87 291 96 C303 104 307 116 302 127 C295 116 288 111 281 110 C269 106 259 111 249 116 C244 123 242 132 244 141Z"
        fill="#33251f"/>
  <path d="M240 111 C249 94 271 91 287 102 C293 106 297 111 299 118 C290 109 281 106 273 107 C261 106 253 111 244 120Z"
        fill="#4a3025"/>
  <!-- upward face -->
  <path d="M250 126 Q255 122 260 126" fill="none" stroke="#6b4038" stroke-width="2"/>
  <path d="M274 120 Q279 116 284 121" fill="none" stroke="#6b4038" stroke-width="2"/>
  <ellipse cx="256" cy="127" rx="2.2" ry="2.8" fill="#392b29"/>
  <ellipse cx="279" cy="122" rx="2.2" ry="2.8" fill="#392b29"/>
  <path d="M265 135 Q270 139 275 135" fill="none" stroke="#874b42" stroke-width="2"/>
  <path d="M254 148 Q264 153 273 147" fill="none" stroke="#8e4b42" stroke-width="2"/>
  <path d="M244 113 Q250 108 258 108 M272 105 Q282 106 288 111" fill="none" stroke="#45302a" stroke-width="3" stroke-linecap="round"/>
  <!-- collar -->
  <path d="M241 194 L255 211 L267 192 L279 196 L266 222 L249 212Z" fill="#78908c" opacity=".9"/>

  <!-- subtle floor contact highlights -->
  <path d="M92 391 C110 386 130 386 146 390 M379 390 C397 387 417 389 434 395"
        stroke="#d69a6a" stroke-width="2" opacity=".25" fill="none"/>
  `;

  stage.appendChild(svg);
}