async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#e9e2d2;";

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("xmlns", svgNS);
  svg.innerHTML = `
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#b9d5dc"/>
        <stop offset="58%" stop-color="#e8dfca"/>
        <stop offset="100%" stop-color="#cfae7d"/>
      </linearGradient>
      <linearGradient id="leftStone" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#6c594a"/>
        <stop offset="45%" stop-color="#a48b73"/>
        <stop offset="100%" stop-color="#59473c"/>
      </linearGradient>
      <linearGradient id="rightStone" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#765b4b"/>
        <stop offset="47%" stop-color="#b89579"/>
        <stop offset="100%" stop-color="#6d4f42"/>
      </linearGradient>
      <radialGradient id="face" cx="35%" cy="25%" r="75%">
        <stop offset="0%" stop-color="#fffdf2"/>
        <stop offset="72%" stop-color="#eee7d2"/>
        <stop offset="100%" stop-color="#cfc3a9"/>
      </radialGradient>
      <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f6d681"/>
        <stop offset="50%" stop-color="#ac7d2d"/>
        <stop offset="100%" stop-color="#6d461c"/>
      </linearGradient>
      <filter id="shadow" x="-30%" y="-20%" width="160%" height="150%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="4"/>
        <feOffset dx="3" dy="6" result="off"/>
        <feComponentTransfer><feFuncA type="linear" slope=".28"/></feComponentTransfer>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="paper">
        <feTurbulence type="fractalNoise" baseFrequency=".65" numOctaves="2" seed="12" result="noise"/>
        <feColorMatrix in="noise" type="saturate" values="0"/>
        <feComponentTransfer><feFuncA type="linear" slope=".055"/></feComponentTransfer>
        <feBlend in="SourceGraphic" mode="multiply"/>
      </filter>
    </defs>

    <rect width="512" height="512" fill="url(#sky)"/>
    <circle cx="420" cy="68" r="34" fill="#fff5c9" opacity=".56"/>
    <path d="M0 320 C60 285 110 324 166 304 C240 276 310 316 378 292 C428 275 475 285 512 266 L512 512 L0 512Z" fill="#998b75" opacity=".22"/>
    <path d="M0 405 C68 377 126 390 194 372 C270 350 363 388 512 349 L512 512 L0 512Z" fill="#735f51" opacity=".34"/>
    <rect y="449" width="512" height="63" fill="#625247"/>
    <path d="M0 458 Q80 429 159 458 T324 456 T512 447 L512 512 L0 512Z" fill="#493d36" opacity=".65"/>

    <g filter="url(#shadow)">
      <!-- London tower -->
      <path d="M73 446 L78 236 L91 221 L91 178 L100 166 L104 118 L116 72 L128 118 L132 166 L141 178 L141 221 L154 236 L160 446Z" fill="url(#leftStone)" stroke="#443a35" stroke-width="3"/>
      <path d="M104 118 L116 38 L128 118 Z" fill="#4d494b" stroke="#393437" stroke-width="3"/>
      <path d="M110 88 L116 38 L122 88" fill="#657074" opacity=".7"/>
      <path d="M78 236 L73 253 L160 253 L154 236Z" fill="#4c4038"/>
      <path d="M90 178 L84 190 L148 190 L141 178Z" fill="#51443b"/>
      <rect x="83" y="261" width="67" height="10" rx="2" fill="#d1b16d" opacity=".72"/>
      <rect x="80" y="282" width="73" height="3" fill="#4b4039" opacity=".75"/>
      <rect x="80" y="350" width="73" height="3" fill="#4b4039" opacity=".75"/>
      <path d="M94 293 L94 435 M115 286 L115 441 M136 293 L136 435" stroke="#59493e" stroke-width="3" opacity=".65"/>
      <path d="M83 406 L151 406 M79 426 L155 426" stroke="#c1a080" stroke-width="2" opacity=".43"/>
      <path d="M99 322 Q116 301 133 322 L133 390 L99 390Z" fill="#2f3030" stroke="#dbc085" stroke-width="3"/>
      <path d="M105 384 L105 334 Q116 319 127 334 L127 384" fill="#b7d2d1" opacity=".34"/>
      <rect x="69" y="442" width="95" height="12" fill="#4c4039"/>
      <rect x="64" y="454" width="105" height="9" fill="#3f3734"/>

      <!-- Tokyo tower -->
      <path d="M352 446 L358 231 L369 215 L369 162 L378 148 L382 101 L397 54 L412 101 L416 148 L425 162 L425 215 L436 231 L442 446Z" fill="url(#rightStone)" stroke="#493933" stroke-width="3"/>
      <path d="M382 101 L397 25 L412 101 Z" fill="#863d31" stroke="#58332e" stroke-width="3"/>
      <path d="M388 74 L397 25 L406 74" fill="#c65640" opacity=".78"/>
      <path d="M358 231 L352 249 L442 249 L436 231Z" fill="#5a4037"/>
      <path d="M369 162 L361 175 L433 175 L425 162Z" fill="#603f35"/>
      <path d="M360 260 H434 M358 281 H436 M357 350 H437" stroke="#5c4438" stroke-width="3" opacity=".77"/>
      <path d="M375 286 L375 440 M397 278 L397 442 M419 286 L419 440" stroke="#694b3c" stroke-width="3" opacity=".6"/>
      <path d="M379 323 Q397 301 415 323 L415 391 L379 391Z" fill="#34302e" stroke="#e0be75" stroke-width="3"/>
      <path d="M385 384 L385 334 Q397 318 409 334 L409 384" fill="#dfc3a4" opacity=".28"/>
      <rect x="347" y="442" width="101" height="12" fill="#533c34"/>
      <rect x="342" y="454" width="111" height="9" fill="#403432"/>
    </g>

    <g font-family="Georgia, 'Times New Roman', serif" text-anchor="middle">
      <text x="116" y="487" font-size="18" font-weight="bold" letter-spacing="3" fill="#f4ead4" stroke="#4d4037" stroke-width=".7">LONDON</text>
      <text x="397" y="487" font-size="18" font-weight="bold" letter-spacing="3" fill="#f4ead4" stroke="#4d4037" stroke-width=".7">TOKYO</text>
    </g>

    <g id="clocks"></g>
    <rect width="512" height="512" fill="transparent" filter="url(#paper)"/>
    <rect x="10" y="10" width="492" height="492" fill="none" stroke="#f6edd8" stroke-width="3" opacity=".6"/>
  `;
  stage.appendChild(svg);

  const clocks = svg.querySelector("#clocks");
  function clock(cx, cy, hour, minute) {
    const g = document.createElementNS(svgNS, "g");
    g.setAttribute("filter", "url(#shadow)");
    g.innerHTML = `
      <circle cx="${cx}" cy="${cy}" r="45" fill="#3c3531"/>
      <circle cx="${cx}" cy="${cy}" r="42" fill="url(#gold)" stroke="#f1d78b" stroke-width="1.5"/>
      <circle cx="${cx}" cy="${cy}" r="36.7" fill="url(#face)" stroke="#55473d" stroke-width="1.4"/>
    `;
    for (let i = 1; i <= 12; i++) {
      const a = i * Math.PI / 6;
      const x = cx + Math.sin(a) * 28.5;
      const y = cy - Math.cos(a) * 28.5 + 2.4;
      const t = document.createElementNS(svgNS, "text");
      t.setAttribute("x", x);
      t.setAttribute("y", y);
      t.setAttribute("text-anchor", "middle");
      t.setAttribute("font-family", "Georgia, serif");
      t.setAttribute("font-size", i >= 10 ? "8" : "9");
      t.setAttribute("font-weight", "bold");
      t.setAttribute("fill", "#302c29");
      t.textContent = i;
      g.appendChild(t);
    }
    for (let i = 0; i < 60; i++) {
      const a = i * Math.PI / 30;
      const inner = i % 5 === 0 ? 32 : 34;
      const outer = 35.5;
      const x1 = cx + Math.sin(a) * inner, y1 = cy - Math.cos(a) * inner;
      const x2 = cx + Math.sin(a) * outer, y2 = cy - Math.cos(a) * outer;
      const tick = document.createElementNS(svgNS, "line");
      tick.setAttribute("x1", x1); tick.setAttribute("y1", y1);
      tick.setAttribute("x2", x2); tick.setAttribute("y2", y2);
      tick.setAttribute("stroke", "#574c43");
      tick.setAttribute("stroke-width", i % 5 === 0 ? "1.1" : ".45");
      g.appendChild(tick);
    }
    const hourAngle = ((hour % 12) + minute / 60) * 30;
    const minAngle = minute * 6;
    function hand(angle, len, width, color) {
      const a = angle * Math.PI / 180;
      const x = cx + Math.sin(a) * len;
      const y = cy - Math.cos(a) * len;
      const line = document.createElementNS(svgNS, "line");
      line.setAttribute("x1", cx); line.setAttribute("y1", cy);
      line.setAttribute("x2", x); line.setAttribute("y2", y);
      line.setAttribute("stroke", color);
      line.setAttribute("stroke-width", width);
      line.setAttribute("stroke-linecap", "round");
      g.appendChild(line);
    }
    hand(hourAngle, 18, 4.2, "#242526");
    hand(minAngle, 27, 2.8, "#242526");
    const pin = document.createElementNS(svgNS, "circle");
    pin.setAttribute("cx", cx); pin.setAttribute("cy", cy); pin.setAttribute("r", "3.5");
    pin.setAttribute("fill", "#b87b28"); pin.setAttribute("stroke", "#3b312d"); pin.setAttribute("stroke-width", "1");
    g.appendChild(pin);
    clocks.appendChild(g);
  }

  clock(116, 213, 3, 0);
  clock(397, 197, 12, 0);
}