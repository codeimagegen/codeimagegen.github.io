async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#f7f6f1";

  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Detailed black and white architectural sketch of a traditional symmetrical two-story house");

  svg.innerHTML = `
  <defs>
    <filter id="paper">
      <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="7" result="n"/>
      <feColorMatrix in="n" values="0 0 0 0 .2 0 0 0 0 .2 0 0 0 0 .2 0 0 0 .075 0"/>
      <feBlend in="SourceGraphic" mode="multiply"/>
    </filter>
    <pattern id="brick" width="28" height="12" patternUnits="userSpaceOnUse">
      <path d="M0 1H28M0 11H28M14 1V11M0 11V1" fill="none" stroke="#777" stroke-width=".45"/>
    </pattern>
    <pattern id="roofLines" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(25)">
      <path d="M0 0V9" stroke="#555" stroke-width=".6"/>
    </pattern>
    <pattern id="shingle" width="18" height="10" patternUnits="userSpaceOnUse">
      <path d="M0 9Q4 5 9 9T18 9M0 1H18" fill="none" stroke="#555" stroke-width=".5"/>
    </pattern>
    <style>
      .ink{fill:none;stroke:#202020;stroke-linecap:round;stroke-linejoin:round}
      .fine{fill:none;stroke:#454545;stroke-width:.8;stroke-linecap:round}
      .light{fill:none;stroke:#888;stroke-width:.55;stroke-linecap:round}
      .heavy{fill:none;stroke:#171717;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
      .wash{fill:#eeeDE8;stroke:#202020;stroke-width:1.3}
      text{font-family:Georgia,serif;fill:#444}
    </style>
  </defs>

  <rect width="512" height="512" fill="#f8f7f2"/>
  <rect x="8" y="8" width="496" height="496" fill="none" stroke="#bbb8af" stroke-width=".8"/>
  <path d="M18 490H494" class="light"/>
  <path d="M31 482Q128 476 196 481T346 480T482 483" class="light"/>
  <path d="M23 487Q116 484 207 488T486 486" class="light"/>

  <!-- distant landscaping -->
  <path d="M20 397Q32 388 46 396T72 394T100 397M410 397Q425 386 438 395T466 392T494 397" class="fine"/>
  <g class="fine">
    <path d="M49 403L45 346M45 362L32 348M46 372L62 352M42 383L29 371M48 390L67 377"/>
    <path d="M463 403L467 343M467 360L452 347M466 371L481 354M467 384L450 372M467 392L488 379"/>
  </g>
  <g fill="none" stroke="#333" stroke-width="1">
    <path d="M25 397q9-20 20 0q11-29 23 0q13-22 24 0"/>
    <path d="M419 397q8-21 19 0q11-30 24 0q11-20 24 0"/>
  </g>

  <!-- house main mass -->
  <path d="M91 402V201L256 91L421 201V402Z" fill="#f1f0eb" stroke="#181818" stroke-width="2.2"/>
  <path d="M91 201L256 91L421 201" class="heavy"/>
  <path d="M77 207L256 81L435 207" class="heavy"/>
  <path d="M84 214L256 94L428 214" class="ink" stroke-width="1"/>
  <path d="M105 200L256 98L407 200L407 398H105Z" fill="url(#brick)" opacity=".45"/>

  <!-- roof planes -->
  <path d="M85 204L256 83L427 204L409 199L256 96L103 199Z" fill="url(#shingle)" stroke="#222" stroke-width="1.4"/>
  <path d="M92 201L256 89L420 201" class="fine"/>
  <path d="M104 190L256 84L408 190" class="light"/>
  <path d="M122 180L256 88L390 180" class="light"/>
  <path d="M256 88V98" class="heavy"/>
  <path d="M256 83V70" class="heavy"/>
  <path d="M249 70H263M251 66H261" class="ink"/>
  <path d="M100 204H412" class="heavy"/>
  <path d="M91 215H421" class="fine"/>
  <path d="M96 219H416" class="light"/>

  <!-- attic vent -->
  <path d="M232 128L256 111L280 128V151H232Z" fill="#e6e5df" stroke="#222" stroke-width="1.2"/>
  <path d="M238 143L256 125L274 143M241 146L271 146" class="fine"/>
  <path d="M244 136H268M247 131H265" class="light"/>

  <!-- upper windows -->
  <g>
    <rect x="128" y="221" width="68" height="67" class="wash"/>
    <rect x="138" y="230" width="48" height="48" fill="#d8d9d5" stroke="#222" stroke-width="1.5"/>
    <path d="M162 230V278M138 254H186" class="ink"/>
    <path d="M141 233L157 249M168 233L183 248M141 258L157 274M168 258L183 274" class="light"/>
    <path d="M124 217H200M124 289H200" class="heavy"/>
    <path d="M130 213Q162 207 194 213" class="fine"/>
  </g>
  <g>
    <rect x="316" y="221" width="68" height="67" class="wash"/>
    <rect x="326" y="230" width="48" height="48" fill="#d8d9d5" stroke="#222" stroke-width="1.5"/>
    <path d="M350 230V278M326 254H374" class="ink"/>
    <path d="M329 233L345 249M356 233L371 248M329 258L345 274M356 258L371 274" class="light"/>
    <path d="M312 217H388M312 289H388" class="heavy"/>
    <path d="M318 213Q350 207 382 213" class="fine"/>
  </g>

  <!-- center upper window -->
  <path d="M222 204H290V287H222Z" fill="#e8e7e1" stroke="#222" stroke-width="1.5"/>
  <path d="M232 214H280V278H232Z" fill="#d5d7d3" stroke="#222" stroke-width="1.2"/>
  <path d="M256 214V278M232 246H280" class="ink"/>
  <path d="M235 217L251 233M261 217L277 233M235 249L251 265M261 249L277 265" class="light"/>
  <path d="M216 200H296M216 291H296" class="heavy"/>

  <!-- first floor facade -->
  <path d="M103 300H409V400H103Z" fill="url(#brick)" opacity=".3"/>
  <path d="M103 300H409" class="heavy"/>
  <path d="M103 395H409" class="heavy"/>

  <!-- side lower windows -->
  <g>
    <rect x="125" y="316" width="71" height="61" fill="#ecebe5" stroke="#222" stroke-width="1.5"/>
    <rect x="136" y="326" width="49" height="40" fill="#d6d8d4" stroke="#222" stroke-width="1.2"/>
    <path d="M160.5 326V366M136 346H185" class="ink"/>
    <path d="M139 329L156 344M165 329L182 344M139 349L156 364M165 349L182 364" class="light"/>
    <path d="M121 312H200M121 381H200" class="heavy"/>
  </g>
  <g>
    <rect x="316" y="316" width="71" height="61" fill="#ecebe5" stroke="#222" stroke-width="1.5"/>
    <rect x="327" y="326" width="49" height="40" fill="#d6d8d4" stroke="#222" stroke-width="1.2"/>
    <path d="M351.5 326V366M327 346H376" class="ink"/>
    <path d="M330 329L347 344M356 329L373 344M330 349L347 364M356 349L373 364" class="light"/>
    <path d="M312 312H391M312 381H391" class="heavy"/>
  </g>

  <!-- entrance porch -->
  <path d="M205 401V312Q256 284 307 312V401Z" fill="#ecebe5" stroke="#1b1b1b" stroke-width="1.8"/>
  <path d="M199 315Q256 278 313 315" class="heavy"/>
  <path d="M207 310Q256 286 305 310" class="fine"/>
  <path d="M215 310V401M297 310V401" class="heavy"/>
  <path d="M223 313V400M289 313V400" class="fine"/>
  <path d="M207 320H297M207 337H297M207 354H297M207 371H297" class="light"/>

  <!-- door -->
  <rect x="229" y="330" width="54" height="71" fill="#dad9d3" stroke="#191919" stroke-width="1.8"/>
  <path d="M256 330V401" class="fine"/>
  <path d="M235 337H250V359H235ZM262 337H277V359H262Z" fill="#eeeDE7" stroke="#333" stroke-width=".8"/>
  <path d="M235 365H250V393H235ZM262 365H277V393H262Z" fill="#cfcfca" stroke="#333" stroke-width=".8"/>
  <circle cx="249" cy="369" r="1.6" fill="#222"/>
  <circle cx="263" cy="369" r="1.6" fill="#222"/>
  <path d="M224 401H288" class="heavy"/>
  <path d="M219 407H293M212 412H300" class="heavy"/>

  <!-- foundation -->
  <path d="M88 401H424V416H88Z" fill="#dfded8" stroke="#202020" stroke-width="1.4"/>
  <path d="M91 408H421M98 414H414" class="fine"/>
  <path d="M112 402V416M142 402V416M175 402V416M205 402V416M307 402V416M337 402V416M370 402V416M400 402V416" class="light"/>

  <!-- steps -->
  <path d="M220 416H292L307 427H205Z" fill="#e4e3dd" stroke="#222" stroke-width="1.2"/>
  <path d="M210 427H302L315 437H197Z" fill="#e4e3dd" stroke="#222" stroke-width="1.2"/>
  <path d="M197 437H315" class="heavy"/>
  <path d="M202 431H309M216 420H297" class="light"/>

  <!-- shrubs -->
  <g fill="none" stroke="#333" stroke-width="1">
    <path d="M105 420q-10-22-20 0q-10-31-23 0q-11-22-20 0"/>
    <path d="M407 420q10-22 20 0q10-31 23 0q11-22 20 0"/>
    <path d="M111 421q14-27 28 0q12-35 27 0q14-27 27 0"/>
    <path d="M401 421q-14-27-28 0q-12-35-27 0q-14-27-27 0"/>
  </g>
  <g class="light">
    <path d="M64 424L52 449M76 423L72 453M92 423L103 449M128 423L120 450M150 423L157 450M180 423L174 449"/>
    <path d="M448 424L460 449M436 423L440 453M420 423L409 449M384 423L392 450M362 423L355 450M332 423L338 449"/>
  </g>

  <!-- foreground planting and sketch texture -->
  <g class="fine">
    <path d="M35 463q19-8 37 0M95 468q22-8 42 0M366 469q22-9 44 0M432 463q20-7 42 0"/>
    <path d="M42 474l11-13M53 474l-2-16M66 474l12-11M113 478l7-15M129 478l9-13M445 475l-7-14M460 476l2-17M476 474l10-12"/>
  </g>
  <g stroke="#777" stroke-width=".45" opacity=".55">
    <path d="M20 112L82 90M31 121L94 98M420 91L489 113M420 101L478 122"/>
    <path d="M113 177L140 158M373 158L400 177M111 294L138 282M374 282L401 294"/>
  </g>

  <text x="256" y="477" text-anchor="middle" font-size="8" letter-spacing="2">FRONT ELEVATION • TRADITIONAL RESIDENCE</text>
  <text x="256" y="489" text-anchor="middle" font-size="6" letter-spacing="1">ARCHITECTURAL STUDY</text>
  `;

  stage.appendChild(svg);
}