async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#eef4f8";

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("preserveAspectRatio", "xMidYMid slice");

  svg.innerHTML = `
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9bb7c8"/>
      <stop offset=".48" stop-color="#d5e5ed"/>
      <stop offset="1" stop-color="#f7fbfd"/>
    </linearGradient>
    <linearGradient id="snow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f8fcfd"/>
      <stop offset=".5" stop-color="#dff3fb"/>
      <stop offset="1" stop-color="#acd4e7"/>
    </linearGradient>
    <linearGradient id="fur" x1=".15" y1="0" x2=".85" y2="1">
      <stop offset="0" stop-color="#fff"/>
      <stop offset=".42" stop-color="#f0f4f4"/>
      <stop offset=".72" stop-color="#cdd8db"/>
      <stop offset="1" stop-color="#919fa4"/>
    </linearGradient>
    <linearGradient id="head" x1=".2" y1="0" x2=".8" y2="1">
      <stop offset="0" stop-color="#fff"/>
      <stop offset=".5" stop-color="#edf2f2"/>
      <stop offset="1" stop-color="#b8c4c7"/>
    </linearGradient>
    <linearGradient id="brown" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#879092"/>
      <stop offset=".45" stop-color="#4d595b"/>
      <stop offset="1" stop-color="#273638"/>
    </linearGradient>
    <radialGradient id="muzzle" cx=".35" cy=".25">
      <stop offset="0" stop-color="#fff"/>
      <stop offset=".8" stop-color="#e4e9e9"/>
      <stop offset="1" stop-color="#c1cbcd"/>
    </radialGradient>
    <filter id="blur12"><feGaussianBlur stdDeviation="12"/></filter>
    <filter id="blur4"><feGaussianBlur stdDeviation="4"/></filter>
    <filter id="shadow"><feGaussianBlur stdDeviation="7"/></filter>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="18" result="n"/>
      <feColorMatrix in="n" type="saturate" values="0"/>
      <feComponentTransfer><feFuncA type="table" tableValues="0 .07"/></feComponentTransfer>
    </filter>
    <pattern id="snowflakes" width="42" height="42" patternUnits="userSpaceOnUse">
      <circle cx="8" cy="14" r="1" fill="#fff" opacity=".45"/>
      <circle cx="29" cy="31" r=".8" fill="#fff" opacity=".32"/>
      <circle cx="18" cy="6" r=".65" fill="#fff" opacity=".3"/>
    </pattern>
  </defs>

  <rect width="512" height="512" fill="url(#sky)"/>
  <path d="M0 206 L55 151 83 176 145 108 210 177 271 124 344 194 411 131 512 201V289H0Z"
        fill="#b8d2df" opacity=".72" filter="url(#blur4)"/>
  <path d="M0 230 L86 159 132 188 208 116 270 183 353 150 423 207 512 170V286H0Z"
        fill="#eef8fb" opacity=".88"/>
  <path d="M0 253 Q138 220 267 250T512 232V512H0Z" fill="url(#snow)"/>
  <path d="M0 321 Q106 282 209 326T512 307V512H0Z" fill="#f5fbfd" opacity=".82"/>
  <path d="M0 385 Q137 345 267 387T512 366V512H0Z" fill="#c7e6f2" opacity=".35"/>
  <g fill="none" stroke="#b9e0ed" stroke-width="2" opacity=".32">
    <path d="M22 304 Q120 278 216 303"/>
    <path d="M301 294 Q402 264 497 287"/>
    <path d="M18 416 Q150 388 274 420"/>
  </g>

  <ellipse cx="263" cy="446" rx="157" ry="31" fill="#779baa" opacity=".28" filter="url(#blur4)"/>
  <ellipse cx="269" cy="450" rx="120" ry="20" fill="#718b95" opacity=".18" filter="url(#blur12)"/>

  <!-- far haunch and tail -->
  <path d="M206 352 C147 330 91 327 52 349 C28 362 28 389 48 399
           C77 414 125 402 160 395 C190 390 224 380 238 364Z"
        fill="url(#fur)" stroke="#a9b6b9" stroke-width="2"/>
  <path d="M47 359 C22 365 17 386 30 397 C48 410 78 401 96 390
           C73 393 49 389 37 382 C29 377 28 370 47 359Z"
        fill="#a7b5b8" opacity=".65"/>
  <path d="M46 361 C67 346 110 345 158 365" fill="none" stroke="#fff" stroke-width="10" opacity=".55"/>
  <path d="M57 381 C83 373 117 373 151 382" fill="none" stroke="#849498" stroke-width="3" opacity=".38"/>

  <!-- rear leg -->
  <path d="M181 352 C172 382 169 413 177 437 C181 449 195 451 207 444
           L219 430 C207 401 204 372 214 348Z" fill="url(#fur)" stroke="#a7b1b3" stroke-width="2"/>
  <path d="M177 438 C187 432 205 432 216 437 L221 447 C209 457 182 457 172 448Z"
        fill="#596669"/>
  <path d="M179 443 L207 444" stroke="#26383a" stroke-width="3" stroke-linecap="round"/>

  <!-- body -->
  <path d="M161 303 C169 260 218 239 273 251 C314 260 347 291 345 337
           C343 373 317 402 270 409 C220 416 169 397 155 361 C147 340 148 320 161 303Z"
        fill="url(#fur)" stroke="#a8b5b8" stroke-width="2"/>
  <path d="M177 290 C193 258 238 249 278 264 C300 272 320 287 331 305
           C300 288 275 288 250 300 C224 312 213 337 213 370
           C188 365 169 350 159 331Z" fill="#fff" opacity=".7"/>
  <path d="M204 392 C211 364 205 340 219 314" fill="none" stroke="#919e9f" stroke-width="5" opacity=".42"/>
  <path d="M280 310 C314 325 327 350 322 377" fill="none" stroke="#a4b0b2" stroke-width="5" opacity=".4"/>

  <!-- near rear leg -->
  <path d="M222 376 C217 405 214 435 222 452 C228 461 244 461 253 453
           L260 443 C247 428 245 400 249 382Z" fill="url(#fur)" stroke="#a2afb1" stroke-width="2"/>
  <path d="M220 451 C231 444 251 445 262 450 L264 460 C249 469 224 468 216 460Z"
        fill="#566467"/>
  <path d="M220 456 L256 455" stroke="#27393b" stroke-width="3" stroke-linecap="round"/>

  <!-- front legs -->
  <path d="M286 359 C290 388 294 420 286 449 C284 462 299 466 312 460
           L323 450 C315 431 318 403 323 378Z" fill="url(#fur)" stroke="#a3b0b2" stroke-width="2"/>
  <path d="M284 451 C296 443 316 445 326 451 L329 461 C316 471 292 469 282 462Z" fill="#59676a"/>
  <path d="M286 456 L325 456" stroke="#27393b" stroke-width="3" stroke-linecap="round"/>
  <path d="M337 355 C348 386 350 417 343 445 C340 457 355 461 367 454
           L376 445 C369 424 372 391 374 370Z" fill="url(#fur)" stroke="#a3b0b2" stroke-width="2"/>
  <path d="M341 446 C352 438 370 440 380 446 L382 456 C369 466 345 465 336 458Z" fill="#59676a"/>
  <path d="M342 452 L381 452" stroke="#27393b" stroke-width="3" stroke-linecap="round"/>

  <!-- neck -->
  <path d="M277 270 C283 239 304 220 328 225 C350 230 360 255 354 287
           C350 313 333 333 312 343 C291 331 277 305 277 270Z"
        fill="url(#head)"/>
  <path d="M296 248 C311 229 326 231 338 241 C320 244 306 256 296 274Z"
        fill="#fff" opacity=".65"/>

  <!-- ears -->
  <path d="M291 239 L287 191 Q292 178 307 190 L329 230Z" fill="url(#head)" stroke="#aebabb" stroke-width="2"/>
  <path d="M318 225 L327 180 Q336 171 343 185 L347 239Z" fill="url(#head)" stroke="#aebabb" stroke-width="2"/>
  <path d="M294 218 L294 198 Q300 192 307 201 L320 226Z" fill="#5e696c" opacity=".7"/>
  <path d="M328 213 L334 190 Q340 187 341 198 L343 224Z" fill="#556165" opacity=".68"/>

  <!-- head -->
  <path d="M280 226 C296 208 326 207 347 220 C365 232 370 255 361 275
           C353 294 335 307 311 307 C286 307 268 289 263 266
           C259 249 267 235 280 226Z" fill="url(#head)" stroke="#a9b7ba" stroke-width="2"/>
  <!-- facial mask -->
  <path d="M274 235 C292 219 319 220 337 231 C321 236 307 248 302 267
           C292 278 275 273 269 258 C267 250 269 241 274 235Z" fill="#fff" opacity=".86"/>
  <path d="M327 230 C347 232 359 245 362 258 C353 270 342 276 333 279
           C330 265 332 248 327 230Z" fill="#d7dedf" opacity=".65"/>

  <!-- muzzle -->
  <path d="M320 261 C334 257 350 260 361 269 C371 278 367 294 355 301
           C342 308 321 306 307 298 C294 290 296 273 307 265Z" fill="url(#muzzle)"/>
  <path d="M350 269 C360 267 371 273 370 280 C369 288 360 292 351 290
           C360 284 360 276 350 269Z" fill="#253235"/>
  <ellipse cx="360" cy="279" rx="7" ry="4" fill="#101c20"/>
  <path d="M360 288 Q350 297 340 291" fill="none" stroke="#626e70" stroke-width="2" stroke-linecap="round"/>
  <path d="M353 289 Q352 302 342 310 M359 290 Q359 303 350 312 M365 288 Q370 300 376 304"
        fill="none" stroke="#849396" stroke-width="1.3" opacity=".65"/>

  <!-- eye -->
  <ellipse cx="323" cy="246" rx="8" ry="7" fill="#222e31"/>
  <ellipse cx="325" cy="244" rx="3.3" ry="4.2" fill="#071013"/>
  <circle cx="327" cy="242" r="1.8" fill="#fff"/>
  <path d="M314 237 Q323 232 332 238" fill="none" stroke="#717d7f" stroke-width="2"/>

  <!-- whiskers -->
  <g fill="none" stroke="#eef8fa" stroke-width="1.3" opacity=".9">
    <path d="M342 282 Q365 280 385 286"/>
    <path d="M342 287 Q367 289 389 300"/>
    <path d="M340 291 Q363 300 378 316"/>
  </g>

  <!-- foreground snow -->
  <path d="M0 462 Q78 444 151 466 T300 462 T512 451V512H0Z" fill="#fbfeff" opacity=".9"/>
  <g fill="#fff" opacity=".75">
    <circle cx="54" cy="414" r="2"/><circle cx="91" cy="455" r="1.5"/>
    <circle cx="133" cy="431" r="1.4"/><circle cx="397" cy="420" r="2"/>
    <circle cx="450" cy="382" r="1.5"/><circle cx="407" cy="348" r="1.3"/>
    <circle cx="77" cy="347" r="1.3"/><circle cx="431" cy="475" r="2"/>
  </g>
  <rect width="512" height="512" filter="url(#grain)" opacity=".5"/>
  `;

  stage.appendChild(svg);
}