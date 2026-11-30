async function render(stage) {
  stage.innerHTML = "";
  Object.assign(stage.style, {
    width: "512px",
    height: "512px",
    overflow: "hidden",
    background: "#e9e3ce"
  });

  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Vintage exploded-view Ford Flathead V8 assembly guide");
  svg.innerHTML = `
    <defs>
      <pattern id="grid" width="12" height="12" patternUnits="userSpaceOnUse">
        <path d="M12 0H0V12" fill="none" stroke="#7f927f" stroke-width=".42" opacity=".28"/>
        <path d="M6 0V12M0 6H12" fill="none" stroke="#89998a" stroke-width=".22" opacity=".12"/>
      </pattern>
      <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(24)">
        <path d="M0 0V5" stroke="#20221f" stroke-width=".45" opacity=".48"/>
      </pattern>
      <pattern id="fineHatch" width="3.5" height="3.5" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)">
        <path d="M0 0V3.5" stroke="#262723" stroke-width=".28" opacity=".4"/>
      </pattern>
      <radialGradient id="paper" cx="46%" cy="42%" r="75%">
        <stop offset="0" stop-color="#f5f1dd"/>
        <stop offset=".72" stop-color="#eee8d1"/>
        <stop offset="1" stop-color="#ddd3b7"/>
      </radialGradient>
      <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fffdf1"/>
        <stop offset=".48" stop-color="#d9d8cb"/>
        <stop offset="1" stop-color="#aaa99f"/>
      </linearGradient>
      <filter id="paperNoise" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency=".78" numOctaves="3" seed="49" result="n"/>
        <feColorMatrix in="n" type="matrix" values="
          .3 0 0 0 .65
          0 .25 0 0 .58
          0 0 .15 0 .38
          0 0 0 .09 0"/>
        <feBlend in="SourceGraphic" mode="multiply"/>
      </filter>
      <filter id="inkRough" x="-3%" y="-3%" width="106%" height="106%">
        <feTurbulence baseFrequency=".035" numOctaves="2" seed="8" result="t"/>
        <feDisplacementMap in="SourceGraphic" in2="t" scale=".28"/>
      </filter>
      <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="1.2"/>
      </filter>
      <style>
        .ink{fill:none;stroke:#20211f;stroke-width:1.15;stroke-linecap:round;stroke-linejoin:round}
        .thin{fill:none;stroke:#30312e;stroke-width:.66;stroke-linecap:round;stroke-linejoin:round}
        .hair{fill:none;stroke:#343631;stroke-width:.42;stroke-linecap:round;stroke-linejoin:round}
        .heavy{fill:none;stroke:#171816;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}
        .fillmetal{fill:url(#metal);stroke:#20211f;stroke-width:1.1;stroke-linejoin:round}
        .paperfill{fill:#f4efda;stroke:#22231f;stroke-width:.9}
        .labelLine{fill:none;stroke:#242522;stroke-width:.62}
        .labelCircle{fill:#f6f0d9;stroke:#181916;stroke-width:.8}
        .num{font:700 6.2px Arial,sans-serif;text-anchor:middle;dominant-baseline:central;fill:#151613}
        .small{font:6px Arial,sans-serif;fill:#23241f}
        .tiny{font:4.9px Arial,sans-serif;fill:#292a26}
        .technical{font-family:"Arial Narrow",Arial,sans-serif;letter-spacing:.35px;fill:#191a17}
      </style>
    </defs>

    <rect width="512" height="512" fill="url(#paper)"/>
    <rect x="5" y="5" width="502" height="502" rx="1" fill="url(#grid)" opacity=".88"/>
    <g opacity=".11" filter="url(#softShadow)" fill="#8f5d31">
      <ellipse cx="484" cy="53" rx="23" ry="40"/>
      <ellipse cx="30" cy="460" rx="25" ry="34"/>
      <circle cx="94" cy="18" r="12"/>
      <path d="M0 284c33-7 54 4 76 17-29 3-50 1-76-5z"/>
    </g>
    <rect x="5" y="5" width="502" height="502" fill="none" stroke="#686654" stroke-width=".8"/>
    <rect x="9" y="9" width="494" height="494" fill="none" stroke="#8d8971" stroke-width=".35"/>

    <g filter="url(#inkRough)">
      <text x="256" y="27" text-anchor="middle" class="technical" font-size="17.1" font-weight="800">FORD FLATHEAD V8 — 1949 MODEL</text>
      <text x="256" y="40" text-anchor="middle" class="technical" font-size="8.2" font-weight="700" letter-spacing="2.1">ASSEMBLY GUIDE</text>
      <path d="M20 47H492M20 49.5H492" stroke="#24251f" stroke-width=".8"/>
      <text x="21" y="58" class="technical" font-size="5.4">PLATE 7 • ENGINE GROUP</text>
      <text x="491" y="58" class="technical" font-size="5.4" text-anchor="end">EXPLODED VIEW — NOT TO SCALE</text>

      <!-- Main exploded engine illustration -->
      <g transform="translate(10,59)">
        <!-- air cleaner / carburetor -->
        <g>
          <ellipse cx="166" cy="13" rx="33" ry="7.5" class="fillmetal"/>
          <path d="M133 13v8c1 6 14 9 33 9s32-3 33-9v-8" class="fillmetal"/>
          <ellipse cx="166" cy="20" rx="32.5" ry="7" class="ink"/>
          <ellipse cx="166" cy="12" rx="22" ry="4.2" class="thin"/>
          <path d="M147 21l5 5m27-5-4 5M160 7v10m12-10v10" class="hair"/>
          <path d="M157 29v9h18v-9M160 32h12M158 38l-3 14h22l-3-14" class="ink"/>
          <path d="M159 41h16M158 45h18M157 49h20" class="hair"/>
          <ellipse cx="166" cy="52" rx="12" ry="3.2" class="ink"/>
        </g>

        <!-- intake manifold -->
        <g transform="translate(0,2)">
          <path d="M125 73l19-18h44l20 18-9 17-21 7h-26l-20-7z" class="fillmetal"/>
          <path d="M144 55l7 20h30l7-20M132 73l19 2m57-2-27 2" class="ink"/>
          <ellipse cx="166" cy="58" rx="13" ry="5" class="ink"/>
          <ellipse cx="166" cy="58" rx="7" ry="2.5" class="thin"/>
          <path d="M139 71l9 14m45-14-9 14M151 75v20m30-20v20" class="thin"/>
          <circle cx="139" cy="79" r="1.8" class="ink"/><circle cx="193" cy="79" r="1.8" class="ink"/>
          <path d="M151 87c8 4 21 4 30 0" class="hair"/>
        </g>

        <!-- head gaskets -->
        <g opacity=".95">
          <path d="M63 94l71-16 13 9-8 38-71 12-13-10z" fill="url(#fineHatch)" stroke="#22231f" stroke-width=".85"/>
          <path d="M198 87l13-9 70 16 8 33-13 10-71-12z" fill="url(#fineHatch)" stroke="#22231f" stroke-width=".85"/>
          <g class="thin">
            <ellipse cx="76" cy="111" rx="8" ry="11" transform="rotate(-12 76 111)"/>
            <ellipse cx="94" cy="107" rx="8" ry="11" transform="rotate(-12 94 107)"/>
            <ellipse cx="112" cy="103" rx="8" ry="11" transform="rotate(-12 112 103)"/>
            <ellipse cx="130" cy="99" rx="8" ry="11" transform="rotate(-12 130 99)"/>
            <ellipse cx="262" cy="111" rx="8" ry="11" transform="rotate(12 262 111)"/>
            <ellipse cx="244" cy="107" rx="8" ry="11" transform="rotate(12 244 107)"/>
            <ellipse cx="226" cy="103" rx="8" ry="11" transform="rotate(12 226 103)"/>
            <ellipse cx="208" cy="99" rx="8" ry="11" transform="rotate(12 208 99)"/>
          </g>
        </g>

        <!-- cylinder heads, offset above block -->
        <g>
          <path d="M49 119l74-17 17 10-5 31-71 17-19-11z" class="fillmetal"/>
          <path d="M211 112l17-10 75 17 4 30-19 11-71-17z" class="fillmetal"/>
          <path d="M57 122l66-15 10 7-4 23-63 15-13-7zM218 114l10-7 67 15 4 23-13 7-63-15z" class="thin"/>
          <g fill="#eeeadd" stroke="#20211f" stroke-width=".65">
            <circle cx="62" cy="129" r="2.2"/><circle cx="79" cy="125" r="2.2"/><circle cx="96" cy="121" r="2.2"/><circle cx="113" cy="117" r="2.2"/><circle cx="129" cy="116" r="2.2"/>
            <circle cx="68" cy="146" r="2.2"/><circle cx="88" cy="141" r="2.2"/><circle cx="108" cy="137" r="2.2"/><circle cx="127" cy="132" r="2.2"/>
            <circle cx="221" cy="116" r="2.2"/><circle cx="237" cy="117" r="2.2"/><circle cx="254" cy="121" r="2.2"/><circle cx="271" cy="125" r="2.2"/><circle cx="288" cy="129" r="2.2"/>
            <circle cx="224" cy="132" r="2.2"/><circle cx="243" cy="137" r="2.2"/><circle cx="263" cy="141" r="2.2"/><circle cx="283" cy="146" r="2.2"/>
          </g>
          <path d="M69 134l50-12M230 122l50 12" class="hair"/>
          <text x="90" y="154" transform="rotate(-13 90 154)" class="tiny">8BA-6050</text>
          <text x="242" y="151" transform="rotate(13 242 151)" class="tiny">8BA-6049</text>
        </g>

        <!-- floating valves / springs -->
        <g class="ink">
          <path d="M117 149v27m-4-23h8m-8 4h8m-8 4h8m-8 4h8m-8 4h8m-6 7h4"/>
          <path d="M137 145v29m-4-24h8m-8 4h8m-8 4h8m-8 4h8m-8 4h8m-6 8h4"/>
          <path d="M195 145v29m-4-24h8m-8 4h8m-8 4h8m-8 4h8m-8 4h8m-6 8h4"/>
          <path d="M215 149v27m-4-23h8m-8 4h8m-8 4h8m-8 4h8m-8 4h8m-6 7h4"/>
        </g>

        <!-- piston assemblies floating above bores -->
        <g>
          <g transform="translate(78,153) rotate(-10)">
            <ellipse cx="0" cy="0" rx="7.5" ry="3" class="fillmetal"/><path d="M-7.5 0v13c1 3 14 3 15 0V0M-7 5h14M-7 8h14M-3 14v12m6-12v12M-5 26h10" class="ink"/><circle cy="11" r="2.2" class="thin"/>
          </g>
          <g transform="translate(100,148) rotate(-10)">
            <ellipse cx="0" cy="0" rx="7.5" ry="3" class="fillmetal"/><path d="M-7.5 0v13c1 3 14 3 15 0V0M-7 5h14M-7 8h14M-3 14v15m6-15v15M-5 29h10" class="ink"/><circle cy="11" r="2.2" class="thin"/>
          </g>
          <g transform="translate(232,148) rotate(10)">
            <ellipse cx="0" cy="0" rx="7.5" ry="3" class="fillmetal"/><path d="M-7.5 0v13c1 3 14 3 15 0V0M-7 5h14M-7 8h14M-3 14v15m6-15v15M-5 29h10" class="ink"/><circle cy="11" r="2.2" class="thin"/>
          </g>
          <g transform="translate(254,153) rotate(10)">
            <ellipse cx="0" cy="0" rx="7.5" ry="3" class="fillmetal"/><path d="M-7.5 0v13c1 3 14 3 15 0V0M-7 5h14M-7 8h14M-3 14v12m6-12v12M-5 26h10" class="ink"/><circle cy="11" r="2.2" class="thin"/>
          </g>
        </g>

        <!-- engine block -->
        <g>
          <path d="M65 177l70-20 31 12 31-12 70 20 17 31-16 90-47 25-110 0-47-25-16-90z" fill="#deddd0" stroke="#191a18" stroke-width="1.65"/>
          <path d="M65 177l69-14 32 15 32-15 69 14-15 42-41 11h-90l-41-11z" fill="#f3f0e3" stroke="#22231f" stroke-width="1.1"/>
          <path d="M48 208l32 11 41 11-10 93-47-25zM284 208l-32 11-41 11 10 93 47-25z" fill="url(#hatch)" stroke="#20211f" stroke-width="1.1"/>
          <path d="M121 230h90l10 93-110 0z" fill="#cbcbbf" stroke="#20211f" stroke-width="1.05"/>

          <!-- cylinder bores -->
          <g fill="#b6b6ad" stroke="#171816" stroke-width="1">
            <ellipse cx="89" cy="188" rx="10" ry="15" transform="rotate(-14 89 188)"/>
            <ellipse cx="111" cy="181" rx="10" ry="15" transform="rotate(-14 111 181)"/>
            <ellipse cx="133" cy="175" rx="10" ry="15" transform="rotate(-14 133 175)"/>
            <ellipse cx="153" cy="181" rx="9.5" ry="14" transform="rotate(-10 153 181)"/>
            <ellipse cx="179" cy="181" rx="9.5" ry="14" transform="rotate(10 179 181)"/>
            <ellipse cx="199" cy="175" rx="10" ry="15" transform="rotate(14 199 175)"/>
            <ellipse cx="221" cy="181" rx="10" ry="15" transform="rotate(14 221 181)"/>
            <ellipse cx="243" cy="188" rx="10" ry="15" transform="rotate(14 243 188)"/>
          </g>
          <g class="hair">
            <ellipse cx="89" cy="188" rx="6" ry="10" transform="rotate(-14 89 188)"/>
            <ellipse cx="111" cy="181" rx="6" ry="10" transform="rotate(-14 111 181)"/>
            <ellipse cx="133" cy="175" rx="6" ry="10" transform="rotate(-14 133 175)"/>
            <ellipse cx="153" cy="181" rx="5.5" ry="9" transform="rotate(-10 153 181)"/>
            <ellipse cx="179" cy="181" rx="5.5" ry="9" transform="rotate(10 179 181)"/>
            <ellipse cx="199" cy="175" rx="6" ry="10" transform="rotate(14 199 175)"/>
            <ellipse cx="221" cy="181" rx="6" ry="10" transform="rotate(14 221 181)"/>
            <ellipse cx="243" cy="188" rx="6" ry="10" transform="rotate(14 243 188)"/>
          </g>

          <!-- side water jackets and ports -->
          <g class="ink">
            <path d="M59 226l47 14-5 53-35-12z"/>
            <path d="M273 226l-47 14 5 53 35-12z"/>
            <path d="M69 239l26 8-2 13-27-8zM67 260l25 7-2 14-21-7z"/>
            <path d="M263 239l-26 8 2 13 27-8zM265 260l-25 7 2 14 21-7z"/>
            <ellipse cx="77" cy="289" rx="7" ry="5" transform="rotate(15 77 289)"/>
            <ellipse cx="255" cy="289" rx="7" ry="5" transform="rotate(-15 255 289)"/>
          </g>

          <!-- front timing cover -->
          <path d="M130 239q36-17 72 0l7 60-14 18h-58l-14-18z" class="fillmetal"/>
          <circle cx="166" cy="279" r="24" class="ink"/>
          <circle cx="166" cy="279" r="15" class="thin"/>
          <circle cx="166" cy="279" r="5" class="ink"/>
          <path d="M166 255v48M142 279h48M149 262l34 34M183 262l-34 34" class="hair"/>
          <g fill="#ede9dc" stroke="#222" stroke-width=".6">
            <circle cx="136" cy="246" r="2"/><circle cx="196" cy="246" r="2"/>
            <circle cx="129" cy="285" r="2"/><circle cx="203" cy="285" r="2"/>
            <circle cx="142" cy="309" r="2"/><circle cx="190" cy="309" r="2"/>
          </g>
          <path d="M111 323l10 10h90l10-10M127 329l-6 14h90l-6-14" class="ink"/>
          <path d="M125 335h82M126 339h80" class="hair"/>
          <text x="166" y="319" text-anchor="middle" class="tiny">CASTING 8BA</text>
        </g>

        <!-- crankshaft exploded beneath -->
        <g transform="translate(0,8)">
          <path d="M86 354h22l8-9h17l8 8h19l8-10h18l8 10h19l8-8h17l8 9h23" class="heavy"/>
          <g fill="url(#metal)" stroke="#1b1c19" stroke-width="1">
            <ellipse cx="95" cy="354" rx="5" ry="9"/>
            <ellipse cx="120" cy="345" rx="6" ry="9"/>
            <ellipse cx="145" cy="353" rx="6" ry="10"/>
            <ellipse cx="172" cy="343" rx="6" ry="10"/>
            <ellipse cx="199" cy="353" rx="6" ry="10"/>
            <ellipse cx="224" cy="345" rx="6" ry="9"/>
            <ellipse cx="247" cy="354" rx="5" ry="9"/>
          </g>
          <path d="M83 354h-13m190 0h-13M70 350v8m190-8v8" class="ink"/>
          <path d="M102 365c18 8 42 9 64 5 22 4 46 3 65-5" class="hair"/>
        </g>

        <!-- oil pan -->
        <g>
          <path d="M103 384l13-14h100l13 14-12 17h-102z" class="fillmetal"/>
          <path d="M115 375h102M110 383h112M120 389h92" class="thin"/>
          <ellipse cx="166" cy="395" rx="39" ry="5" class="thin"/>
          <circle cx="210" cy="388" r="2" class="ink"/>
        </g>

        <!-- fan and pulley at left -->
        <g transform="translate(18,257)">
          <circle cx="19" cy="23" r="7" class="ink"/>
          <circle cx="19" cy="23" r="2.3" class="ink"/>
          <path d="M17 16C5 4 2 6 9 19M22 17c10-15 13-12 8 2M25 25c15 8 12 12-2 8M17 30C7 43 4 38 10 27" fill="#e0dfd3" stroke="#20211f" stroke-width="1"/>
          <circle cx="19" cy="23" r="13" class="hair"/>
        </g>

        <!-- generator at right -->
        <g transform="translate(287,235)">
          <ellipse cx="12" cy="12" rx="12" ry="7" class="fillmetal"/>
          <path d="M0 12v29c1 5 23 5 24 0V12" class="fillmetal"/>
          <ellipse cx="12" cy="41" rx="12" ry="7" class="ink"/>
          <path d="M4 17v20M8 18v21M16 18v21M20 17v20" class="hair"/>
          <path d="M12 48v11m-7 0h14" class="ink"/>
        </g>

        <!-- leader lines and numbered circles -->
        <g>
          <path d="M56 125H24V105H14M154 14H112V5H102M133 71H91V65H78M76 156H35V171H20M91 187H24M53 251H20v-17H10M123 276H87v22H70M166 346v16h-47v8M117 391H75v9H61" class="labelLine"/>
          <path d="M273 126h40v-18h14M250 157h61v26h17M263 190h49v14h16M276 254h40v-18h13M299 261h18v34h12M215 379h91v18h23" class="labelLine"/>
          <g>
            <circle cx="9" cy="105" r="6" class="labelCircle"/><text x="9" y="105" class="num">1</text>
            <circle cx="96" cy="5" r="6" class="labelCircle"/><text x="96" y="5" class="num">8</text>
            <circle cx="72" cy="65" r="6" class="labelCircle"/><text x="72" y="65" class="num">7</text>
            <circle cx="14" cy="171" r="6" class="labelCircle"/><text x="14" y="171" class="num">2</text>
            <circle cx="18" cy="187" r="6" class="labelCircle"/><text x="18" y="187" class="num">4</text>
            <circle cx="5" cy="234" r="6" class="labelCircle"/><text x="5" y="234" class="num">9</text>
            <circle cx="64" cy="298" r="6" class="labelCircle"/><text x="64" y="298" class="num">6</text>
            <circle cx="113" cy="370" r="6" class="labelCircle"/><text x="113" y="370" class="num">3</text>
            <circle cx="55" cy="400" r="6" class="labelCircle"/><text x="55" y="400" class="num">10</text>
            <circle cx="333" cy="108" r="6" class="labelCircle"/><text x="333" y="108" class="num">5</text>
            <circle cx="334" cy="183" r="6" class="labelCircle"/><text x="334" y="183" class="num">11</text>
            <circle cx="334" cy="204" r="6" class="labelCircle"/><text x="334" y="204" class="num">12</text>
            <circle cx="335" cy="236" r="6" class="labelCircle"/><text x="335" y="236" class="num">13</text>
            <circle cx="335" cy="295" r="6" class="labelCircle"/><text x="335" y="295" class="num">14</text>
            <circle cx="335" cy="397" r="6" class="labelCircle"/><text x="335" y="397" class="num">15</text>
          </g>
        </g>
      </g>

      <!-- Component legend -->
      <g>
        <rect x="354" y="68" width="143" height="257" fill="#f4efdc" fill-opacity=".88" stroke="#20211d" stroke-width="1.15"/>
        <rect x="358" y="72" width="135" height="249" fill="none" stroke="#4c4b40" stroke-width=".4"/>
        <rect x="354" y="68" width="143" height="20" fill="#d9d4bf" stroke="#20211d" stroke-width="1"/>
        <text x="425.5" y="81.5" text-anchor="middle" class="technical" font-size="9" font-weight="800">COMPONENT LIST</text>
        <path d="M365 94h122" stroke="#33342e" stroke-width=".55"/>
        <g class="technical" font-size="6.3">
          <text x="364" y="104"><tspan font-weight="700">1.</tspan><tspan x="377">Cylinder Head</tspan></text>
          <text x="364" y="118"><tspan font-weight="700">2.</tspan><tspan x="377">Piston Assembly</tspan></text>
          <text x="364" y="132"><tspan font-weight="700">3.</tspan><tspan x="377">Crankshaft</tspan></text>
          <text x="364" y="146"><tspan font-weight="700">4.</tspan><tspan x="377">Cylinder Block</tspan></text>
          <text x="364" y="160"><tspan font-weight="700">5.</tspan><tspan x="377">Head Gasket</tspan></text>
          <text x="364" y="174"><tspan font-weight="700">6.</tspan><tspan x="377">Timing Gear Cover</tspan></text>
          <text x="364" y="188"><tspan font-weight="700">7.</tspan><tspan x="377">Intake Manifold</tspan></text>
          <text x="364" y="202"><tspan font-weight="700">8.</tspan><tspan x="377">Carburetor &amp; Cleaner</tspan></text>
          <text x="364" y="216"><tspan font-weight="700">9.</tspan><tspan x="377">Fan &amp; Pulley</tspan></text>
          <text x="364" y="230"><tspan font-weight="700">10.</tspan><tspan x="377">Oil Pan</tspan></text>
          <text x="364" y="244"><tspan font-weight="700">11.</tspan><tspan x="377">Valve Spring</tspan></text>
          <text x="364" y="258"><tspan font-weight="700">12.</tspan><tspan x="377">Cylinder Bore</tspan></text>
          <text x="364" y="272"><tspan font-weight="700">13.</tspan><tspan x="377">Water Jacket Plate</tspan></text>
          <text x="364" y="286"><tspan font-weight="700">14.</tspan><tspan x="377">Generator</tspan></text>
          <text x="364" y="300"><tspan font-weight="700">15.</tspan><tspan x="377">Oil Drain Plug</tspan></text>
        </g>
        <path d="M365 308h122" stroke="#33342e" stroke-width=".55"/>
        <text x="425" y="317" text-anchor="middle" class="tiny" font-style="italic">Numbers correspond to assembly view</text>
      </g>

      <!-- Notes block -->
      <g>
        <rect x="354" y="332" width="143" height="66" fill="#f4efdc" fill-opacity=".88" stroke="#20211d" stroke-width=".9"/>
        <text x="360" y="343" class="technical" font-size="7" font-weight="800">ASSEMBLY NOTES</text>
        <path d="M359 347h132" stroke="#33342e" stroke-width=".45"/>
        <text x="360" y="357" class="tiny">A. Coat bearings with engine oil.</text>
        <text x="360" y="366" class="tiny">B. Stagger piston ring gaps 120°.</text>
        <text x="360" y="375" class="tiny">C. Tighten heads in sequence.</text>
        <text x="360" y="384" class="tiny">D. Recheck hot after first run.</text>
        <text x="360" y="393" class="tiny" font-weight="700">CLEARANCE: .0025–.0030 IN.</text>
      </g>

      <!-- Torque specification table -->
      <g>
        <rect x="20" y="410" width="322" height="77" fill="#f4efdc" fill-opacity=".9" stroke="#1e1f1c" stroke-width="1.05"/>
        <rect x="24" y="414" width="314" height="69" fill="none" stroke="#555449" stroke-width=".35"/>
        <rect x="20" y="410" width="322" height="15" fill="#d9d4bf" stroke="#1e1f1c" stroke-width=".8"/>
        <text x="181" y="420.5" text-anchor="middle" class="technical" font-size="8.2" font-weight="800" letter-spacing="1.1">TORQUE SPECIFICATIONS</text>
        <path d="M20 438h322M20 450h322M20 462h322M20 474h322M199 425v62" stroke="#34352f" stroke-width=".55"/>
        <text x="28" y="434" class="technical" font-size="5.8" font-weight="700">PART / FASTENER</text>
        <text x="207" y="434" class="technical" font-size="5.8" font-weight="700">TORQUE VALUE</text>
        <g class="technical" font-size="6">
          <text x="28" y="446">Head Bolts</text><text x="207" y="446">65–70 ft-lbs</text>
          <text x="28" y="458">Main Bearing Caps</text><text x="207" y="458">80–85 ft-lbs</text>
          <text x="28" y="470">Connecting Rod Nuts</text><text x="207" y="470">40–45 ft-lbs</text>
          <text x="28" y="482">Flywheel Bolts / Oil Pan</text><text x="207" y="482">75–80 / 12–15 ft-lbs</text>
        </g>
      </g>

      <!-- inspection stamp -->
      <g transform="translate(425 442) rotate(-8)" opacity=".45">
        <ellipse cx="0" cy="0" rx="44" ry="22" fill="none" stroke="#7c2e24" stroke-width="1.2"/>
        <ellipse cx="0" cy="0" rx="39" ry="18" fill="none" stroke="#7c2e24" stroke-width=".45"/>
        <text x="0" y="-3" text-anchor="middle" font-family="serif" font-size="7" font-weight="700" fill="#7c2e24">ENGINEERING</text>
        <text x="0" y="6" text-anchor="middle" font-family="serif" font-size="8" font-weight="700" fill="#7c2e24">APPROVED</text>
      </g>

      <path d="M20 493H492" stroke="#292a25" stroke-width=".55"/>
      <text x="20" y="501" class="technical" font-size="4.6">SERVICE DEPARTMENT • DEARBORN, MICHIGAN • PRINTED IN U.S.A.</text>
      <text x="492" y="501" text-anchor="end" class="technical" font-size="4.55">Manual P/N 49-F-ENG-01, Copyright 1948, Dearborn Motor Company</text>
    </g>

    <rect width="512" height="512" fill="transparent" filter="url(#paperNoise)" pointer-events="none" opacity=".32"/>
  `;
  stage.appendChild(svg);
}