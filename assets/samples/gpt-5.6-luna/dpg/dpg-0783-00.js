async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#6f3825;";

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.innerHTML = `
  <defs>
    <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#9a5335"/>
      <stop offset=".45" stop-color="#6e3828"/>
      <stop offset="1" stop-color="#4d2922"/>
    </linearGradient>
    <linearGradient id="brickA" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#a75c3c"/><stop offset=".48" stop-color="#87452f"/><stop offset="1" stop-color="#633126"/>
    </linearGradient>
    <linearGradient id="brickB" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#b36a43"/><stop offset=".5" stop-color="#8e4930"/><stop offset="1" stop-color="#663328"/>
    </linearGradient>
    <linearGradient id="greenFace" x1=".15" y1="0" x2=".85" y2="1">
      <stop stop-color="#4f8661"/><stop offset=".42" stop-color="#27563f"/><stop offset="1" stop-color="#122f29"/>
    </linearGradient>
    <radialGradient id="gold" cx=".35" cy=".25">
      <stop stop-color="#fff3a0"/><stop offset=".25" stop-color="#e8c85d"/><stop offset=".7" stop-color="#9f6b25"/><stop offset="1" stop-color="#563617"/>
    </radialGradient>
    <linearGradient id="stone" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#c4a17b"/><stop offset=".5" stop-color="#856346"/><stop offset="1" stop-color="#493629"/>
    </linearGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#172d36"/><stop offset=".45" stop-color="#41666a"/><stop offset=".7" stop-color="#152b31"/><stop offset="1" stop-color="#0b171d"/>
    </linearGradient>
    <pattern id="bricks" width="112" height="56" patternUnits="userSpaceOnUse">
      <rect width="112" height="56" fill="url(#wall)"/>
      <path d="M0 2H112M0 54H112M2 0V28M56 0V28M110 0V28M28 28V56M84 28V56" fill="none" stroke="#3d241e" stroke-width="5" opacity=".8"/>
      <path d="M2 4H110M4 51H110M5 5V25M59 5V25M105 5V25M31 32V52M87 32V52" fill="none" stroke="#c0794d" stroke-width="1.3" opacity=".42"/>
    </pattern>
    <filter id="shadow" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="7"/>
    </filter>
    <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2"/>
    </filter>
    <filter id="faceTexture">
      <feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="7" result="n"/>
      <feColorMatrix in="n" values="0 0 0 0 .08 0 0 0 0 .18 0 0 0 0 .12 0 0 0 .28 0"/>
      <feBlend in="SourceGraphic" mode="multiply"/>
    </filter>
    <clipPath id="clockClip"><circle cx="218" cy="255" r="135"/></clipPath>
    <clipPath id="windowClip"><path d="M402 342V207a43 43 0 0 1 86 0v135z"/></clipPath>
  </defs>

  <rect width="512" height="512" fill="url(#wall)"/>
  <rect width="512" height="512" fill="url(#bricks)" opacity=".86"/>
  <path d="M0 390Q150 370 290 395T512 380V512H0Z" fill="#321d1b" opacity=".18"/>
  <g opacity=".2" filter="url(#soft)" fill="#281617">
    <ellipse cx="213" cy="404" rx="166" ry="24"/>
    <ellipse cx="443" cy="358" rx="64" ry="15"/>
  </g>

  <!-- window recess and arched stone surround -->
  <path d="M393 351V207a52 52 0 0 1 104 0v144z" fill="#3a241f" opacity=".8"/>
  <path d="M397 348V207a48 48 0 0 1 96 0v141z" fill="none" stroke="url(#stone)" stroke-width="11"/>
  <path d="M405 342V208a40 40 0 0 1 80 0v134z" fill="#101b1d" stroke="#c29b70" stroke-width="3"/>
  <g clip-path="url(#windowClip)">
    <rect x="402" y="165" width="86" height="185" fill="url(#glass)"/>
    <path d="M410 319Q443 258 483 188M403 245Q445 218 490 191" stroke="#9bb1a5" stroke-width="3" opacity=".2"/>
    <g stroke="#b59668" stroke-width="5" opacity=".9">
      <path d="M423 161V350M465 161V350"/>
      <path d="M398 236H493M398 286H493"/>
    </g>
    <g stroke="#3d3027" stroke-width="2">
      <path d="M423 161V350M465 161V350M398 236H493M398 286H493"/>
    </g>
    <path d="M446 157V350" stroke="#d5b078" stroke-width="2" opacity=".6"/>
    <path d="M403 208Q443 159 487 208" fill="none" stroke="#bea176" stroke-width="4"/>
  </g>
  <path d="M400 349H490" stroke="#39261f" stroke-width="9"/>
  <path d="M398 348H490" stroke="#c5a176" stroke-width="3"/>

  <!-- clock shadow and mounting rim -->
  <circle cx="218" cy="263" r="151" fill="#241816" opacity=".72" filter="url(#shadow)"/>
  <circle cx="218" cy="255" r="149" fill="#34251e" stroke="#241814" stroke-width="5"/>
  <circle cx="218" cy="255" r="145" fill="url(#gold)" stroke="#d2a94b" stroke-width="3"/>
  <circle cx="218" cy="255" r="139" fill="#3d291e" stroke="#5f3c1e" stroke-width="4"/>
  <circle cx="218" cy="255" r="133" fill="url(#greenFace)" filter="url(#faceTexture)"/>
  <circle cx="218" cy="255" r="130" fill="none" stroke="#a6b986" stroke-width="2" opacity=".35"/>
  <circle cx="218" cy="255" r="124" fill="none" stroke="#102d27" stroke-width="3" opacity=".8"/>

  <!-- ornamental clock face -->
  <g clip-path="url(#clockClip)">
    <path d="M102 166Q218 92 335 167" fill="none" stroke="#a7bc86" stroke-width="2" opacity=".15"/>
    <path d="M108 340Q218 399 329 338" fill="none" stroke="#061b1c" stroke-width="3" opacity=".25"/>
  </g>
  <g fill="url(#gold)" stroke="#5b3b19" stroke-width="1.2" paint-order="stroke" font-family="Georgia,serif" font-weight="bold" font-size="29" text-anchor="middle">
    <text x="218" y="151">XII</text>
    <text x="278" y="168">I</text>
    <text x="316" y="207">II</text>
    <text x="329" y="265">III</text>
    <text x="314" y="322">IV</text>
    <text x="271" y="363">V</text>
    <text x="218" y="378">VI</text>
    <text x="165" y="363">VII</text>
    <text x="121" y="322">VIII</text>
    <text x="107" y="265">IX</text>
    <text x="121" y="207">X</text>
    <text x="158" y="168">XI</text>
  </g>
  <g fill="#e4c766" opacity=".9">
    <circle cx="218" cy="128" r="3"/><circle cx="281.5" cy="145" r="3"/>
    <circle cx="327" cy="191" r="3"/><circle cx="345" cy="255" r="3"/>
    <circle cx="327" cy="319" r="3"/><circle cx="281.5" cy="365" r="3"/>
    <circle cx="218" cy="382" r="3"/><circle cx="154.5" cy="365" r="3"/>
    <circle cx="109" cy="319" r="3"/><circle cx="91" cy="255" r="3"/>
    <circle cx="109" cy="191" r="3"/><circle cx="154.5" cy="145" r="3"/>
  </g>

  <!-- hands -->
  <g transform="rotate(10 218 255)">
    <path d="M211 255L205 184Q218 174 231 184L225 255Z" fill="#d7b75b" stroke="#563a1d" stroke-width="3"/>
    <path d="M218 255L277 226L281 237L220 263Z" fill="#d9bd69" stroke="#51351b" stroke-width="3"/>
  </g>
  <circle cx="218" cy="255" r="13" fill="url(#gold)" stroke="#4b321a" stroke-width="3"/>
  <circle cx="218" cy="255" r="4" fill="#fff0a1"/>
  <path d="M129 151Q170 120 218 119" fill="none" stroke="#fff2b0" stroke-width="3" opacity=".28" stroke-linecap="round"/>
  <path d="M111 177Q126 151 151 137" fill="none" stroke="#fff3b4" stroke-width="2" opacity=".2" stroke-linecap="round"/>
  <circle cx="218" cy="255" r="145" fill="none" stroke="#f4d478" stroke-width="2" opacity=".45"/>
  `;

  stage.appendChild(svg);
}