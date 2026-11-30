async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#dceaf0";

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("preserveAspectRatio", "xMidYMid slice");

  svg.innerHTML = `
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#91b7ce"/>
      <stop offset=".5" stop-color="#c7dce4"/>
      <stop offset="1" stop-color="#eef3f2"/>
    </linearGradient>
    <linearGradient id="snow" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#ffffff"/>
      <stop offset="1" stop-color="#cbdde3"/>
    </linearGradient>
    <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#b8d5df"/>
      <stop offset=".45" stop-color="#dce9ea"/>
      <stop offset="1" stop-color="#a9c6d0"/>
    </linearGradient>
    <linearGradient id="brick" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#914e3f"/>
      <stop offset=".55" stop-color="#754035"/>
      <stop offset="1" stop-color="#5f352f"/>
    </linearGradient>
    <linearGradient id="roof" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#3d4140"/>
      <stop offset="1" stop-color="#202b2d"/>
    </linearGradient>
    <filter id="soft">
      <feGaussianBlur stdDeviation="3"/>
    </filter>
    <filter id="shadow">
      <feGaussianBlur stdDeviation="5"/>
    </filter>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="8"/>
      <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 .055 0"/>
    </filter>
    <pattern id="bricks" width="36" height="15" patternUnits="userSpaceOnUse">
      <rect width="36" height="15" fill="url(#brick)"/>
      <path d="M0 14.5H36M18 0V7.5M0 7.5H36M0 7.5V15" fill="none" stroke="#4f302d" stroke-width="1.1" opacity=".62"/>
      <path d="M2 2h12M22 10h10" stroke="#b56b58" stroke-width="1" opacity=".3"/>
    </pattern>
  </defs>

  <rect width="512" height="512" fill="url(#sky)"/>

  <g opacity=".32" fill="#f8fcfc" filter="url(#soft)">
    <path d="M-25 92c28-26 54-24 76-8 19-27 66-23 77 8 25-15 61-8 67 17H-25z"/>
    <path d="M307 75c22-23 52-21 70-3 24-22 65-11 71 13 30-10 60 4 65 25H307z"/>
    <path d="M355 150c23-18 45-15 59-1 19-17 48-9 54 10 18-7 37 2 45 17H350z"/>
  </g>
  <g opacity=".27" fill="#fff">
    <ellipse cx="83" cy="113" rx="63" ry="9"/>
    <ellipse cx="400" cy="116" rx="82" ry="8"/>
  </g>

  <path d="M0 286 Q75 231 142 265 T278 257 T395 242 T512 262 V390H0Z" fill="#a5c5cf" opacity=".7"/>
  <path d="M0 313 Q99 272 178 297 T341 278 T512 299 V401H0Z" fill="#d9e9e9"/>
  <path d="M0 330 Q87 304 157 326 T310 311 T512 327 V414H0Z" fill="url(#snow)"/>

  <ellipse cx="256" cy="372" rx="150" ry="25" fill="#687b7d" opacity=".22" filter="url(#shadow)"/>
  <path d="M0 365 Q90 344 176 361 T337 354 T512 365 V512H0Z" fill="url(#water)"/>
  <path d="M0 389 Q89 374 178 390 T346 382 T512 391" fill="none" stroke="#f8ffff" stroke-width="4" opacity=".6"/>
  <path d="M0 419 Q74 408 150 420 T307 415 T512 423" fill="none" stroke="#88adb9" stroke-width="2" opacity=".5"/>
  <path d="M15 458 Q101 446 190 457 T363 453 T500 461M-10 487 Q82 477 174 488 T346 483 T530 491" fill="none" stroke="#eaf6f5" stroke-width="3" opacity=".65"/>
  <path d="M267 393l52 2M347 404l71 3M47 406l72-2M180 435l57 2M403 445l77-2" stroke="#789ba6" stroke-width="2" opacity=".42"/>

  <!-- distant trees -->
  <g opacity=".45" stroke="#526d70" fill="none" stroke-linecap="round">
    <path d="M73 290V185M73 222l-24-31M73 240l28-34M73 207l14-27M38 296V222M38 244l-18-22M38 260l18-26"/>
    <path d="M456 292V174M456 224l-27-34M456 246l31-43M456 204l15-29M420 291V216M420 242l-18-26"/>
  </g>

  <!-- farmhouse shadow -->
  <path d="M116 350 Q185 326 328 341 Q365 350 383 370 L350 389H115Z" fill="#53676a" opacity=".25" filter="url(#shadow)"/>

  <!-- house body -->
  <path d="M140 245 L269 207 L353 244 V344 H140Z" fill="url(#bricks)" stroke="#492f2d" stroke-width="2"/>
  <path d="M269 207 L369 236 V340 L353 344 V244Z" fill="#643b35" opacity=".9"/>
  <path d="M143 244 L268 204 L370 235 L353 252 L268 224 L151 260Z" fill="url(#roof)" stroke="#252c2c" stroke-width="2"/>
  <path d="M137 245 Q194 239 269 216 Q318 229 370 239 L362 251 Q315 240 269 226 Q202 246 145 258Z" fill="#f7fbfa" stroke="#c8dce0" stroke-width="2"/>
  <path d="M143 259 Q205 250 269 229 Q321 244 355 252" fill="none" stroke="#aabfc4" stroke-width="3"/>

  <!-- chimneys -->
  <path d="M190 229V166L213 160V222Z" fill="#70443b" stroke="#432f2e" stroke-width="2"/>
  <path d="M190 169l23-7 7 8-27 8z" fill="#e8eeee" stroke="#b6c9cd" stroke-width="1"/>
  <path d="M296 217V153L319 157V224Z" fill="#673f38" stroke="#432d2c" stroke-width="2"/>
  <path d="M295 153l25 3 5 9-29-4z" fill="#edf4f2" stroke="#bacdd0"/>
  <path d="M198 183h14M198 197h14M304 174h14M304 190h14" stroke="#3f302e" opacity=".55"/>

  <!-- front gable -->
  <path d="M224 220 L286 201 L341 225 V342 H224Z" fill="url(#bricks)" stroke="#492f2d" stroke-width="2"/>
  <path d="M220 220 L286 194 L346 222 L339 237 L286 211 L229 237Z" fill="#f9fcfa" stroke="#c5d8dc" stroke-width="2"/>
  <path d="M228 237 L286 212 L339 237" fill="none" stroke="#9eb3b8" stroke-width="3"/>

  <!-- windows -->
  <g stroke="#3c3432" stroke-width="4">
    <rect x="162" y="270" width="38" height="51" fill="#7899a4"/>
    <path d="M181 270v51M162 295h38" stroke="#d8e6e5" stroke-width="3"/>
    <rect x="250" y="250" width="40" height="50" fill="#7899a4"/>
    <path d="M270 250v50M250 275h40" stroke="#d8e6e5" stroke-width="3"/>
    <rect x="306" y="264" width="26" height="43" fill="#7899a4"/>
    <path d="M319 264v43M306 285h26" stroke="#d8e6e5" stroke-width="3"/>
  </g>
  <path d="M160 269 Q180 260 202 269M248 249 Q270 240 292 249M304 263 Q319 256 334 264" fill="none" stroke="#fff" stroke-width="5"/>

  <!-- door -->
  <rect x="216" y="291" width="39" height="57" fill="#4a3934" stroke="#362c2a" stroke-width="3"/>
  <path d="M235 292v56" stroke="#806052" stroke-width="2"/>
  <circle cx="245" cy="320" r="2.5" fill="#d8bd7d"/>
  <path d="M208 348h55" stroke="#f7fbf9" stroke-width="7"/>

  <!-- snow on roof and ledges -->
  <path d="M137 245 Q202 237 268 211 Q320 225 370 237 L366 243 Q315 232 269 220 Q202 243 143 252Z" fill="#fbfefd" opacity=".92"/>
  <path d="M219 221 Q284 198 347 222 L342 230 Q285 211 228 232Z" fill="#fff"/>
  <path d="M154 323 Q180 317 202 323M249 301 Q270 296 290 301M305 307q15-5 28 0" stroke="#f9ffff" stroke-width="4" opacity=".8"/>

  <!-- fence -->
  <g fill="#684d3d" stroke="#473a33" stroke-width="2">
    <path d="M20 337l8-3 2 104-9 3zM64 331l8-1 1 111-9 1zM108 333l8-1 1 108-9 1zM151 340l8-1 1 99-9 1z"/>
    <path d="M18 357L160 367v9L18 366zM18 402l142 1v9L18 411z"/>
  </g>
  <path d="M18 337l9-7 8 5-8 8zM64 331l8-7 8 7-8 7zM108 333l8-7 8 8-8 7zM151 340l8-6 8 8-8 6z" fill="#836552"/>
  <g opacity=".65" stroke="#77665a" stroke-width="2">
    <path d="M24 350v79M70 345v92M114 347v89M157 351v82"/>
  </g>

  <!-- foreground trees -->
  <g stroke="#3d4b4a" stroke-linecap="round" fill="none">
    <path d="M88 393V187M88 278L48 226M88 307l46-66M88 239l-26-47M88 220l32-47M88 344l-53-49"/>
    <path d="M430 393V164M430 255l-48-61M430 290l54-78M430 222l-27-53M430 242l35-55M430 337l-48-42"/>
  </g>
  <g stroke="#536361" stroke-width="4" stroke-linecap="round">
    <path d="M88 240l-34-40M88 270l39-53M88 307l-43-52M430 234l-38-48M430 270l42-57M430 311l-41-44"/>
  </g>
  <path d="M70 394 Q89 385 111 394M411 395q21-11 42 0" stroke="#647779" stroke-width="7" fill="none"/>

  <!-- snow banks and foreground -->
  <path d="M0 384 Q52 365 109 383 Q160 397 215 381 Q271 365 331 383 Q405 405 512 379 V512H0Z" fill="#e9f3f2" opacity=".72"/>
  <path d="M0 411 Q80 395 151 414 T299 407 T512 414 V512H0Z" fill="#d0e3e6" opacity=".58"/>
  <path d="M0 385 Q67 373 125 388 M179 388q59-18 111 0 M356 391q73-16 146-2" fill="none" stroke="#fff" stroke-width="7" opacity=".8"/>

  <rect width="512" height="512" filter="url(#grain)" opacity=".18"/>
  `;
  stage.appendChild(svg);
}