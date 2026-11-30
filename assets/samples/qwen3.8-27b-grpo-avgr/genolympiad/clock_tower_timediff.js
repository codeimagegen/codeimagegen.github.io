async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#f5ead5";

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("aria-label", "Travel poster with London and Tokyo clock towers");

  svg.innerHTML = `
  <defs>
    <linearGradient id="paper" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff9e9"/>
      <stop offset="1" stop-color="#f2dfc0"/>
    </linearGradient>
    <linearGradient id="londonStone" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#b4c1bd"/>
      <stop offset=".48" stop-color="#829895"/>
      <stop offset="1" stop-color="#526c70"/>
    </linearGradient>
    <linearGradient id="tokyoStone" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#d8a77f"/>
      <stop offset=".5" stop-color="#a96f59"/>
      <stop offset="1" stop-color="#694e58"/>
    </linearGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f5d98c"/>
      <stop offset=".55" stop-color="#c99645"/>
      <stop offset="1" stop-color="#8d602e"/>
    </linearGradient>
    <filter id="shadow" x="-30%" y="-20%" width="160%" height="150%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
      <feOffset dx="2" dy="5"/>
      <feComponentTransfer><feFuncA type="linear" slope=".25"/></feComponentTransfer>
      <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <pattern id="grain" width="9" height="9" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="2" r=".7" fill="#fff" opacity=".14"/>
      <circle cx="6" cy="7" r=".5" fill="#3e2d32" opacity=".08"/>
    </pattern>
  </defs>

  <rect width="512" height="512" fill="url(#paper)"/>
  <rect x="12" y="12" width="488" height="488" rx="5" fill="none" stroke="#4d4245" stroke-width="2"/>
  <path d="M26 34H486 M26 478H486" stroke="#d18d55" stroke-width="2"/>
  <text x="256" y="48" text-anchor="middle" font-family="Georgia,serif" font-size="25" font-weight="bold" letter-spacing="7" fill="#37444c">WORLD CLOCKS</text>
  <text x="256" y="68" text-anchor="middle" font-family="Arial,sans-serif" font-size="8" letter-spacing="3" fill="#8b634d">TWO CITIES · ONE MOMENT</text>
  <line x1="65" y1="79" x2="447" y2="79" stroke="#c79564"/>

  <!-- London tower -->
  <g filter="url(#shadow)">
    <path d="M64 439V174H184V439Z" fill="url(#londonStone)" stroke="#34464c" stroke-width="3"/>
    <path d="M73 174V156H175V174Z" fill="#526b70" stroke="#34464c" stroke-width="3"/>
    <path d="M84 156V140H164V156Z" fill="#a1b1ad" stroke="#34464c" stroke-width="3"/>
    <path d="M91 140V126H157V140Z" fill="#60797b" stroke="#34464c" stroke-width="3"/>
    <path d="M97 126V104H151V126Z" fill="#a9b7b2" stroke="#34464c" stroke-width="3"/>
    <path d="M104 104L124 67L144 104Z" fill="#405d63" stroke="#34464c" stroke-width="3"/>
    <path d="M124 67V47" stroke="#34464c" stroke-width="3"/>
    <circle cx="124" cy="43" r="5" fill="url(#gold)" stroke="#34464c" stroke-width="2"/>
    <path d="M64 439H184" stroke="#263d43" stroke-width="8"/>
    <path d="M83 239V439 M165 239V439" stroke="#425c61" stroke-width="3" opacity=".7"/>
    <path d="M95 182V226 M124 182V226 M153 182V226" stroke="#d3d8ce" stroke-width="2" opacity=".42"/>
    <path d="M73 164H175" stroke="#d1d3c6" stroke-width="2" opacity=".4"/>
    <path d="M65 176H183" stroke="#263d43" stroke-width="5"/>
    <path d="M67 180H181" stroke="#c2c7bd" stroke-width="2"/>
    <rect x="64" y="174" width="120" height="265" fill="url(#grain)" opacity=".45"/>
  </g>

  <!-- Tokyo tower -->
  <g filter="url(#shadow)">
    <path d="M328 439V174H448V439Z" fill="url(#tokyoStone)" stroke="#493d4a" stroke-width="3"/>
    <path d="M337 174V156H439V174Z" fill="#704f58" stroke="#493d4a" stroke-width="3"/>
    <path d="M348 156V140H428V156Z" fill="#b47c68" stroke="#493d4a" stroke-width="3"/>
    <path d="M355 140V126H421V140Z" fill="#76525a" stroke="#493d4a" stroke-width="3"/>
    <path d="M361 126V104H415V126Z" fill="#c18a6e" stroke="#493d4a" stroke-width="3"/>
    <path d="M368 104L388 67L408 104Z" fill="#5e4755" stroke="#493d4a" stroke-width="3"/>
    <path d="M388 67V47" stroke="#493d4a" stroke-width="3"/>
    <circle cx="388" cy="43" r="5" fill="url(#gold)" stroke="#493d4a" stroke-width="2"/>
    <path d="M328 439H448" stroke="#3d323d" stroke-width="8"/>
    <path d="M347 239V439 M429 239V439" stroke="#604452" stroke-width="3" opacity=".72"/>
    <path d="M359 182V226 M388 182V226 M417 182V226" stroke="#e2b38e" stroke-width="2" opacity=".42"/>
    <path d="M337 164H439" stroke="#efb78b" stroke-width="2" opacity=".38"/>
    <path d="M327 176H449" stroke="#3f3441" stroke-width="5"/>
    <path d="M329 180H447" stroke="#d5a17b" stroke-width="2"/>
    <rect x="328" y="174" width="120" height="265" fill="url(#grain)" opacity=".38"/>
  </g>

  <!-- clock frames -->
  <g>
    <circle cx="124" cy="316" r="51" fill="#283c43" stroke="#e4c987" stroke-width="5"/>
    <circle cx="124" cy="316" r="45" fill="#f8f0d8" stroke="#3a5558" stroke-width="2"/>
    <circle cx="388" cy="316" r="51" fill="#3d303b" stroke="#e4c987" stroke-width="5"/>
    <circle cx="388" cy="316" r="45" fill="#fff0da" stroke="#674b52" stroke-width="2"/>
  </g>

  <!-- London clock numerals -->
  <g fill="#293b42" font-family="Georgia,serif" font-size="10" font-weight="bold" text-anchor="middle">
    <text x="124" y="279">12</text><text x="149" y="283">1</text>
    <text x="161" y="300">2</text><text x="165" y="320">3</text>
    <text x="158" y="338">4</text><text x="144" y="350">5</text>
    <text x="124" y="354">6</text><text x="104" y="350">7</text>
    <text x="90" y="338">8</text><text x="87" y="320">9</text>
    <text x="91" y="300">10</text><text x="104" y="283">11</text>
  </g>
  <!-- Tokyo clock numerals -->
  <g fill="#553d43" font-family="Georgia,serif" font-size="10" font-weight="bold" text-anchor="middle">
    <text x="388" y="279">12</text><text x="413" y="283">1</text>
    <text x="425" y="300">2</text><text x="429" y="320">3</text>
    <text x="422" y="338">4</text><text x="408" y="350">5</text>
    <text x="388" y="354">6</text><text x="368" y="350">7</text>
    <text x="354" y="338">8</text><text x="351" y="320">9</text>
    <text x="355" y="300">10</text><text x="368" y="283">11</text>
  </g>

  <!-- London hands: 3:00 -->
  <g stroke-linecap="round">
    <line x1="124" y1="316" x2="124" y2="287" stroke="#273d44" stroke-width="4"/>
    <line x1="124" y1="316" x2="151" y2="316" stroke="#273d44" stroke-width="5"/>
    <circle cx="124" cy="316" r="5" fill="#d4a75c" stroke="#273d44" stroke-width="2"/>
  </g>
  <!-- Tokyo hands: 12:00, nine hours later -->
  <g stroke-linecap="round">
    <line x1="388" y1="316" x2="388" y2="282" stroke="#513844" stroke-width="5"/>
    <line x1="388" y1="316" x2="388" y2="288" stroke="#513844" stroke-width="4"/>
    <circle cx="388" cy="316" r="5" fill="#d4a75c" stroke="#513844" stroke-width="2"/>
  </g>

  <!-- clock highlights and small tower details -->
  <path d="M94 290A39 39 0 0 1 115 274" fill="none" stroke="#fff" stroke-width="3" opacity=".55"/>
  <path d="M358 290A39 39 0 0 1 379 274" fill="none" stroke="#fff" stroke-width="3" opacity=".5"/>
  <path d="M101 380H147 M101 395H147 M365 380H411 M365 395H411" stroke="#f5e7c7" stroke-width="2" opacity=".35"/>
  <path d="M114 417H134 M378 417H398" stroke="#e7d4b3" stroke-width="3" opacity=".45"/>

  <!-- labels -->
  <g>
    <path d="M52 448H196V486H52Z" fill="#fff8e8" stroke="#4d4245" stroke-width="2"/>
    <text x="124" y="470" text-anchor="middle" font-family="Georgia,serif" font-size="19" font-weight="bold" letter-spacing="4" fill="#34494f">LONDON</text>
    <path d="M316 448H460V486H316Z" fill="#fff8e8" stroke="#4d4245" stroke-width="2"/>
    <text x="388" y="470" text-anchor="middle" font-family="Georgia,serif" font-size="19" font-weight="bold" letter-spacing="5" fill="#65434a">TOKYO</text>
  </g>
  <text x="256" y="500" text-anchor="middle" font-family="Arial,sans-serif" font-size="8" letter-spacing="2.5" fill="#765c53">EARTH IN HARMONY</text>
  `;
  stage.appendChild(svg);
}