async function render(stage) {
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.style.display = "block";
  svg.style.backgroundColor = "#7ec8e3";
  svg.style.fontFamily = "'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

  svg.innerHTML = `
    <defs>
      <!-- Sky & Background Gradients -->
      <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#4ea8de" />
        <stop offset="65%" stop-color="#a9def9" />
        <stop offset="100%" stop-color="#e3f2fd" />
      </linearGradient>
      <radialGradient id="sunGlow" cx="15%" cy="15%" r="35%">
        <stop offset="0%" stop-color="#fff9c4" stop-opacity="0.9" />
        <stop offset="40%" stop-color="#fff59d" stop-opacity="0.4" />
        <stop offset="100%" stop-color="#fff59d" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="lawnGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#8bc34a" />
        <stop offset="40%" stop-color="#689f38" />
        <stop offset="100%" stop-color="#33691e" />
      </linearGradient>
      <linearGradient id="pathGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#d7ccc8" />
        <stop offset="100%" stop-color="#a1887f" />
      </linearGradient>

      <!-- House Gradients & Patterns -->
      <linearGradient id="wallYellow" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#fff176" />
        <stop offset="70%" stop-color="#ffd54f" />
        <stop offset="100%" stop-color="#ffca28" />
      </linearGradient>
      <linearGradient id="wallYellowDark" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#fbc02d" />
        <stop offset="100%" stop-color="#f57f17" />
      </linearGradient>
      <pattern id="siding" width="20" height="10" patternUnits="userSpaceOnUse">
        <rect width="20" height="9" fill="url(#wallYellow)" />
        <line x1="0" y1="9.5" x2="20" y2="9.5" stroke="#f57f17" stroke-width="1" stroke-opacity="0.35" />
        <line x1="0" y1="1" x2="20" y2="1" stroke="#ffffff" stroke-width="0.7" stroke-opacity="0.5" />
      </pattern>
      <pattern id="sidingShadow" width="20" height="10" patternUnits="userSpaceOnUse">
        <rect width="20" height="9" fill="#fbc02d" />
        <line x1="0" y1="9.5" x2="20" y2="9.5" stroke="#e65100" stroke-width="1" stroke-opacity="0.35" />
      </pattern>
      <linearGradient id="roofGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#8d4e35" />
        <stop offset="100%" stop-color="#5d2e1e" />
      </linearGradient>
      <pattern id="shingles" width="16" height="12" patternUnits="userSpaceOnUse">
        <rect width="16" height="12" fill="#6d3b27" />
        <path d="M0,6 L8,6 L8,12 L0,12 Z" fill="#7c432d" stroke="#4a2517" stroke-width="0.6"/>
        <path d="M8,6 L16,6 L16,12 L8,12 Z" fill="#633422" stroke="#4a2517" stroke-width="0.6"/>
        <path d="M-4,0 L4,0 L4,6 L-4,6 Z" fill="#633422" stroke="#4a2517" stroke-width="0.6"/>
        <path d="M4,0 L12,0 L12,6 L4,6 Z" fill="#753f2a" stroke="#4a2517" stroke-width="0.6"/>
        <path d="M12,0 L20,0 L20,6 L12,6 Z" fill="#633422" stroke="#4a2517" stroke-width="0.6"/>
      </pattern>
      <pattern id="brick" width="16" height="8" patternUnits="userSpaceOnUse">
        <rect width="16" height="8" fill="#bcaaa4" />
        <rect x="0.5" y="0.5" width="7" height="3" fill="#a14232" />
        <rect x="8.5" y="0.5" width="7" height="3" fill="#8f3829" />
        <rect x="-3.5" y="4.5" width="7" height="3" fill="#993b2b" />
        <rect x="4.5" y="4.5" width="7" height="3" fill="#b04b39" />
        <rect x="12.5" y="4.5" width="7" height="3" fill="#993b2b" />
      </pattern>
      <linearGradient id="windowGlass" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#29434e" />
        <stop offset="45%" stop-color="#455a64" />
        <stop offset="50%" stop-color="#81d4fa" stop-opacity="0.7" />
        <stop offset="55%" stop-color="#263238" />
        <stop offset="100%" stop-color="#1c313a" />
      </linearGradient>
      <linearGradient id="doorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#c62828" />
        <stop offset="100%" stop-color="#8e0000" />
      </linearGradient>

      <!-- Woman Gradients -->
      <linearGradient id="skinGrad" x1="20%" y1="0%" x2="80%" y2="100%">
        <stop offset="0%" stop-color="#ffdfc4" />
        <stop offset="60%" stop-color="#f0c097" />
        <stop offset="100%" stop-color="#dca273" />
      </linearGradient>
      <linearGradient id="skinShadow" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#c68652" />
        <stop offset="100%" stop-color="#dfaa82" />
      </linearGradient>
      <linearGradient id="hairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#4a2c18" />
        <stop offset="40%" stop-color="#331c0e" />
        <stop offset="70%" stop-color="#5c3820" />
        <stop offset="100%" stop-color="#241207" />
      </linearGradient>
      <linearGradient id="jacketGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#1e3c72" />
        <stop offset="50%" stop-color="#2a5298" />
        <stop offset="100%" stop-color="#112244" />
      </linearGradient>
      <linearGradient id="jacketLapel" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#2a5298" />
        <stop offset="100%" stop-color="#162b54" />
      </linearGradient>
      <linearGradient id="shirtGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="100%" stop-color="#dcdde1" />
      </linearGradient>

      <!-- Sign Gradients -->
      <linearGradient id="buySignGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#2ecc71" />
        <stop offset="100%" stop-color="#1b7943" />
      </linearGradient>
      <linearGradient id="rentSignGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#e74c3c" />
        <stop offset="100%" stop-color="#962d22" />
      </linearGradient>

      <!-- Filters -->
      <filter id="dropShadow" x="-15%" y="-15%" width="130%" height="130%">
        <feDropShadow dx="2" dy="4" stdDeviation="4" flood-color="#000000" flood-opacity="0.3" />
      </filter>
      <filter id="softShadow" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-color="#0a192f" flood-opacity="0.22" />
      </filter>
      <filter id="cloudBlur" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3" />
      </filter>
    </defs>

    <!-- ================= BACKGROUND / SKY ================= -->
    <rect width="512" height="360" fill="url(#skyGrad)" />
    <circle cx="75" cy="75" r="160" fill="url(#sunGlow)" />
    <circle cx="75" cy="75" r="35" fill="#fffde7" opacity="0.8" filter="url(#cloudBlur)" />

    <!-- Clouds -->
    <g fill="#ffffff" opacity="0.85">
      <path d="M350,70 Q365,50 385,60 Q410,45 430,65 Q450,65 455,80 Q460,95 440,98 L345,98 Q330,95 335,80 Q340,70 350,70 Z" />
      <path d="M50,140 Q65,125 80,135 Q100,120 115,138 Q130,138 135,150 L45,150 Q35,148 40,142 Z" opacity="0.7" />
      <path d="M210,45 Q220,35 235,42 Q250,32 265,45 L205,45 Z" opacity="0.6" />
    </g>

    <!-- Distant Trees -->
    <g fill="#558b2f">
      <circle cx="35" cy="255" r="55" />
      <circle cx="85" cy="240" r="65" />
      <circle cx="15" cy="220" r="45" fill="#689f38" />
      <circle cx="465" cy="245" r="60" />
      <circle cx="500" cy="215" r="55" fill="#689f38" />
      <circle cx="430" cy="260" r="45" fill="#33691e" />
    </g>

    <!-- ================= COZY YELLOW HOUSE ================= -->
    <g id="house" filter="url(#softShadow)">
      <!-- Chimney -->
      <rect x="355" y="75" width="34" height="80" fill="url(#brick)" stroke="#5d4037" stroke-width="0.8" />
      <rect x="351" y="70" width="42" height="7" rx="1" fill="#8d6e63" />
      <rect x="357" y="64" width="12" height="6" fill="#5d4037" />
      <rect x="374" y="64" width="12" height="6" fill="#5d4037" />

      <!-- Main Roof (Back) -->
      <polygon points="85,172 145,105 425,105 455,172" fill="url(#shingles)" stroke="#4a2517" stroke-width="1.5" />
      <!-- Roof Ridge Cap -->
      <rect x="143" y="102" width="284" height="6" rx="2" fill="#5d2e1e" />

      <!-- Main House Body (Siding) -->
      <rect x="105" y="168" width="325" height="145" fill="url(#siding)" stroke="#e65100" stroke-width="0.5" />
      <!-- Under-eave shadow -->
      <rect x="105" y="168" width="325" height="8" fill="#e65100" opacity="0.25" />

      <!-- White Corner Trims (Main Body) -->
      <rect x="105" y="168" width="10" height="145" fill="#fafafa" />
      <rect x="420" y="168" width="10" height="145" fill="#e0e0e0" />

      <!-- Left Gable Extension (Cozy Front Wing) -->
      <polygon points="100,175 185,95 270,175" fill="url(#siding)" stroke="#f57f17" stroke-width="0.5" />
      <rect x="108" y="172" width="154" height="142" fill="url(#siding)" />
      <!-- Extension Corner Trims -->
      <rect x="108" y="172" width="8" height="142" fill="#ffffff" />
      <rect x="254" y="172" width="8" height="142" fill="#f5f5f5" />

      <!-- Gable Roof Overhang & Fascia -->
      <polygon points="90,180 185,88 280,180 270,184 185,102 100,184" fill="#ffffff" filter="url(#softShadow)" />
      <polyline points="88,178 185,84 282,178" fill="none" stroke="#6d3b27" stroke-width="5" stroke-linecap="round" />

      <!-- Decorative Gable Vent (Round) -->
      <circle cx="185" cy="138" r="16" fill="#455a64" stroke="#ffffff" stroke-width="4" />
      <line x1="171" y1="133" x2="199" y2="133" stroke="#ffffff" stroke-width="2" />
      <line x1="169" y1="138" x2="201" y2="138" stroke="#ffffff" stroke-width="2" />
      <line x1="171" y1="143" x2="199" y2="143" stroke="#ffffff" stroke-width="2" />

      <!-- Left Wing Double Window -->
      <g transform="translate(135, 195)">
        <!-- Shutters -->
        <rect x="-20" y="0" width="18" height="68" rx="2" fill="#2e5a44" stroke="#1e3d2d" stroke-width="1" />
        <g stroke="#1e3d2d" stroke-width="1.2">
          <line x1="-17" y1="8" x2="-5" y2="8" /><line x1="-17" y1="13" x2="-5" y2="13" />
          <line x1="-17" y1="18" x2="-5" y2="18" /><line x1="-17" y1="23" x2="-5" y2="23" />
          <line x1="-17" y1="28" x2="-5" y2="28" /><line x1="-17" y1="40" x2="-5" y2="40" />
          <line x1="-17" y1="45" x2="-5" y2="45" /><line x1="-17" y1="50" x2="-5" y2="50" />
          <line x1="-17" y1="55" x2="-5" y2="55" /><line x1="-17" y1="60" x2="-5" y2="60" />
        </g>
        <rect x="102" y="0" width="18" height="68" rx="2" fill="#2e5a44" stroke="#1e3d2d" stroke-width="1" />
        <g stroke="#1e3d2d" stroke-width="1.2">
          <line x1="105" y1="8" x2="117" y2="8" /><line x1="105" y1="13" x2="117" y2="13" />
          <line x1="105" y1="18" x2="117" y2="18" /><line x1="105" y1="23" x2="117" y2="23" />
          <line x1="105" y1="28" x2="117" y2="28" /><line x1="105" y1="40" x2="117" y2="40" />
          <line x1="105" y1="45" x2="117" y2="45" /><line x1="105" y1="50" x2="117" y2="50" />
          <line x1="105" y1="55" x2="117" y2="55" /><line x1="105" y1="60" x2="117" y2="60" />
        </g>
        <!-- Outer Frame -->
        <rect x="0" y="-3" width="100" height="74" fill="#ffffff" stroke="#cfd8dc" stroke-width="1" />
        <!-- Left Pane -->
        <rect x="6" y="4" width="41" height="60" fill="url(#windowGlass)" />
        <!-- Warm interior curtain & glow -->
        <polygon points="6,4 22,4 14,64 6,64" fill="#fff8e1" opacity="0.65" />
        <polygon points="47,4 33,4 40,64 47,64" fill="#fff8e1" opacity="0.65" />
        <!-- Right Pane -->
        <rect x="53" y="4" width="41" height="60" fill="url(#windowGlass)" />
        <polygon points="53,4 68,4 60,64 53,64" fill="#fff8e1" opacity="0.65" />
        <polygon points="94,4 80,4 87,64 94,64" fill="#fff8e1" opacity="0.65" />
        <!-- Muntins (Grids) -->
        <g stroke="#ffffff" stroke-width="2.2">
          <line x1="6" y1="34" x2="47" y2="34" />
          <line x1="26.5" y1="4" x2="26.5" y2="64" />
          <line x1="53" y1="34" x2="94" y2="34" />
          <line x1="73.5" y1="4" x2="73.5" y2="64" />
        </g>
        <!-- Flower Box -->
        <polygon points="-4,69 104,69 99,83 1,83" fill="#ffffff" stroke="#b0bec5" stroke-width="1" />
        <!-- Flowers in Box -->
        <g>
          <path d="M2,70 Q15,58 30,68 Q50,55 70,68 Q85,58 98,70 Z" fill="#43a047" />
          <circle cx="15" cy="66" r="4" fill="#e91e63" /><circle cx="15" cy="66" r="1.5" fill="#ffeb3b" />
          <circle cx="28" cy="63" r="4.5" fill="#ff5722" /><circle cx="28" cy="63" r="1.5" fill="#ffeb3b" />
          <circle cx="42" cy="67" r="4" fill="#fff" /><circle cx="42" cy="67" r="1.5" fill="#ffeb3b" />
          <circle cx="56" cy="63" r="4.5" fill="#e91e63" /><circle cx="56" cy="63" r="1.5" fill="#ffeb3b" />
          <circle cx="72" cy="66" r="4" fill="#ab47bc" /><circle cx="72" cy="66" r="1.5" fill="#ffeb3b" />
          <circle cx="86" cy="64" r="4.5" fill="#ffeb3b" /><circle cx="86" cy="64" r="1.5" fill="#f57f17" />
        </g>
      </g>

      <!-- Front Porch Section (Right Side) -->
      <!-- Porch Interior Shadow -->
      <rect x="262" y="185" width="160" height="125" fill="url(#sidingShadow)" />

      <!-- Front Door -->
      <g transform="translate(278, 205)">
        <rect x="-5" y="-5" width="54" height="105" fill="#ffffff" stroke="#cfd8dc" stroke-width="1" />
        <rect x="0" y="0" width="44" height="100" fill="url(#doorGrad)" />
        <!-- Door Arch Window -->
        <path d="M8,26 A14,14 0 0,1 36,26 Z" fill="#ffecb3" stroke="#ffffff" stroke-width="2" />
        <line x1="22" y1="12" x2="22" y2="26" stroke="#ffffff" stroke-width="1.5" />
        <line x1="22" y1="26" x2="12" y2="16" stroke="#ffffff" stroke-width="1.5" />
        <line x1="22" y1="26" x2="32" y2="16" stroke="#ffffff" stroke-width="1.5" />
        <!-- Door Panels -->
        <rect x="8" y="34" width="12" height="24" fill="none" stroke="#6b0000" stroke-width="1.5" />
        <rect x="24" y="34" width="12" height="24" fill="none" stroke="#6b0000" stroke-width="1.5" />
        <rect x="8" y="64" width="12" height="24" fill="none" stroke="#6b0000" stroke-width="1.5" />
        <rect x="24" y="64" width="12" height="24" fill="none" stroke="#6b0000" stroke-width="1.5" />
        <!-- Brass Knocker & Handle -->
        <circle cx="38" cy="54" r="2.5" fill="#ffd54f" stroke="#ffa000" stroke-width="0.8" />
        <circle cx="22" cy="30" r="2" fill="#ffd54f" />
      </g>

      <!-- Porch Light -->
      <g transform="translate(335, 212)">
        <rect x="0" y="0" width="5" height="9" rx="1" fill="#263238" />
        <polygon points="-2,4 7,4 9,14 -4,14" fill="#fff59d" stroke="#263238" stroke-width="1.2" />
        <circle cx="2.5" cy="9" r="8" fill="#fff59d" opacity="0.4" filter="url(#cloudBlur)" />
      </g>

      <!-- Right Window (Under Porch) -->
      <g transform="translate(356, 205)">
        <rect x="-12" y="0" width="12" height="58" rx="1" fill="#2e5a44" />
        <rect x="46" y="0" width="12" height="58" rx="1" fill="#2e5a44" />
        <rect x="0" y="-2" width="46" height="62" fill="#ffffff" />
        <rect x="4" y="3" width="38" height="52" fill="url(#windowGlass)" />
        <line x1="4" y1="29" x2="42" y2="29" stroke="#ffffff" stroke-width="2" />
        <line x1="23" y1="3" x2="23" y2="55" stroke="#ffffff" stroke-width="2" />
      </g>

      <!-- Porch Roof Overhang -->
      <polygon points="258,185 270,162 435,162 442,185" fill="#7c432d" stroke="#4a2517" stroke-width="1" />
      <rect x="256" y="183" width="188" height="7" fill="#ffffff" />

      <!-- Porch Columns & Railing -->
      <g fill="#ffffff" stroke="#cfd8dc" stroke-width="0.8">
        <!-- Columns -->
        <rect x="262" y="190" width="9" height="118" />
        <rect x="260" y="190" width="13" height="5" />
        <rect x="260" y="303" width="13" height="5" />

        <rect x="336" y="190" width="9" height="118" />
        <rect x="334" y="190" width="13" height="5" />
        <rect x="334" y="303" width="13" height="5" />

        <rect x="420" y="190" width="9" height="118" />
        <rect x="418" y="190" width="13" height="5" />
        <rect x="418" y="303" width="13" height="5" />

        <!-- Railing (Right side of porch) -->
        <rect x="345" y="274" width="75" height="5" />
        <rect x="345" y="300" width="75" height="4" />
        <!-- Balusters -->
        <rect x="351" y="279" width="3" height="21" />
        <rect x="359" y="279" width="3" height="21" />
        <rect x="367" y="279" width="3" height="21" />
        <rect x="375" y="279" width="3" height="21" />
        <rect x="383" y="279" width="3" height="21" />
        <rect x="391" y="279" width="3" height="21" />
        <rect x="399" y="279" width="3" height="21" />
        <rect x="407" y="279" width="3" height="21" />
        <rect x="415" y="279" width="3" height="21" />
      </g>

      <!-- Porch Base & Steps -->
      <rect x="105" y="308" width="325" height="14" fill="#9e9e9e" />
      <rect x="265" y="308" width="78" height="6" fill="#cfd8dc" />
      <rect x="261" y="314" width="86" height="6" fill="#b0bec5" />
      <rect x="257" y="320" width="94" height="6" fill="#90a4ae" />
    </g>

    <!-- ================= YARD, FENCE & LANDSCAPING ================= -->
    <!-- Lawn -->
    <path d="M0,315 Q256,305 512,315 L512,512 L0,512 Z" fill="url(#lawnGrad)" />

    <!-- Stone Walkway -->
    <path d="M268,326 L340,326 Q360,410 430,512 L195,512 Q255,410 268,326 Z" fill="url(#pathGrad)" />
    <!-- Walkway Stones Detail -->
    <g fill="#bcaaa4" stroke="#8d6e63" stroke-width="0.8" opacity="0.65">
      <ellipse cx="300" cy="340" rx="22" ry="6" />
      <ellipse cx="285" cy="360" rx="18" ry="7" />
      <ellipse cx="322" cy="368" rx="20" ry="7" />
      <ellipse cx="295" cy="390" rx="26" ry="9" />
      <ellipse cx="330" cy="415" rx="24" ry="10" />
    </g>

    <!-- Bushes & Hydrangeas -->
    <g filter="url(#softShadow)">
      <!-- Left Bushes -->
      <path d="M75,322 Q70,290 98,292 Q115,275 138,292 Q160,285 168,305 Q185,295 198,315 L75,322 Z" fill="#388e3c" />
      <path d="M160,322 Q165,295 190,298 Q215,282 235,302 Q255,298 258,322 Z" fill="#4caf50" />
      <!-- Right Bushes -->
      <path d="M350,324 Q360,295 385,300 Q410,280 435,300 Q460,292 468,324 Z" fill="#388e3c" />
      <!-- Flowers on Bushes -->
      <circle cx="105" cy="305" r="7" fill="#f48fb1" />
      <circle cx="128" cy="298" r="8" fill="#f06292" />
      <circle cx="195" cy="308" r="7" fill="#ce93d8" />
      <circle cx="222" cy="305" r="8" fill="#ba68c8" />
      <circle cx="385" cy="310" r="8" fill="#90caf9" />
      <circle cx="415" cy="303" r="9" fill="#64b5f6" />
      <circle cx="442" cy="312" r="7" fill="#90caf9" />
    </g>

    <!-- White Picket Fence -->
    <g id="fence" filter="url(#softShadow)" fill="#ffffff" stroke="#dcdde1" stroke-width="1">
      <!-- Left Fence Rails -->
      <rect x="-10" y="315" width="160" height="6" />
      <rect x="-10" y="342" width="160" height="6" />
      <!-- Left Pickets -->
      <path d="M5,298 L12,290 L19,298 L19,358 L5,358 Z" />
      <path d="M27,298 L34,290 L41,298 L41,358 L27,358 Z" />
      <path d="M49,298 L56,290 L63,298 L63,358 L49,358 Z" />
      <path d="M71,298 L78,290 L85,298 L85,358 L71,358 Z" />
      <path d="M93,298 L100,290 L107,298 L107,358 L93,358 Z" />
      <path d="M115,298 L122,290 L129,298 L129,358 L115,358 Z" />
      <path d="M137,298 L144,290 L151,298 L151,358 L137,358 Z" />

      <!-- Right Fence Rails -->
      <rect x="370" y="315" width="150" height="6" />
      <rect x="370" y="342" width="150" height="6" />
      <!-- Right Pickets -->
      <path d="M372,298 L379,290 L386,298 L386,358 L372,358 Z" />
      <path d="M394,298 L401,290 L408,298 L408,358 L394,358 Z" />
      <path d="M416,298 L423,290 L430,298 L430,358 L416,358 Z" />
      <path d="M438,298 L445,290 L452,298 L452,358 L438,358 Z" />
      <path d="M460,298 L467,290 L474,298 L474,358 L460,358 Z" />
      <path d="M482,298 L489,290 L496,298 L496,358 L482,358 Z" />
      <path d="M504,298 L511,290 L518,298 L518,358 L504,358 Z" />
    </g>

    <!-- ================= CHEERFUL WOMAN ================= -->
    <g id="woman" filter="url(#dropShadow)">
      <!-- Back Hair Volume -->
      <path d="M210,225 C185,245 182,315 202,350 C215,365 295,365 308,350 C328,315 325,245 300,225 Z" fill="url(#hairGrad)" />
      <!-- Hair Highlights (Back) -->
      <path d="M198,270 Q190,305 208,338" fill="none" stroke="#6e472b" stroke-width="3" opacity="0.6" stroke-linecap="round" />
      <path d="M312,270 Q320,305 302,338" fill="none" stroke="#6e472b" stroke-width="3" opacity="0.6" stroke-linecap="round" />

      <!-- Neck & Décolletage -->
      <path d="M238,295 L238,342 L274,342 L274,295 Z" fill="url(#skinGrad)" />
      <!-- Under-chin Shadow -->
      <path d="M238,300 Q256,318 274,300 L274,312 Q256,325 238,312 Z" fill="#c68652" opacity="0.45" />
      <!-- Collarbones -->
      <path d="M236,336 Q246,340 253,338" fill="none" stroke="#d2996c" stroke-width="1.5" stroke-linecap="round" />
      <path d="M276,336 Q266,340 259,338" fill="none" stroke="#d2996c" stroke-width="1.5" stroke-linecap="round" />

      <!-- Necklace -->
      <path d="M237,328 Q256,348 275,328" fill="none" stroke="#ffd700" stroke-width="1.5" />
      <circle cx="256" cy="340" r="3.5" fill="#ffffff" stroke="#ffd700" stroke-width="1.2" />

      <!-- White Blouse -->
      <path d="M215,340 L256,415 L297,340 L282,332 L256,365 L230,332 Z" fill="url(#shirtGrad)" />
      <path d="M238,355 L256,455 L274,355 Z" fill="url(#shirtGrad)" />

      <!-- Tailored Navy Blazer (Torso) -->
      <path d="M192,348 C202,336 220,332 232,332 L254,412 L258,412 L280,332 C292,332 310,336 320,348 L335,515 L177,515 Z" fill="url(#jacketGrad)" />

      <!-- Blazer Lapels & Details -->
      <polygon points="232,332 214,358 228,364 220,374 255,414 246,365" fill="url(#jacketLapel)" stroke="#102040" stroke-width="1" />
      <polygon points="280,332 298,358 284,364 292,374 257,414 266,365" fill="url(#jacketLapel)" stroke="#102040" stroke-width="1" />
      <!-- Center Seam & Gold Button -->
      <line x1="256" y1="414" x2="256" y2="515" stroke="#0d1b36" stroke-width="1.5" />
      <circle cx="256" cy="432" r="5" fill="#ffd54f" stroke="#c79100" stroke-width="1.2" />
      <circle cx="256" cy="465" r="5" fill="#ffd54f" stroke="#c79100" stroke-width="1.2" />
      <!-- Waist Contour Creases -->
      <path d="M210,425 Q225,432 235,428" fill="none" stroke="#102040" stroke-width="1.5" opacity="0.6" />
      <path d="M302,425 Q287,432 277,428" fill="none" stroke="#102040" stroke-width="1.5" opacity="0.6" />
      <!-- Gold Realtor Lapel Pin (Tiny House) -->
      <polygon points="283,354 288,349 293,354 291,354 291,359 285,359 285,354" fill="#ffd700" />

      <!-- Upper Arms / Sleeves -->
      <!-- Viewer's Left Upper Arm -->
      <path d="M196,345 C175,360 155,410 142,438 C135,452 158,465 172,448 C188,430 202,395 210,375 Z" fill="url(#jacketGrad)" />
      <!-- Viewer's Right Upper Arm -->
      <path d="M316,345 C337,360 357,410 370,438 C377,452 354,465 340,448 C324,430 310,395 302,375 Z" fill="url(#jacketGrad)" />

      <!-- ================= HEAD & CHEERFUL FACE ================= -->
      <g id="head">
        <!-- Ears & Pearl Earrings -->
        <ellipse cx="215" cy="252" rx="7" ry="13" transform="rotate(-8 215 252)" fill="url(#skinGrad)" />
        <path d="M213,247 Q216,252 214,257" fill="none" stroke="#c68652" stroke-width="1.2" />
        <circle cx="215" cy="264" r="4" fill="#ffffff" stroke="#e0e0e0" stroke-width="1" />

        <ellipse cx="297" cy="252" rx="7" ry="13" transform="rotate(8 297 252)" fill="url(#skinGrad)" />
        <path d="M299,247 Q296,252 298,257" fill="none" stroke="#c68652" stroke-width="1.2" />
        <circle cx="297" cy="264" r="4" fill="#ffffff" stroke="#e0e0e0" stroke-width="1" />

        <!-- Face Shape -->
        <path d="M217,225 C216,268 230,305 256,307 C282,305 296,268 295,225 C295,190 217,190 217,225 Z" fill="url(#skinGrad)" />

        <!-- Rosy Cheeks -->
        <ellipse cx="231" cy="262" rx="12" ry="7.5" fill="#ff8a80" opacity="0.38" filter="url(#cloudBlur)" />
        <ellipse cx="281" cy="262" rx="12" ry="7.5" fill="#ff8a80" opacity="0.38" filter="url(#cloudBlur)" />

        <!-- Eyebrows (Expressive & Cheerful) -->
        <path d="M225,231 Q236,223 247,229" fill="none" stroke="#3b2212" stroke-width="3.2" stroke-linecap="round" />
        <path d="M265,229 Q276,223 287,231" fill="none" stroke="#3b2212" stroke-width="3.2" stroke-linecap="round" />

        <!-- Eyes -->
        <!-- Left Eye -->
        <g>
          <path d="M227,243 Q237,234 246,243 Q237,248 227,243 Z" fill="#ffffff" />
          <circle cx="237" cy="242" r="5" fill="#5d4037" />
          <circle cx="237" cy="242" r="2.6" fill="#1a1a1a" />
          <circle cx="235.5" cy="240" r="1.6" fill="#ffffff" />
          <circle cx="239" cy="243.5" r="0.8" fill="#ffffff" />
          <!-- Eyelashes -->
          <path d="M225,243 Q237,232 247,242" fill="none" stroke="#1f1108" stroke-width="2.4" stroke-linecap="round" />
          <path d="M226,241 L223,238" stroke="#1f1108" stroke-width="1.5" stroke-linecap="round" />
          <path d="M229,238 L227,235" stroke="#1f1108" stroke-width="1.5" stroke-linecap="round" />
          <!-- Happy lower lid crease -->
          <path d="M229,247 Q237,250 244,246" fill="none" stroke="#d2996c" stroke-width="1" />
        </g>

        <!-- Right Eye -->
        <g>
          <path d="M266,243 Q275,234 285,243 Q275,248 266,243 Z" fill="#ffffff" />
          <circle cx="275" cy="242" r="5" fill="#5d4037" />
          <circle cx="275" cy="242" r="2.6" fill="#1a1a1a" />
          <circle cx="273.5" cy="240" r="1.6" fill="#ffffff" />
          <circle cx="277" cy="243.5" r="0.8" fill="#ffffff" />
          <!-- Eyelashes -->
          <path d="M265,242 Q275,232 287,243" fill="none" stroke="#1f1108" stroke-width="2.4" stroke-linecap="round" />
          <path d="M286,241 L289,238" stroke="#1f1108" stroke-width="1.5" stroke-linecap="round" />
          <path d="M283,238 L285,235" stroke="#1f1108" stroke-width="1.5" stroke-linecap="round" />
          <!-- Happy lower lid crease -->
          <path d="M268,246 Q275,250 283,247" fill="none" stroke="#d2996c" stroke-width="1" />
        </g>

        <!-- Nose -->
        <path d="M254,242 L252,258 Q256,263 260,258" fill="none" stroke="#c98a5b" stroke-width="1.8" stroke-linecap="round" />
        <path d="M250,259 Q256,264 262,259" fill="none" stroke="#c98a5b" stroke-width="1.4" stroke-linecap="round" />
        <!-- Nose bridge highlight -->
        <line x1="256" y1="242" x2="256" y2="255" stroke="#ffefe0" stroke-width="1.5" stroke-linecap="round" opacity="0.7" />

        <!-- Big Cheerful Smile -->
        <!-- Smile Dimples / Laugh Lines -->
        <path d="M231,267 Q228,274 233,280" fill="none" stroke="#d2996c" stroke-width="1.4" stroke-linecap="round" />
        <path d="M281,267 Q284,274 279,280" fill="none" stroke="#d2996c" stroke-width="1.4" stroke-linecap="round" />

        <!-- Mouth Cavity -->
        <path d="M235,271 Q256,276 277,271 C274,289 265,294 256,294 C247,294 238,289 235,271 Z" fill="#6b1d2f" />
        <!-- Tongue -->
        <path d="M245,286 Q256,281 267,286 C264,292 259,294 256,294 C253,294 248,292 245,286 Z" fill="#e57373" />
        <!-- White Teeth -->
        <path d="M237,272 Q256,276 275,272 C273,281 267,283 256,283 C245,283 239,281 237,272 Z" fill="#ffffff" />
        <!-- Lips Outline & Gloss -->
        <path d="M234,271 Q246,268 256,271 Q266,268 278,271" fill="none" stroke="#c23b4e" stroke-width="2.5" stroke-linecap="round" />
        <path d="M235,271 C239,290 247,295 256,295 C265,295 273,290 277,271" fill="none" stroke="#d84356" stroke-width="3" stroke-linecap="round" />
        <path d="M249,293 Q256,295 263,293" fill="none" stroke="#ffcdd2" stroke-width="1.2" stroke-linecap="round" opacity="0.8" />

        <!-- Front Hair / Sweeping Bangs -->
        <path d="M214,242 C212,212 232,195 264,195 C242,208 224,220 215,248 Z" fill="url(#hairGrad)" />
        <path d="M254,192 C282,192 302,212 298,250 C290,222 274,205 246,198 Z" fill="url(#hairGrad)" />
        <path d="M206,232 C208,186 245,176 268,184 C295,188 308,215 304,242 C296,210 278,198 252,198 C228,198 216,215 206,232 Z" fill="url(#hairGrad)" />
        <!-- Hair Shine -->
        <path d="M225,198 Q248,188 268,194" fill="none" stroke="#8d5b3c" stroke-width="2.5" stroke-linecap="round" opacity="0.7" />
      </g>
    </g>

    <!-- ================= "BUY" AND "RENT" SIGNS & HANDS ================= -->
    <!-- LEFT SIGN: "BUY" -->
    <g id="buySignGroup" filter="url(#dropShadow)">
      <!-- Forearm & Sleeve Cuff (Left) -->
      <path d="M150,455 L112,388 L136,376 L172,442 Z" fill="url(#jacketGrad)" />
      <path d="M112,388 L108,378 L132,367 L136,376 Z" fill="#ffffff" />

      <!-- Sign Board (Tilted -9 deg) -->
      <g transform="translate(105, 325) rotate(-9)">
        <!-- Outer White Card -->
        <rect x="-88" y="-58" width="176" height="116" rx="10" fill="#ffffff" stroke="#e0e0e0" stroke-width="1.5" />
        <!-- Inner Green Panel -->
        <rect x="-80" y="-50" width="160" height="100" rx="6" fill="url(#buySignGrad)" />
        <!-- Decorative Inner Border -->
        <rect x="-74" y="-44" width="148" height="88" rx="4" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-dasharray="6,3" opacity="0.85" />

        <!-- Mini House Roof Icon above text -->
        <path d="M-24,-22 L0,-38 L24,-22 L18,-22 L0,-34 L-18,-22 Z" fill="#ffd54f" />
        <polygon points="10,-32 10,-37 15,-37 15,-29" fill="#ffd54f" />

        <!-- "BUY" Text -->
        <text x="0" y="24" font-size="60" font-weight="900" fill="#ffffff" text-anchor="middle" letter-spacing="3" style="filter: drop-shadow(2px 3px 0px #114b2a);">BUY</text>
      </g>

      <!-- Woman's Hand Gripping Bottom-Right of BUY Sign -->
      <g fill="url(#skinGrad)" stroke="#c68652" stroke-width="1">
        <!-- Palm/Wrist connection -->
        <ellipse cx="122" cy="378" rx="13" ry="10" transform="rotate(-25 122 378)" />
        <!-- Fingers Curled Over Sign Edge -->
        <rect x="104" y="362" width="8" height="15" rx="4" transform="rotate(-10 108 370)" />
        <rect x="112" y="361" width="8" height="16" rx="4" transform="rotate(-10 116 370)" />
        <rect x="120" y="361" width="8" height="15" rx="4" transform="rotate(-10 124 370)" />
        <rect x="128" y="363" width="7" height="13" rx="3.5" transform="rotate(-10 131 370)" />
        <!-- Thumb -->
        <path d="M105,375 Q96,368 102,360 Q108,358 112,368 Z" />
      </g>
    </g>

    <!-- RIGHT SIGN: "RENT" -->
    <g id="rentSignGroup" filter="url(#dropShadow)">
      <!-- Forearm & Sleeve Cuff (Right) -->
      <path d="M362,455 L400,388 L376,376 L340,442 Z" fill="url(#jacketGrad)" />
      <path d="M400,388 L404,378 L380,367 L376,376 Z" fill="#ffffff" />

      <!-- Sign Board (Tilted +9 deg) -->
      <g transform="translate(407, 325) rotate(9)">
        <!-- Outer White Card -->
        <rect x="-88" y="-58" width="176" height="116" rx="10" fill="#ffffff" stroke="#e0e0e0" stroke-width="1.5" />
        <!-- Inner Red/Coral Panel -->
        <rect x="-80" y="-50" width="160" height="100" rx="6" fill="url(#rentSignGrad)" />
        <!-- Decorative Inner Border -->
        <rect x="-74" y="-44" width="148" height="88" rx="4" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-dasharray="6,3" opacity="0.85" />

        <!-- Mini Key Icon above text -->
        <g transform="translate(0, -29)" fill="#ffd54f">
          <circle cx="-10" cy="0" r="6" fill="none" stroke="#ffd54f" stroke-width="2.8" />
          <rect x="-4" y="-1.5" width="20" height="3" rx="1" />
          <rect x="8" y="1.5" width="3" height="4" />
          <rect x="13" y="1.5" width="3" height="4" />
        </g>

        <!-- "RENT" Text -->
        <text x="0" y="22" font-size="50" font-weight="900" fill="#ffffff" text-anchor="middle" letter-spacing="2" style="filter: drop-shadow(2px 3px 0px #5e1912);">RENT</text>
      </g>

      <!-- Woman's Hand Gripping Bottom-Left of RENT Sign -->
      <g fill="url(#skinGrad)" stroke="#c68652" stroke-width="1">
        <!-- Palm/Wrist connection -->
        <ellipse cx="390" cy="378" rx="13" ry="10" transform="rotate(25 390 378)" />
        <!-- Fingers Curled Over Sign Edge -->
        <rect x="400" y="362" width="8" height="15" rx="4" transform="rotate(10 404 370)" />
        <rect x="392" y="361" width="8" height="16" rx="4" transform="rotate(10 396 370)" />
        <rect x="384" y="361" width="8" height="15" rx="4" transform="rotate(10 388 370)" />
        <rect x="377" y="363" width="7" height="13" rx="3.5" transform="rotate(10 380 370)" />
        <!-- Thumb -->
        <path d="M407,375 Q416,368 410,360 Q404,358 400,368 Z" />
      </g>
    </g>

    <!-- ================= FOREGROUND DETAILS ================= -->
    <!-- Foreground Grass Blades & Flowers -->
    <g stroke="#33691e" stroke-width="2" fill="none" stroke-linecap="round">
      <path d="M20,512 Q25,490 15,478" />
      <path d="M28,512 Q35,485 45,475" />
      <path d="M35,512 Q38,495 30,485" />
      <path d="M475,512 Q470,488 482,475" />
      <path d="M485,512 Q492,490 502,480" />
    </g>
  `;

  stage.appendChild(svg);
}