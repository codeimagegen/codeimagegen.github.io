async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#f1edda;";
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Vintage Ford Flathead V8 exploded assembly diagram");
  svg.innerHTML = `
  <defs>
    <pattern id="grid" width="12" height="12" patternUnits="userSpaceOnUse">
      <path d="M12 0H0V12" fill="none" stroke="#a99f7d" stroke-width=".32" opacity=".48"/>
      <circle cx="0" cy="0" r=".55" fill="#8b8067" opacity=".42"/>
    </pattern>
    <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <path d="M0 0V5" stroke="#38382f" stroke-width=".55" opacity=".7"/>
    </pattern>
    <filter id="soft"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 .45 0 0 0 0 .40 0 0 0 0 .28 0 0 0 .09 0"/></filter>
    <style>
      text{font-family:Arial,Helvetica,sans-serif;fill:#25251f}
      .ink{stroke:#25251f;stroke-width:1.25;fill:none;stroke-linejoin:round;stroke-linecap:round}
      .fine{stroke:#302f29;stroke-width:.7;fill:none;stroke-linejoin:round;stroke-linecap:round}
      .heavy{stroke:#25251f;stroke-width:1.7;fill:none;stroke-linejoin:round;stroke-linecap:round}
      .fill{fill:#eee9d6;stroke:#25251f;stroke-width:1.2;stroke-linejoin:round}
      .num{fill:#f1edda;stroke:#25251f;stroke-width:1}
    </style>
  </defs>
  <rect width="512" height="512" fill="#f1edda"/>
  <rect width="512" height="512" fill="url(#grid)" opacity=".7"/>
  <rect width="512" height="512" filter="url(#soft)" opacity=".23"/>
  <rect x="9" y="8" width="494" height="496" fill="none" stroke="#494538" stroke-width="1"/>
  <rect x="13" y="12" width="486" height="488" fill="none" stroke="#837b64" stroke-width=".45"/>
  <text x="256" y="29" text-anchor="middle" font-size="13.2" font-weight="700" letter-spacing=".35">Ford Flathead V8 - 1949 Model</text>
  <text x="256" y="45" text-anchor="middle" font-size="10.5" font-weight="700" letter-spacing="1.1">ASSEMBLY GUIDE</text>
  <path d="M22 53H490" class="heavy"/>
  <text x="24" y="66" font-size="6.6" letter-spacing=".9">EXPLODED VIEW  ·  LEFT BANK SHOWN  ·  NOT TO SCALE</text>

  <!-- Exploded cylinder head -->
  <path d="M78 103 216 103 248 116 108 116Z" class="fill"/>
  <path d="M78 103V115L108 129V116M108 129 248 129V116" class="ink"/>
  <path d="M88 108 213 108M115 122 238 122" class="fine"/>
  <g class="fine">
    <ellipse cx="119" cy="110" rx="8" ry="3.3"/><ellipse cx="147" cy="110" rx="8" ry="3.3"/>
    <ellipse cx="175" cy="110" rx="8" ry="3.3"/><ellipse cx="203" cy="110" rx="8" ry="3.3"/>
    <path d="M96 102V98M225 104V100M103 121V125M235 121V125"/>
    <path d="M127 112l-3 7m31-7-3 7m31-7-3 7"/>
  </g>
  <path d="M84 100l4-3h127l7 4M112 125h128" class="fine"/>
  <g fill="#25251f">
    <circle cx="90" cy="104" r="1.5"/><circle cx="232" cy="117" r="1.5"/>
    <circle cx="105" cy="119" r="1.5"/><circle cx="220" cy="107" r="1.5"/>
  </g>

  <!-- Pistons, lifted above cylinder block -->
  <g class="ink">
    <path d="M105 139l17 0 3 18-3 4h-17l-3-4z" class="fill"/>
    <path d="M107 143h14m-14 3h14M109 161v6m9-6v6"/>
    <path d="M145 139h17l3 18-3 4h-17l-3-4z" class="fill"/>
    <path d="M147 143h14m-14 3h14M149 161v6m9-6v6"/>
    <path d="M185 139h17l3 18-3 4h-17l-3-4z" class="fill"/>
    <path d="M187 143h14m-14 3h14M189 161v6m9-6v6"/>
    <path d="M225 139h17l3 18-3 4h-17l-3-4z" class="fill"/>
    <path d="M227 143h14m-14 3h14M229 161v6m9-6v6"/>
  </g>
  <g class="fine">
    <path d="M108 167l7 4 7-4m28 0 7 4 7-4m28 0 7 4 7-4m28 0 7 4 7-4"/>
    <path d="M107 134v-4m42 4v-4m40 4v-4m40 4v-4"/>
  </g>

  <!-- Block casting -->
  <path d="M70 190 218 190 280 213 127 213Z" class="fill"/>
  <path d="M70 190v94l57 29v-100M127 313l153-25v-75" class="ink"/>
  <path d="M70 284l57 29 153-25" class="heavy"/>
  <path d="M79 198l139 0 47 18-142 0z" fill="url(#hatch)" stroke="#25251f" stroke-width=".8"/>
  <path d="M82 205v69l39 20v-72M133 224l133-19M133 236l133-20M133 248l133-20M133 260l133-20M133 272l133-20" class="fine"/>
  <path d="M78 221l42 22m-42-10 42 22m-42-10 42 22m-42-10 35 19" class="fine"/>
  <!-- Cylinder bores -->
  <g class="ink">
    <ellipse cx="143" cy="205" rx="10" ry="4"/><ellipse cx="169" cy="205" rx="10" ry="4"/>
    <ellipse cx="195" cy="205" rx="10" ry="4"/><ellipse cx="221" cy="205" rx="10" ry="4"/>
  </g>
  <g class="fine">
    <path d="M133 205v28m20-28v28m6-28v28m20-28v28m6-28v28m20-28v28m6-28v28m20-28v28"/>
    <path d="M138 204l5 3m21-3 5 3m21-3 5 3m21-3 5 3"/>
    <path d="M128 218l13 6m13-6 13 6m13-6 13 6m13-6 13 6m13-6 13 6"/>
  </g>
  <!-- side cover and casting details -->
  <path d="M82 247l31 16v24l-31-16z" class="fill"/>
  <path d="M87 252l21 11m-21-6 21 11m-21-6 21 11" class="fine"/>
  <path d="M238 229l28-4v39l-28 5z" class="fill"/>
  <path d="M244 235l17-3m-17 9 17-3m-17 9 17-3m-17 9 17-3" class="fine"/>
  <g fill="#25251f">
    <circle cx="77" cy="200" r="1.5"/><circle cx="120" cy="222" r="1.5"/>
    <circle cx="127" cy="306" r="1.5"/><circle cx="272" cy="284" r="1.5"/>
    <circle cx="82" cy="278" r="1.5"/><circle cx="265" cy="215" r="1.5"/>
  </g>

  <!-- Connecting rods and crankshaft below -->
  <g class="ink">
    <path d="M145 233l8 2 5 36-5 12-8-2 5-12z" class="fill"/>
    <ellipse cx="153" cy="282" rx="7" ry="5" class="fill"/>
    <path d="M174 230l8 2 4 34-5 12-8-2 5-12z" class="fill"/>
    <ellipse cx="181" cy="279" rx="7" ry="5" class="fill"/>
    <path d="M205 228l8 2 4 34-5 12-8-2 5-12z" class="fill"/>
    <ellipse cx="212" cy="277" rx="7" ry="5" class="fill"/>
  </g>
  <path d="M104 342l24-8 19 7 20-12 19 7 20-12 19 7 21-12 20 7" class="heavy"/>
  <path d="M104 342l-5 8 19 7 10-6m17-10-4 9 20 7 10-6m10-11-4 9 20 7 10-6m10-11-4 9 20 7 10-6m11-11-4 9 18 7" class="ink"/>
  <g class="fill">
    <ellipse cx="124" cy="346" rx="8" ry="5"/><ellipse cx="165" cy="337" rx="8" ry="5"/>
    <ellipse cx="206" cy="332" rx="8" ry="5"/><ellipse cx="247" cy="323" rx="8" ry="5"/>
  </g>
  <path d="M114 346l5 4m41-15 5 4m41-15 5 4m41-15 5 4" class="fine"/>
  <path d="M99 354l-5 3m37-22 5-3m36-3 5-3m36-3 5-3m36-3 5-3" class="fine"/>
  <!-- oil pan / flywheel detail -->
  <path d="M115 320l136-22 20 8-139 25z" class="fill"/>
  <path d="M132 331l139-25-4 12-134 23z" class="ink"/>
  <path d="M141 329l116-21m-111 26 107-19" class="fine"/>
  <circle cx="286" cy="326" r="17" class="ink"/>
  <circle cx="286" cy="326" r="11" class="fine"/>
  <circle cx="286" cy="326" r="3" class="heavy"/>
  <g class="fine">
    <path d="M286 309v5m0 24v5m-17-17h5m24 0h5m-29-12 4 4m17 17 4 4m0-25-4 4m-17 17-4 4"/>
  </g>

  <!-- Numbered leaders -->
  <g class="fine">
    <path d="M48 103h25l16 3"/><path d="M48 151h44l11 3"/>
    <path d="M48 247h22l10 6"/><path d="M48 341h48l16 4"/>
    <path d="M310 202h35l12-13"/><path d="M310 270h34l13 12"/>
    <path d="M310 326h35l12 10"/>
  </g>
  <g font-size="7" font-weight="700" text-anchor="middle">
    <circle cx="39" cy="103" r="8" class="num"/><text x="39" y="105.5">1</text>
    <circle cx="39" cy="151" r="8" class="num"/><text x="39" y="153.5">2</text>
    <circle cx="39" cy="247" r="8" class="num"/><text x="39" y="249.5">4</text>
    <circle cx="39" cy="341" r="8" class="num"/><text x="39" y="343.5">3</text>
    <circle cx="310" cy="202" r="8" class="num"/><text x="310" y="204.5">5</text>
    <circle cx="310" cy="270" r="8" class="num"/><text x="310" y="272.5">6</text>
    <circle cx="310" cy="326" r="8" class="num"/><text x="310" y="328.5">7</text>
  </g>
  <text x="157" y="367" text-anchor="middle" font-size="6.5" letter-spacing=".7">LONGITUDINAL SECTION — COMPONENTS SEPARATED FOR CLARITY</text>

  <!-- Component legend -->
  <rect x="364" y="76" width="127" height="228" fill="#f2eedc" stroke="#25251f" stroke-width="1.2"/>
  <rect x="368" y="80" width="119" height="22" fill="none" stroke="#69624e" stroke-width=".65"/>
  <text x="427.5" y="94" text-anchor="middle" font-size="9.2" font-weight="700" letter-spacing=".7">COMPONENT LIST</text>
  <path d="M372 108h111" class="fine"/>
  <g font-size="7.4">
    <text x="375" y="121" font-weight="700">1.</text><text x="390" y="121">Cylinder Head</text>
    <text x="375" y="140" font-weight="700">2.</text><text x="390" y="140">Piston Assembly</text>
    <text x="375" y="159" font-weight="700">3.</text><text x="390" y="159">Crankshaft</text>
    <text x="375" y="178" font-weight="700">4.</text><text x="390" y="178">Cylinder Block</text>
    <text x="375" y="197" font-weight="700">5.</text><text x="390" y="197">Connecting Rod</text>
    <text x="375" y="216" font-weight="700">6.</text><text x="390" y="216">Oil Pan</text>
    <text x="375" y="235" font-weight="700">7.</text><text x="390" y="235">Flywheel</text>
  </g>
  <path d="M374 246h107" class="fine"/>
  <text x="375" y="259" font-size="6.2" font-weight="700" letter-spacing=".5">ASSEMBLY NOTES</text>
  <text x="375" y="272" font-size="6.2">Clean mating faces before</text>
  <text x="375" y="282" font-size="6.2">installation. Fit pistons with</text>
  <text x="375" y="292" font-size="6.2">arrows toward front of engine.</text>

  <!-- Torque specifications -->
  <rect x="22" y="382" width="306" height="95" fill="#f2eedc" stroke="#25251f" stroke-width="1.15"/>
  <text x="175" y="397" text-anchor="middle" font-size="9" font-weight="700" letter-spacing="1">TORQUE SPECIFICATIONS</text>
  <path d="M31 403h288M31 421h288M31 438h288M31 455h288M243 403v62" class="fine"/>
  <text x="38" y="416" font-size="7" font-weight="700">PART</text>
  <text x="250" y="416" font-size="7" font-weight="700">VALUE</text>
  <text x="38" y="433" font-size="7">Head Bolts</text><text x="250" y="433" font-size="7">65-70 ft-lbs</text>
  <text x="38" y="450" font-size="7">Main Bearing Caps</text><text x="250" y="450" font-size="7">80-90 ft-lbs</text>
  <text x="38" y="468" font-size="6.2" font-style="italic">Tighten in sequence; recheck after warm-up.</text>

  <!-- Small lower-right manual notes -->
  <rect x="340" y="382" width="151" height="95" fill="none" stroke="#25251f" stroke-width="1"/>
  <text x="350" y="398" font-size="6.4" font-weight="700" letter-spacing=".6">SERVICE REFERENCE</text>
  <path d="M349 403h133" class="fine"/>
  <text x="350" y="417" font-size="6.4">Flathead V-8 · 239 cu. in.</text>
  <text x="350" y="429" font-size="6.4">Use approved engine oil.</text>
  <path d="M350 438h130" class="fine"/>
  <text x="350" y="452" font-size="5.3">Manual P/N 49-F-ENG-01,</text>
  <text x="350" y="462" font-size="5.3">Copyright 1948, Dearborn</text>
  <text x="350" y="472" font-size="5.3">Motor Company</text>

  <path d="M22 486h468" stroke="#494538" stroke-width=".6"/>
  <text x="24" y="495" font-size="5.2" letter-spacing=".6">FORD SERVICE DEPARTMENT  ·  ENGINEERING PLATE 49-V8-04</text>
  <text x="488" y="495" text-anchor="end" font-size="5.2">PLATE 12</text>
  `;
  stage.appendChild(svg);
}