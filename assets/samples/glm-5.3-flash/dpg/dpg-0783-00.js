async function render(stage) {
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;";
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.style.display = "block";
  stage.appendChild(svg);

  const defs = `<defs>
    <radialGradient id="sky" cx="50%" cy="20%" r="90%">
      <stop offset="0%" stop-color="#aab6bd"/><stop offset="100%" stop-color="#7e8b91"/>
    </radialGradient>
    <linearGradient id="brickWall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#9c6b4f"/><stop offset="50%" stop-color="#8a5a42"/><stop offset="100%" stop-color="#6f4634"/>
    </linearGradient>
    <radialGradient id="face" cx="42%" cy="38%" r="75%">
      <stop offset="0%" stop-color="#2e6b3a"/><stop offset="55%" stop-color="#20522c"/><stop offset="100%" stop-color="#143b1e"/>
    </radialGradient>
    <radialGradient id="gold" cx="35%" cy="30%" r="80%">
      <stop offset="0%" stop-color="#ffe9a8"/><stop offset="45%" stop-color="#d4a843"/><stop offset="100%" stop-color="#8a641c"/>
    </radialGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#3b4a52" stop-opacity="0.9"/>
      <stop offset="45%" stop-color="#7a8891" stop-opacity="0.85"/>
      <stop offset="70%" stop-color="#2c363c" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="#4c5a60" stop-opacity="0.9"/>
    </linearGradient>
    <radialGradient id="vig" cx="50%" cy="45%" r="75%">
      <stop offset="60%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity="0.38"/>
    </radialGradient>
    <filter id="soft"><feGaussianBlur stdDeviation="1.2"/></filter>
    <filter id="soft2"><feGaussianBlur stdDeviation="3"/></filter>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="n"/>
      <feColorMatrix in="n" type="saturate" values="0"/>
      <feComponentTransfer><feFuncA type="linear" slope="0.09"/></feComponentTransfer>
      <feComposite operator="over" in2="SourceGraphic"/>
    </filter>
    <clipPath id="winClip"><path d="M330 200 h120 v170 a60 60 0 0 1 -120 0 z" transform="translate(0,-100) scale(1,1)"/>
      <path d="M330 330 q0 -90 60 -90 q60 0 60 90 v130 h-120 z"/></clipPath>
  </defs>`;

  // brick pattern generation
  let bricks = "";
  const bw = 46, bh = 20, gap = 4;
  for (let row = 0; row < 26; row++) {
    for (let col = -1; col < 12; col++) {
      const off = (row % 2) * (bw / 2 + gap / 2);
      const x = col * (bw + gap) + off;
      const y = row * (bh + gap);
      if (y > 512) continue;
      const tones = ["#96684a","#a37450","#8d5c40","#9e6d4e","#865640","#9a6a48","#7d4e38","#a87a55","#8f6047"];
      const c = tones[(row * 7 + col * 13 + 100) % tones.length];
      const shade = ((row * 31 + col * 17) % 5) - 2;
      bricks += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="1.5" fill="${c}"/>
      <rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="1.5" fill="${shade>0?'#000':'#fff'}" opacity="${Math.abs(shade)*0.04}"/>`;
    }
  }

  const numerals = ["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];
  let ticks = "", nums = "";
  const cx = 190, cy = 250, R = 118;
  for (let i = 0; i < 60; i++) {
    const a = i * 6 * Math.PI / 180;
    const long = i % 5 === 0;
    const r1 = R - 8, r2 = r1 - (long ? 12 : 6);
    ticks += `<line x1="${cx + r1*Math.sin(a)}" y1="${cy - r1*Math.cos(a)}" x2="${cx + r2*Math.sin(a)}" y2="${cy - r2*Math.cos(a)}"
      stroke="${long?'url(#gold)':'#c9d6c0'}" stroke-width="${long?3:1.4}" stroke-linecap="round" opacity="${long?0.95:0.7}"/>`;
  }
  numerals.forEach((n, i) => {
    const a = i * 30 * Math.PI / 180;
    const r = R - 34;
    const x = cx + r * Math.sin(a), y = cy - r * Math.cos(a);
    nums += `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle"
      font-family="Georgia, 'Times New Roman', serif" font-size="24" font-weight="bold"
      fill="#0d2a15" opacity="0.35" transform="translate(1.2,1.4)">${n}</text>
      <text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle"
      font-family="Georgia, 'Times New Roman', serif" font-size="24" font-weight="bold"
      fill="url(#gold)" stroke="#5c4410" stroke-width="0.5">${n}</text>`;
  });

  svg.innerHTML = `
  ${defs}
  <rect width="512" height="512" fill="url(#sky)"/>
  <g filter="url(#grain)">
    <rect width="512" height="512" fill="url(#brickWall)"/>
    ${bricks}
    <!-- mortar sheen -->
    <rect width="512" height="512" fill="url(#brickWall)" opacity="0.12"/>
    <rect width="512" height="512" fill="#000" opacity="0.06"/>

    <!-- CLOCK mounting ring -->
    <circle cx="${cx}" cy="${cy}" r="142" fill="#3a2a1e" opacity="0.55" filter="url(#soft2)"/>
    <circle cx="${cx}" cy="${cy}" r="134" fill="none" stroke="#241a12" stroke-width="10"/>
    <circle cx="${cx}" cy="${cy}" r="134" fill="none" stroke="url(#gold)" stroke-width="6"/>
    <circle cx="${cx}" cy="${cy}" r="128" fill="none" stroke="#1a120c" stroke-width="3"/>
    <circle cx="${cx}" cy="${cy}" r="124" fill="url(#face)"/>
    <circle cx="${cx}" cy="${cy}" r="124" fill="none" stroke="#0c1f10" stroke-width="2"/>
    <circle cx="${cx}" cy="${cy}" r="108" fill="none" stroke="url(#gold)" stroke-width="2" opacity="0.85"/>
    ${ticks}
    ${nums}
    <!-- hands: 10:10 -->
    <g stroke-linecap="round">
      <line x1="${cx}" y1="${cy}" x2="${cx+55}" y2="${cy-38}" stroke="url(#gold)" stroke-width="7" stroke="#3d2c0c"/>
      <line x1="${cx}" y1="${cy}" x2="${cx-20}" y2="${cy-72}" stroke="url(#gold)" stroke-width="5"/>
      <line x1="${cx}" y1="${cy}" x2="${cx+38}" y2="${cy+60}" stroke="#2c2008" stroke-width="3.5"/>
      <circle cx="${cx}" cy="${cy}" r="9" fill="url(#gold)" stroke="#4a350c" stroke-width="2"/>
      <circle cx="${cx}" cy="${cy}" r="3" fill="#2c2008"/>
    </g>
    <!-- glass glare -->
    <path d="M${cx-100} ${cy-70} A120 120 0 0 1 ${cx+30} ${cy-122}" stroke="#fff" stroke-width="14" opacity="0.10" fill="none" filter="url(#soft)"/>
    <path d="M${cx-108} ${cy-40} A120 120 0 0 1 ${cx+10} ${cy-118}" stroke="#fff" stroke-width="4" opacity="0.14" fill="none" filter="url(#soft)"/>

    <!-- ARCHED WINDOW -->
    <path d="M352 250 q0 -78 48 -78 q48 0 48 78 v118 q0 8 -8 8 h-80 q-8 0 -8 -8 z" fill="#2a1c12" opacity="0.5" filter="url(#soft2)" transform="translate(6,8)"/>
    <path d="M352 250 q0 -78 48 -78 q48 0 48 78 v118 q0 8 -8 8 h-80 q-8 0 -8 -8 z" fill="none" stroke="#241a12" stroke-width="9"/>
    <path d="M352 250 q0 -78 48 -78 q48 0 48 78 v118 q0 8 -8 8 h-80 q-8 0 -8 -8 z" fill="none" stroke="url(#gold)" stroke-width="3.5"/>
    <g clip-path="url(#winClip)">
      <rect x="352" y="172" width="96" height="204" fill="url(#glass)"/>
      <!-- faint interior glow -->
      <ellipse cx="412" cy="300" rx="34" ry="46" fill="#e8c47a" opacity="0.12" filter="url(#soft2)"/>
      <!-- lattice -->
      <g stroke="#1c1712" stroke-width="4" opacity="0.95">
        <line x1="400" y1="172" x2="400" y2="376"/>
        <line x1="352" y1="245" x2="448" y2="245"/>
        <line x1="352" y1="310" x2="448" y2="310"/>
        <line x1="358" y1="196" x2="442" y2="196"/>
        <line x1="360" y1="222" x2="440" y2="222"/>
        <line x1="360" y1="278" x2="440" y2="278"/>
        <line x1="360" y1="340" x2="440" y2="340"/>
      </g>
      <g stroke="url(#gold)" stroke-width="1.2" opacity="0.5">
        <line x1="400" y1="172" x2="400" y2="376"/>
        <line x1="352" y1="245" x2="448" y2="245"/>
        <line x1="352" y1="310" x2="448" y2="310"/>
      </g>
      <!-- reflection streak -->
      <path d="M368 200 L392 190 L372 340 L358 340 Z" fill="#fff" opacity="0.09" filter="url(#soft)"/>
    </g>
    <!-- window sill -->
    <rect x="342" y="376" width="116" height="12" rx="2" fill="#5c4630" stroke="#3a2b1c" stroke-width="1.5"/>
    <rect x="342" y="376" width="116" height="4" fill="#7a5f42" opacity="0.7"/>

    <!-- stone ledge under clock -->
    <ellipse cx="${cx}" cy="${cy+150}" rx="120" ry="10" fill="#000" opacity="0.25" filter="url(#soft2)"/>

    <!-- ambient occlusion between clock and window -->
    <rect x="310" y="100" width="45" height="330" fill="#000" opacity="0.10" filter="url(#soft2)"/>

    <rect width="512" height="512" fill="url(#vig)"/>
  </g>`;
}