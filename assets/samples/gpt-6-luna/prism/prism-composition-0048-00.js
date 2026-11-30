async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Black swallowtail butterfly perched on a yellow flower");
  svg.style.display = "block";
  svg.style.width = "100%";
  svg.style.height = "100%";
  stage.appendChild(svg);

  const forewing = `
    <path d="M -8,-12
      C -31,-37 -78,-87 -133,-121
      C -148,-130 -162,-125 -158,-107
      C -150,-75 -129,-32 -103,8
      C -87,34 -65,44 -42,34
      C -27,27 -15,14 -8,-12 Z"
      fill="url(#wingBlack)" stroke="#17181b" stroke-width="2"/>
    <path d="M -16,-10
      C -46,-42 -91,-87 -137,-113
      C -144,-117 -149,-116 -146,-106
      C -132,-69 -112,-30 -91,1
      C -72,25 -55,31 -37,23 Z"
      fill="url(#wingSheen)" opacity=".9"/>
    <g fill="#f4f0da" stroke="#d7d4c8" stroke-width=".8">
      <ellipse cx="-139" cy="-109" rx="5.1" ry="3.1" transform="rotate(37 -139 -109)"/>
      <ellipse cx="-127" cy="-96" rx="5.5" ry="3.2" transform="rotate(41 -127 -96)"/>
      <ellipse cx="-115" cy="-82" rx="5.4" ry="3.1" transform="rotate(45 -115 -82)"/>
      <ellipse cx="-103" cy="-67" rx="5.3" ry="3" transform="rotate(48 -103 -67)"/>
      <ellipse cx="-91" cy="-51" rx="5.1" ry="2.8" transform="rotate(52 -91 -51)"/>
      <ellipse cx="-79" cy="-34" rx="4.9" ry="2.7" transform="rotate(56 -79 -34)"/>
      <ellipse cx="-68" cy="-17" rx="4.5" ry="2.6" transform="rotate(58 -68 -17)"/>
      <ellipse cx="-58" cy="0" rx="4" ry="2.3" transform="rotate(62 -58 0)"/>
    </g>
    <g fill="none" stroke="#aeb3b5" stroke-width="1" opacity=".55">
      <path d="M -16,-8 C -61,-41 -100,-83 -145,-112"/>
      <path d="M -19,-5 C -62,-24 -107,-54 -151,-82"/>
      <path d="M -21,0 C -58,-7 -104,-24 -142,-48"/>
      <path d="M -27,8 C -57,11 -91,5 -126,-12"/>
      <path d="M -38,22 C -59,22 -81,13 -106,-3"/>
    </g>
  `;

  const hindwing = `
    <path d="M -8,2
      C -32,7 -61,19 -82,36
      C -101,51 -111,69 -103,83
      C -96,96 -78,99 -61,91
      L -47,83 L -48,121 L -31,91
      C -22,96 -14,88 -11,74
      C -5,53 -4,27 -8,2 Z"
      fill="url(#wingBlack)" stroke="#17181b" stroke-width="2"/>
    <path d="M -15,13
      C -40,19 -68,34 -86,49
      C -94,57 -99,69 -93,76
      C -83,87 -66,79 -52,70
      C -40,62 -28,56 -14,53 Z"
      fill="url(#wingBlue)" opacity=".96"/>
    <path d="M -16,15 C -39,23 -65,37 -84,53"
      fill="none" stroke="#6ea9c2" stroke-width="2" opacity=".7"/>
    <g fill="#f4f0da" stroke="#d5d1c6" stroke-width=".8">
      <circle cx="-95" cy="72" r="4.2"/>
      <circle cx="-80" cy="84" r="4"/>
      <circle cx="-63" cy="82" r="3.7"/>
      <circle cx="-46" cy="73" r="3.4"/>
      <circle cx="-30" cy="62" r="3"/>
    </g>
    <g fill="#e4c85d" opacity=".96">
      <circle cx="-87" cy="48" r="3.4"/>
      <circle cx="-72" cy="39" r="3.2"/>
      <circle cx="-57" cy="31" r="3"/>
      <circle cx="-41" cy="24" r="2.8"/>
    </g>
    <g fill="none" stroke="#b8c3c5" stroke-width=".9" opacity=".58">
      <path d="M -12,8 C -41,31 -70,54 -98,77"/>
      <path d="M -12,16 C -37,40 -59,67 -75,91"/>
      <path d="M -14,25 C -31,47 -44,70 -48,112"/>
    </g>
  `;

  const side = `<g>${hindwing}${forewing}</g>`;

  const petals = Array.from({ length: 13 }, (_, i) => {
    const angle = (i * 360) / 13;
    const shade = i % 3 === 0 ? "#ffd52f" : i % 3 === 1 ? "#ffdf39" : "#ffca20";
    return `<path d="M 0,8 C -17,-7 -28,-49 -6,-107 C 13,-77 21,-34 0,8 Z"
      transform="rotate(${angle})" fill="${shade}" stroke="#e5a91b" stroke-width="1.2"/>`;
  }).join("");

  const innerPetals = Array.from({ length: 10 }, (_, i) => {
    const angle = i * 36 + 8;
    return `<path d="M 0,5 C -12,-8 -18,-38 -3,-72 C 12,-46 15,-19 0,5 Z"
      transform="rotate(${angle})" fill="${i % 2 ? "#ffe34a" : "#ffd12a"}" opacity=".95"/>`;
  }).join("");

  svg.innerHTML = `
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#73947b"/>
      <stop offset=".48" stop-color="#a4b78a"/>
      <stop offset="1" stop-color="#47694f"/>
    </linearGradient>
    <radialGradient id="light" cx=".48" cy=".36" r=".8">
      <stop offset="0" stop-color="#d4d6a2" stop-opacity=".78"/>
      <stop offset="1" stop-color="#61795b" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="stem" x1="0" y1="0" x2="1" y2="0">
      <stop stop-color="#335b37"/><stop offset=".48" stop-color="#76a04d"/><stop offset="1" stop-color="#31543b"/>
    </linearGradient>
    <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#91aa50"/><stop offset=".5" stop-color="#537d3e"/><stop offset="1" stop-color="#284b38"/>
    </linearGradient>
    <linearGradient id="petalShade" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#ffe957"/><stop offset=".68" stop-color="#ffcd28"/><stop offset="1" stop-color="#e79c18"/>
    </linearGradient>
    <radialGradient id="flowerCenter">
      <stop stop-color="#a85d13"/><stop offset=".42" stop-color="#d98916"/><stop offset=".75" stop-color="#f5b92b"/><stop offset="1" stop-color="#c87714"/>
    </radialGradient>
    <linearGradient id="wingBlack" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#11141b"/><stop offset=".48" stop-color="#252a32"/><stop offset="1" stop-color="#080b10"/>
    </linearGradient>
    <linearGradient id="wingSheen" x1="0" y1="0" x2=".9" y2="1">
      <stop stop-color="#4c5660" stop-opacity=".72"/><stop offset=".55" stop-color="#18232d" stop-opacity=".16"/><stop offset="1" stop-color="#101820" stop-opacity=".05"/>
    </linearGradient>
    <linearGradient id="wingBlue" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#386c91"/><stop offset=".5" stop-color="#3c91b4"/><stop offset="1" stop-color="#183d60"/>
    </linearGradient>
    <radialGradient id="abdomen" cx=".28" cy=".25">
      <stop stop-color="#55545a"/><stop offset=".48" stop-color="#202127"/><stop offset="1" stop-color="#090b10"/>
    </radialGradient>
    <filter id="softBlur"><feGaussianBlur stdDeviation="13"/></filter>
    <filter id="shadow" x="-.3" y="-.3" width="1.6" height="1.7">
      <feGaussianBlur in="SourceAlpha" stdDeviation="4" result="blur"/>
      <feOffset dy="4" result="offset"/>
      <feComponentTransfer><feFuncA type="linear" slope=".32"/></feComponentTransfer>
      <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency=".65" numOctaves="2" seed="7"/>
      <feColorMatrix values="1 0 0 0 0
        0 1 0 0 0
        0 0 1 0 0
        0 0 0 .055 0"/>
    </filter>
  </defs>

  <rect width="512" height="512" fill="url(#sky)"/>
  <rect width="512" height="512" fill="url(#light)"/>
  <g filter="url(#softBlur)" opacity=".9">
    <circle cx="50" cy="81" r="55" fill="#446c4a"/>
    <circle cx="152" cy="26" r="42" fill="#d2d29a"/>
    <circle cx="418" cy="79" r="68" fill="#527650"/>
    <circle cx="465" cy="218" r="54" fill="#9aaa6d"/>
    <circle cx="73" cy="280" r="64" fill="#4c754b"/>
    <circle cx="383" cy="365" r="71" fill="#416b45"/>
    <circle cx="188" cy="462" r="73" fill="#527442"/>
    <circle cx="336" cy="77" r="31" fill="#e0cf83"/>
    <circle cx="41" cy="405" r="29" fill="#d7c45f"/>
    <circle cx="471" cy="429" r="34" fill="#d9c84d"/>
    <circle cx="296" cy="20" r="30" fill="#e7d998"/>
  </g>
  <g opacity=".65">
    <circle cx="83" cy="115" r="3" fill="#e9e4b9"/>
    <circle cx="438" cy="137" r="4" fill="#e8e1a6"/>
    <circle cx="42" cy="351" r="3" fill="#f1dfa0"/>
    <circle cx="462" cy="315" r="3" fill="#e6db9a"/>
  </g>
  <rect width="512" height="512" fill="#fff" filter="url(#grain)" opacity=".2"/>

  <g opacity=".96">
    <path d="M 253,512 C 262,444 252,406 264,360 C 271,330 266,303 259,283"
      fill="none" stroke="url(#stem)" stroke-width="8"/>
    <path d="M 257,442 C 218,433 191,404 179,376 C 215,377 246,394 260,420 C 267,393 292,371 327,366 C 317,402 294,428 262,441"
      fill="url(#leaf)" stroke="#365b38" stroke-width="2"/>
    <path d="M 256,439 C 229,418 207,397 184,381 M 261,435 C 282,410 302,389 322,370"
      fill="none" stroke="#b1bc68" stroke-width="1.5" opacity=".6"/>
    <path d="M 255,481 C 225,474 208,456 201,438 C 228,440 248,453 258,469"
      fill="url(#leaf)" stroke="#365b38" stroke-width="2"/>
  </g>

  <g transform="translate(258 355)" filter="url(#shadow)">
    <g>${petals}</g>
    <g>${innerPetals}</g>
    <circle r="34" fill="url(#flowerCenter)" stroke="#b96b16" stroke-width="2"/>
    <circle r="27" fill="none" stroke="#ffda62" stroke-width="1.4" opacity=".7"/>
    ${Array.from({ length: 42 }, (_, i) => {
      const a = i * 2.399;
      const r = 6 + (i % 6) * 3.2;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1.1 + (i % 3) * .35).toFixed(1)}" fill="${i % 2 ? "#f7d35b" : "#8c4d15"}" opacity=".85"/>`;
    }).join("")}
  </g>

  <g transform="translate(256 235) rotate(-3)" filter="url(#shadow)">
    <g>${side}</g>
    <g transform="scale(-1 1)">${side}</g>

    <g fill="none" stroke="#17171b" stroke-width="2.1" stroke-linecap="round">
      <path d="M -4,-10 C -18,-42 -31,-59 -47,-70"/>
      <path d="M 4,-10 C 18,-42 31,-59 47,-70"/>
      <path d="M -47,-70 C -54,-77 -59,-75 -61,-69"/>
      <path d="M 47,-70 C 54,-77 59,-75 61,-69"/>
      <path d="M -7,13 C -21,32 -25,51 -31,68"/>
      <path d="M 7,13 C 21,32 25,51 31,68"/>
      <path d="M -5,23 C -10,42 -12,53 -13,66"/>
      <path d="M 5,23 C 10,42 12,53 13,66"/>
    </g>

    <path d="M -7,-16 C -12,-3 -11,16 -8,32 C -6,48 -5,66 0,77
      C 5,66 6,48 8,32 C 11,16 12,-3 7,-16 Z"
      fill="url(#abdomen)" stroke="#080a0e" stroke-width="1.5"/>
    <g stroke="#777980" stroke-width="1" opacity=".48">
      <path d="M -8,9 Q 0,13 8,9"/>
      <path d="M -7,22 Q 0,26 7,22"/>
      <path d="M -6,35 Q 0,39 6,35"/>
      <path d="M -5,48 Q 0,52 5,48"/>
      <path d="M -4,61 Q 0,64 4,61"/>
    </g>
    <ellipse cx="0" cy="-6" rx="7.5" ry="11" fill="#17191f"/>
    <circle cx="-2.5" cy="-10" r="1.8" fill="#8b8f96" opacity=".55"/>
  </g>

  <rect width="512" height="512" fill="none" stroke="#203c2e" stroke-width="2" opacity=".32"/>
  `;
}