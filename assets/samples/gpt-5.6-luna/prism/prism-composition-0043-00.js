async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#9db9c5;";
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
  svg.innerHTML = `
  <defs>
    <linearGradient id="sky" x2="0" y2="1">
      <stop stop-color="#7ea7bd"/>
      <stop offset=".53" stop-color="#c6d2cc"/>
      <stop offset="1" stop-color="#e4d9bd"/>
    </linearGradient>
    <linearGradient id="lake" x2="0" y2="1">
      <stop stop-color="#668e9b"/>
      <stop offset=".6" stop-color="#779ba0"/>
      <stop offset="1" stop-color="#9bb3aa"/>
    </linearGradient>
    <linearGradient id="deck" x2="0" y2="1">
      <stop stop-color="#9b6742"/>
      <stop offset="1" stop-color="#4d2f25"/>
    </linearGradient>
    <linearGradient id="tubside" x2="0" y2="1">
      <stop stop-color="#233d44"/>
      <stop offset=".5" stop-color="#172d34"/>
      <stop offset="1" stop-color="#0c1b20"/>
    </linearGradient>
    <linearGradient id="water" x2="0" y2="1">
      <stop stop-color="#b6d8d5"/>
      <stop offset=".32" stop-color="#67979a"/>
      <stop offset="1" stop-color="#223f47"/>
    </linearGradient>
    <radialGradient id="waterglow">
      <stop stop-color="#d8eeee"/>
      <stop offset=".6" stop-color="#86b7b9"/>
      <stop offset="1" stop-color="#315d65"/>
    </radialGradient>
    <filter id="soft"><feGaussianBlur stdDeviation="4"/></filter>
    <filter id="shadow"><feGaussianBlur stdDeviation="7"/></filter>
    <filter id="grain">
      <feTurbulence baseFrequency=".72" numOctaves="3" seed="8" type="fractalNoise"/>
      <feColorMatrix values="0 0 0 0 .3 0 0 0 0 .28 0 0 0 0 .2 0 0 0 .14 0"/>
    </filter>
    <clipPath id="scene"><rect width="512" height="512"/></clipPath>
  </defs>

  <g clip-path="url(#scene)">
    <rect width="512" height="512" fill="url(#sky)"/>
    <path d="M0 91 C43 61 76 76 110 59 C145 43 173 75 205 66 C251 52 279 75 310 62 C350 46 372 76 405 62 C440 47 473 65 512 48 L512 0 L0 0Z" fill="#bdd0d2" opacity=".38"/>
    <g fill="#f0f0e7" opacity=".82" filter="url(#soft)">
      <path d="M-28 72 Q18 39 66 66 T155 58 Q177 73 149 91 L-20 98Z"/>
      <path d="M280 74 Q321 44 357 65 T434 66 Q473 54 532 82 L530 105 L279 105Z"/>
    </g>

    <!-- distant snowy range -->
    <path d="M0 190 L52 142 76 166 116 115 162 177 208 122 246 169 302 99 338 151 386 109 434 166 473 126 530 177 530 242 0 242Z" fill="#708990" opacity=".78"/>
    <path d="M0 193 L52 142 76 166 116 115 162 177 208 122 246 169 302 99 338 151 386 109 434 166 473 126 530 177" fill="none" stroke="#e6e9df" stroke-width="7" opacity=".72"/>
    <path d="M0 196 Q80 177 154 197 T303 189 T512 193 L512 285 0 285Z" fill="#536f6e"/>
    
    <!-- layered valley forests -->
    <path d="M0 207 Q28 184 54 215 Q83 178 108 215 Q138 175 167 212 Q205 177 233 214 Q267 170 301 215 Q339 177 364 213 Q402 168 437 211 Q472 181 512 208 L512 331 0 331Z" fill="#31584f"/>
    <path d="M0 244 Q26 213 44 245 Q67 207 91 245 Q116 211 136 245 Q166 207 187 246 Q215 202 243 247 Q270 207 294 246 Q320 211 347 246 Q377 201 402 244 Q434 211 460 247 Q486 215 512 241 L512 338 0 338Z" fill="#24483f"/>
    <g fill="#193b37" opacity=".9">
      <path d="M14 310 l16-54 17 54zm34 0 l13-43 15 43zm46 0 l18-65 20 65zm53 0 l14-52 18 52zm53 0 l17-70 18 70zm65 0 l14-51 18 51zm52 0 l19-72 20 72zm60 0 l15-52 18 52zm52 0 l18-69 18 69z"/>
    </g>

    <!-- lake -->
    <path d="M0 275 Q82 260 155 278 T302 272 T512 276 L512 390 0 390Z" fill="url(#lake)"/>
    <g stroke="#c5d6cf" opacity=".42" fill="none">
      <path d="M22 304 Q112 296 208 305 T397 304 T511 307"/>
      <path d="M71 326 Q151 318 261 327 T478 325"/>
      <path d="M4 350 Q104 342 188 350 T372 349 T511 352"/>
      <path d="M125 371 Q221 362 342 372 T504 371"/>
    </g>
    <path d="M0 387 Q89 367 171 382 T329 380 T512 387 L512 512 0 512Z" fill="#3a4c3e"/>
    
    <!-- deck -->
    <path d="M0 322 L512 338 512 512 0 512Z" fill="url(#deck)"/>
    <g stroke="#b07a50" stroke-width="2" opacity=".46">
      <path d="M-20 352 L532 365"/><path d="M-10 385 L526 397"/><path d="M-10 419 L526 430"/><path d="M-10 456 L526 467"/><path d="M-10 493 L526 505"/>
    </g>
    <g stroke="#3b241d" stroke-width="2" opacity=".6">
      <path d="M52 329 L41 512"/><path d="M121 330 L130 512"/><path d="M201 333 L183 512"/><path d="M288 335 L304 512"/><path d="M367 337 L349 512"/><path d="M447 340 L469 512"/>
    </g>

    <!-- tub cast shadow -->
    <ellipse cx="262" cy="433" rx="192" ry="57" fill="#17221f" opacity=".6" filter="url(#shadow)"/>
    <!-- tub body -->
    <path d="M81 269 Q83 241 122 226 Q250 180 382 226 Q420 240 423 270 L416 389 Q410 424 363 440 Q253 474 139 440 Q91 425 86 390Z" fill="url(#tubside)" stroke="#10242b" stroke-width="5"/>
    <path d="M91 270 Q95 231 150 216 Q254 185 361 214 Q413 228 417 267 Q416 304 367 320 Q249 355 139 320 Q91 306 91 270Z" fill="#11262c" stroke="#46656a" stroke-width="5"/>
    <ellipse cx="254" cy="263" rx="156" ry="63" fill="url(#water)" stroke="#1b3439" stroke-width="10"/>
    <ellipse cx="254" cy="260" rx="138" ry="50" fill="url(#waterglow)" opacity=".82"/>
    
    <!-- water reflections and jets -->
    <g fill="#e2f3ed" opacity=".7">
      <ellipse cx="185" cy="238" rx="5" ry="2"/><ellipse cx="224" cy="220" rx="4" ry="2"/>
      <ellipse cx="288" cy="229" rx="5" ry="2"/><ellipse cx="337" cy="257" rx="4" ry="2"/>
      <ellipse cx="164" cy="274" rx="5" ry="2"/><ellipse cx="258" cy="286" rx="6" ry="2"/>
      <ellipse cx="313" cy="272" rx="4" ry="2"/>
    </g>
    <g fill="#d9eee8" opacity=".82">
      <circle cx="151" cy="246" r="3"/><circle cx="202" cy="276" r="3"/><circle cx="300" cy="244" r="3"/><circle cx="357" cy="268" r="3"/>
    </g>
    <path d="M98 286 Q141 310 202 315 Q298 324 388 288" fill="none" stroke="#8bb1ae" stroke-width="3" opacity=".55"/>
    
    <!-- rim -->
    <path d="M92 262 Q102 224 155 210 Q258 181 363 211 Q408 224 417 261 Q412 278 394 287 Q289 328 149 298 Q105 287 92 262Z" fill="none" stroke="#6b8786" stroke-width="8"/>
    <path d="M104 254 Q143 213 247 203 Q350 201 402 247" fill="none" stroke="#b1c5bd" stroke-width="3" opacity=".75"/>
    
    <!-- front control panel -->
    <rect x="345" y="345" width="39" height="22" rx="5" fill="#0c171b" stroke="#547278" stroke-width="2"/>
    <rect x="351" y="350" width="27" height="11" rx="2" fill="#769b91"/>
    <circle cx="362" cy="355" r="2" fill="#d8f6cf"/><circle cx="371" cy="355" r="2" fill="#d8f6cf"/>
    <text x="352" y="359" font-family="Arial,sans-serif" font-size="5" fill="#17352e">ARCTIC</text>
    
    <!-- cover/side highlights -->
    <path d="M104 382 Q245 425 406 376" fill="none" stroke="#35545a" stroke-width="5" opacity=".75"/>
    <path d="M111 409 Q247 453 400 404" fill="none" stroke="#0b171c" stroke-width="7" opacity=".72"/>
    <path d="M112 333 Q248 369 403 330" fill="none" stroke="#4f6b6d" stroke-width="3" opacity=".42"/>

    <!-- foreground rails and plants -->
    <path d="M0 461 Q90 445 179 467 T350 463 T512 474" fill="none" stroke="#251b18" stroke-width="9" opacity=".65"/>
    <g fill="#1e3b2d">
      <path d="M10 443 Q18 391 27 444 Q44 399 42 458 Q60 418 56 465 Q28 449 10 443Z"/>
      <path d="M450 451 Q461 399 467 449 Q490 408 484 466 Q510 424 506 475 Q475 457 450 451Z"/>
    </g>
    <g fill="#8f6748" opacity=".75">
      <circle cx="34" cy="415" r="8"/><circle cx="474" cy="420" r="7"/><circle cx="495" cy="439" r="5"/>
    </g>
    <rect width="512" height="512" filter="url(#grain)" opacity=".12"/>
  </g>`;
  svg.style.display = "block";
  stage.appendChild(svg);
}