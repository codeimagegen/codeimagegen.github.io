async function render(stage) {
  stage.replaceChildren();
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#eee9d8";

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Vintage Ford Flathead V8 exploded assembly diagram");
  stage.appendChild(svg);

  let grid = "";
  for (let x = 16; x <= 496; x += 8) {
    const major = x % 40 === 16;
    grid += `<path d="M${x} 14V498" stroke="${major ? "#8f8b74" : "#aaa58e"}" stroke-width="${major ? ".42" : ".28"}" opacity="${major ? ".24" : ".17"}"/>`;
  }
  for (let y = 16; y <= 496; y += 8) {
    const major = y % 40 === 16;
    grid += `<path d="M14 ${y}H498" stroke="${major ? "#8f8b74" : "#aaa58e"}" stroke-width="${major ? ".42" : ".28"}" opacity="${major ? ".24" : ".17"}"/>`;
  }

  let speckles = "";
  for (let i = 0; i < 115; i++) {
    const x = 15 + ((i * 83 + 29) % 480);
    const y = 15 + ((i * 137 + 41) % 480);
    const r = (.12 + (i % 5) * .065).toFixed(2);
    speckles += `<circle cx="${x}" cy="${y}" r="${r}" fill="#746a4d" opacity="${i % 3 === 0 ? ".12" : ".07"}"/>`;
  }

  const bore = (x, y, angle = 0, scale = 1) => `
    <g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})" class="ink">
      <ellipse rx="9.2" ry="4.25" fill="#e7e2d2"/>
      <ellipse rx="6.65" ry="2.75" class="fine"/>
      <path d="M-8.2-1.7Q0-5.1 8.2-1.7M-8.2 1.7Q0 5.1 8.2 1.7" class="hair"/>
    </g>`;

  const headBolt = (x, y) => `
    <g transform="translate(${x} ${y})" class="fine">
      <circle r="1.65" fill="#f2eedf"/>
      <path d="M-1.1 0H1.1M0-1.1V1.1" class="hair"/>
    </g>`;

  let headDetails = "";
  const leftHead = [
    [91, 88, -17], [113, 81.5, -17], [135, 75, -17], [157, 69.5, -17]
  ];
  const rightHead = [
    [223, 69.5, 17], [245, 75, 17], [267, 81.5, 17], [289, 88, 17]
  ];
  for (const [x, y, a] of [...leftHead, ...rightHead]) {
    headDetails += `
      <g transform="translate(${x} ${y}) rotate(${a})" class="fine">
        <ellipse rx="7.2" ry="2.75" fill="none"/>
        <path d="M-5.8 0Q0-2.1 5.8 0" class="hair"/>
      </g>
      <g transform="translate(${x + (a < 0 ? 7 : -7)} ${y + 6})" class="fine">
        <circle r="1.65" fill="#f3efe1"/>
        <circle r=".55" fill="#34352c" stroke="none"/>
      </g>`;
  }
  [
    [78,92],[89,98],[104,91],[126,84],[148,77],[169,79],[158,65],[176,75],
    [302,92],[291,98],[276,91],[254,84],[232,77],[211,79],[222,65],[204,75]
  ].forEach(p => headDetails += headBolt(p[0], p[1]));

  let valveGear = "";
  const pistonPositions = [];
  for (let i = 0; i < 4; i++) {
    pistonPositions.push({ x: 91 + i * 25, y: 145 - i * 4.1, a: -13, side: -1 });
    pistonPositions.push({ x: 289 - i * 25, y: 145 - i * 4.1, a: 13, side: 1 });
  }
  pistonPositions.forEach((p, i) => {
    const vx = p.x + (p.side < 0 ? 4 : -4);
    const vy = p.y - 25;
    valveGear += `
      <g transform="translate(${vx} ${vy}) rotate(${p.a})" class="fine">
        <path d="M0-10V8M-3-10H3M-2 8H2"/>
        <path d="M-3-7L3-5-3-3 3-1-3 1 3 3-3 5" fill="none" stroke-width=".55"/>
        <path d="M-4-7H4M-4 5H4"/>
      </g>`;
    const rodEndX = p.x + (p.side < 0 ? 5 : -5);
    const rodEndY = p.y + 34;
    valveGear += `
      <g class="ink">
        <path d="M${p.x} ${p.y + 9}L${rodEndX} ${rodEndY - 5}" class="fine"/>
        <path d="M${p.x - 2.1} ${p.y + 10}L${rodEndX - 2.8} ${rodEndY - 5}M${p.x + 2.1} ${p.y + 10}L${rodEndX + 2.8} ${rodEndY - 5}" class="hair"/>
        <ellipse cx="${rodEndX}" cy="${rodEndY}" rx="4.6" ry="3.1" fill="#f2eedf" transform="rotate(${p.a} ${rodEndX} ${rodEndY})"/>
        <ellipse cx="${rodEndX}" cy="${rodEndY}" rx="2.1" ry="1.35" class="hair"/>
      </g>
      <use href="#piston" transform="translate(${p.x} ${p.y}) rotate(${p.a}) scale(.86)"/>`;
  });

  let deckBores = "";
  [
    [103,192,-22],[122,184,-22],[141,176,-22],[160,169,-22],
    [220,169,22],[239,176,22],[258,184,22],[277,192,22]
  ].forEach(p => deckBores += bore(p[0],p[1],p[2],.9));

  let deckFasteners = "";
  [
    [91,193],[111,201],[129,192],[149,184],[170,181],[151,164],
    [289,193],[269,201],[251,192],[231,184],[210,181],[229,164]
  ].forEach(p => deckFasteners += headBolt(p[0],p[1]));

  let blockDetails = "";
  [
    [112,224,9,5],[132,233,10,5.5],[153,240,9,5],
    [268,224,9,5],[248,233,10,5.5],[227,240,9,5]
  ].forEach(p => {
    blockDetails += `<g transform="translate(${p[0]} ${p[1]})" class="fine"><ellipse rx="${p[2]}" ry="${p[3]}"/><ellipse rx="${p[2]-2}" ry="${p[3]-1.3}" class="hair"/></g>`;
  });
  for (let i = 0; i < 7; i++) {
    blockDetails += `<path d="M${128 + i*18} ${255 + (i%2)*2}l7 4-2 5-8-4Z" class="hair" fill="url(#hatch)"/>`;
  }

  let crank = "";
  [116, 148, 182, 216, 250].forEach((x, i) => {
    const off = i % 2 ? 7 : -7;
    crank += `
      <g class="ink">
        <path d="M${x-8} 294l-6-8 3-8 8-1 5 8 8 2 4 8-5 8-9-1-5-7-8 1-5-6Z" fill="#f1edde"/>
        <path d="M${x-4} ${294+off}h17" stroke-width="3.1"/>
        <ellipse cx="${x-4}" cy="${294+off}" rx="3.1" ry="3.8" fill="#eee9d9"/>
        <ellipse cx="${x+13}" cy="${294+off}" rx="3.1" ry="3.8" fill="#eee9d9"/>
        <rect x="${x+17}" y="290.7" width="10" height="6.6" rx="1" fill="#eee9d9"/>
        <path d="M${x+19} 291v6M${x+24} 291v6" class="hair"/>
      </g>`;
  });

  let camLobes = "";
  for (let i = 0; i < 8; i++) {
    const x = 126 + i * 18;
    camLobes += `<g transform="translate(${x} 272) rotate(${i%2 ? 24 : -18})" class="fine"><path d="M-3-2Q-5-7 0-8Q5-7 3-2L2 3H-2Z" fill="#f0ebdc"/><circle r="1.25"/></g>`;
  }

  let gearTeeth = "";
  for (const [cx,cy,r,n] of [[72,263,12,28],[91,272,7,20],[307,294,20.5,52]]) {
    for (let i=0;i<n;i++) {
      const a = i * Math.PI * 2 / n;
      const x1 = cx + Math.cos(a)*(r-.7), y1 = cy + Math.sin(a)*(r-.7);
      const x2 = cx + Math.cos(a)*(r+1.3), y2 = cy + Math.sin(a)*(r+1.3);
      gearTeeth += `<path d="M${x1.toFixed(2)} ${y1.toFixed(2)}L${x2.toFixed(2)} ${y2.toFixed(2)}" class="hair"/>`;
    }
  }

  const callout = (n, cx, cy, points) => `
    <g class="leader">
      <polyline points="${points}" fill="none" stroke="#303128" stroke-width=".5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="${cx}" cy="${cy}" r="5.6" fill="#f2eedf" stroke="#303128" stroke-width=".65"/>
      <text x="${cx}" y="${cy+1.9}" text-anchor="middle" font-size="${n > 9 ? "4.8" : "5.6"}" font-weight="700" fill="#272820" stroke="none" font-family="Arial,sans-serif">${n}</text>
    </g>`;

  const legend = [
    "Cylinder Head", "Piston Assembly", "Crankshaft", "Cylinder Block",
    "Valve & Spring Set", "Connecting Rod", "Camshaft", "Oil Pan",
    "Timing Gear Set", "Head Gasket", "Main Bearing Set", "Flywheel"
  ];
  let legendRows = "";
  legend.forEach((name, i) => {
    const y = 88 + i * 15.4;
    if (i % 2 === 1) legendRows += `<rect x="361.5" y="${y-9.4}" width="137" height="15.4" fill="#d9d3bd" opacity=".16"/>`;
    legendRows += `
      <path d="M362 ${y+5.1}H498" stroke="#777463" stroke-width=".3" opacity=".42"/>
      <text x="367" y="${y}" class="legendNum">${i+1}.</text>
      <text x="381" y="${y}" class="legendText">${name.replace("&","&amp;")}</text>`;
  });

  const torqueRows = [
    ["Head Bolts", "65-70 ft-lbs"],
    ["Main Bearing Caps", "90-95 ft-lbs"],
    ["Connecting Rod Nuts", "45-50 ft-lbs"],
    ["Flywheel Bolts", "75-80 ft-lbs"],
    ["Manifold Nuts", "25-30 ft-lbs"],
    ["Oil Pan Bolts", "12-15 ft-lbs"]
  ];
  let torqueTable = "";
  torqueRows.forEach((r,i) => {
    const y = 416 + i*10.1;
    if (i%2===0) torqueTable += `<rect x="23" y="${y-7.7}" width="324" height="10.1" fill="#d7d0b8" opacity=".15"/>`;
    torqueTable += `
      <path d="M23 ${y+2.5}H347" stroke="#777362" stroke-width=".3" opacity=".5"/>
      <text x="29" y="${y}" class="tableText">${r[0]}</text>
      <text x="338" y="${y}" class="tableText" text-anchor="end">${r[1]}</text>`;
  });

  svg.innerHTML = `
    <defs>
      <linearGradient id="paper" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f5f1e4"/>
        <stop offset=".48" stop-color="#f0ecdc"/>
        <stop offset="1" stop-color="#e9e2cc"/>
      </linearGradient>
      <radialGradient id="edgeAge" cx=".48" cy=".43" r=".72">
        <stop offset=".58" stop-color="#aa9157" stop-opacity="0"/>
        <stop offset=".86" stop-color="#a4874e" stop-opacity=".055"/>
        <stop offset="1" stop-color="#826a39" stop-opacity=".16"/>
      </radialGradient>
      <radialGradient id="stain">
        <stop offset="0" stop-color="#aa8242" stop-opacity=".11"/>
        <stop offset=".55" stop-color="#b79b64" stop-opacity=".045"/>
        <stop offset="1" stop-color="#b79b64" stop-opacity="0"/>
      </radialGradient>
      <filter id="grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="3" seed="19" result="n"/>
        <feColorMatrix in="n" values="0 0 0 0 .37  0 0 0 0 .32  0 0 0 0 .20  0 0 0 .12 0"/>
      </filter>
      <pattern id="hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
        <path d="M0 0V4" stroke="#3d3e34" stroke-width=".45" opacity=".65"/>
      </pattern>
      <pattern id="crossHatch" width="5" height="5" patternUnits="userSpaceOnUse">
        <path d="M0 0L5 5M5 0L0 5" stroke="#4a493d" stroke-width=".35" opacity=".45"/>
      </pattern>
      <g id="piston" class="ink">
        <ellipse cy="-7" rx="9" ry="3.25" fill="#f4f0e2"/>
        <path d="M-9-7V5.5Q-8 10-5 11L-3 7H3L5 11Q8 10 9 5.5V-7" fill="#f0ecdd"/>
        <ellipse cy="-7" rx="6.8" ry="1.9" class="hair"/>
        <path d="M-8.8-3.8H8.8M-8.8-1.4H8.8M-8.5 1H8.5" class="fine"/>
        <path d="M-5 3.5Q0 1.8 5 3.5V7.2Q0 9-5 7.2Z" class="fine"/>
        <circle cy="5.2" r="1.7" class="hair"/>
        <path d="M-7 8.5L-5 5M7 8.5L5 5" class="hair"/>
      </g>
      <style>
        .ink{stroke:#292b24;stroke-width:.72;stroke-linecap:round;stroke-linejoin:round;fill:none}
        .heavy{stroke:#25271f;stroke-width:1.05;stroke-linecap:round;stroke-linejoin:round;fill:none}
        .fine{stroke:#303228;stroke-width:.52;stroke-linecap:round;stroke-linejoin:round;fill:none}
        .hair{stroke:#3b3c32;stroke-width:.34;stroke-linecap:round;stroke-linejoin:round;fill:none}
        .projection{stroke:#55564a;stroke-width:.4;stroke-dasharray:3 2.4;fill:none;opacity:.68}
        .centerline{stroke:#4c4e42;stroke-width:.38;stroke-dasharray:8 2 1.2 2;fill:none;opacity:.72}
        .type{font-family:"Arial Narrow","Helvetica Neue",Arial,sans-serif;fill:#26281f}
        .legendText{font-family:"Arial Narrow",Arial,sans-serif;font-size:6.7px;fill:#292b23}
        .legendNum{font-family:Arial,sans-serif;font-size:6.4px;font-weight:700;fill:#292b23}
        .tableText{font-family:"Arial Narrow",Arial,sans-serif;font-size:6.25px;fill:#2b2c24}
      </style>
    </defs>

    <rect width="512" height="512" fill="url(#paper)"/>
    <ellipse cx="39" cy="236" rx="55" ry="174" fill="url(#stain)"/>
    <ellipse cx="479" cy="421" rx="69" ry="106" fill="url(#stain)"/>
    <ellipse cx="326" cy="18" rx="129" ry="29" fill="url(#stain)" opacity=".55"/>
    <rect x="7" y="7" width="498" height="498" fill="url(#edgeAge)"/>
    ${grid}
    ${speckles}
    <rect width="512" height="512" filter="url(#grain)" opacity=".32"/>
    <rect x="10.5" y="10.5" width="491" height="491" fill="none" stroke="#6f6a55" stroke-width=".55" opacity=".68"/>
    <path d="M14 23V14H23M489 14H498V23M14 489V498H23M489 498H498V489" class="fine" opacity=".65"/>

    <g class="type">
      <text x="256" y="29" text-anchor="middle" font-size="12.1" font-weight="800" letter-spacing=".32">Ford Flathead V8 - 1949 Model - Assembly Guide</text>
      <text x="23" y="49" font-size="5.4" font-weight="700" letter-spacing="1.05">SERVICE DEPARTMENT  •  ENGINE OVERHAUL SERIES</text>
      <text x="489" y="49" text-anchor="end" font-size="5.2" letter-spacing=".7">DWG. NO. 49-V8-12  /  PLATE 7</text>
    </g>
    <path d="M21 38.5H491M21 53.5H491" stroke="#2e3027" stroke-width=".7"/>
    <path d="M21 40.5H491" stroke="#2e3027" stroke-width=".28"/>

    <text x="190" y="61" text-anchor="middle" class="type" font-size="4.8" letter-spacing=".75">8 CYLINDER  •  239 CU. IN.  •  EXPLODED VIEW</text>

    <g id="engine-illustration">
      <path d="M190 60V355" class="centerline"/>
      <path d="M63 114H317M71 164H309M73 284H307M115 314H265" class="projection" opacity=".34"/>
      <path d="M91 107L104 126M157 82L164 115M223 82L216 115M289 107L276 126" class="projection"/>
      <path d="M96 159L105 181M166 137L160 158M214 137L220 158M284 159L275 181" class="projection"/>

      <!-- Cylinder heads -->
      <g class="ink">
        <path d="M70 91L158 64.5 181 76.5 93 105Z" fill="#f3efe1"/>
        <path d="M70 91V98L93 112 181 83.5V76.5L93 105Z" fill="#e9e4d4"/>
        <path d="M70 98L93 105V112M93 105L181 76.5" class="fine"/>
        <path d="M199 76.5L222 64.5 310 91 287 105Z" fill="#f3efe1"/>
        <path d="M199 76.5V83.5L287 112 310 98V91L287 105Z" fill="#e9e4d4"/>
        <path d="M199 83.5L287 105V112M287 105L310 91" class="fine"/>
        <path d="M78 96L93 101M102 89L116 94M125 82L140 87M150 75L164 80M302 96L287 101M278 89L264 94M255 82L240 87M230 75L216 80" class="hair"/>
      </g>
      ${headDetails}

      <!-- Head gaskets -->
      <g class="fine">
        <path d="M78 120L165 94 184 104 96 133Z" fill="url(#hatch)"/>
        <path d="M196 104L215 94 302 120 284 133Z" fill="url(#hatch)"/>
        <path d="M83 121L165 97 179 104 96 129M201 104L215 97 297 121 284 129" stroke="#f1eddf" stroke-width="1.3"/>
        <ellipse cx="107" cy="117" rx="7" ry="2.4" transform="rotate(-17 107 117)"/>
        <ellipse cx="130" cy="110" rx="7" ry="2.4" transform="rotate(-17 130 110)"/>
        <ellipse cx="153" cy="103" rx="7" ry="2.4" transform="rotate(-17 153 103)"/>
        <ellipse cx="227" cy="103" rx="7" ry="2.4" transform="rotate(17 227 103)"/>
        <ellipse cx="250" cy="110" rx="7" ry="2.4" transform="rotate(17 250 110)"/>
        <ellipse cx="273" cy="117" rx="7" ry="2.4" transform="rotate(17 273 117)"/>
      </g>

      ${valveGear}

      <!-- Cylinder block -->
      <g class="ink">
        <path d="M82 193L153 164 190 151 227 164 298 193 282 247 242 274 138 274 98 247Z" fill="#f0ecdd"/>
        <path d="M82 193L153 164 188 181 117 211Z" fill="#f5f1e4"/>
        <path d="M192 181L227 164 298 193 263 211Z" fill="#f5f1e4"/>
        <path d="M153 164L190 151 227 164 188 181Z" fill="#e8e3d3"/>
        <path d="M82 193L117 211 120 254 138 274 98 247Z" fill="url(#hatch)"/>
        <path d="M298 193L263 211 260 254 242 274 282 247Z" fill="url(#hatch)"/>
        <path d="M117 211L190 190 263 211 253 257 229 271H151L127 257Z" fill="#f2eee0"/>
        <path d="M117 211L190 190 263 211M190 190V257M127 257L151 246H229L253 257" class="fine"/>
        <path d="M99 199L108 246 131 263M281 199L272 246 249 263" class="fine"/>
        <path d="M153 164L157 174M227 164L223 174M188 181L190 190M192 181L190 190" class="hair"/>
        <path d="M151 271L157 259 178 253 190 257 202 253 223 259 229 271" fill="url(#crossHatch)"/>
        <path d="M145 268Q153 255 163 268M170 271Q179 256 188 271M192 271Q201 256 210 271M217 268Q227 255 235 268" class="fine"/>
        <path d="M133 216L151 211M247 216L229 211M130 222L148 218M250 222L232 218" class="hair"/>
        <circle cx="190" cy="220" r="13" fill="#ece7d7"/>
        <circle cx="190" cy="220" r="9.2"/>
        <circle cx="190" cy="220" r="3.2" class="fine"/>
        <path d="M177 220H164M203 220H216M190 207V199M190 233V242" class="hair"/>
      </g>
      ${deckBores}
      ${deckFasteners}
      ${blockDetails}
      <g class="fine">
        <path d="M88 214L98 218V235L88 231ZM292 214L282 218V235L292 231Z" fill="url(#crossHatch)"/>
        <path d="M106 249L116 253M274 249L264 253M138 265H151M242 265H229"/>
        <circle cx="110" cy="217" r="1.2"/><circle cx="270" cy="217" r="1.2"/>
        <circle cx="126" cy="251" r="1.2"/><circle cx="254" cy="251" r="1.2"/>
      </g>

      <!-- Timing gears -->
      <g class="ink">
        <circle cx="72" cy="263" r="12" fill="#f1edde"/>
        <circle cx="72" cy="263" r="8.4"/>
        <circle cx="72" cy="263" r="2.7"/>
        <circle cx="91" cy="272" r="7" fill="#f1edde"/>
        <circle cx="91" cy="272" r="3.8"/>
        <path d="M72 250.5V255M72 271V275.5M59.5 263H64M80 263H84.5" class="hair"/>
      </g>
      ${gearTeeth}

      <!-- Camshaft -->
      <g class="ink">
        <path d="M111 272H273" stroke-width="1.6"/>
        <path d="M109 269.5H120V274.5H109ZM272 269.5H280V274.5H272Z" fill="#efeada"/>
        <ellipse cx="110" cy="272" rx="2" ry="3.2" fill="#efeada"/>
      </g>
      ${camLobes}

      <!-- Crankshaft -->
      <g class="ink">
        <path d="M81 294H287" stroke-width="2.2"/>
        <path d="M78 290.5H94V297.5H78Z" fill="#eee9d9"/>
        <path d="M75 292H81V296H75ZM94 288.5H101V299.5H94Z" fill="#eee9d9"/>
        <path d="M77 291V297M98 289V299" class="hair"/>
        <path d="M278 286H287V302H278Z" fill="#eee9d9"/>
        <ellipse cx="278" cy="294" rx="2.5" ry="8"/>
      </g>
      ${crank}
      <g class="ink">
        <circle cx="307" cy="294" r="20.5" fill="#f0ebdc"/>
        <circle cx="307" cy="294" r="16.5"/>
        <circle cx="307" cy="294" r="10.2"/>
        <circle cx="307" cy="294" r="4.1"/>
        <circle cx="307" cy="286.8" r="1.2"/><circle cx="313.2" cy="290.4" r="1.2"/>
        <circle cx="313.2" cy="297.6" r="1.2"/><circle cx="307" cy="301.2" r="1.2"/>
        <circle cx="300.8" cy="297.6" r="1.2"/><circle cx="300.8" cy="290.4" r="1.2"/>
        <path d="M291 294H286M323 294H328M307 278V274" class="hair"/>
      </g>

      <!-- Main bearing shells -->
      <g class="ink">
        <path d="M68 312Q68 302 78 302Q88 302 88 312Z" fill="url(#hatch)"/>
        <path d="M70 312Q70 305 78 305Q86 305 86 312" class="fine"/>
        <path d="M66 312H90V315H66Z" fill="#efeada"/>
        <path d="M92 315Q92 306 101 306Q110 306 110 315Z" fill="url(#hatch)"/>
        <path d="M94 315Q94 309 101 309Q108 309 108 315" class="fine"/>
        <path d="M90 315H112V318H90Z" fill="#efeada"/>
      </g>

      <!-- Oil pan -->
      <g class="ink">
        <path d="M127 320L190 306 253 320 236 328H144Z" fill="#f4f0e2"/>
        <path d="M144 328H236L225 349 214 354H166L155 349Z" fill="url(#hatch)"/>
        <path d="M127 320V324L144 332H236L253 324V320M144 328V332M236 328V332" class="fine"/>
        <path d="M154 333L164 348M226 333L216 348M166 354V350H214V354" class="fine"/>
        <ellipse cx="190" cy="351" rx="5" ry="2.1" fill="#eee8d7"/>
        <path d="M187 351H193M190 349V353" class="hair"/>
      </g>
      <g class="fine">
        ${[[139,320],[151,317],[165,314],[179,311],[201,311],[215,314],[229,317],[241,320]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="1.15"/>`).join("")}
      </g>

      <g class="type" font-size="4.1" fill="#414238">
        <text x="286" y="249" transform="rotate(-61 286 249)" letter-spacing=".5">FRONT</text>
        <path d="M282 251L277 256" class="hair"/>
        <text x="183" y="285" font-size="3.8" letter-spacing=".45">NO. 1</text>
        <text x="151" y="361" font-size="3.8" letter-spacing=".3">DRAIN PLUG</text>
        <path d="M174 359L185 353" class="hair"/>
      </g>

      ${callout(1,46,78,"52 78 63 78 82 88")}
      ${callout(2,45,146,"51 146 68 146 86 145")}
      ${callout(3,46,296,"52 296 67 296 82 294")}
      ${callout(4,327,214,"321 214 302 214 280 204")}
      ${callout(5,327,127,"321 127 302 127 280 120")}
      ${callout(6,46,181,"52 181 69 181 94 171")}
      ${callout(7,327,269,"321 269 296 269 272 272")}
      ${callout(8,327,340,"321 340 273 340 230 340")}
      ${callout(9,46,250,"49 255 57 261 62 263")}
      ${callout(10,327,105,"321 105 310 111 296 120")}
      ${callout(11,46,327,"52 327 61 320 69 313")}
      ${callout(12,327,299,"321 299 319 297 325 294")}
    </g>

    <path d="M354 57V367" stroke="#77715d" stroke-width=".45" opacity=".55"/>

    <!-- Component legend -->
    <rect x="360" y="56" width="140" height="247" fill="#f2eedf" fill-opacity=".52" stroke="#2e3027" stroke-width=".7"/>
    <rect x="360.7" y="56.7" width="138.6" height="19" fill="#ded8c3" fill-opacity=".42"/>
    <path d="M360 75.7H500M375 75.7V289" stroke="#565649" stroke-width=".4"/>
    <text x="430" y="68.7" text-anchor="middle" class="type" font-size="8.2" font-weight="800" letter-spacing=".45">Component List</text>
    ${legendRows}
    <path d="M360 289H500" stroke="#565649" stroke-width=".4"/>
    <text x="430" y="297" text-anchor="middle" class="type" font-size="4.5" letter-spacing=".35">ITEM NUMBERS APPLY TO FIG. 12</text>

    <!-- General notes -->
    <rect x="360" y="312" width="140" height="55" fill="#f2eedf" fill-opacity=".35" stroke="#48493d" stroke-width=".55"/>
    <path d="M360 323H500" stroke="#48493d" stroke-width=".45"/>
    <text x="365" y="320" class="type" font-size="6.2" font-weight="700" letter-spacing=".55">GENERAL NOTES</text>
    <g class="type" font-size="5.15">
      <text x="365" y="331">1. Clean all mating surfaces.</text>
      <text x="365" y="340">2. Lubricate bearings before assembly.</text>
      <text x="365" y="349">3. Tighten head bolts in sequence.</text>
      <text x="365" y="358">4. Recheck torque after warm-up.</text>
    </g>
    <text x="365" y="364.2" class="type" font-size="3.8" letter-spacing=".25">USE ONLY GENUINE FACTORY REPLACEMENT PARTS</text>

    <!-- Torque table -->
    <rect x="22" y="377" width="326" height="99" fill="#f2eedf" fill-opacity=".38" stroke="#303228" stroke-width=".7"/>
    <rect x="22.6" y="377.6" width="324.8" height="16" fill="#ddd6c0" fill-opacity=".4"/>
    <path d="M22 393.5H348M22 404.5H348M257 393.5V476" stroke="#44463a" stroke-width=".45"/>
    <text x="185" y="388.3" text-anchor="middle" class="type" font-size="7.8" font-weight="800" letter-spacing=".85">TORQUE SPECIFICATIONS</text>
    <text x="29" y="401" class="type" font-size="5.5" font-weight="700" letter-spacing=".45">PART / FASTENER</text>
    <text x="338" y="401" text-anchor="end" class="type" font-size="5.5" font-weight="700" letter-spacing=".45">TORQUE VALUE</text>
    ${torqueTable}

    <g class="type">
      <text x="360" y="378" font-size="4.4" font-weight="700" letter-spacing=".4">SERVICE NOTE</text>
      <text x="360" y="386" font-size="4.6">Values apply to clean, lightly oiled threads.</text>
      <text x="360" y="394" font-size="4.6">Start all fasteners by hand before tightening.</text>
      <path d="M360 401H500" stroke="#77715f" stroke-width=".35"/>
      <text x="360" y="410" font-size="4.1" letter-spacing=".3">ISSUED: NOVEMBER 1948</text>
      <text x="360" y="418" font-size="4.1" letter-spacing=".3">SUPERSEDES PLATE 6, REV. B</text>
      <text x="360" y="438" font-size="4.1" font-weight="700" letter-spacing=".4">ACCURACY IS ESSENTIAL</text>
      <text x="360" y="446" font-size="4.4">Improper tightening may distort the</text>
      <text x="360" y="454" font-size="4.4">casting or cause gasket failure.</text>
    </g>

    <path d="M21 483.5H491" stroke="#383a30" stroke-width=".5"/>
    <g class="type">
      <text x="22" y="494.5" font-size="4.5" letter-spacing=".55">SECTION II  •  ENGINE  •  SHEET 12 OF 24</text>
      <text x="490" y="494.5" text-anchor="end" font-size="4.65" letter-spacing=".08">Manual P/N 49-F-ENG-01, Copyright 1948, Dearborn Motor Company</text>
    </g>
  `;

  return svg;
}