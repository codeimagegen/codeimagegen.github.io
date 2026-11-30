<script>
async function render(stage) {
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#dedcd6"/>
      <stop offset="1" stop-color="#c6c4be"/>
    </linearGradient>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#b3b1a9"/>
      <stop offset="1" stop-color="#8b897f"/>
    </linearGradient>
    <linearGradient id="bearBody" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#3d3d3d"/>
      <stop offset="0.45" stop-color="#161616"/>
      <stop offset="1" stop-color="#020202"/>
    </linearGradient>
    <radialGradient id="bearHead" cx="0.35" cy="0.3" r="1">
      <stop offset="0" stop-color="#484848"/>
      <stop offset="0.55" stop-color="#131313"/>
      <stop offset="1" stop-color="#010101"/>
    </radialGradient>
    <linearGradient id="boxFront" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fbfaf7"/>
      <stop offset="1" stop-color="#e2e1dc"/>
    </linearGradient>
    <linearGradient id="boxSide" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#cfcdc7"/>
      <stop offset="1" stop-color="#b0aea7"/>
    </linearGradient>
    <linearGradient id="boxTop" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="1" stop-color="#e9e8e3"/>
    </linearGradient>
    <radialGradient id="vig" cx="0.5" cy="0.45" r="0.75">
      <stop offset="0.55" stop-color="rgba(0,0,0,0)"/>
      <stop offset="1" stop-color="rgba(0,0,0,0.22)"/>
    </radialGradient>
    <filter id="soft" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="6"/>
    </filter>
    <filter id="soft2" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="3"/>
    </filter>
  </defs>

  <!-- backdrop -->
  <rect x="0" y="0" width="512" height="512" fill="url(#wall)"/>
  <rect x="0" y="418" width="512" height="94" fill="url(#floor)"/>
  <rect x="0" y="416" width="512" height="4" fill="#a5a39b" opacity="0.6"/>

  <!-- contact shadows -->
  <ellipse cx="152" cy="449" rx="98" ry="17" fill="#000" opacity="0.28" filter="url(#soft)"/>
  <ellipse cx="378" cy="453" rx="118" ry="17" fill="#000" opacity="0.28" filter="url(#soft)"/>

  <!-- ================= BOX ================= -->
  <g>
    <!-- top face -->
    <polygon points="280,95 460,95 484,110 304,110" fill="url(#boxTop)" stroke="#9c9a93" stroke-width="0.8"/>
    <!-- side face -->
    <polygon points="460,95 484,110 484,458 460,446" fill="url(#boxSide)" stroke="#9c9a93" stroke-width="0.8"/>
    <!-- front face -->
    <rect x="280" y="95" width="180" height="351" fill="url(#boxFront)" stroke="#9c9a93" stroke-width="0.8"/>

    <!-- front graphics -->
    <text x="370" y="134" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="25" letter-spacing="2" fill="#141414">BE@RBRICK<tspan dy="-9" font-size="11">\u2122</tspan></text>
    <text x="370" y="158" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="15" fill="#3a3a3a">15th Anniversary</text>
    <line x1="302" y1="170" x2="438" y2="170" stroke="#9a9891" stroke-width="0.8"/>

    <!-- bear line-art on box -->
    <g fill="none" stroke="#151515" stroke-width="2.4" stroke-linecap="round">
      <circle cx="346" cy="200" r="12"/>
      <circle cx="394" cy="200" r="12"/>
      <circle cx="370" cy="228" r="34"/>
      <ellipse cx="370" cy="294" rx="21" ry="25"/>
      <rect x="340" y="260" width="60" height="70" rx="17"/>
      <rect x="326" y="264" width="13" height="48" rx="6.5"/>
      <rect x="401" y="264" width="13" height="48" rx="6.5"/>
      <rect x="345" y="327" width="14" height="30" rx="7"/>
      <rect x="381" y="327" width="14" height="30" rx="7"/>
      <!-- simple face marks -->
      <circle cx="358" cy="222" r="1.6" fill="#151515" stroke="none"/>
      <circle cx="382" cy="222" r="1.6" fill="#151515" stroke="none"/>
      <ellipse cx="370" cy="234" rx="7" ry="5" stroke-width="1.6"/>
    </g>

    <!-- credits -->
    <text x="370" y="386" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="10" letter-spacing="0.5" fill="#4a4a46">Puckele Odes Buicking \u2022 Mealibs</text>
    <text x="370" y="403" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="10" letter-spacing="0.5" fill="#4a4a46">Cimenes de Baimares \u2022 Choff Morissy</text>

    <!-- faux barcode -->
    <rect x="298" y="416" width="52" height="15" fill="#141414"/>
    <g stroke="#fbfaf7" stroke-width="1.4">
      <line x1="302" y1="416" x2="302" y2="431"/>
      <line x1="306" y1="416" x2="306" y2="431"/>
      <line x1="311" y1="416" x2="311" y2="431"/>
      <line x1="317" y1="416" x2="317" y2="431"/>
      <line x1="320" y1="416" x2="320" y2="431"/>
      <line x1="326" y1="416" x2="326" y2="431"/>
      <line x1="331" y1="416" x2="331" y2="431"/>
      <line x1="337" y1="416" x2="337" y2="431"/>
      <line x1="341" y1="416" x2="341" y2="431"/>
    </g>
    <text x="362" y="427" font-family="Helvetica, Arial, sans-serif" font-size="7" fill="#5a5952">\u00a9 2015</text>
  </g>

  <!-- ================= BEAR FIGURINE ================= -->
  <g>
    <!-- ears -->
    <circle cx="103" cy="140" r="26" fill="url(#bearBody)"/>
    <circle cx="197" cy="140" r="26" fill="url(#bearBody)"/>
    <ellipse cx="97" cy="133" rx="10" ry="7" fill="#5a5a5a" opacity="0.28" filter="url(#soft2)"/>
    <ellipse cx="191" cy="133" rx="10" ry="7" fill="#5a5a5a" opacity="0.28" filter="url(#soft2)"/>

    <!-- legs -->
    <rect x="110" y="378" width="34" height="70" rx="16" fill="url(#bearBody)"/>
    <rect x="156" y="378" width="34" height="70" rx="16" fill="url(#bearBody)"/>
    <ellipse cx="127" cy="442" rx="17" ry="8" fill="#0a0a0a"/>
    <ellipse cx="173" cy="442" rx="17" ry="8" fill="#0a0a0a"/>
    <ellipse cx="122" cy="440" rx="9" ry="4" fill="#575757" opacity="0.35" filter="url(#soft2)"/>
    <ellipse cx="168" cy="440" rx="9" ry="4" fill="#575757" opacity="0.35" filter="url(#soft2)"/>

    <!-- arms -->
    <rect x="74" y="272" width="27" height="98" rx="13.5" fill="url(#bearBody)"/>
    <rect x="199" y="272" width="27" height="98" rx="13.5" fill="url(#bearBody)"/>
    <ellipse cx="85" cy="284" rx="6" ry="14" fill="#565656" opacity="0.3" filter="url(#soft2)"/>
    <ellipse cx="210" cy="284" rx="6" ry="14" fill="#565656" opacity="0.3" filter="url(#soft2)"/>

    <!-- torso -->
    <rect x="94" y="260" width="112" height="132" rx="36" fill="url(#bearBody)"/>
    <ellipse cx="150" cy="332" rx="43" ry="54" fill="#1f1f1f"/>
    <ellipse cx="136" cy="308" rx="20" ry="30" fill="#4c4c4c" opacity="0.22" filter="url(#soft2)"/>

    <!-- chest text -->
    <text x="150" y="372" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="10.5" letter-spacing="1.5" fill="#4e4e4e">BE@RBRICK\u2122</text>
    <text x="150" y="384" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="8" fill="#454545">15th Anniversary</text>

    <!-- head -->
    <circle cx="150" cy="196" r="73" fill="url(#bearHead)"/>
    <ellipse cx="124" cy="162" rx="26" ry="18" fill="#5f5f5f" opacity="0.28" filter="url(#soft2)"/>
    <ellipse cx="150" cy="220" rx="30" ry="21" fill="#232323"/>
    <!-- face -->
    <circle cx="124" cy="188" r="5.5" fill="#0b0b0b"/>
    <circle cx="176" cy="188" r="5.5" fill="#0b0b0b"/>
    <circle cx="125.5" cy="186.5" r="1.4" fill="#6b6b6b" opacity="0.7"/>
    <circle cx="177.5" cy="186.5" r="1.4" fill="#6b6b6b" opacity="0.7"/>
    <ellipse cx="150" cy="212" rx="9" ry="6" fill="#000"/>
    <path d="M150,218 v6 M150,224 q-7,6 -13,2 M150,224 q7,6 13,2" stroke="#0a0a0a" stroke-width="2" fill="none" stroke-linecap="round"/>
    <!-- ear seams on head -->
    <path d="M118,138 q-6,14 0,26" stroke="#000" stroke-width="1.5" fill="none" opacity="0.5"/>
    <path d="M182,138 q6,14 0,26" stroke="#000" stroke-width="1.5" fill="none" opacity="0.5"/>
    <!-- seam lines -->
    <path d="M150,268 v10" stroke="#000" stroke-width="1.2" opacity="0.4"/>
  </g>

  <!-- vignette -->
  <rect x="0" y="0" width="512" height="512" fill="url(#vig)"/>
</svg>`;

  stage.innerHTML = svg;
  return stage;
}
</script>