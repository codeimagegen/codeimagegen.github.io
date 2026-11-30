async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#e7e8e5";

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");

  svg.innerHTML = `
  <defs>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d9dbd8"/>
      <stop offset="1" stop-color="#aeb2b0"/>
    </linearGradient>
    <linearGradient id="door" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#4e9b39"/>
      <stop offset=".42" stop-color="#24792c"/>
      <stop offset="1" stop-color="#123f27"/>
    </linearGradient>
    <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#505557"/>
      <stop offset=".35" stop-color="#111314"/>
      <stop offset=".7" stop-color="#35383a"/>
      <stop offset="1" stop-color="#070808"/>
    </linearGradient>
    <linearGradient id="leather" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#463933"/>
      <stop offset=".5" stop-color="#211b19"/>
      <stop offset="1" stop-color="#0e1010"/>
    </linearGradient>
    <radialGradient id="vignette">
      <stop offset=".68" stop-color="#fff" stop-opacity="0"/>
      <stop offset="1" stop-color="#252928" stop-opacity=".45"/>
    </radialGradient>
    <filter id="grit">
      <feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="8" result="noise"/>
      <feColorMatrix in="noise" type="saturate" values="0"/>
      <feComponentTransfer>
        <feFuncA type="table" tableValues="0 .12"/>
      </feComponentTransfer>
      <feBlend in="SourceGraphic" mode="multiply"/>
    </filter>
    <filter id="soft">
      <feGaussianBlur stdDeviation="3"/>
    </filter>
    <clipPath id="doorClip">
      <path d="M164 47H421L406 454Q405 464 394 465H176Q165 464 165 452Z"/>
    </clipPath>
  </defs>

  <rect width="512" height="512" fill="#edf0ed"/>
  <path d="M0 402L512 371V512H0Z" fill="url(#floor)"/>
  <path d="M0 402L512 371" stroke="#b7bbb9" stroke-width="3"/>
  <path d="M0 408L512 378" stroke="#f8f9f6" stroke-width="2" opacity=".7"/>

  <g opacity=".18" filter="url(#soft)">
    <ellipse cx="240" cy="472" rx="194" ry="18" fill="#252a28"/>
    <ellipse cx="106" cy="457" rx="84" ry="10" fill="#252a28"/>
  </g>

  <!-- dirty white wall -->
  <rect x="0" y="0" width="512" height="400" fill="#f4f5f2"/>
  <g clip-path="url(#doorClip)" fill="#1d5428" stroke="#184722" stroke-width="3">
    <path d="M163 44H421V456H163Z" fill="url(#door)"/>
    <path d="M164 45H421" fill="none" stroke="#6d9f4b" stroke-width="2" opacity=".7"/>
    <path d="M166 453Q255 447 414 454L414 466H166Z" fill="#173e26"/>
    <path d="M184 57Q225 45 274 54T365 48" fill="none" stroke="#87ae57" stroke-width="3" opacity=".4"/>
    <path d="M177 418Q231 425 292 418T394 424" fill="none" stroke="#0b4322" stroke-width="5" opacity=".5"/>
  </g>

  <!-- door frame -->
  <rect x="156" y="36" width="9" height="433" fill="#d9ddd9"/>
  <rect x="414" y="36" width="9" height="433" fill="#c8cdc9"/>
  <rect x="157" y="44" width="260" height="9" fill="#fdfdfb"/>
  <rect x="157" y="452" width="260" height="11" fill="#d1d5d2"/>
  <path d="M158 45H416V51H158Z" fill="#fafafa"/>
  <rect x="196" y="127" width="204" height="43" rx="2" fill="#152d1d" stroke="#0d2116" stroke-width="4"/>
  <rect x="203" y="133" width="190" height="31" fill="#5b8738"/>
  <path d="M204 140H390" stroke="#9dbf68" stroke-width="2" opacity=".6"/>
  <path d="M219 135V163M239 135V163M271 135V163M310 135V163M347 135V163" stroke="#94b35c" stroke-width="2" opacity=".45"/>
  <rect x="374" y="198" width="15" height="84" rx="5" fill="#75837b"/>
  <rect x="377" y="198" width="7" height="84" fill="#b7bcb3"/>
  <path d="M376 219H389" stroke="#434a46" stroke-width="3"/>
  <path d="M376 289H389" stroke="#434a46" stroke-width="3"/>
  <circle cx="382" cy="329" r="5" fill="#9fa69d"/>

  <!-- wall dirt and smudges -->
  <g fill="none" stroke-linecap="round">
    <path d="M33 0Q44 62 26 124T31 238" stroke="#9b9b94" stroke-width="8" opacity=".48"/>
    <path d="M61 0Q72 55 55 101" stroke="#c8c8c0" stroke-width="15" opacity=".38"/>
    <path d="M8 155Q37 145 73 151T112 153" stroke="#898a83" stroke-width="7" opacity=".5"/>
    <path d="M448 0Q428 52 447 104T437 204" stroke="#b5b4ac" stroke-width="10" opacity=".5"/>
    <path d="M473 0Q454 72 480 127T465 215" stroke="#9b9b94" stroke-width="13" opacity=".45"/>
    <path d="M32 274Q63 263 102 272T145 273" stroke="#a2a29b" stroke-width="12" opacity=".48"/>
    <path d="M395 244Q426 234 468 243T512 239" stroke="#b1b1aa" stroke-width="9" opacity=".43"/>
    <path d="M127 0Q143 40 132 86T143 158" stroke="#b1b0aa" stroke-width="5" opacity=".35"/>
  </g>
  <g fill="#999991" opacity=".35">
    <ellipse cx="18" cy="346" rx="20" ry="6" transform="rotate(-12 18 346)"/>
    <ellipse cx="488" cy="329" rx="18" ry="5" transform="rotate(10 488 329)"/>
    <ellipse cx="72" cy="92" rx="28" ry="5" transform="rotate(-8 72 92)"/>
    <ellipse cx="453" cy="185" rx="25" ry="5"/>
  </g>

  <!-- bicycle shadow -->
  <ellipse cx="347" cy="456" rx="135" ry="17" fill="#252b29" opacity=".42" filter="url(#soft)"/>

  <!-- wheels -->
  <g>
    <circle cx="246" cy="368" r="70" fill="#090a0a" stroke="#303436" stroke-width="5"/>
    <circle cx="246" cy="368" r="59" fill="none" stroke="#777c7b" stroke-width="1.2" opacity=".7"/>
    <circle cx="246" cy="368" r="51" fill="none" stroke="#151718" stroke-width="3"/>
    <path d="M246 317V420M195 368H297M207 328L284 408M284 328L207 408" stroke="#595e5e" stroke-width="1.2" opacity=".65"/>
    <circle cx="246" cy="368" r="7" fill="#111313" stroke="#7b807e" stroke-width="2"/>
    <circle cx="416" cy="368" r="70" fill="#080909" stroke="#303436" stroke-width="5"/>
    <circle cx="416" cy="368" r="59" fill="none" stroke="#777c7b" stroke-width="1.2" opacity=".7"/>
    <circle cx="416" cy="368" r="51" fill="none" stroke="#151718" stroke-width="3"/>
    <path d="M416 317V420M365 368H467M377 328L454 408M454 328L377 408" stroke="#595e5e" stroke-width="1.2" opacity=".65"/>
    <circle cx="416" cy="368" r="7" fill="#111313" stroke="#7b807e" stroke-width="2"/>
  </g>

  <!-- frame and fork -->
  <g fill="none" stroke="#101213" stroke-width="9" stroke-linejoin="round" stroke-linecap="round">
    <path d="M246 368L298 303L345 366L246 368Z"/>
    <path d="M298 303L363 367L345 366Z"/>
    <path d="M345 366L399 368"/>
    <path d="M363 367L347 250"/>
    <path d="M347 250L383 250"/>
    <path d="M363 367L397 252"/>
  </g>
  <g fill="none" stroke="url(#metal)" stroke-width="4" stroke-linecap="round">
    <path d="M298 303L363 367"/>
    <path d="M246 368L298 303"/>
    <path d="M363 367L399 368"/>
    <path d="M347 250L345 366"/>
  </g>

  <!-- crank -->
  <circle cx="345" cy="366" r="12" fill="#111313" stroke="#777a78" stroke-width="2"/>
  <circle cx="345" cy="366" r="4" fill="#b5b8b3"/>
  <path d="M345 366L371 382M345 366L329 349" stroke="#777a78" stroke-width="4"/>
  <circle cx="371" cy="382" r="5" fill="#111"/>
  <circle cx="329" cy="349" r="5" fill="#111"/>

  <!-- seat post and leather saddle -->
  <path d="M278 303L267 243" stroke="#111313" stroke-width="7"/>
  <path d="M253 239Q271 229 291 238L287 251Q269 256 254 250Z" fill="url(#leather)" stroke="#090a0a" stroke-width="3"/>
  <path d="M258 243Q273 237 286 241" stroke="#817269" stroke-width="2" opacity=".5"/>
  <path d="M260 249Q271 253 284 249" stroke="#050606" stroke-width="2"/>

  <!-- handlebars -->
  <path d="M383 250L374 222Q370 214 360 215" fill="none" stroke="#0b0d0e" stroke-width="8" stroke-linecap="round"/>
  <path d="M357 215Q347 207 342 213L347 222" fill="none" stroke="#111313" stroke-width="7" stroke-linecap="round"/>
  <path d="M374 222L363 224" stroke="#737775" stroke-width="2"/>
  <path d="M347 217Q352 211 360 214" fill="none" stroke="#9b9d98" stroke-width="2" opacity=".7"/>

  <!-- chains -->
  <path d="M298 303Q278 326 281 367Q284 387 299 403" fill="none" stroke="#777a76" stroke-width="3" opacity=".75"/>
  <path d="M345 366L321 383L304 367L319 351" fill="none" stroke="#b5b7b1" stroke-width="2" stroke-dasharray="2 3" opacity=".8"/>

  <!-- frame highlights -->
  <path d="M258 357Q292 337 322 337" fill="none" stroke="#737875" stroke-width="1.5" opacity=".55"/>
  <path d="M302 312L344 366" stroke="#8a8f8b" stroke-width="1.5" opacity=".45"/>

  <!-- foreground grit -->
  <g fill="#676b67" opacity=".32">
    <circle cx="18" cy="445" r="2"/><circle cx="42" cy="467" r="3"/><circle cx="467" cy="438" r="2"/>
    <circle cx="493" cy="462" r="4"/><circle cx="105" cy="434" r="2"/><circle cx="407" cy="451" r="3"/>
    <circle cx="143" cy="476" r="2"/><circle cx="383" cy="477" r="2"/>
  </g>

  <rect width="512" height="512" fill="url(#vignette)" pointer-events="none"/>
  <rect width="512" height="512" fill="transparent" filter="url(#grit)" opacity=".22"/>
  `;

  stage.appendChild(svg);
}