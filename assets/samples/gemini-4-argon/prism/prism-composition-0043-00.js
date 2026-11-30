async function render(stage) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 512 512');
  svg.setAttribute('width', '512');
  svg.setAttribute('height', '512');
  svg.style.display = 'block';
  svg.style.overflow = 'hidden';

  // Helper for deterministic pseudo-random numbers
  let seed = 42;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  // --- DEFS (Gradients, Filters, Patterns) ---
  let defsContent = `
    <defs>
      <!-- Sky Gradient -->
      <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#386895"/>
        <stop offset="45%" stop-color="#76a3c7"/>
        <stop offset="80%" stop-color="#b8d0de"/>
        <stop offset="100%" stop-color="#e8dccb"/>
      </linearGradient>

      <!-- Sun Glow -->
      <radialGradient id="sunGlow" cx="0.78" cy="0.32" r="0.45">
        <stop offset="0%" stop-color="#fff8e7" stop-opacity="0.9"/>
        <stop offset="25%" stop-color="#ffe3b3" stop-opacity="0.4"/>
        <stop offset="100%" stop-color="#ffe3b3" stop-opacity="0"/>
      </radialGradient>

      <!-- Lake Gradient -->
      <linearGradient id="lakeGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#69899e"/>
        <stop offset="30%" stop-color="#4e748b"/>
        <stop offset="75%" stop-color="#2e4d5e"/>
        <stop offset="100%" stop-color="#1d323d"/>
      </linearGradient>

      <linearGradient id="lakeSunReflect" x1="0.75" y1="0" x2="0.75" y2="1">
        <stop offset="0%" stop-color="#ffeed4" stop-opacity="0.45"/>
        <stop offset="50%" stop-color="#b8d0de" stop-opacity="0.2"/>
        <stop offset="100%" stop-color="#4e748b" stop-opacity="0"/>
      </linearGradient>

      <!-- Mountain Gradients -->
      <linearGradient id="mtFar" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#6b839c"/>
        <stop offset="100%" stop-color="#9cb2c4"/>
      </linearGradient>
      <linearGradient id="mtMid" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#4c647d"/>
        <stop offset="100%" stop-color="#7b93a8"/>
      </linearGradient>
      <linearGradient id="mtClose" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#364c61"/>
        <stop offset="100%" stop-color="#587187"/>
      </linearGradient>

      <!-- Valley Mist -->
      <linearGradient id="mistGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#d8e4ec" stop-opacity="0"/>
        <stop offset="50%" stop-color="#d8e4ec" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="#d8e4ec" stop-opacity="0"/>
      </linearGradient>

      <!-- Wood Gradients -->
      <linearGradient id="deckBase" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#875433"/>
        <stop offset="40%" stop-color="#754527"/>
        <stop offset="100%" stop-color="#4d2b16"/>
      </linearGradient>

      <linearGradient id="railTopGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#b0754f"/>
        <stop offset="60%" stop-color="#855130"/>
        <stop offset="100%" stop-color="#5c361e"/>
      </linearGradient>

      <linearGradient id="glassGrad" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.22"/>
        <stop offset="45%" stop-color="#d4eefc" stop-opacity="0.06"/>
        <stop offset="50%" stop-color="#ffffff" stop-opacity="0.02"/>
        <stop offset="100%" stop-color="#8ab4cc" stop-opacity="0.18"/>
      </linearGradient>

      <!-- Hot Tub Gradients -->
      <linearGradient id="cabinetLeft" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#4a2816"/>
        <stop offset="85%" stop-color="#693b22"/>
        <stop offset="100%" stop-color="#522c18"/>
      </linearGradient>

      <linearGradient id="cabinetRight" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#824c2d"/>
        <stop offset="15%" stop-color="#965936"/>
        <stop offset="90%" stop-color="#784426"/>
        <stop offset="100%" stop-color="#59311a"/>
      </linearGradient>

      <linearGradient id="cornerLeft" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#2b170c"/>
        <stop offset="40%" stop-color="#4f2c19"/>
        <stop offset="100%" stop-color="#3b2011"/>
      </linearGradient>

      <linearGradient id="cornerCenter" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#4d2b18"/>
        <stop offset="45%" stop-color="#9e603c"/>
        <stop offset="65%" stop-color="#ab6943"/>
        <stop offset="100%" stop-color="#693c23"/>
      </linearGradient>

      <linearGradient id="cornerRight" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#693c23"/>
        <stop offset="60%" stop-color="#422413"/>
        <stop offset="100%" stop-color="#26140a"/>
      </linearGradient>

      <!-- Acrylic Shell Gradients -->
      <linearGradient id="shellRim" x1="0" y1="0" x2="1" y2="0.3">
        <stop offset="0%" stop-color="#d4dce3"/>
        <stop offset="35%" stop-color="#f2f6f9"/>
        <stop offset="70%" stop-color="#ffffff"/>
        <stop offset="100%" stop-color="#bdcad4"/>
      </linearGradient>

      <linearGradient id="shellInner" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#8ba6b8"/>
        <stop offset="100%" stop-color="#476c82"/>
      </linearGradient>

      <!-- Tub Water Gradients -->
      <radialGradient id="tubWater" cx="0.48" cy="0.52" r="0.55">
        <stop offset="0%" stop-color="#5ff2ff"/>
        <stop offset="45%" stop-color="#19c3e6"/>
        <stop offset="80%" stop-color="#0a8cb8"/>
        <stop offset="100%" stop-color="#055675"/>
      </radialGradient>

      <linearGradient id="waterGlow" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.5"/>
        <stop offset="40%" stop-color="#75faff" stop-opacity="0.2"/>
        <stop offset="100%" stop-color="#055675" stop-opacity="0.4"/>
      </linearGradient>

      <!-- Filters -->
      <filter id="cloudBlur" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="5"/>
      </filter>

      <filter id="softBlur" x="-10%" y="-10%" width="120%" height="120%">
        <feGaussianBlur stdDeviation="2"/>
      </filter>

      <filter id="steamBlur" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="7"/>
      </filter>

      <filter id="dropShadow" x="-10%" y="-10%" width="130%" height="130%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="6"/>
        <feOffset dx="0" dy="8" result="offsetblur"/>
        <feComponentTransfer>
          <feFuncA type="linear" slope="0.55"/>
        </feComponentTransfer>
        <feMerge> 
          <feMergeNode/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>

      <!-- Clip Paths -->
      <clipPath id="tubLeftClip">
        <polygon points="36,310 176,348 176,472 39,424"/>
      </clipPath>
      <clipPath id="tubRightClip">
        <polygon points="196,348 358,312 355,426 196,472"/>
      </clipPath>
      <clipPath id="waterClip">
        <path d="M 52,299 L 185,274 Q 198,272 211,275 L 342,300 Q 352,303 341,306 L 198,337 Q 186,340 174,337 L 52,305 Q 42,302 52,299 Z"/>
      </clipPath>
    </defs>
  `;

  // --- 1. SKY & CLOUDS ---
  let skyContent = `
    <rect width="512" height="310" fill="url(#skyGrad)"/>
    <rect width="512" height="310" fill="url(#sunGlow)"/>
  `;

  // Generate realistic layered clouds
  const cloudGroups = [
    { cx: 90, cy: 65, scale: 1.1, op: 0.85 },
    { cx: 260, cy: 48, scale: 1.3, op: 0.9 },
    { cx: 430, cy: 78, scale: 0.95, op: 0.8 },
    { cx: 170, cy: 110, scale: 0.75, op: 0.65 },
    { cx: 350, cy: 118, scale: 0.85, op: 0.7 }
  ];

  let cloudsSvg = `<g>`;
  cloudGroups.forEach(cg => {
    // Shadow base
    cloudsSvg += `<g transform="translate(${cg.cx}, ${cg.cy}) scale(${cg.scale})" opacity="${cg.op}">`;
    cloudsSvg += `<ellipse cx="0" cy="10" rx="52" ry="14" fill="#8fa7bd" filter="url(#cloudBlur)"/>`;
    cloudsSvg += `<ellipse cx="-24" cy="6" rx="32" ry="12" fill="#9bb2c7" filter="url(#cloudBlur)"/>`;
    cloudsSvg += `<ellipse cx="26" cy="8" rx="36" ry="11" fill="#89a1b8" filter="url(#cloudBlur)"/>`;
    // Fluffy lit tops
    cloudsSvg += `<ellipse cx="-28" cy="2" rx="26" ry="15" fill="#f7f4f0" filter="url(#softBlur)"/>`;
    cloudsSvg += `<ellipse cx="-6" cy="-5" rx="32" ry="20" fill="#ffffff" filter="url(#softBlur)"/>`;
    cloudsSvg += `<ellipse cx="20" cy="0" rx="28" ry="16" fill="#fcfaf7" filter="url(#softBlur)"/>`;
    cloudsSvg += `<ellipse cx="38" cy="5" rx="20" ry="11" fill="#f5efe6" filter="url(#softBlur)"/>`;
    // Crisp highlights
    cloudsSvg += `<ellipse cx="-8" cy="-8" rx="24" ry="13" fill="#ffffff" opacity="0.9"/>`;
    cloudsSvg += `<ellipse cx="16" cy="-3" rx="20" ry="11" fill="#fffdf9" opacity="0.85"/>`;
    cloudsSvg += `</g>`;
  });
  // Wispy high cirrus clouds
  cloudsSvg += `
    <path d="M 30,28 Q 110,18 190,32 Q 260,44 330,25" stroke="#ffffff" stroke-width="6" fill="none" opacity="0.25" filter="url(#cloudBlur)"/>
    <path d="M 280,95 Q 360,85 450,98" stroke="#fff6e8" stroke-width="8" fill="none" opacity="0.35" filter="url(#cloudBlur)"/>
  </g>`;

  // --- 2. DISTANT MOUNTAINS ---
  let mountainsSvg = `
    <g id="mountains">
      <!-- Far Range -->
      <polygon points="-10,220 35,148 85,182 145,126 205,175 268,118 325,168 395,112 455,162 492,138 522,175 522,235 -10,235" fill="url(#mtFar)"/>
      <!-- Far Range Snow Caps & Ridges -->
      <polygon points="145,126 132,144 142,140 151,148 162,141" fill="#eef5fa" opacity="0.75"/>
      <polygon points="268,118 250,142 263,137 272,147 284,136" fill="#eef5fa" opacity="0.8"/>
      <polygon points="395,112 376,138 389,134 398,145 415,134" fill="#fff9f0" opacity="0.85"/>

      <!-- Mid Range -->
      <polygon points="-10,230 18,178 68,162 118,195 182,148 242,192 312,144 368,186 432,149 485,182 522,165 522,245 -10,245" fill="url(#mtMid)"/>
      <!-- Mid Range Sunlit Facets -->
      <polygon points="182,148 242,192 202,198 178,168" fill="#8ea8bd" opacity="0.35"/>
      <polygon points="312,144 368,186 332,195 306,168" fill="#9bb4c9" opacity="0.4"/>
      <polygon points="432,149 485,182 455,192 428,168" fill="#adc4d6" opacity="0.4"/>
      <!-- Mid Range Snow -->
      <polygon points="182,148 172,162 181,159 188,165 194,157" fill="#e6f0f7" opacity="0.65"/>
      <polygon points="312,144 300,160 310,157 318,164 326,155" fill="#e6f0f7" opacity="0.7"/>

      <!-- Closer Foothills -->
      <polygon points="-10,240 48,196 105,215 162,186 228,218 285,189 352,216 412,182 475,212 522,195 522,255 -10,255" fill="url(#mtClose)"/>
      
      <!-- Valley Mist between mountains and forest -->
      <rect x="0" y="198" width="512" height="32" fill="url(#mistGrad)"/>
    </g>
  `;

  // --- 3. FORESTED VALLEY & TRANQUIL LAKE ---
  // Distant rolling tree hills flanking the lake
  let valleySvg = `<g id="valley">`;
  
  // Background forest hills
  valleySvg += `
    <path d="M -10,215 Q 75,202 155,222 Q 230,235 310,224 Q 410,205 522,212 L 522,265 L -10,265 Z" fill="#2b4743"/>
    <path d="M -10,226 Q 95,218 195,238 L 195,275 L -10,275 Z" fill="#223b38"/>
    <path d="M 290,236 Q 400,216 522,225 L 522,275 L 290,275 Z" fill="#223b38"/>
  `;

  // Tranquil Lake nestled in the center-right valley
  valleySvg += `
    <g id="lake">
      <path d="M 85,236 Q 200,230 330,233 Q 430,235 495,242 L 495,298 L 75,298 Z" fill="url(#lakeGrad)"/>
      <path d="M 85,236 Q 200,230 330,233 Q 430,235 495,242 L 495,298 L 75,298 Z" fill="url(#lakeSunReflect)"/>
      
      <!-- Subtle Mountain Reflections in Lake -->
      <polygon points="180,236 225,268 270,236" fill="#2b4754" opacity="0.35" filter="url(#softBlur)"/>
      <polygon points="310,235 355,272 405,235" fill="#233c47" opacity="0.35" filter="url(#softBlur)"/>
      <polygon points="415,237 450,265 485,239" fill="#233c47" opacity="0.3" filter="url(#softBlur)"/>
  `;

  // Water ripples / shimmering lines
  for (let i = 0; i < 38; i++) {
    const rx = 110 + rand() * 340;
    const ry = 238 + rand() * 48;
    const rw = 8 + rand() * 28;
    const op = 0.15 + rand() * 0.35;
    valleySvg += `<line x1="${rx}" y1="${ry}" x2="${rx + rw}" y2="${ry}" stroke="#d8ecf7" stroke-width="${0.5 + rand() * 0.8}" opacity="${op}"/>`;
  }
  valleySvg += `</g>`;

  // Helper to generate pine tree layers
  function generatePineLayer(count, yMin, yMax, scaleMin, scaleMax, colors, xRange = [0, 512], excludeLakeCenter = false) {
    let layer = `<g>`;
    for (let i = 0; i < count; i++) {
      let tx = xRange[0] + rand() * (xRange[1] - xRange[0]);
      const ty = yMin + (i / count) * (yMax - yMin) + (rand() * 4 - 2);

      // Keep center lake vista open for upper layers
      if (excludeLakeCenter && ty < 268 && tx > 155 && tx < 395) {
        tx = tx < 275 ? 155 - rand() * 140 : 395 + rand() * 110;
      }

      const s = scaleMin + rand() * (scaleMax - scaleMin);
      const col = colors[Math.floor(rand() * colors.length)];
      const highlightCol = '#477553';

      // Multi-tiered conifer silhouette
      const w = 7 * s;
      const h = 24 * s;
      const d = 0.6; // tier step

      const pts = `
        ${tx},${ty - h}
        ${tx - w * 0.35},${ty - h * 0.72} ${tx - w * 0.18},${ty - h * 0.74}
        ${tx - w * 0.58},${ty - h * 0.45} ${tx - w * 0.32},${ty - h * 0.48}
        ${tx - w * 0.82},${ty - h * 0.20} ${tx - w * 0.48},${ty - h * 0.23}
        ${tx - w},${ty}
        ${tx + w},${ty}
        ${tx + w * 0.48},${ty - h * 0.23} ${tx + w * 0.82},${ty - h * 0.20}
        ${tx + w * 0.32},${ty - h * 0.48} ${tx + w * 0.58},${ty - h * 0.45}
        ${tx + w * 0.18},${ty - h * 0.74} ${tx + w * 0.35},${ty - h * 0.72}
      `;
      layer += `<polygon points="${pts}" fill="${col}"/>`;

      // Sunlit right side highlight on closer trees
      if (s > 0.75 && rand() > 0.35) {
        const hPts = `
          ${tx},${ty - h}
          ${tx + w * 0.05},${ty - h * 0.2}
          ${tx + w * 0.85},${ty}
          ${tx + w * 0.45},${ty - h * 0.23} ${tx + w * 0.78},${ty - h * 0.20}
          ${tx + w * 0.30},${ty - h * 0.48} ${tx + w * 0.54},${ty - h * 0.45}
          ${tx + w * 0.15},${ty - h * 0.74} ${tx + w * 0.32},${ty - h * 0.72}
        `;
        layer += `<polygon points="${hPts}" fill="${highlightCol}" opacity="0.35"/>`;
      }
    }
    layer += `</g>`;
    return layer;
  }

  // Left & Right shoreline peninsulas jutting into the lake
  valleySvg += `
    <path d="M -10,242 Q 80,240 165,248 Q 180,250 160,253 L -10,258 Z" fill="#1e3631"/>
    <path d="M 380,248 Q 445,242 522,244 L 522,262 L 375,254 Z" fill="#1e3631"/>
  `;

  // Far shoreline trees
  valleySvg += generatePineLayer(95, 232, 256, 0.35, 0.58, ['#1e3835', '#25423d', '#19302d'], [-10, 520], true);
  
  // Mid-ground valley slopes
  valleySvg += `
    <path d="M -10,262 Q 110,260 225,278 L 225,310 L -10,310 Z" fill="#182e28"/>
    <path d="M 310,275 Q 420,256 522,258 L 522,310 L 310,310 Z" fill="#182e28"/>
  `;
  valleySvg += generatePineLayer(110, 254, 282, 0.55, 0.85, ['#1a332a', '#214033', '#152922', '#284a3a'], [-10, 520], true);

  // Foreground dense canopy right below the deck
  valleySvg += generatePineLayer(130, 278, 318, 0.8, 1.35, ['#11241b', '#183024', '#1f3d2d', '#0d1c15', '#284d38'], [-15, 525], false);

  // Extra tall framing pines on far left and far right
  valleySvg += generatePineLayer(14, 240, 290, 1.5, 2.3, ['#0e1f17', '#162e22', '#1d3829'], [-15, 55], false);
  valleySvg += generatePineLayer(18, 245, 295, 1.4, 2.2, ['#0e1f17', '#162e22', '#1d3829'], [455, 525], false);

  valleySvg += `</g>`;

  // --- 4. WOODEN DECK & GLASS RAILING ---
  // Horizon / vanishing point is around (265, 245)
  const deckTopY = 296;
  let deckSvg = `<g id="deck">`;

  // Railing Glass Panels (behind posts, in front of forest)
  const postXs = [14, 134, 256, 378, 498];
  const railTopY = 204;
  const railBotY = 289;

  for (let i = 0; i < postXs.length - 1; i++) {
    const x1 = postXs[i] + 5;
    const x2 = postXs[i + 1] - 5;
    deckSvg += `
      <!-- Glass Panel ${i} -->
      <rect x="${x1}" y="${railTopY + 6}" width="${x2 - x1}" height="${railBotY - railTopY - 8}" fill="url(#glassGrad)" stroke="#d9f2ff" stroke-width="0.7" stroke-opacity="0.45"/>
      <!-- Specular diagonal sheen on glass -->
      <polygon points="${x1 + 12},${railTopY + 6} ${x1 + 42},${railTopY + 6} ${x1 + 18},${railBotY - 2} ${x1 - 2},${railBotY - 2}" fill="#ffffff" opacity="0.07"/>
    `;
  }

  // Bottom rail bar
  deckSvg += `
    <rect x="0" y="${railBotY - 3}" width="512" height="5" fill="#54301a"/>
    <line x1="0" y1="${railBotY - 3}" x2="512" y2="${railBotY - 3}" stroke="#8c5838" stroke-width="1"/>
  `;

  // Deck Floor Base
  deckSvg += `<rect x="0" y="${deckTopY}" width="512" height="${512 - deckTopY}" fill="url(#deckBase)"/>`;

  // Horizontal plank seams with exponential perspective spacing
  let plankY = deckTopY;
  let step = 4.2;
  const plankYs = [deckTopY];
  while (plankY < 512) {
    plankY += step;
    step *= 1.135;
    plankYs.push(plankY);
  }

  // Render individual deck boards with subtle color variation & wood grain
  const vpX = 265;
  const vpY = 242;

  for (let r = 0; r < plankYs.length - 1; r++) {
    const y1 = plankYs[r];
    const y2 = Math.min(512, plankYs[r + 1]);
    const h = y2 - y1;

    // Alternating board tone
    const shade = (r % 3 === 0) ? '#7d4b2b' : (r % 3 === 1) ? '#704124' : '#663a1f';
    deckSvg += `<rect x="0" y="${y1}" width="512" height="${h}" fill="${shade}" opacity="0.55"/>`;

    // Wood grain streaks along plank
    for (let g = 0; g < 4; g++) {
      const gy = y1 + (g + 0.5) * (h / 4);
      const gx1 = rand() * 150;
      const gx2 = gx1 + 120 + rand() * 240;
      deckSvg += `<line x1="${gx1}" y1="${gy}" x2="${gx2}" y2="${gy}" stroke="#3d200e" stroke-width="${0.4 + rand() * 0.6}" opacity="0.28"/>`;
    }

    // Highlight on top edge of plank
    deckSvg += `<line x1="0" y1="${y1 + 0.8}" x2="512" y2="${y1 + 0.8}" stroke="#a66c46" stroke-width="0.7" opacity="0.45"/>`;
    // Dark gap between planks
    deckSvg += `<line x1="0" y1="${y1}" x2="512" y2="${y1}" stroke="#241207" stroke-width="${0.8 + r * 0.08}" opacity="0.85"/>`;
  }

  // Perspective radial seam lines across the deck
  for (let i = -12; i <= 14; i++) {
    const topX = vpX + i * 24;
    const botX = vpX + (topX - vpX) * ((512 - vpY) / (deckTopY - vpY));
    // Calculate intersection at deckTopY
    const startX = vpX + (topX - vpX);
    deckSvg += `<line x1="${startX}" y1="${deckTopY}" x2="${botX}" y2="512" stroke="#261307" stroke-width="1.1" opacity="0.6"/>`;
    deckSvg += `<line x1="${startX + 1.2}" y1="${deckTopY}" x2="${botX + 1.5}" y2="512" stroke="#9e6642" stroke-width="0.6" opacity="0.3"/>`;
  }

  // Railing Vertical Cedar Posts
  postXs.forEach(px => {
    deckSvg += `
      <!-- Post Shadow on Deck -->
      <polygon points="${px - 6},${deckTopY} ${px + 6},${deckTopY} ${px - 18},${deckTopY + 14} ${px - 28},${deckTopY + 14}" fill="#1a0d05" opacity="0.45"/>
      <!-- Post Body -->
      <rect x="${px - 6}" y="${railTopY}" width="12" height="${deckTopY - railTopY + 2}" fill="#5c351d"/>
      <!-- Sunlit right face of post -->
      <rect x="${px + 1}" y="${railTopY}" width="5" height="${deckTopY - railTopY + 2}" fill="#8a5432"/>
      <line x1="${px + 1}" y1="${railTopY}" x2="${px + 1}" y2="${deckTopY + 2}" stroke="#a86b43" stroke-width="0.7"/>
      <!-- Post Base Bracket -->
      <rect x="${px - 8}" y="${deckTopY - 4}" width="16" height="6" rx="1" fill="#2b2d2f" stroke="#151617" stroke-width="0.6"/>
    `;
  });

  // Top Cedar Railing Beam (3D beveled)
  deckSvg += `
    <!-- Top Surface -->
    <polygon points="0,${railTopY - 4} 512,${railTopY - 4} 512,${railTopY + 2} 0,${railTopY + 2}" fill="#ba7f57"/>
    <!-- Front Face -->
    <rect x="0" y="${railTopY + 2}" width="512" height="7" fill="url(#railTopGrad)"/>
    <!-- Under-lip shadow -->
    <line x1="0" y1="${railTopY + 9}" x2="512" y2="${railTopY + 9}" stroke="#2e180b" stroke-width="1.5"/>
    <line x1="0" y1="${railTopY + 2}" x2="512" y2="${railTopY + 2}" stroke="#d99f75" stroke-width="0.8"/>
  `;

  deckSvg += `</g>`;

  // --- 5. ARCTIC SPAS HOT TUB (Center-Left) & GAZEBO/ACCESSORIES ---
  let tubSvg = `<g id="arcticSpa">`;

  // Ambient Occlusion & Cast Shadow on Deck under Hot Tub and Steps
  tubSvg += `
    <polygon points="18,425 186,488 378,432 425,455 245,508 10,450" fill="#170b04" opacity="0.65" filter="url(#cloudBlur)"/>
    <polygon points="34,420 186,479 362,428 345,412 186,458 45,412" fill="#0d0602" opacity="0.85" filter="url(#softBlur)"/>
  `;

  // --- OPEN THERMAL COVER (Folded upright behind the left/back side of the tub) ---
  tubSvg += `
    <g id="spaCover">
      <!-- Cover Lifter Metal Arm (Back) -->
      <line x1="42" y1="305" x2="35" y2="255" stroke="#22252a" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Dark Leather/Vinyl Thermal Cover -->
      <path d="M 38,305 L 34,252 Q 34,245 42,243 L 176,222 Q 184,221 186,228 L 190,276 Z" fill="#232629" stroke="#141618" stroke-width="1.2"/>
      <!-- Cover thickness / folded edge -->
      <path d="M 34,252 Q 34,245 42,243 L 176,222 Q 184,221 186,228 L 180,231 L 44,252 Z" fill="#3a3f45"/>
      <!-- Seam down the middle of cover -->
      <line x1="112" y1="233" x2="115" y2="288" stroke="#151719" stroke-width="1.5"/>
    </g>
  `;

  // --- CABINET BODY (Signature Arctic Spas Western Red Cedar with Rounded Overhanging Corners) ---
  // Left Panel (in shadow)
  tubSvg += `
    <polygon points="36,310 176,348 176,472 39,424" fill="url(#cabinetLeft)"/>
    <g clip-path="url(#tubLeftClip)">
  `;
  // Vertical cedar tongue-and-groove slats on left panel
  const leftSlats = 14;
  for (let i = 1; i < leftSlats; i++) {
    const t = i / leftSlats;
    const xTop = 36 + t * (176 - 36);
    const xBot = 39 + t * (176 - 39);
    tubSvg += `<line x1="${xTop}" y1="305" x2="${xBot}" y2="475" stroke="#2b160b" stroke-width="1.2" opacity="0.8"/>`;
    tubSvg += `<line x1="${xTop + 1.2}" y1="305" x2="${xBot + 1.2}" y2="475" stroke="#784527" stroke-width="0.7" opacity="0.4"/>`;
  }
  // Access panel horizontal seam line
  tubSvg += `
      <line x1="52" y1="338" x2="162" y2="368" stroke="#291409" stroke-width="1.2" opacity="0.7"/>
      <line x1="54" y1="416" x2="162" y2="454" stroke="#291409" stroke-width="1.2" opacity="0.7"/>
    </g>
  `;

  // Right Panel (warm sunlight)
  tubSvg += `
    <polygon points="196,348 358,312 355,426 196,472" fill="url(#cabinetRight)"/>
    <g clip-path="url(#tubRightClip)">
  `;
  // Vertical cedar slats on right panel
  const rightSlats = 16;
  for (let i = 1; i < rightSlats; i++) {
    const t = i / rightSlats;
    const xTop = 196 + t * (358 - 196);
    const xBot = 196 + t * (355 - 196);
    tubSvg += `<line x1="${xTop}" y1="305" x2="${xBot}" y2="475" stroke="#472613" stroke-width="1.2" opacity="0.75"/>`;
    tubSvg += `<line x1="${xTop + 1.3}" y1="305" x2="${xBot + 1.3}" y2="475" stroke="#b57146" stroke-width="0.8" opacity="0.5"/>`;
  }
  // Access door frame lines on right panel
  tubSvg += `
      <polygon points="218,358 336,331 334,418 218,452" fill="none" stroke="#422311" stroke-width="1.5" opacity="0.75"/>
      <polygon points="219,359 335,332 333,417 219,451" fill="none" stroke="#ad6a40" stroke-width="0.7" opacity="0.5"/>
    </g>
  `;

  // Rounded Vertical Corner Columns (Left, Center-Front, Right)
  tubSvg += `
    <!-- Far Left Corner Column -->
    <path d="M 27,306 Q 33,309 40,311 L 43,425 Q 35,423 30,419 Z" fill="url(#cornerLeft)"/>
    <!-- Far Right Corner Column -->
    <path d="M 354,313 Q 361,311 366,307 L 362,421 Q 358,425 351,427 Z" fill="url(#cornerRight)"/>
    <!-- Center-Front Prominent Rounded Corner Column -->
    <path d="M 173,347 Q 186,351 199,347 L 199,472 Q 186,476 173,472 Z" fill="url(#cornerCenter)"/>
    <!-- Center Corner Vertical Fluting / Trim Accent -->
    <line x1="186" y1="349" x2="186" y2="474" stroke="#422310" stroke-width="1" opacity="0.5"/>
    <line x1="187.5" y1="349" x2="187.5" y2="474" stroke="#c78256" stroke-width="0.8" opacity="0.6"/>
  `;

  // Heavy Black Insulated Base Plinth (Arctic Spas signature Forever Floor)
  tubSvg += `
    <path d="M 30,415 L 173,465 Q 186,470 199,465 L 362,417 L 362,425 L 199,474 Q 186,479 173,474 L 30,423 Z" fill="#1c1e21"/>
    <path d="M 30,416 L 173,466 Q 186,471 199,466 L 362,418" fill="none" stroke="#40454a" stroke-width="1"/>
  `;

  // Under-rim Shadow & Recessed LED Perimeter Lighting
  tubSvg += `
    <path d="M 25,305 L 172,344 Q 186,348 200,344 L 368,306 L 368,313 L 200,351 Q 186,355 172,351 L 25,312 Z" fill="#1f1007" opacity="0.85"/>
    <!-- Subtle Warm LED Accent Glow under the acrylic lip -->
    <line x1="186" y1="350" x2="186" y2="365" stroke="#ffbd73" stroke-width="6" opacity="0.35" filter="url(#softBlur)"/>
    <line x1="38" y1="312" x2="90" y2="326" stroke="#ffbd73" stroke-width="3" opacity="0.25" filter="url(#softBlur)"/>
    <line x1="355" y1="312" x2="300" y2="326" stroke="#ffbd73" stroke-width="3" opacity="0.25" filter="url(#softBlur)"/>
  `;

  // --- MOLDED ACRYLIC SHELL & WATER ---
  // Outer Acrylic Overhanging Lip (Side Skirt)
  tubSvg += `
    <path d="M 22,296 L 171,334 Q 186,338 201,334 L 370,297 Q 373,303 369,308 L 201,346 Q 186,350 171,346 L 24,307 Q 20,302 22,296 Z" fill="#9fb0bd"/>
    <!-- Highlight on front corner of acrylic lip -->
    <path d="M 168,334 Q 186,338 204,334 L 204,345 Q 186,349 168,345 Z" fill="#e6eef5" opacity="0.7"/>
  `;

  // Acrylic Top Rim Surface
  tubSvg += `
    <path d="M 22,296 L 178,267 Q 196,264 214,267 L 370,297 L 201,334 Q 186,338 171,334 Z" fill="url(#shellRim)" stroke="#ffffff" stroke-width="0.8"/>
  `;

  // Molded Acrylic Interior Basin & Contoured Seating Ledges (visible above water line)
  tubSvg += `
    <path d="M 42,297 L 181,271 Q 196,268 211,271 L 352,298 Q 360,300 350,303 L 199,335 Q 186,338 173,335 L 43,302 Q 34,299 42,297 Z" fill="url(#shellInner)" stroke="#6c8799" stroke-width="1"/>
    
    <!-- Back Wall of Acrylic Basin above water -->
    <path d="M 44,298 L 181,271 Q 196,268 211,271 L 350,298 L 342,302 L 210,277 Q 196,274 182,277 L 50,302 Z" fill="#b7c8d4"/>

    <!-- Plush Charcoal Headrest Pillows mounted on back rim -->
    <ellipse cx="105" cy="285" rx="18" ry="5.5" transform="rotate(-10.5 105 285)" fill="#2b2f33" stroke="#16181a" stroke-width="1"/>
    <ellipse cx="105" cy="284" rx="14" ry="3" transform="rotate(-10.5 105 284)" fill="#43494f"/>
    
    <ellipse cx="165" cy="274" rx="17" ry="5" transform="rotate(-9 165 274)" fill="#2b2f33" stroke="#16181a" stroke-width="1"/>
    <ellipse cx="165" cy="273" rx="13" ry="2.8" transform="rotate(-9 165 273)" fill="#43494f"/>

    <ellipse cx="235" cy="276" rx="17" ry="5" transform="rotate(10 235 276)" fill="#2b2f33" stroke="#16181a" stroke-width="1"/>
    <ellipse cx="235" cy="275" rx="13" ry="2.8" transform="rotate(10 235 275)" fill="#43494f"/>

    <ellipse cx="298" cy="288" rx="18" ry="5.5" transform="rotate(11 298 288)" fill="#2b2f33" stroke="#16181a" stroke-width="1"/>
    <ellipse cx="298" cy="287" rx="14" ry="3" transform="rotate(11 298 287)" fill="#43494f"/>

    <!-- Stainless Steel Hydrotherapy Jets along back wall -->
    <circle cx="88" cy="292" r="2.2" fill="#d8e2e8" stroke="#4a5861" stroke-width="0.7"/>
    <circle cx="122" cy="286" r="2.2" fill="#d8e2e8" stroke="#4a5861" stroke-width="0.7"/>
    <circle cx="196" cy="275" r="3" fill="#d8e2e8" stroke="#4a5861" stroke-width="0.8"/>
    <circle cx="262" cy="285" r="2.2" fill="#d8e2e8" stroke="#4a5861" stroke-width="0.7"/>
    <circle cx="315" cy="295" r="2.2" fill="#d8e2e8" stroke="#4a5861" stroke-width="0.7"/>
  `;

  // --- GLOWING TURQUOISE SPA WATER ---
  tubSvg += `
    <g clip-path="url(#waterClip)">
      <!-- Base Water Fill -->
      <rect x="40" y="270" width="320" height="75" fill="url(#tubWater)"/>
      
      <!-- Submerged Molded Seats (lighter cyan shapes beneath water) -->
      <ellipse cx="105" cy="302" rx="34" ry="12" fill="#78f8ff" opacity="0.28" filter="url(#softBlur)"/>
      <ellipse cx="195" cy="288" rx="38" ry="11" fill="#78f8ff" opacity="0.25" filter="url(#softBlur)"/>
      <ellipse cx="288" cy="304" rx="36" ry="12" fill="#78f8ff" opacity="0.28" filter="url(#softBlur)"/>
      <ellipse cx="190" cy="325" rx="45" ry="12" fill="#044259" opacity="0.35" filter="url(#softBlur)"/>

      <!-- Underwater LED Light Glow -->
      <ellipse cx="196" cy="306" rx="75" ry="20" fill="#a8ffff" opacity="0.45" filter="url(#cloudBlur)"/>

      <!-- Caustics / Ripples & Bubbling Jets -->
      <path d="M 75,302 Q 115,294 155,303 T 235,300 T 315,304" fill="none" stroke="#ffffff" stroke-width="1.5" opacity="0.45"/>
      <path d="M 95,312 Q 145,304 195,314 T 295,310" fill="none" stroke="#d4fcff" stroke-width="1.2" opacity="0.4"/>
      <path d="M 135,288 Q 185,282 235,289 T 305,294" fill="none" stroke="#ffffff" stroke-width="1" opacity="0.35"/>
      <path d="M 140,324 Q 186,318 232,325" fill="none" stroke="#ffffff" stroke-width="1.4" opacity="0.4"/>

      <!-- Frothy Jet Bubbles -->
      <ellipse cx="102" cy="296" rx="14" ry="4" fill="#ffffff" opacity="0.55" filter="url(#softBlur)"/>
      <ellipse cx="196" cy="282" rx="18" ry="4.5" fill="#ffffff" opacity="0.6" filter="url(#softBlur)"/>
      <ellipse cx="285" cy="298" rx="15" ry="4" fill="#ffffff" opacity="0.55" filter="url(#softBlur)"/>
      
      <!-- Crisp Bubble Dots -->
      <circle cx="100" cy="296" r="1.5" fill="#ffffff" opacity="0.8"/>
      <circle cx="106" cy="295" r="1.2" fill="#ffffff" opacity="0.8"/>
      <circle cx="192" cy="282" r="1.8" fill="#ffffff" opacity="0.85"/>
      <circle cx="199" cy="281" r="1.3" fill="#ffffff" opacity="0.85"/>
      <circle cx="283" cy="298" r="1.6" fill="#ffffff" opacity="0.8"/>
      <circle cx="290" cy="297" r="1.1" fill="#ffffff" opacity="0.8"/>
    </g>

    <!-- Front Inner Rim Lip (partially overlapping water for depth) -->
    <path d="M 42,301 L 173,335 Q 186,338 199,335 L 350,302" fill="none" stroke="#e1ebf2" stroke-width="1.5" opacity="0.85"/>

    <!-- Digital Topside Control Panel & Cupholders on Front-Right Rim -->
    <polygon points="242,319 276,312 282,315 248,323" fill="#1e2226" stroke="#c0cdd6" stroke-width="0.8"/>
    <polygon points="247,319 271,314 274,316 250,321" fill="#00d9ff" opacity="0.75"/>
    <!-- Cupholders -->
    <ellipse cx="152" cy="325" rx="7" ry="2.6" fill="#252a2e" stroke="#b0bec7" stroke-width="0.8"/>
    <ellipse cx="328" cy="302" rx="6.5" ry="2.4" fill="#252a2e" stroke="#b0bec7" stroke-width="0.8"/>

    <!-- Arctic Spas Metallic Badge on Front Cabinet Below Rim -->
    <g transform="translate(186, 362)">
      <rect x="-14" y="-4" width="28" height="8" rx="2" fill="#222629" stroke="#b8c4cc" stroke-width="0.8"/>
      <!-- Tiny Polar Bear / Crest Silhouette -->
      <path d="M -5,1 Q -3,-3 0,-2 Q 3,-3 5,-1 Q 7,0 5,2 L -5,2 Z" fill="#e6eef5"/>
    </g>
  `;

  // --- RISING STEAM WISPS ---
  tubSvg += `
    <g id="steam" filter="url(#steamBlur)">
      <path d="M 115,295 Q 98,262 122,232 Q 142,202 118,172" stroke="#ffffff" stroke-width="14" fill="none" opacity="0.22" stroke-linecap="round"/>
      <path d="M 185,290 Q 208,252 182,218 Q 160,185 188,150" stroke="#ffffff" stroke-width="18" fill="none" opacity="0.26" stroke-linecap="round"/>
      <path d="M 255,296 Q 275,264 252,230 Q 235,200 260,170" stroke="#ffffff" stroke-width="15" fill="none" opacity="0.20" stroke-linecap="round"/>
      <path d="M 150,305 Q 138,278 158,250" stroke="#ffffff" stroke-width="12" fill="none" opacity="0.18" stroke-linecap="round"/>
      <path d="M 225,305 Q 240,275 218,245" stroke="#ffffff" stroke-width="12" fill="none" opacity="0.18" stroke-linecap="round"/>
    </g>
  `;

  // --- TWO-TIER CEDAR SPA STEPS (Nested against front-right panel) ---
  tubSvg += `
    <g id="spaSteps">
      <!-- Upper Step Riser & Side -->
      <polygon points="244,412 350,384 350,428 244,458" fill="#4f2b17"/>
      <polygon points="350,384 374,394 374,438 350,428" fill="#381d0e"/>
      <!-- Upper Step Tread (Top) -->
      <polygon points="244,412 350,384 374,394 268,423" fill="#9c5e38" stroke="#b8764d" stroke-width="0.7"/>
      <!-- Tread Plank Grooves -->
      <line x1="252" y1="415" x2="358" y2="387" stroke="#4a2813" stroke-width="0.9"/>
      <line x1="260" y1="419" x2="366" y2="391" stroke="#4a2813" stroke-width="0.9"/>
      <!-- Front Thickness of Upper Tread -->
      <polygon points="244,412 268,423 268,428 244,417" fill="#6b3c21"/>
      <polygon points="268,423 374,394 374,399 268,428" fill="#7d4829"/>

      <!-- Lower Step Riser & Side -->
      <polygon points="268,437 374,408 374,442 268,473" fill="#422311"/>
      <polygon points="374,408 402,420 402,454 374,442" fill="#2e170a"/>
      <polygon points="268,437 296,450 296,485 268,473" fill="#593119"/>
      <polygon points="296,450 402,420 402,454 296,485" fill="#472613"/>
      <!-- Lower Step Tread (Top) -->
      <polygon points="268,437 374,408 402,420 296,450" fill="#a8663e" stroke="#c48158" stroke-width="0.7"/>
      <!-- Tread Plank Grooves -->
      <line x1="277" y1="441" x2="383" y2="412" stroke="#4a2813" stroke-width="0.9"/>
      <line x1="286" y1="445" x2="392" y2="416" stroke="#4a2813" stroke-width="0.9"/>
      <!-- Front Thickness of Lower Tread -->
      <polygon points="268,437 296,450 296,455 268,442" fill="#703f22"/>
      <polygon points="296,450 402,420 402,425 296,455" fill="#854d2b"/>
    </g>
  `;

  tubSvg += `</g>`;

  // --- 6. FOREGROUND DECK DETAILS (Cedar Planter & Cozy Accents on Right) ---
  let foregroundSvg = `
    <g id="foregroundAccents">
      <!-- Planter Shadow -->
      <ellipse cx="468" cy="432" rx="42" ry="12" fill="#170b04" opacity="0.6" filter="url(#softBlur)"/>
      
      <!-- Cedar Planter Box on Right Edge of Deck -->
      <polygon points="436,356 498,350 494,426 440,432" fill="#754324" stroke="#3d200e" stroke-width="1"/>
      <polygon points="422,348 436,356 440,432 426,422" fill="#4f2b16" stroke="#2e170a" stroke-width="1"/>
      <!-- Planter Rim -->
      <polygon points="420,344 484,338 500,346 436,353" fill="#9c5e38" stroke="#b8764d" stroke-width="0.7"/>
      <polygon points="436,353 500,346 500,352 436,359" fill="#824b29"/>
      <polygon points="420,344 436,353 436,359 420,350" fill="#593119"/>

      <!-- Dwarf Alberta Spruce / Ferns in Planter -->
      <polygon points="462,258 434,346 490,342" fill="#1a3826"/>
      <polygon points="462,258 460,344 490,342" fill="#285238"/>
      <!-- Textured foliage clusters -->
      <circle cx="455" cy="328" r="14" fill="#21452f"/>
      <circle cx="472" cy="325" r="15" fill="#2e5c3e"/>
      <circle cx="460" cy="305" r="13" fill="#254d34"/>
      <circle cx="468" cy="292" r="10" fill="#346947"/>
      <circle cx="462" cy="276" r="7" fill="#3d7852"/>

      <!-- Rolled White Spa Towels on Corner of Tub Rim -->
      <g transform="translate(48, 304) rotate(-12)">
        <ellipse cx="0" cy="0" rx="12" ry="4.5" fill="#e6edf2" stroke="#b8c6d1" stroke-width="0.7"/>
        <ellipse cx="10" cy="1" rx="4.5" ry="4.5" fill="#cdd9e3"/>
        <path d="M 8,1 A 2,2 0 1,1 11,2" fill="none" stroke="#8fa3b3" stroke-width="0.8"/>
        <ellipse cx="2" cy="-5" rx="11" ry="4" fill="#ffffff" stroke="#d0dce6" stroke-width="0.7"/>
        <ellipse cx="11" cy="-4" rx="4" ry="4" fill="#dce6ed"/>
      </g>

      <!-- Subtle Golden Sunlight Rays / Atmospheric Glow from top right -->
      <polygon points="360,0 512,0 512,280 180,512 40,512" fill="url(#sunGlow)" opacity="0.22" style="mix-blend-mode: screen; pointer-events: none;"/>
    </g>
  `;

  svg.innerHTML = defsContent + skyContent + cloudsSvg + mountainsSvg + valleySvg + deckSvg + tubSvg + foregroundSvg;
  stage.appendChild(svg);
}