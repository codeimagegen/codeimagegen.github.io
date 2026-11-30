async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = `
    width:512px;height:512px;overflow:hidden;background:#eee9d8;
    display:block;position:relative;
  `;

  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("xmlns", ns);
  svg.innerHTML = `
  <defs>
    <pattern id="grid" width="16" height="16" patternUnits="userSpaceOnUse">
      <rect width="16" height="16" fill="#f3efdf"/>
      <path d="M16 0H0V16" fill="none" stroke="#d8d3c2" stroke-width=".45"/>
      <path d="M0 8H16M8 0V16" fill="none" stroke="#e8e3d4" stroke-width=".35"/>
    </pattern>
    <filter id="paper">
      <feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" seed="4" result="n"/>
      <feColorMatrix in="n" type="saturate" values="0"/>
      <feComponentTransfer><feFuncA type="table" tableValues="0 .07"/></feComponentTransfer>
      <feBlend in="SourceGraphic" mode="multiply"/>
    </filter>
    <filter id="soft"><feGaussianBlur stdDeviation=".18"/></filter>
    <style>
      .ink{stroke:#171717;fill:none;stroke-linejoin:round;stroke-linecap:round}
      .thin{stroke-width:.8}.hair{stroke-width:.48}.bold{stroke-width:1.35}
      .fill{fill:#eeeadd}.darkfill{fill:#dedbcf}
      .label{font-family:Arial,Helvetica,sans-serif;fill:#111}
      .mono{font-family:"Courier New",monospace;fill:#111}
      .tiny{font-size:5.3px;letter-spacing:.25px}
      .small{font-size:6.7px}
    </style>
  </defs>

  <rect x="0" y="0" width="512" height="512" fill="url(#grid)"/>
  <rect x="4" y="4" width="504" height="504" fill="none" stroke="#706d62" stroke-width="1.2"/>
  <rect x="8" y="8" width="496" height="496" fill="none" stroke="#aaa696" stroke-width=".45"/>
  <rect x="0" y="0" width="512" height="512" filter="url(#paper)" opacity=".35"/>

  <text x="256" y="22" text-anchor="middle" class="label" font-size="13" font-weight="800" letter-spacing=".45">
    FORD FLATHEAD V8
  </text>
  <text x="256" y="32" text-anchor="middle" class="label" font-size="8.4" font-weight="700" letter-spacing=".7">
    1949 MODEL  ·  ASSEMBLY GUIDE
  </text>
  <path d="M20 39H492" class="ink thin"/>
  <path d="M22 42H490" class="ink hair"/>

  <!-- exploded engine group -->
  <g transform="translate(9 48)">
    <!-- cylinder heads -->
    <g class="fill">
      <path d="M51 61L90 48 179 52 205 65 196 88 105 91 49 78Z" class="ink bold"/>
      <path d="M67 58L99 52 174 56 190 64 181 75 96 77 63 70Z" class="ink thin"/>
      <path d="M58 80L104 86 195 83" class="ink thin"/>
      <path d="M72 61L74 75M89 56L91 78M108 55L110 78M128 55L130 78M148 56L150 77M168 57L170 76" class="ink thin"/>
      <ellipse cx="81" cy="65" rx="5" ry="2.3" class="ink thin"/>
      <ellipse cx="107" cy="66" rx="5" ry="2.3" class="ink thin"/>
      <ellipse cx="134" cy="66" rx="5" ry="2.3" class="ink thin"/>
      <ellipse cx="161" cy="66" rx="5" ry="2.3" class="ink thin"/>
      <path d="M65 84l-6 10M185 83l7 9" class="ink thin"/>
    </g>

    <!-- right head -->
    <g transform="translate(137 5)" class="fill">
      <path d="M53 61L91 48 180 52 206 65 197 88 107 91 51 78Z" class="ink bold"/>
      <path d="M69 58L101 52 175 56 191 64 182 75 98 77 65 70Z" class="ink thin"/>
      <path d="M60 80L105 86 196 83" class="ink thin"/>
      <path d="M74 61L76 75M91 56L93 78M110 55L112 78M130 55L132 78M150 56L152 77M170 57L172 76" class="ink thin"/>
      <ellipse cx="83" cy="65" rx="5" ry="2.3" class="ink thin"/>
      <ellipse cx="109" cy="66" rx="5" ry="2.3" class="ink thin"/>
      <ellipse cx="136" cy="66" rx="5" ry="2.3" class="ink thin"/>
      <ellipse cx="163" cy="66" rx="5" ry="2.3" class="ink thin"/>
    </g>

    <!-- pistons -->
    <g class="fill">
      <g transform="translate(39 116)">
        <path d="M18 0h22l4 7v36l-5 7H17l-5-7V7Z" class="ink bold"/>
        <path d="M13 9h31M14 15h29M17 39h25" class="ink thin"/>
        <path d="M20 50v10h18V50" class="ink thin"/>
        <ellipse cx="29" cy="29" rx="8" ry="4" class="ink thin"/>
      </g>
      <g transform="translate(83 116)">
        <path d="M18 0h22l4 7v36l-5 7H17l-5-7V7Z" class="ink bold"/>
        <path d="M13 9h31M14 15h29M17 39h25" class="ink thin"/>
        <path d="M20 50v10h18V50" class="ink thin"/>
        <ellipse cx="29" cy="29" rx="8" ry="4" class="ink thin"/>
      </g>
      <g transform="translate(127 116)">
        <path d="M18 0h22l4 7v36l-5 7H17l-5-7V7Z" class="ink bold"/>
        <path d="M13 9h31M14 15h29M17 39h25" class="ink thin"/>
        <path d="M20 50v10h18V50" class="ink thin"/>
        <ellipse cx="29" cy="29" rx="8" ry="4" class="ink thin"/>
      </g>
      <g transform="translate(171 116)">
        <path d="M18 0h22l4 7v36l-5 7H17l-5-7V7Z" class="ink bold"/>
        <path d="M13 9h31M14 15h29M17 39h25" class="ink thin"/>
        <path d="M20 50v10h18V50" class="ink thin"/>
        <ellipse cx="29" cy="29" rx="8" ry="4" class="ink thin"/>
      </g>
    </g>

    <!-- valve train / intake -->
    <g class="fill">
      <path d="M71 187L83 172 226 170 244 187 235 201 84 202Z" class="ink bold"/>
      <path d="M88 181L224 179M88 191L235 189" class="ink thin"/>
      <path d="M104 175v23M124 174v25M145 174v25M166 173v26M187 173v26M208 173v25" class="ink hair"/>
      <path d="M116 164L128 147 151 145 164 162 159 171 121 171Z" class="ink bold"/>
      <path d="M127 151h25M123 158h34" class="ink thin"/>
      <ellipse cx="139" cy="153" rx="7" ry="2" class="ink thin"/>
    </g>

    <!-- block -->
    <g class="darkfill">
      <path d="M43 220L72 203 239 204 271 222 264 302 238 320 69 317 40 298Z" class="ink bold"/>
      <path d="M66 218L92 209 222 211 249 224 244 288 226 301 78 299 58 286Z" class="ink thin"/>
      <path d="M68 233L245 237M62 250L247 254M59 270L244 273M78 292L227 294" class="ink hair"/>
      <path d="M89 212v88M112 211v89M136 211v89M160 211v89M184 211v89M208 212v88" class="ink hair"/>
      <g fill="#f3efdf" stroke="#171717" stroke-width=".8">
        <ellipse cx="92" cy="244" rx="13" ry="25"/><ellipse cx="126" cy="244" rx="13" ry="25"/>
        <ellipse cx="161" cy="244" rx="13" ry="25"/><ellipse cx="196" cy="244" rx="13" ry="25"/>
      </g>
      <path d="M78 224l-8-10M225 215l11-10M77 300l-11 10M226 301l10 10" class="ink thin"/>
      <circle cx="56" cy="237" r="3" fill="none" class="ink thin"/>
      <circle cx="252" cy="260" r="3" fill="none" class="ink thin"/>
    </g>

    <!-- crankshaft -->
    <g transform="translate(41 335)" class="fill">
      <path d="M12 16L33 6 48 15 72 8 91 18 112 10 132 20 155 12 176 23 202 15 224 28 244 23 259 35 251 52 225 57 203 48 178 59 153 48 130 61 105 49 82 59 59 47 37 53 17 42Z" class="ink bold"/>
      <path d="M28 29l22 4M68 31l22 5M109 31l22 6M151 33l22 6M193 35l23 6" class="ink thin"/>
      <circle cx="38" cy="28" r="8" class="ink thin"/><circle cx="81" cy="34" r="8" class="ink thin"/>
      <circle cx="122" cy="36" r="8" class="ink thin"/><circle cx="164" cy="39" r="8" class="ink thin"/>
      <circle cx="207" cy="42" r="8" class="ink thin"/><circle cx="246" cy="39" r="8" class="ink thin"/>
    </g>

    <!-- oil pan -->
    <path d="M54 405L78 394 245 397 270 411 252 433 75 433 47 416Z" class="ink bold darkfill"/>
    <path d="M66 410L252 414M75 425L244 426" class="ink thin"/>
    <path d="M91 402l8 28M119 400l5 31M151 400v31M183 400l-4 31M214 401l-8 29" class="ink hair"/>

    <!-- leader lines and numbered circles -->
    <g class="ink thin">
      <path d="M49 62H25V52" /><path d="M343 64H307V82" />
      <path d="M54 137H24V126" /><path d="M215 137H287V128" />
      <path d="M71 221H25V211" /><path d="M263 235H289V222" />
      <path d="M44 365H22V354" /><path d="M269 420H293V408" />
      <path d="M166 164V145H190" />
    </g>
    <g class="label" font-size="7" font-weight="700" text-anchor="middle">
      <circle cx="25" cy="48" r="7" fill="#f3efdf" stroke="#171717"/><text x="25" y="50.5">1</text>
      <circle cx="310" cy="82" r="7" fill="#f3efdf" stroke="#171717"/><text x="310" y="84.5">2</text>
      <circle cx="24" cy="122" r="7" fill="#f3efdf" stroke="#171717"/><text x="24" y="124.5">3</text>
      <circle cx="294" cy="128" r="7" fill="#f3efdf" stroke="#171717"/><text x="294" y="130.5">4</text>
      <circle cx="25" cy="207" r="7" fill="#f3efdf" stroke="#171717"/><text x="25" y="209.5">5</text>
      <circle cx="296" cy="218" r="7" fill="#f3efdf" stroke="#171717"/><text x="296" y="220.5">6</text>
      <circle cx="22" cy="350" r="7" fill="#f3efdf" stroke="#171717"/><text x="22" y="352.5">7</text>
      <circle cx="300" cy="405" r="7" fill="#f3efdf" stroke="#171717"/><text x="300" y="407.5">8</text>
      <circle cx="198" cy="145" r="7" fill="#f3efdf" stroke="#171717"/><text x="198" y="147.5">9</text>
    </g>
  </g>

  <!-- component list -->
  <g transform="translate(320 54)">
    <rect width="177" height="190" fill="#f1eddd" stroke="#171717" stroke-width="1.1"/>
    <rect x="5" y="5" width="167" height="180" fill="none" stroke="#858174" stroke-width=".45"/>
    <text x="88.5" y="18" text-anchor="middle" class="label" font-size="10" font-weight="800" letter-spacing=".5">COMPONENT LIST</text>
    <path d="M12 24H165" class="ink thin"/>
    <g class="label" font-size="7.35">
      <text x="14" y="39" font-weight="700">1.</text><text x="28" y="39">Cylinder Head</text>
      <text x="14" y="55" font-weight="700">2.</text><text x="28" y="55">Piston Assembly</text>
      <text x="14" y="71" font-weight="700">3.</text><text x="28" y="71">Crankshaft</text>
      <text x="14" y="87" font-weight="700">4.</text><text x="28" y="87">Valve Train Cover</text>
      <text x="14" y="103" font-weight="700">5.</text><text x="28" y="103">Cylinder Block</text>
      <text x="14" y="119" font-weight="700">6.</text><text x="28" y="119">Intake Manifold</text>
      <text x="14" y="135" font-weight="700">7.</text><text x="28" y="135">Main Bearing Web</text>
      <text x="14" y="151" font-weight="700">8.</text><text x="28" y="151">Oil Pan</text>
      <text x="14" y="167" font-weight="700">9.</text><text x="28" y="167">Rocker Shaft</text>
    </g>
    <path d="M12 175H165" class="ink hair"/>
  </g>

  <!-- torque box -->
  <g transform="translate(320 254)">
    <rect width="177" height="122" fill="#f1eddd" stroke="#171717" stroke-width="1.1"/>
    <rect x="5" y="5" width="167" height="112" fill="none" stroke="#858174" stroke-width=".45"/>
    <text x="88.5" y="18" text-anchor="middle" class="label" font-size="9" font-weight="800" letter-spacing=".45">TORQUE SPECIFICATIONS</text>
    <path d="M12 25H165M91 25V111" class="ink thin"/>
    <g class="label" font-size="6.8">
      <text x="17" y="38" font-weight="700">PART</text><text x="103" y="38" font-weight="700">VALUE</text>
      <path d="M12 43H165M12 57H165M12 71H165M12 85H165M12 99H165" class="ink hair"/>
      <text x="17" y="52">Head Bolts</text><text x="103" y="52">65–70 ft-lbs</text>
      <text x="17" y="66">Main Bearings</text><text x="103" y="66">75–80 ft-lbs</text>
      <text x="17" y="80">Rod Caps</text><text x="103" y="80">40–45 ft-lbs</text>
      <text x="17" y="94">Manifold Nuts</text><text x="103" y="94">25–30 ft-lbs</text>
      <text x="17" y="108">Oil Pan Screws</text><text x="103" y="108">8–12 ft-lbs</text>
    </g>
  </g>

  <!-- footer notes -->
  <path d="M20 467H492" class="ink hair"/>
  <text x="21" y="477" class="mono tiny">FIG. 4 — EXPLODED VIEW / LEFT BANK SHOWN, RIGHT BANK SIMILAR</text>
  <text x="491" y="490" text-anchor="end" class="mono tiny">
    Manual P/N 49-F-ENG-01, Copyright 1948, Dearborn Motor Company
  </text>
  <text x="22" y="495" class="mono tiny">USE SPECIFIED TORQUE · APPLY LIGHT OIL TO ALL BEARING SURFACES</text>
  `;

  stage.appendChild(svg);
}