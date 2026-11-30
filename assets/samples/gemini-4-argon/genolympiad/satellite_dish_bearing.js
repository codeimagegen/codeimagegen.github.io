async function render(stage) {
  stage.innerHTML = '';
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.overflow = 'hidden';
  stage.style.backgroundColor = '#87CEEB';

  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('width', '512');
  svg.setAttribute('height', '512');
  svg.setAttribute('viewBox', '0 0 512 512');
  svg.style.display = 'block';

  svg.innerHTML = `
    <defs>
      <!-- Sky Gradient (Looking South/Southwest across Berlin) -->
      <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#2b5876"/>
        <stop offset="45%" stop-color="#5e8ca8"/>
        <stop offset="85%" stop-color="#c9d6cf"/>
        <stop offset="100%" stop-color="#f2d5b6"/>
      </linearGradient>

      <!-- Sun Glow in the South (Left side) -->
      <radialGradient id="sunGlow" cx="18%" cy="48%" r="45%">
        <stop offset="0%" stop-color="#fff8e7" stop-opacity="0.75"/>
        <stop offset="35%" stop-color="#ffd599" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="#ffd599" stop-opacity="0"/>
      </radialGradient>

      <!-- Distant City Haze -->
      <linearGradient id="hazeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#e3d5c5" stop-opacity="0"/>
        <stop offset="100%" stop-color="#e3d5c5" stop-opacity="0.65"/>
      </linearGradient>

      <!-- Concrete Roof Deck Gradient -->
      <linearGradient id="deckGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#8a8d8f"/>
        <stop offset="30%" stop-color="#7c8082"/>
        <stop offset="100%" stop-color="#5a5d60"/>
      </linearGradient>

      <!-- Terracotta Roof Tile Gradient -->
      <linearGradient id="tileGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#b85b3f"/>
        <stop offset="50%" stop-color="#9c472d"/>
        <stop offset="100%" stop-color="#75311c"/>
      </linearGradient>

      <!-- Parapet Wall Gradients -->
      <linearGradient id="wallFront" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#b2b5b8"/>
        <stop offset="100%" stop-color="#8d9194"/>
      </linearGradient>
      <linearGradient id="wallSide" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#707478"/>
        <stop offset="100%" stop-color="#585b5e"/>
      </linearGradient>
      <linearGradient id="wallCap" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#dcdfe2"/>
        <stop offset="100%" stop-color="#b8bcbf"/>
      </linearGradient>

      <!-- Dish Reflector Concave Front Shading (Lit from Left/South) -->
      <radialGradient id="dishConcave" cx="62%" cy="48%" r="58%" fx="68%" fy="45%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="45%" stop-color="#edf1f5"/>
        <stop offset="78%" stop-color="#cfd6de"/>
        <stop offset="95%" stop-color="#adb6c2"/>
        <stop offset="100%" stop-color="#8c95a1"/>
      </radialGradient>

      <!-- Dish Rim Gradient -->
      <linearGradient id="dishRim" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="50%" stop-color="#cbd2d9"/>
        <stop offset="100%" stop-color="#7b848f"/>
      </linearGradient>

      <!-- Metallic Mast Pipe Gradient -->
      <linearGradient id="pipeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#8d949c"/>
        <stop offset="28%" stop-color="#eef3f7"/>
        <stop offset="55%" stop-color="#9ca3ab"/>
        <stop offset="85%" stop-color="#54595e"/>
        <stop offset="100%" stop-color="#737980"/>
      </linearGradient>

      <!-- Bracket Dark Metal -->
      <linearGradient id="darkMetal" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#686d73"/>
        <stop offset="50%" stop-color="#45494d"/>
        <stop offset="100%" stop-color="#26292b"/>
      </linearGradient>

      <!-- Aim Arrow Vibrant Gradient -->
      <linearGradient id="aimGrad" x1="100%" y1="0%" x2="0%" y2="0%">
        <stop offset="0%" stop-color="#ffaa00"/>
        <stop offset="50%" stop-color="#ff5500"/>
        <stop offset="100%" stop-color="#ff1100"/>
      </linearGradient>

      <!-- Soft Drop Shadow -->
      <filter id="dropShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#000000" flood-opacity="0.35"/>
      </filter>

      <!-- Glow Filter for Aim Vector -->
      <filter id="vectorGlow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="3" result="blur"/>
        <feMerge>
          <feMergeNode in="blur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>

    <!-- ================= SKY & DISTANT BERLIN SKYLINE ================= -->
    <rect width="512" height="260" fill="url(#skyGrad)"/>
    <rect width="512" height="260" fill="url(#sunGlow)"/>

    <!-- Subtle High Clouds -->
    <g fill="#ffffff" opacity="0.28">
      <ellipse cx="95" cy="65" rx="75" ry="12"/>
      <ellipse cx="140" cy="60" rx="55" ry="15"/>
      <ellipse cx="380" cy="48" rx="90" ry="10"/>
      <ellipse cx="430" cy="54" rx="60" ry="8"/>
      <ellipse cx="250" cy="95" rx="110" ry="8" opacity="0.5"/>
    </g>

    <!-- Distant City Silhouette Layer 1 (Farthest, includes Berlin Fernsehturm) -->
    <g fill="#7c8c99" opacity="0.75">
      <!-- Fernsehturm (Berlin TV Tower) -->
      <polygon points="158,240 160.2,108 161.8,108 164,240"/>
      <!-- Tower Sphere & Observation Deck -->
      <circle cx="161" cy="96" r="10.5"/>
      <ellipse cx="161" cy="98" rx="11.5" ry="2.2" fill="#63727d"/>
      <ellipse cx="161" cy="94" rx="11.5" ry="1.8" fill="#9bb0bf"/>
      <!-- Spire with Red/White Warning Stripes -->
      <line x1="161" y1="85.5" x2="161" y2="38" stroke="#8a9aa6" stroke-width="1.8"/>
      <line x1="161" y1="75" x2="161" y2="42" stroke="#d94a38" stroke-width="1.8" stroke-dasharray="4,4"/>
      <line x1="161" y1="38" x2="161" y2="24" stroke="#e6eef2" stroke-width="0.9"/>

      <!-- Distant Highrises (Alexanderplatz / Park Inn / Berliner Dom dome) -->
      <rect x="15" y="198" width="28" height="45"/>
      <rect x="46" y="185" width="35" height="58"/>
      <rect x="88" y="204" width="25" height="40"/>
      <!-- Park Inn Hotel style block -->
      <rect x="118" y="148" width="24" height="95"/>
      <line x1="124" y1="148" x2="124" y2="240" stroke="#90a0ad" stroke-width="1"/>
      <line x1="130" y1="148" x2="130" y2="240" stroke="#90a0ad" stroke-width="1"/>
      <line x1="136" y1="148" x2="136" y2="240" stroke="#90a0ad" stroke-width="1"/>
      <!-- Dom Cupola silhouette -->
      <path d="M 188,240 L 188,202 L 222,202 L 222,240 Z"/>
      <path d="M 192,202 C 192,182 218,182 218,202 Z"/>
      <line x1="205" y1="186" x2="205" y2="177" stroke="#7c8c99" stroke-width="1.5"/>
      <!-- Other distant buildings -->
      <rect x="235" y="190" width="42" height="50"/>
      <rect x="285" y="176" width="30" height="64"/>
      <rect x="322" y="200" width="50" height="40"/>
      <rect x="385" y="168" width="28" height="72"/>
      <rect x="420" y="192" width="45" height="48"/>
      <rect x="472" y="182" width="40" height="58"/>
    </g>

    <!-- Mid-ground Berlin Altbau Apartments (Pitched terracotta roofs & facades) -->
    <g>
      <!-- Building 1 (Left) -->
      <rect x="-5" y="210" width="85" height="40" fill="#6d6866"/>
      <polygon points="-5,210 8,194 72,194 80,210" fill="#8f4c38"/>
      <!-- Building 2 -->
      <rect x="76" y="205" width="72" height="45" fill="#7a736e"/>
      <polygon points="76,205 86,189 140,189 148,205" fill="#7c3f2c"/>
      <!-- Windows on Building 2 -->
      <g fill="#c9baa7" opacity="0.6">
        <rect x="85" y="212" width="5" height="8"/>
        <rect x="97" y="212" width="5" height="8"/>
        <rect x="109" y="212" width="5" height="8"/>
        <rect x="121" y="212" width="5" height="8"/>
        <rect x="133" y="212" width="5" height="8"/>
      </g>
      <!-- Building 3 (Center-Right) -->
      <rect x="245" y="208" width="95" height="42" fill="#666468"/>
      <polygon points="245,208 258,192 330,192 340,208" fill="#874430"/>
      <!-- Building 4 (Right) -->
      <rect x="355" y="202" width="105" height="48" fill="#736d6a"/>
      <polygon points="355,202 368,185 450,185 460,202" fill="#964932"/>
      <!-- Rooftop Chimneys -->
      <rect x="102" y="182" width="6" height="10" fill="#594a47"/>
      <rect x="285" y="184" width="7" height="11" fill="#594a47"/>
      <rect x="410" y="177" width="8" height="12" fill="#594a47"/>
    </g>

    <!-- Atmospheric Horizon Mist -->
    <rect x="0" y="185" width="512" height="65" fill="url(#hazeGrad)"/>

    <!-- ================= FOREGROUND BERLIN ROOFTOP ================= -->

    <!-- Classic Pitched Terracotta Tile Roof Section (Back-Right) -->
    <polygon points="155,232 512,188 512,255 190,262" fill="url(#tileGrad)"/>
    <!-- Roof Tile Ridges -->
    <g stroke="#5e2412" stroke-width="1" opacity="0.45">
      <line x1="175" y1="230" x2="205" y2="260"/>
      <line x1="205" y1="226" x2="238" y2="259"/>
      <line x1="235" y1="222" x2="270" y2="257"/>
      <line x1="265" y1="219" x2="302" y2="256"/>
      <line x1="295" y1="215" x2="335" y2="255"/>
      <line x1="325" y1="211" x2="368" y2="254"/>
      <line x1="355" y1="207" x2="400" y2="253"/>
      <line x1="385" y1="204" x2="432" y2="252"/>
      <line x1="415" y1="200" x2="465" y2="251"/>
      <line x1="445" y1="196" x2="498" y2="250"/>
      <line x1="475" y1="193" x2="512" y2="232"/>
      <!-- Horizontal tile rows -->
      <line x1="162" y1="238" x2="512" y2="196"/>
      <line x1="170" y1="246" x2="512" y2="206"/>
      <line x1="178" y1="254" x2="512" y2="216"/>
    </g>

    <!-- Main Flat Concrete Roof Deck -->
    <!-- Corner at (155, 228). Left edge goes SW, Right edge goes NW -->
    <polygon points="0,265 155,228 512,248 512,512 0,512" fill="url(#deckGrad)"/>

    <!-- Perspective Concrete Slab Grid Lines on Roof Deck -->
    <g stroke="#4a4d50" stroke-width="1.2" opacity="0.45">
      <!-- Lines running N-S (parallel to left parapet: angle ~160 deg) -->
      <line x1="155" y1="228" x2="-120" y2="335"/>
      <line x1="245" y1="233" x2="-90" y2="375"/>
      <line x1="345" y1="239" x2="-40" y2="425"/>
      <line x1="455" y1="245" x2="30" y2="485"/>
      <line x1="565" y1="251" x2="140" y2="545"/>
      <line x1="675" y1="257" x2="280" y2="595"/>

      <!-- Lines running E-W (parallel to back parapet: angle ~12 deg) -->
      <line x1="110" y1="240" x2="512" y2="275"/>
      <line x1="60" y1="258" x2="512" y2="310"/>
      <line x1="0" y1="282" x2="512" y2="358"/>
      <line x1="0" y1="322" x2="512" y2="422"/>
      <line x1="0" y1="378" x2="512" y2="505"/>
      <line x1="0" y1="452" x2="260" y2="512"/>
    </g>

    <!-- Subtle Concrete Highlights & Weathering -->
    <g stroke="#9ea2a6" stroke-width="0.8" opacity="0.3">
      <line x1="60" y1="259" x2="512" y2="311"/>
      <line x1="0" y1="283" x2="512" y2="359"/>
      <line x1="0" y1="323" x2="512" y2="423"/>
      <line x1="0" y1="379" x2="512" y2="506"/>
    </g>

    <!-- Parapet Wall (Left edge: runs N to S) & (Back edge: runs W to E) -->
    <!-- Back Wall Inner Face (Facing SW, catches warm sunlight) -->
    <polygon points="155,204 512,226 512,250 155,228" fill="url(#wallFront)"/>
    <!-- Left Wall Inner Face (Facing SE, slightly shaded) -->
    <polygon points="0,242 155,204 155,228 0,268" fill="url(#wallSide)"/>
    <!-- Parapet Metal Coping / Cap -->
    <polygon points="0,235 155,198 512,220 512,226 155,204 0,242" fill="url(#wallCap)"/>
    <!-- Coping Joint Lines -->
    <g stroke="#7c8085" stroke-width="1">
      <line x1="155" y1="198" x2="155" y2="204"/>
      <line x1="75" y1="217" x2="82" y2="222"/>
      <line x1="255" y1="204" x2="252" y2="210"/>
      <line x1="365" y1="211" x2="362" y2="217"/>
      <line x1="475" y1="218" x2="472" y2="224"/>
    </g>
    <!-- Shadow Cast by Parapet onto Roof Deck -->
    <polygon points="155,228 512,250 512,262 152,236 0,275 0,268" fill="#000000" opacity="0.22"/>

    <!-- Rooftop Brick Chimney & Ventilation Stack (Back-Right) -->
    <g transform="translate(415, 168)">
      <!-- Chimney Left Face (Lit from South/Left) -->
      <polygon points="0,8 28,0 28,74 0,84" fill="#a8523b"/>
      <!-- Chimney Right Face (Shaded) -->
      <polygon points="28,0 62,8 62,84 28,74" fill="#783726"/>
      <!-- Brick Mortar Courses -->
      <g stroke="#c79c8d" stroke-width="0.6" opacity="0.45">
        <line x1="0" y1="20" x2="28" y2="12"/><line x1="28" y1="12" x2="62" y2="20"/>
        <line x1="0" y1="32" x2="28" y2="24"/><line x1="28" y1="24" x2="62" y2="32"/>
        <line x1="0" y1="44" x2="28" y2="36"/><line x1="28" y1="36" x2="62" y2="44"/>
        <line x1="0" y1="56" x2="28" y2="48"/><line x1="28" y1="48" x2="62" y2="56"/>
        <line x1="0" y1="68" x2="28" y2="60"/><line x1="28" y1="60" x2="62" y2="68"/>
      </g>
      <!-- Concrete Chimney Crown -->
      <polygon points="-3,6 28,-3 65,6 65,11 28,2 -3,11" fill="#d0d4d9"/>
      <!-- Metal Flue Pipes -->
      <rect x="14" y="-14" width="8" height="14" fill="url(#pipeGrad)"/>
      <ellipse cx="18" cy="-14" rx="5.5" ry="2" fill="#888e94"/>
      <rect x="36" y="-11" width="8" height="14" fill="url(#pipeGrad)"/>
      <ellipse cx="40" cy="-11" rx="5.5" ry="2" fill="#888e94"/>
    </g>

    <!-- Small Rooftop Vent Pipe (Back-Left) -->
    <g transform="translate(195, 205)">
      <ellipse cx="8" cy="34" rx="12" ry="5" fill="#000000" opacity="0.25"/>
      <ellipse cx="6" cy="33" rx="9" ry="4" fill="#45494d"/>
      <rect x="2" y="5" width="8" height="28" fill="url(#pipeGrad)"/>
      <polygon points="-2,6 6,0 14,6" fill="#9ea6ad" stroke="#555" stroke-width="0.6"/>
    </g>


    <!-- ================= COMPASS ROSE (PERSPECTIVE ON ROOF DECK) ================= -->
    <!--
      Center at (142, 405).
      Aligned with the 3D rooftop perspective plane:
      - S  points bottom-left  (angle = 160 deg, vector = (-0.940, +0.342))
      - N  points top-right    (angle = -20 deg, vector = (+0.940, -0.342))
      - E  points bottom-right (angle =  12 deg, vector = (+0.978, +0.208))
      - W  points top-left     (angle = 192 deg, vector = (-0.978, -0.208))
    -->
    <g id="compassRose" filter="url(#dropShadow)">
      <!-- Outer & Inner Perspective Ellipses -->
      <g transform="translate(142, 405) rotate(12)">
        <!-- Base Plate -->
        <ellipse cx="0" cy="0" rx="92" ry="48" fill="#1b2229" fill-opacity="0.82" stroke="#d8dee6" stroke-width="2"/>
        <ellipse cx="0" cy="0" rx="85" ry="44" fill="none" stroke="#8a96a3" stroke-width="1" stroke-dasharray="3,3"/>
        <ellipse cx="0" cy="0" rx="68" ry="35" fill="#252e38" fill-opacity="0.7" stroke="#6c7885" stroke-width="1"/>
        <ellipse cx="0" cy="0" rx="22" ry="11.5" fill="none" stroke="#6c7885" stroke-width="0.8"/>
      </g>

      <!-- Cardinal & Intercardinal Star Polygons -->
      <!-- Intercardinal Points (NE, SE, SW, NW) -->
      <!-- NE: (198, 398), SE: (144, 427), SW: (86, 412), NW: (140, 383) -->
      <g stroke="#1b2229" stroke-width="0.6">
        <!-- NE Point -->
        <polygon points="142,405 198,398 153,400" fill="#cfd6de"/>
        <polygon points="142,405 198,398 152,409" fill="#7d8794"/>
        <!-- SE Point -->
        <polygon points="142,405 144,427 152,409" fill="#cfd6de"/>
        <polygon points="142,405 144,427 132,410" fill="#7d8794"/>
        <!-- SW Point -->
        <polygon points="142,405 86,412 132,410" fill="#cfd6de"/>
        <polygon points="142,405 86,412 131,401" fill="#7d8794"/>
        <!-- NW Point -->
        <polygon points="142,405 140,383 131,401" fill="#cfd6de"/>
        <polygon points="142,405 140,383 153,400" fill="#7d8794"/>
      </g>

      <!-- Cardinal Points (N, E, S, W) -->
      <!--
        Center: (142, 405)
        N Tip:  (187, 388.5)
        S Tip:  (97,  421.5)
        E Tip:  (222, 422)
        W Tip:  (62,  388)
        Inner waist vertices:
        NE_w: (154, 404), SE_w: (147, 411), SW_w: (130, 406), NW_w: (137, 399)
      -->
      <g stroke="#1b2229" stroke-width="0.8">
        <!-- NORTH Point (Top-Right) -->
        <polygon points="142,405 187,388.5 137,399" fill="#ffffff"/>
        <polygon points="142,405 187,388.5 154,404" fill="#9aa5b1"/>

        <!-- EAST Point (Bottom-Right) -->
        <polygon points="142,405 222,422 154,404" fill="#ffffff"/>
        <polygon points="142,405 222,422 147,411" fill="#9aa5b1"/>

        <!-- WEST Point (Top-Left) -->
        <polygon points="142,405 62,388 130,406" fill="#ffffff"/>
        <polygon points="142,405 62,388 137,399" fill="#9aa5b1"/>

        <!-- SOUTH Point (Bottom-Left - Highlighted Warm Orange/Red to match Dish Aim) -->
        <polygon points="142,405 97,421.5 147,411" fill="#ff6a00"/>
        <polygon points="142,405 97,421.5 130,406" fill="#cc2900"/>
      </g>

      <!-- Center Hub Pin -->
      <ellipse cx="142" cy="405" rx="5.5" ry="3.2" fill="#f0c44d" stroke="#1b2229" stroke-width="1"/>
      <ellipse cx="141" cy="404" rx="2" ry="1" fill="#fff7d6"/>

      <!-- Compass Labels (N, NE, E, SE, S, SW, W, NW) -->
      <g font-family="system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif" text-anchor="middle" dominant-baseline="central">
        <!-- Cardinal Labels -->
        <!-- N -->
        <text x="199" y="383" font-size="14" font-weight="800" fill="#ffffff" stroke="#11161b" stroke-width="3" paint-order="stroke">N</text>
        <!-- S (Highlighted) -->
        <text x="82" y="427" font-size="15" font-weight="900" fill="#ff7700" stroke="#11161b" stroke-width="3.5" paint-order="stroke">S</text>
        <!-- E -->
        <text x="236" y="426" font-size="14" font-weight="800" fill="#ffffff" stroke="#11161b" stroke-width="3" paint-order="stroke">E</text>
        <!-- W -->
        <text x="48" y="384" font-size="14" font-weight="800" fill="#ffffff" stroke="#11161b" stroke-width="3" paint-order="stroke">W</text>

        <!-- Intercardinal Labels -->
        <!-- NE -->
        <text x="214" y="399" font-size="10.5" font-weight="700" fill="#dce3eb" stroke="#11161b" stroke-width="2.5" paint-order="stroke">NE</text>
        <!-- SE -->
        <text x="146" y="438" font-size="10.5" font-weight="700" fill="#dce3eb" stroke="#11161b" stroke-width="2.5" paint-order="stroke">SE</text>
        <!-- SW -->
        <text x="68" y="411" font-size="10.5" font-weight="700" fill="#dce3eb" stroke="#11161b" stroke-width="2.5" paint-order="stroke">SW</text>
        <!-- NW -->
        <text x="137" y="372" font-size="10.5" font-weight="700" fill="#dce3eb" stroke="#11161b" stroke-width="2.5" paint-order="stroke">NW</text>
      </g>
    </g>


    <!-- ================= HOME SATELLITE DISH & MOUNT ================= -->
    <!--
      Mounted on the rooftop at (390, 385).
      Aimed toward SOUTH (angle = 160 deg on screen, matching the Compass Rose 'S' vector)
      with realistic Berlin geostationary elevation (~30 deg above the southern horizon, NOT straight up).
    -->

    <!-- Shadow Cast by Mast & Dish onto the Roof Deck -->
    <g opacity="0.32" fill="#000000">
      <!-- Base & Mast Shadow -->
      <ellipse cx="390" cy="385" rx="34" ry="15"/>
      <polygon points="382,385 455,392 460,380 395,378"/>
      <!-- Dish Reflector Shadow -->
      <ellipse cx="445" cy="382" rx="48" ry="22" transform="rotate(10, 445, 382)"/>
      <!-- Feed Arm Shadow -->
      <polygon points="390,382 315,392 318,397 392,387"/>
    </g>

    <!-- Non-Penetrating / Bolted Steel Roof Mount Base -->
    <g id="dishMount">
      <!-- Steel Footplate (Perspective Diamond/Quad) -->
      <polygon points="354,380 392,368 426,386 388,400" fill="#4f5459" stroke="#2b2e30" stroke-width="1.5"/>
      <polygon points="354,380 388,400 388,405 354,385" fill="#2f3336"/>
      <polygon points="388,400 426,386 426,391 388,405" fill="#3d4246"/>

      <!-- 4 Corner Anchor Bolts -->
      <g fill="#ced4da" stroke="#333" stroke-width="0.7">
        <ellipse cx="366" cy="381" rx="3.5" ry="2"/>
        <ellipse cx="391" cy="373" rx="3.5" ry="2"/>
        <ellipse cx="414" cy="385" rx="3.5" ry="2"/>
        <ellipse cx="389" cy="394" rx="3.5" ry="2"/>
      </g>

      <!-- Mast Base Collar & Gussets -->
      <ellipse cx="390" cy="383" rx="14" ry="7" fill="#3a3e42" stroke="#222" stroke-width="1"/>
      <!-- Vertical Galvanized Steel Mast Pole -->
      <path d="M 381,245 L 381,382 A 9,4.5 0 0 0 399,382 L 399,245 Z" fill="url(#pipeGrad)" stroke="#494e54" stroke-width="0.8"/>
      <!-- Mast Reinforcing Gusset Ribs at Base -->
      <polygon points="381,362 370,382 381,383" fill="#5c6269" stroke="#2b2e30" stroke-width="0.7"/>
      <polygon points="399,362 410,382 399,383" fill="#3d4145" stroke="#2b2e30" stroke-width="0.7"/>
      <polygon points="388,365 384,388 391,386" fill="#777e85" stroke="#2b2e30" stroke-width="0.7"/>
      <!-- Mast Top Cap -->
      <ellipse cx="390" cy="245" rx="9" ry="3.5" fill="#2b2e30"/>
    </g>

    <!-- Azimuth & Elevation Bracket Assembly (Behind Dish) -->
    <g id="elevationBracket">
      <!-- Mast U-Clamp -->
      <rect x="378" y="250" width="24" height="10" rx="2" fill="url(#darkMetal)" stroke="#1f2124" stroke-width="1"/>
      <rect x="378" y="274" width="24" height="10" rx="2" fill="url(#darkMetal)" stroke="#1f2124" stroke-width="1"/>
      <!--Clamp Bolts -->
      <circle cx="382" cy="255" r="2" fill="#cfd6de"/>
      <circle cx="382" cy="279" r="2" fill="#cfd6de"/>

      <!-- Elevation Side Plate with Curved Degree Slot -->
      <path d="M 386,244 L 352,226 L 346,278 L 386,288 Z" fill="url(#darkMetal)" stroke="#222529" stroke-width="1.2"/>
      <!-- Curved Elevation Adjustment Slot (Showing ~30 deg setting) -->
      <path d="M 362,240 A 26,26 0 0 0 358,268" fill="none" stroke="#181a1c" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Elevation Tick Marks -->
      <g stroke="#b0b8c0" stroke-width="1">
        <line x1="366" y1="240" x2="370" y2="239"/>
        <line x1="364" y1="247" x2="368" y2="247"/>
        <line x1="362" y1="254" x2="367" y2="254"/>
        <line x1="362" y1="261" x2="366" y2="262"/>
        <line x1="363" y1="268" x2="367" y2="270"/>
      </g>
      <!-- Locking Bolt in Elevation Slot -->
      <circle cx="360" cy="252" r="3.5" fill="#e1e6eb" stroke="#333" stroke-width="1"/>
    </g>

    <!-- Coaxial Cable Routing (From LNB, under arm, coiled neatly down the mast) -->
    <!-- Back loop of coax around mast -->
    <path d="M 378,295 C 406,302 406,315 399,322" fill="none" stroke="#1e2022" stroke-width="3.5"/>
    <path d="M 381,342 C 406,350 406,362 399,370" fill="none" stroke="#1e2022" stroke-width="3.5"/>

    <!-- Lower Tubular Support Strut (Connects Bottom of Dish Rim to LNB Arm) -->
    <path d="M 360,312 L 265,302" fill="none" stroke="#788088" stroke-width="4" stroke-linecap="round"/>
    <path d="M 360,312 L 265,302" fill="none" stroke="#b8c0c8" stroke-width="1.5" stroke-linecap="round"/>

    <!-- Parabolic Offset Dish Reflector -->
    <!--
      Tilted at ~15 deg so the dish face clearly points left/down-left (SOUTH)
      and up ~30 deg toward the geostationary Clarke belt over the Equator.
      It is distinctly vertical/forward-facing, NOT pointing straight up at the sky.
    -->
    <g id="dishReflector" filter="url(#dropShadow)">
      <g transform="translate(342, 248) rotate(14)">
        <!-- Back Shell / Stamped Steel Rim Lip (Visible on top-right/back edge) -->
        <ellipse cx="7" cy="-2" rx="46" ry="74" fill="#7c858e" stroke="#565d63" stroke-width="1"/>

        <!-- Outer Rolled Rim -->
        <ellipse cx="0" cy="0" rx="46" ry="74" fill="url(#dishRim)" stroke="#6c757d" stroke-width="1.2"/>

        <!-- Concave Parabolic Dish Face (Lit on inner right side from southern sun on the left) -->
        <ellipse cx="-1.5" cy="0" rx="42.5" ry="70" fill="url(#dishConcave)" stroke="#b8c1cc" stroke-width="0.8"/>

        <!-- Subtle Parabolic Contour Rings & Mounting Bosses -->
        <ellipse cx="4" cy="0" rx="30" ry="50" fill="none" stroke="#b0bac4" stroke-width="0.6" opacity="0.5"/>
        <!-- 4 Face Mounting Rivets -->
        <g fill="#9aa3ad" opacity="0.85">
          <circle cx="14" cy="-16" r="1.8"/>
          <circle cx="14" cy="16" r="1.8"/>
          <circle cx="26" cy="-12" r="1.6"/>
          <circle cx="26" cy="12" r="1.6"/>
        </g>
      </g>
    </g>

    <!-- Offset LNB Feed Arm & Twin LNB Receiver -->
    <g id="lnbAssembly" filter="url(#dropShadow)">
      <!-- Main Rectangular Feed Arm emerging from lower dish bracket, extending South-West -->
      <polygon points="348,308 354,315 248,298 245,291" fill="#abb3bc" stroke="#495057" stroke-width="1"/>
      <polygon points="354,315 354,319 248,302 248,298" fill="#60676e"/>

      <!-- Black Coaxial Cable taped along underside of feed arm & looping down mast -->
      <path d="M 244,296 C 248,312 268,308 295,310 C 335,313 362,320 378,295" fill="none" stroke="#1e2022" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M 381,322 C 374,330 374,336 381,342" fill="none" stroke="#1e2022" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M 381,370 C 372,385 385,405 425,425 L 512,465" fill="none" stroke="#1e2022" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Cable Ties on Arm & Mast -->
      <line x1="280" y1="296" x2="279" y2="310" stroke="#111" stroke-width="2"/>
      <line x1="322" y1="303" x2="321" y2="315" stroke="#111" stroke-width="2"/>

      <!-- LNB Plastic Holder Clamp -->
      <path d="M 248,302 L 238,292 L 243,272 L 253,274 L 250,295 Z" fill="#2b2f33" stroke="#15171a" stroke-width="1"/>

      <!-- LNB Body & Feedhorn (Aimed back into the dish reflector) -->
      <g transform="translate(248, 276) rotate(-14)">
        <!-- Rear Housing & F-Connector Boot -->
        <rect x="-14" y="-7" width="22" height="14" rx="3" fill="#e9ecef" stroke="#495057" stroke-width="1"/>
        <!-- Weather Boot for Coax Connector -->
        <path d="M -8,7 L -10,17 L -4,17 L -3,7 Z" fill="#1e2022"/>
        <!-- Neck clamped in holder -->
        <rect x="6" y="-5.5" width="12" height="11" fill="#ced4da" stroke="#495057" stroke-width="0.8"/>
        <!-- Conical Feedhorn flaring toward dish face -->
        <polygon points="18,-5.5 29,-11 29,11 18,5.5" fill="#dee2e6" stroke="#495057" stroke-width="1"/>
        <!-- Feedhorn Protective Cap (Facing dish) -->
        <ellipse cx="29" cy="0" rx="3.5" ry="11" fill="#f8f9fa" stroke="#868e96" stroke-width="1"/>
        <ellipse cx="29" cy="0" rx="2" ry="7" fill="none" stroke="#adb5bd" stroke-width="0.7"/>
      </g>
    </g>


    <!-- ================= AIM DIRECTION ARROW & ALIGNMENT GUIDES ================= -->
    <!--
      Shows the satellite dish aim direction clearly:
      1. Ground-plane azimuth projection line from the mast base (390, 385) along the exact
         160-degree SOUTH vector (matching the Compass Rose 'S' arrow).
      2. Primary 3D Aim Arrow emerging from the dish face along the southern azimuth
         and ~30 deg elevation toward the geostationary belt over the equator.
    -->
    <g id="aimIndicators">
      <!-- Subtle Plumb Drop Line from Dish Center to Mast Base -->
      <line x1="336" y1="250" x2="336" y2="404" stroke="#ff6a00" stroke-width="1.2" stroke-dasharray="3,4" opacity="0.55"/>

      <!-- Azimuth Ground Projection Line on Roof Deck (Exact 160 deg South Vector matching Compass 'S') -->
      <!-- Vector (-0.940, +0.342): from (390, 385) through (336, 404.6) to (225, 445) -->
      <line x1="390" y1="385" x2="232" y2="442.5" stroke="#ff5500" stroke-width="2" stroke-dasharray="6,4" opacity="0.75"/>
      <!-- Small Azimuth Arrowhead on Roof Deck -->
      <polygon points="222,446 237,435 234,442 241,446" fill="#ff5500" opacity="0.85"/>

      <!-- Elevation Arc between Horizontal South Azimuth and Dish Aim Vector -->
      <path d="M 252,281 A 90,90 0 0 1 258,208" fill="none" stroke="#ffaa00" stroke-width="1.8" stroke-dasharray="4,3" opacity="0.85"/>
      <!-- Horizontal South Reference Line from Dish Center -->
      <line x1="336" y1="250" x2="242" y2="284" stroke="#ffaa00" stroke-width="1.3" stroke-dasharray="3,3" opacity="0.65"/>

      <!-- Concentric Radio Wave / Signal Beam Rings along Aim Axis -->
      <g stroke="#ffdd88" stroke-width="1.5" fill="none" opacity="0.6">
        <ellipse cx="268" cy="213" rx="6" ry="18" transform="rotate(28, 268, 213)"/>
        <ellipse cx="220" cy="187" rx="9" ry="26" transform="rotate(28, 220, 187)"/>
      </g>

      <!-- MAIN DISH AIM ARROW (Pointing South & ~30 deg Upward toward Equator) -->
      <!-- Starts at Dish Center (336, 250) and points to (158, 153) -->
      <g filter="url(#vectorGlow)">
        <!-- Outer High-Contrast Outline -->
        <path d="M 336,250 L 184,167" stroke="#1a0800" stroke-width="9" stroke-linecap="round" opacity="0.45"/>
        <!-- Main Glowing Arrow Shaft -->
        <path d="M 336,250 L 184,167" stroke="url(#aimGrad)" stroke-width="6" stroke-linecap="round"/>
        <!-- Inner Bright Core -->
        <path d="M 336,250 L 184,167" stroke="#fff3b0" stroke-width="2" stroke-linecap="round"/>

        <!-- Bold Arrowhead at (158, 153) -->
        <polygon points="154,151 195,156 184,167 180,183" fill="url(#aimGrad)" stroke="#ffffff" stroke-width="1.5" stroke-linejoin="round"/>
      </g>

      <!-- Origin Dot on Dish Reflector Face -->
      <circle cx="336" cy="250" r="5" fill="#ff3300" stroke="#ffffff" stroke-width="1.8"/>
    </g>
  `;

  stage.appendChild(svg);
}