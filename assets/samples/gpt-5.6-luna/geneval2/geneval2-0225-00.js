async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#d9b88a";

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");

  svg.innerHTML = `
  <defs>
    <linearGradient id="bg" x2="0" y2="1">
      <stop offset="0" stop-color="#f5e2bd"/>
      <stop offset=".55" stop-color="#ead0a3"/>
      <stop offset="1" stop-color="#c49b67"/>
    </linearGradient>
    <radialGradient id="cookie" cx=".38" cy=".3">
      <stop offset="0" stop-color="#f4c979"/>
      <stop offset=".58" stop-color="#d99a45"/>
      <stop offset="1" stop-color="#a86229"/>
    </radialGradient>
    <linearGradient id="cookieEdge" x2="0" y2="1">
      <stop stop-color="#9a5426"/>
      <stop offset=".5" stop-color="#c27631"/>
      <stop offset="1" stop-color="#733819"/>
    </linearGradient>
    <linearGradient id="brownDog" x2=".2" y2="1">
      <stop stop-color="#a9653c"/>
      <stop offset=".55" stop-color="#714027"/>
      <stop offset="1" stop-color="#3c2118"/>
    </linearGradient>
    <linearGradient id="goldDog" x2=".2" y2="1">
      <stop stop-color="#d99c4d"/>
      <stop offset=".55" stop-color="#a9672f"/>
      <stop offset="1" stop-color="#70401f"/>
    </linearGradient>
    <linearGradient id="whiteFur" x2="0" y2="1">
      <stop stop-color="#fff4d7"/>
      <stop offset=".7" stop-color="#d8bc91"/>
      <stop offset="1" stop-color="#a7835b"/>
    </linearGradient>
    <linearGradient id="pig" x2=".1" y2="1">
      <stop stop-color="#f7ad9b"/>
      <stop offset=".58" stop-color="#dc7f78"/>
      <stop offset="1" stop-color="#a84d55"/>
    </linearGradient>
    <filter id="shadow" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="8"/>
    </filter>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2"/>
    </filter>
    <filter id="grain">
      <feTurbulence baseFrequency=".8" numOctaves="2" seed="5" result="n"/>
      <feColorMatrix in="n" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 .08 0"/>
      <feBlend in="SourceGraphic" mode="multiply"/>
    </filter>
  </defs>

  <rect width="512" height="512" fill="url(#bg)"/>
  <path d="M0 387 Q115 366 225 392 T512 376 V512 H0Z" fill="#b78958" opacity=".55"/>
  <path d="M0 426 Q122 407 250 427 T512 418 V512 H0Z" fill="#986d43" opacity=".34"/>
  <ellipse cx="256" cy="449" rx="219" ry="37" fill="#513520" opacity=".3" filter="url(#shadow)"/>

  <!-- cookie behind the animals -->
  <circle cx="256" cy="218" r="160" fill="#783b1c" opacity=".42" filter="url(#shadow)"/>
  <circle cx="256" cy="207" r="158" fill="url(#cookieEdge)"/>
  <circle cx="256" cy="198" r="148" fill="url(#cookie)" stroke="#85471f" stroke-width="4"/>
  <path d="M142 145 Q182 75 262 67 Q348 66 396 133" fill="none" stroke="#ffdc8b" stroke-width="9" opacity=".4"/>
  <g fill="#633018">
    <ellipse cx="188" cy="126" rx="13" ry="10" transform="rotate(-22 188 126)"/>
    <ellipse cx="270" cy="105" rx="15" ry="11" transform="rotate(18 270 105)"/>
    <ellipse cx="337" cy="144" rx="13" ry="9" transform="rotate(-32 337 144)"/>
    <ellipse cx="153" cy="215" rx="14" ry="10" transform="rotate(18 153 215)"/>
    <ellipse cx="230" cy="178" rx="12" ry="16" transform="rotate(28 230 178)"/>
    <ellipse cx="310" cy="205" rx="16" ry="11" transform="rotate(-18 310 205)"/>
    <ellipse cx="365" cy="245" rx="12" ry="15" transform="rotate(27 365 245)"/>
    <ellipse cx="205" cy="274" rx="16" ry="10" transform="rotate(-12 205 274)"/>
    <ellipse cx="285" cy="294" rx="13" ry="10" transform="rotate(32 285 294)"/>
    <ellipse cx="132" cy="177" rx="8" ry="6"/>
    <ellipse cx="344" cy="101" rx="8" ry="6"/>
  </g>
  <g fill="#f5bd65" opacity=".55">
    <circle cx="181" cy="111" r="4"/><circle cx="262" cy="91" r="4"/>
    <circle cx="325" cy="127" r="4"/><circle cx="168" cy="244" r="4"/>
    <circle cx="301" cy="180" r="4"/><circle cx="382" cy="211" r="3"/>
  </g>

  <!-- left dog shadow -->
  <ellipse cx="136" cy="425" rx="91" ry="22" fill="#4e2d1d" opacity=".42" filter="url(#soft)"/>

  <!-- left dog body -->
  <path d="M74 323 Q58 354 65 411 Q70 444 104 446 L186 444 Q203 435 194 404 L180 342 Q164 310 124 312Z" fill="url(#brownDog)" stroke="#492719" stroke-width="3"/>
  <path d="M82 349 Q91 323 120 323 Q153 324 171 349 L167 407 Q153 428 111 424 Q83 417 78 391Z" fill="#815033" opacity=".8"/>
  <path d="M98 377 Q123 395 160 377 L168 424 Q139 447 104 425Z" fill="url(#whiteFur)" opacity=".92"/>
  <path d="M101 415 L96 455 Q98 468 111 466 L123 462 L124 420Z" fill="#5b321f"/>
  <path d="M157 414 L166 454 Q171 463 184 457 L187 449 L174 407Z" fill="#542e1d"/>

  <!-- left dog head and ears -->
  <path d="M76 253 Q83 214 124 207 Q165 207 185 244 L178 322 Q162 353 126 349 Q87 346 72 315Z" fill="url(#brownDog)" stroke="#492719" stroke-width="3"/>
  <path d="M82 247 Q52 214 62 189 Q69 174 83 188 L111 225Z" fill="#63351f" stroke="#492719" stroke-width="3"/>
  <path d="M159 224 Q176 178 195 184 Q209 190 197 216 L177 253Z" fill="#63351f" stroke="#492719" stroke-width="3"/>
  <path d="M89 281 Q105 254 132 258 Q160 263 169 291 Q164 325 133 331 Q100 328 89 303Z" fill="url(#whiteFur)"/>
  <ellipse cx="129" cy="294" rx="24" ry="16" fill="#3b241a"/>
  <ellipse cx="121" cy="289" rx="6" ry="4" fill="#f3d5b0" opacity=".55"/>
  <ellipse cx="105" cy="263" rx="8" ry="10" fill="#211713"/>
  <ellipse cx="154" cy="264" rx="8" ry="10" fill="#211713"/>
  <circle cx="107" cy="260" r="2.5" fill="#fff"/>
  <circle cx="156" cy="261" r="2.5" fill="#fff"/>
  <path d="M129 310 Q129 319 119 321 M130 310 Q132 320 143 321" fill="none" stroke="#51271f" stroke-width="3" stroke-linecap="round"/>
  <path d="M91 275 Q103 267 113 270 M145 270 Q157 264 167 273" fill="none" stroke="#3b2118" stroke-width="4" stroke-linecap="round"/>

  <!-- right golden dog shadow -->
  <ellipse cx="382" cy="431" rx="91" ry="22" fill="#4e2d1d" opacity=".42" filter="url(#soft)"/>
  <!-- right dog body -->
  <path d="M333 318 Q307 345 316 412 Q324 448 353 450 L433 449 Q454 441 449 406 L436 345 Q418 315 383 311Z" fill="url(#goldDog)" stroke="#663719" stroke-width="3"/>
  <path d="M338 355 Q355 330 390 330 Q423 333 434 362 L430 417 Q407 438 369 427 Q347 420 338 393Z" fill="#c58339" opacity=".75"/>
  <path d="M343 410 Q367 435 409 420 L418 454 L348 454Z" fill="url(#whiteFur)" opacity=".75"/>
  <path d="M348 415 L342 457 Q344 468 357 466 L369 461 L370 420Z" fill="#754321"/>
  <path d="M412 416 L420 457 Q427 466 440 457 L437 445 L427 407Z" fill="#6a391f"/>
  <!-- right head -->
  <path d="M328 250 Q339 210 378 202 Q419 199 443 236 L437 320 Q419 350 382 348 Q344 345 328 312Z" fill="url(#goldDog)" stroke="#663719" stroke-width="3"/>
  <path d="M335 237 Q313 200 325 181 Q334 168 347 187 L367 220Z" fill="#75401f" stroke="#5b301c" stroke-width="3"/>
  <path d="M413 220 Q432 175 451 184 Q464 193 449 218 L432 250Z" fill="#75401f" stroke="#5b301c" stroke-width="3"/>
  <path d="M339 282 Q356 253 386 258 Q416 261 428 288 Q424 323 390 332 Q355 327 339 306Z" fill="url(#whiteFur)"/>
  <ellipse cx="386" cy="294" rx="24" ry="16" fill="#352017"/>
  <ellipse cx="379" cy="289" rx="6" ry="4" fill="#f2cfab" opacity=".55"/>
  <ellipse cx="359" cy="258" rx="8" ry="10" fill="#241712"/>
  <ellipse cx="409" cy="257" rx="8" ry="10" fill="#241712"/>
  <circle cx="361" cy="255" r="2.5" fill="#fff"/>
  <circle cx="411" cy="254" r="2.5" fill="#fff"/>
  <path d="M386 308 Q386 317 376 320 M387 308 Q389 318 400 319" fill="none" stroke="#592a20" stroke-width="3" stroke-linecap="round"/>
  <path d="M345 270 Q355 263 367 267 M398 266 Q413 261 425 270" fill="none" stroke="#62351f" stroke-width="4" stroke-linecap="round"/>

  <!-- pig in foreground -->
  <ellipse cx="257" cy="452" rx="86" ry="20" fill="#543123" opacity=".45" filter="url(#soft)"/>
  <path d="M207 370 Q213 338 242 330 Q284 318 314 344 Q339 367 333 415 L321 462 L190 462 Q182 420 190 391Z" fill="url(#pig)" stroke="#8f4547" stroke-width="3"/>
  <path d="M214 414 Q239 439 316 420 L315 466 L207 466Z" fill="#bd6264" opacity=".55"/>
  <path d="M216 440 L211 477 Q211 488 224 487 L237 480 L239 441Z" fill="#a55057"/>
  <path d="M291 440 L299 478 Q303 487 316 484 L322 476 L313 431Z" fill="#a55057"/>
  <!-- pig ears -->
  <path d="M211 352 Q176 334 178 306 Q180 293 194 299 Q220 309 232 337Z" fill="#dc7778" stroke="#914447" stroke-width="3"/>
  <path d="M300 339 Q318 301 345 300 Q358 303 351 317 Q337 344 312 355Z" fill="#dc7778" stroke="#914447" stroke-width="3"/>
  <!-- pig face -->
  <ellipse cx="257" cy="374" rx="77" ry="68" fill="url(#pig)" stroke="#984b50" stroke-width="3"/>
  <path d="M222 354 Q239 336 257 341 Q276 335 296 354" fill="none" stroke="#fbc2ac" stroke-width="7" opacity=".45"/>
  <ellipse cx="231" cy="371" rx="8" ry="10" fill="#3d2022"/>
  <ellipse cx="285" cy="371" rx="8" ry="10" fill="#3d2022"/>
  <circle cx="233" cy="368" r="2.5" fill="#fff"/>
  <circle cx="287" cy="368" r="2.5" fill="#fff"/>
  <ellipse cx="258" cy="405" rx="39" ry="25" fill="#c96469" stroke="#95454d" stroke-width="2"/>
  <ellipse cx="244" cy="405" rx="8" ry="11" fill="#71363e"/>
  <ellipse cx="273" cy="405" rx="8" ry="11" fill="#71363e"/>
  <path d="M213 393 Q204 386 197 390 M303 392 Q313 384 321 390" fill="none" stroke="#9b4a51" stroke-width="3" stroke-linecap="round"/>
  <path d="M246 429 Q258 435 271 428" fill="none" stroke="#79373f" stroke-width="3" stroke-linecap="round"/>
  <path d="M198 345 Q211 335 224 343 M293 342 Q307 332 319 342" fill="none" stroke="#b65c62" stroke-width="5" stroke-linecap="round"/>
  `;

  stage.appendChild(svg);
}