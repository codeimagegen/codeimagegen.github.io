async function render(stage) {
  stage.innerHTML = "";
  Object.assign(stage.style, {
    position: "relative",
    width: "512px",
    height: "512px",
    overflow: "hidden",
    background: "#f4f4f1"
  });

  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Red discs in a grey tray and green magnets on a white magnetic board");
  stage.appendChild(svg);

  svg.innerHTML = `
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fbfbf9"/>
        <stop offset="1" stop-color="#f0f0ee"/>
      </linearGradient>
      <linearGradient id="bench" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#d7d8d5"/>
        <stop offset=".5" stop-color="#c9cac7"/>
        <stop offset="1" stop-color="#c0c1bd"/>
      </linearGradient>
      <linearGradient id="tray" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#b9bcb9"/>
        <stop offset=".45" stop-color="#a5a8a4"/>
        <stop offset="1" stop-color="#939692"/>
      </linearGradient>
      <radialGradient id="redDisc" cx=".36" cy=".28" r=".76">
        <stop offset="0" stop-color="#d9463d"/>
        <stop offset=".55" stop-color="#bd2927"/>
        <stop offset="1" stop-color="#961c20"/>
      </radialGradient>
      <radialGradient id="greenDisc" cx=".35" cy=".25" r=".8">
        <stop offset="0" stop-color="#78a84d"/>
        <stop offset=".55" stop-color="#5d943e"/>
        <stop offset="1" stop-color="#416f31"/>
      </radialGradient>
      <filter id="softShadow" x="-30%" y="-30%" width="160%" height="180%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="3.4" result="blur"/>
        <feOffset dy="2.6" result="offset"/>
        <feColorMatrix in="offset" type="matrix"
          values="0 0 0 0 0
                  0 0 0 0 0
                  0 0 0 0 0
                  0 0 0 .28 0"/>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="tinyShadow" x="-40%" y="-40%" width="180%" height="190%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="1.25" result="blur"/>
        <feOffset dy="1.4"/>
        <feColorMatrix type="matrix"
          values="0 0 0 0 0
                  0 0 0 0 0
                  0 0 0 0 0
                  0 0 0 .3 0"/>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <pattern id="wallgrain" width="80" height="80" patternUnits="userSpaceOnUse">
        <circle cx="8" cy="13" r=".45" fill="#d4d4d1" opacity=".28"/>
        <circle cx="55" cy="32" r=".35" fill="#d4d4d1" opacity=".18"/>
        <circle cx="26" cy="66" r=".5" fill="#d4d4d1" opacity=".22"/>
        <circle cx="72" cy="72" r=".4" fill="#d4d4d1" opacity=".2"/>
      </pattern>
      <pattern id="benchgrain" width="110" height="30" patternUnits="userSpaceOnUse">
        <path d="M-10 14 C25 11 62 17 116 13" fill="none"
          stroke="#fff" stroke-opacity=".12" stroke-width=".8"/>
        <path d="M-15 24 C32 21 67 26 125 22" fill="none"
          stroke="#878985" stroke-opacity=".08" stroke-width=".7"/>
      </pattern>
    </defs>

    <rect width="512" height="512" fill="url(#wall)"/>
    <rect width="512" height="253" fill="url(#wallgrain)" opacity=".55"/>

    <!-- white magnetic board -->
    <rect x="48" y="31" width="416" height="126" rx="2" fill="#ddd" opacity=".18"/>
    <rect x="44" y="27" width="416" height="126" rx="1.5" fill="#f8f8f6" stroke="#dadad5"/>
    <rect x="48" y="31" width="408" height="118" rx="1" fill="url(#wallgrain)" opacity=".5"/>
    <path d="M47 28H455L455 151H47Z" fill="none" stroke="#fff" stroke-width="2" opacity=".75"/>

    <!-- exactly 48 green magnets on the board -->
    <g id="boardMagnets" filter="url(#tinyShadow)"></g>

    <!-- bench seam and worktop -->
    <path d="M0 256H512" stroke="#aaa" stroke-width="2" opacity=".55"/>
    <rect y="256" width="512" height="256" fill="url(#bench)"/>
    <rect y="256" width="512" height="256" fill="url(#benchgrain)" opacity=".8"/>
    <rect x="0" y="256" width="512" height="256" fill="#e4e4e1" opacity=".17"/>

    <!-- shallow tray -->
    <g filter="url(#softShadow)">
      <rect x="67" y="263" width="380" height="191" rx="25" fill="#777a77" opacity=".35"/>
      <rect x="60" y="253" width="380" height="191" rx="25" fill="url(#tray)" stroke="#7b7d79"/>
      <rect x="67" y="260" width="366" height="174" rx="21" fill="#a8abA7" stroke="#8d908c"/>
      <path d="M84 269 Q69 269 69 285V420Q69 440 84 440H433Q448 440 448 420V285Q448 269 433 269Z"
            fill="none" stroke="#797c78" stroke-opacity=".55" stroke-width="2"/>
      <path d="M78 276Q390 247 437 276" fill="none" stroke="#d7d9d4" stroke-width="2" opacity=".5"/>
    </g>

    <!-- exactly 12 red discs -->
    <g id="discs" filter="url(#softShadow)"></g>
  `;

  const boardMagnets = svg.querySelector("#boardMagnets");
  const discs = svg.querySelector("#discs");

  let seed = 123847;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const discData = [
    [126, 322, -15], [218, 304, 12], [313, 327, 18],
    [389, 348, -20], [169, 379, 19], [267, 355, -14],
    [359, 394, 11], [139, 430, -10], [239, 423, 15],
    [319, 451, -17], [282, 312, 17], [346, 317, -12]
  ];

  for (const [x, y, r] of discData) {
    const g = document.createElementNS(NS, "g");
    g.setAttribute("transform", `translate(${x} ${y}) rotate(${r})`);
    const c = document.createElementNS(NS, "circle");
    c.setAttribute("r", "23");
    c.setAttribute("fill", "url(#redDisc)");
    g.appendChild(c);
    discs.appendChild(g);
  }

  function placeBoardMagnet(x, y, rotation) {
    const g = document.createElementNS(NS, "g");
    g.setAttribute("transform", `translate(${x} ${y}) rotate(${rotation})`);
    const c = document.createElementNS(NS, "circle");
    c.setAttribute("r", "8");
    c.setAttribute("fill", "url(#greenDisc)");
    g.appendChild(c);
    boardMagnets.appendChild(g);
  }

  const magnetPositions = [
    [83, 56, -8], [158, 46, 14], [236, 59, -16], [309, 42, 11], [383, 59, -13],
    [88, 105, 12], [166, 94, -12], [244, 109, 8], [322, 92, -14], [398, 111, 10],
    [103, 150, -14], [182, 142, 11], [260, 157, -9], [339, 140, 15], [417, 154, -12],
    [83, 196, 10], [157, 186, -13], [236, 199, 13], [312, 184, -11], [387, 200, 10]
  ];
  for (const [x, y, r] of magnetPositions) placeBoardMagnet(x, y, r);
}