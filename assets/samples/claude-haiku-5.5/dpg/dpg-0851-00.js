async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <filter id="grime" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="6"/>
    </filter>
    <filter id="softBlur" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.2"/>
    </filter>
    <filter id="noise" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="7" result="n"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.32  0 0 0 0 0.28  0 0 0 -1.6 0.9"/>
    </filter>
    <filter id="wallNoise" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="4" seed="3" result="t"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.47  0 0 0 0 0.42  0 0 0 0.35 0"/>
    </filter>
    <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f4f3ef"/>
      <stop offset="1" stop-color="#dcdad4"/>
    </linearGradient>
    <linearGradient id="doorGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#19913f"/>
      <stop offset="0.5" stop-color="#2fd35e"/>
      <stop offset="1" stop-color="#17a246"/>
    </linearGradient>
    <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8f8c86"/>
      <stop offset="1" stop-color="#5f5d59"/>
    </linearGradient>
    <linearGradient id="leather" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4a3424"/>
      <stop offset="0.6" stop-color="#2a1d14"/>
      <stop offset="1" stop-color="#1a110b"/>
    </linearGradient>
  </defs>

  <!-- Wall -->
  <rect x="0" y="0" width="512" height="512" fill="url(#wallGrad)"/>
  <rect x="0" y="0" width="512" height="512" fill="#000" filter="url(#wallNoise)" opacity="0.6"/>

  <!-- Wall grime smudges -->
  <g filter="url(#grime)">
    <ellipse cx="60" cy="90" rx="50" ry="35" fill="#8a837a" opacity="0.35"/>
    <ellipse cx="180" cy="160" rx="40" ry="60" fill="#7d7568" opacity="0.3"/>
    <ellipse cx="420" cy="80" rx="60" ry="30" fill="#6e675d" opacity="0.3"/>
    <ellipse cx="470" cy="260" rx="35" ry="70" fill="#857e72" opacity="0.35"/>
    <ellipse cx="100" cy="300" rx="45" ry="40" fill="#7a7266" opacity="0.3"/>
    <ellipse cx="230" cy="40" rx="70" ry="22" fill="#6f685e" opacity="0.3"/>
    <ellipse cx="30" cy="200" rx="25" ry="60" fill="#8c857b" opacity="0.3"/>
  </g>

  <!-- Vertical drip streaks -->
  <g filter="url(#softBlur)" fill="none" stroke="#6b645a" stroke-linecap="round">
    <path d="M140 60 Q146 120 138 180" stroke-width="5" opacity="0.35"/>
    <path d="M165 40 Q170 90 162 130" stroke-width="3" opacity="0.3"/>
    <path d="M30 120 Q36 180 28 240" stroke-width="4" opacity="0.3"/>
    <path d="M470 150 Q476 210 466 260" stroke-width="6" opacity="0.3"/>
    <path d="M410 330 Q414 380 406 410" stroke-width="4" opacity="0.3"/>
    <path d="M70 360 Q74 395 68 420" stroke-width="3" opacity="0.25"/>
    <path d="M500 40 Q494 90 500 120" stroke-width="5" opacity="0.3"/>
  </g>

  <!-- Scuff marks near base of wall -->
  <g filter="url(#softBlur)" fill="#4f4a43" opacity="0.35">
    <ellipse cx="240" cy="430" rx="30" ry="6"/>
    <ellipse cx="380" cy="425" rx="22" ry="5"/>
    <ellipse cx="300" cy="300" rx="10" ry="18"/>
  </g>

  <!-- Door frame -->
  <rect x="236" y="104" width="140" height="338" fill="#d8d6cf"/>
  <rect x="236" y="104" width="140" height="338" fill="none" stroke="#9d9a92" stroke-width="3"/>

  <!-- Green door -->
  <rect x="246" y="114" width="120" height="326" fill="url(#doorGrad)"/>
  <rect x="246" y="114" width="120" height="326" fill="#000" filter="url(#noise)" opacity="0.25"/>
  <!-- Door panels -->
  <g fill="none" stroke="#0f6e2d" stroke-width="3" opacity="0.8">
    <rect x="262" y="136" width="88" height="130" rx="2"/>
    <rect x="262" y="288" width="88" height="138" rx="2"/>
  </g>
  <g fill="none" stroke="#5be384" stroke-width="1.5" opacity="0.5">
    <rect x="265" y="139" width="82" height="124" rx="2"/>
    <rect x="265" y="291" width="82" height="132" rx="2"/>
  </g>
  <!-- Door grime on green -->
  <g filter="url(#softBlur)" opacity="0.35">
    <path d="M300 120 Q306 200 298 260" stroke="#0d5a24" stroke-width="6" fill="none"/>
    <path d="M340 300 Q346 350 338 430" stroke="#0d5a24" stroke-width="5" fill="none"/>
    <ellipse cx="270" cy="380" rx="18" ry="30" fill="#0c4d20"/>
  </g>
  <!-- Handle and plate -->
  <rect x="326" y="290" width="18" height="6" rx="3" fill="#c9a84c"/>
  <rect x="326" y="302" width="18" height="6" rx="3" fill="#c9a84c"/>
  <rect x="318" y="282" width="6" height="30" rx="2" fill="#b49440"/>
  <rect x="264" y="330" width="14" height="6" fill="#b49440"/>

  <!-- Step / threshold -->
  <rect x="230" y="438" width="150" height="10" fill="#b9b6ae"/>

  <!-- Ground -->
  <rect x="0" y="446" width="512" height="66" fill="url(#ground)"/>
  <rect x="0" y="446" width="512" height="66" fill="#000" filter="url(#noise)" opacity="0.3"/>

  <!-- Bicycle shadow -->
  <ellipse cx="150" cy="452" rx="120" ry="10" fill="#000" opacity="0.35" filter="url(#softBlur)"/>

  <!-- Bicycle: wheels -->
  <g fill="none" stroke="#111" stroke-width="7">
    <circle cx="82" cy="380" r="56"/>
    <circle cx="214" cy="380" r="56"/>
  </g>
  <g fill="none" stroke="#3a3a3a" stroke-width="1.5" opacity="0.7">
    <circle cx="82" cy="380" r="52"/>
    <circle cx="214" cy="380" r="52"/>
  </g>
  <!-- Spokes -->
  <g stroke="#4a4a4a" stroke-width="1" opacity="0.8">
    <line x1="82" y1="380" x2="82" y2="326"/>
    <line x1="82" y1="380" x2="134" y2="380"/>
    <line x1="82" y1="380" x2="30" y2="380"/>
    <line x1="82" y1="380" x2="104" y2="332"/>
    <line x1="82" y1="380" x2="60" y2="332"/>
    <line x1="82" y1="380" x2="112" y2="425"/>
    <line x1="82" y1="380" x2="52" y2="425"/>
    <line x1="214" y1="380" x2="214" y2="326"/>
    <line x1="214" y1="380" x2="266" y2="380"/>
    <line x1="214" y1="380" x2="162" y2="380"/>
    <line x1="214" y1="380" x2="236" y2="332"/>
    <line x1="214" y1="380" x2="192" y2="332"/>
    <line x1="214" y1="380" x2="244" y2="425"/>
    <line x1="214" y1="380" x2="184" y2="425"/>
  </g>
  <!-- Hubs -->
  <circle cx="82" cy="380" r="6" fill="#222"/>
  <circle cx="214" cy="380" r="6" fill="#222"/>

  <!-- Bicycle frame (black) -->
  <g stroke="#0d0d0d" stroke-linecap="round" fill="none">
    <!-- Chainstays -->
    <line x1="82" y1="380" x2="146" y2="380" stroke-width="7"/>
    <!-- Seat stays -->
    <line x1="82" y1="380" x2="128" y2="262" stroke-width="6"/>
    <!-- Seat tube -->
    <line x1="146" y1="380" x2="132" y2="262" stroke-width="8"/>
    <!-- Top tube -->
    <line x1="132" y1="268" x2="196" y2="282" stroke-width="8"/>
    <!-- Down tube -->
    <line x1="146" y1="380" x2="196" y2="292" stroke-width="9"/>
    <!-- Fork -->
    <line x1="200" y1="292" x2="214" y2="380" stroke-width="7"/>
    <!-- Head tube -->
    <line x1="194" y1="278" x2="202" y2="298" stroke-width="11"/>
    <!-- Handlebar stem and bars -->
    <line x1="196" y1="282" x2="206" y2="258" stroke-width="7"/>
    <path d="M206 258 Q214 252 226 256" stroke-width="6"/>
    <!-- Seat post -->
    <line x1="132" y1="262" x2="128" y2="246" stroke-width="5" stroke="#2a2a2a"/>
  </g>

  <!-- Grips -->
  <g stroke="#050505" stroke-width="10" stroke-linecap="round">
    <line x1="226" y1="256" x2="234" y2="252"/>
  </g>
  <rect x="222" y="249" width="5" height="12" fill="#050505" transform="rotate(-20 224 255)"/>

  <!-- Saddle (worn leather) -->
  <path d="M104 238 Q120 226 146 230 Q164 234 168 244 Q160 252 140 252 Q116 252 104 238 Z" fill="url(#leather)"/>
  <path d="M112 240 Q128 234 150 236" stroke="#6b4a33" stroke-width="2" fill="none" opacity="0.6"/>
  <path d="M120 246 Q140 244 158 244" stroke="#8a6447" stroke-width="1.5" fill="none" opacity="0.4"/>
  <!-- Worn highlights & scuffs on saddle -->
  <ellipse cx="128" cy="236" rx="10" ry="3" fill="#8a6447" opacity="0.35"/>
  <ellipse cx="150" cy="240" rx="6" ry="2" fill="#7a5638" opacity="0.3"/>

  <!-- Pedals & crank -->
  <circle cx="146" cy="380" r="16" fill="none" stroke="#1a1a1a" stroke-width="3"/>
  <circle cx="146" cy="380" r="5" fill="#111"/>
  <line x1="146" y1="380" x2="128" y2="398" stroke="#111" stroke-width="5" stroke-linecap="round"/>
  <line x1="146" y1="380" x2="164" y2="362" stroke="#111" stroke-width="5" stroke-linecap="round"/>
  <rect x="118" y="396" width="18" height="5" rx="2" fill="#0a0a0a"/>
  <rect x="158" y="356" width="18" height="5" rx="2" fill="#0a0a0a"/>

  <!-- Chain -->
  <line x1="82" y1="372" x2="130" y2="370" stroke="#222" stroke-width="2"/>
  <line x1="82" y1="388" x2="130" y2="388" stroke="#222" stroke-width="2"/>

  <!-- Grime on bike and wall overlay -->
  <g filter="url(#softBlur)" opacity="0.25" fill="#777">
    <ellipse cx="60" cy="420" rx="20" ry="6"/>
    <ellipse cx="240" cy="410" rx="14" ry="5"/>
  </g>

  <!-- Global subtle noise -->
  <rect x="0" y="0" width="512" height="512" fill="#000" filter="url(#noise)" opacity="0.12"/>
</svg>`;

  stage.insertAdjacentHTML("beforeend", svg);
}