async function render(stage) {
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.style.display = "block";
  svg.style.background = "#142611";
  stage.appendChild(svg);

  // Helper to create SVG elements quickly
  function el(name, attrs = {}, parent = svg) {
    const elem = document.createElementNS(svgNS, name);
    for (const [k, v] of Object.entries(attrs)) {
      elem.setAttribute(k, v);
    }
    if (parent) parent.appendChild(elem);
    return elem;
  }

  // Deterministic pseudo-random generator
  let seed = 42;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  // ==================== DEFINITIONS & FILTERS ====================
  const defs = el("defs");

  // Bokeh Heavy Blur
  const blurHeavy = el("filter", { id: "blur-heavy", x: "-30%", y: "-30%", width: "160%", height: "160%" }, defs);
  el("feGaussianBlur", { stdDeviation: "24" }, blurHeavy);

  // Bokeh Medium Blur
  const blurMed = el("filter", { id: "blur-med", x: "-20%", y: "-20%", width: "140%", height: "140%" }, defs);
  el("feGaussianBlur", { stdDeviation: "10" }, blurMed);

  // Soft Glow for Iridescent Blue Scales
  const blueGlow = el("filter", { id: "blue-glow", x: "-50%", y: "-50%", width: "200%", height: "200%" }, defs);
  el("feGaussianBlur", { stdDeviation: "5" }, blueGlow);

  // Soft Drop Shadow for Petals & Butterfly
  const dropShadow = el("filter", { id: "drop-shadow", x: "-20%", y: "-20%", width: "140%", height: "140%" }, defs);
  el("feDropShadow", { dx: "2", dy: "4", stdDeviation: "4", "flood-color": "#000000", "flood-opacity": "0.5" }, dropShadow);

  const softShadow = el("filter", { id: "soft-shadow", x: "-10%", y: "-10%", width: "120%", height: "120%" }, defs);
  el("feDropShadow", { dx: "0", dy: "2", stdDeviation: "2", "flood-color": "#592b00", "flood-opacity": "0.35" }, softShadow);

  // Wing Velvet Texture Filter
  const wingTex = el("filter", { id: "wing-velvet" }, defs);
  el("feTurbulence", { type: "fractalNoise", baseFrequency: "0.7", numOctaves: "3", result: "noise" }, wingTex);
  const disp = el("feDisplacementMap", { in: "SourceGraphic", in2: "noise", scale: "1.5", xChannelSelector: "R", yChannelSelector: "G" }, wingTex);

  // Gradients
  const bgGrad = el("linearGradient", { id: "bg-grad", x1: "0%", y1: "0%", x2: "100%", y2: "100%" }, defs);
  el("stop", { offset: "0%", "stop-color": "#1a3314" }, bgGrad);
  el("stop", { offset: "50%", "stop-color": "#26471e" }, bgGrad);
  el("stop", { offset: "100%", "stop-color": "#0f210b" }, bgGrad);

  const petalGrad = el("linearGradient", { id: "petal-grad", x1: "0%", y1: "100%", x2: "0%", y2: "0%" }, defs);
  el("stop", { offset: "0%", "stop-color": "#e66000" }, petalGrad);
  el("stop", { offset: "20%", "stop-color": "#ff9d00" }, petalGrad);
  el("stop", { offset: "65%", "stop-color": "#ffd500" }, petalGrad);
  el("stop", { offset: "95%", "stop-color": "#fff04d" }, petalGrad);
  el("stop", { offset: "100%", "stop-color": "#fff799" }, petalGrad);

  const petalGradDark = el("linearGradient", { id: "petal-grad-dark", x1: "0%", y1: "100%", x2: "0%", y2: "0%" }, defs);
  el("stop", { offset: "0%", "stop-color": "#b34700" }, petalGradDark);
  el("stop", { offset: "30%", "stop-color": "#e68a00" }, petalGradDark);
  el("stop", { offset: "80%", "stop-color": "#ebbd00" }, petalGradDark);
  el("stop", { offset: "100%", "stop-color": "#ffe033" }, petalGradDark);

  const wingGradFore = el("linearGradient", { id: "wing-fore", x1: "0%", y1: "100%", x2: "80%", y2: "0%" }, defs);
  el("stop", { offset: "0%", "stop-color": "#070709" }, wingGradFore);
  el("stop", { offset: "50%", "stop-color": "#141419" }, wingGradFore);
  el("stop", { offset: "90%", "stop-color": "#222026" }, wingGradFore);
  el("stop", { offset: "100%", "stop-color": "#0d0d11" }, wingGradFore);

  const wingGradHind = el("linearGradient", { id: "wing-hind", x1: "50%", y1: "0%", x2: "20%", y2: "100%" }, defs);
  el("stop", { offset: "0%", "stop-color": "#070709" }, wingGradHind);
  el("stop", { offset: "60%", "stop-color": "#13141c" }, wingGradHind);
  el("stop", { offset: "100%", "stop-color": "#08090c" }, wingGradHind);

  const blueSpotGrad = el("radialGradient", { id: "blue-spot", cx: "50%", cy: "50%", r: "50%" }, defs);
  el("stop", { offset: "0%", "stop-color": "#7ae7ff", "stop-opacity": "0.95" }, blueSpotGrad);
  el("stop", { offset: "45%", "stop-color": "#268bff", "stop-opacity": "0.85" }, blueSpotGrad);
  el("stop", { offset: "80%", "stop-color": "#1238b5", "stop-opacity": "0.5" }, blueSpotGrad);
  el("stop", { offset: "100%", "stop-color": "#0a194f", "stop-opacity": "0" }, blueSpotGrad);

  const creamGrad = el("radialGradient", { id: "cream-spot", cx: "50%", cy: "50%", r: "55%" }, defs);
  el("stop", { offset: "0%", "stop-color": "#ffffff" }, creamGrad);
  el("stop", { offset: "55%", "stop-color": "#fff4b8" }, creamGrad);
  el("stop", { offset: "85%", "stop-color": "#edd074" }, creamGrad);
  el("stop", { offset: "100%", "stop-color": "#bd933c", "stop-opacity": "0.4" }, creamGrad);

  const bodyGrad = el("linearGradient", { id: "body-grad", x1: "0%", y1: "0%", x2: "100%", y2: "0%" }, defs);
  el("stop", { offset: "0%", "stop-color": "#08080a" }, bodyGrad);
  el("stop", { offset: "35%", "stop-color": "#24242c" }, bodyGrad);
  el("stop", { offset: "65%", "stop-color": "#18181f" }, bodyGrad);
  el("stop", { offset: "100%", "stop-color": "#050507" }, bodyGrad);

  // ==================== 1. BLURRED BACKGROUND ====================
  el("rect", { width: "512", height: "512", fill: "url(#bg-grad)" });

  const bgGroup = el("g", { filter: "url(#blur-heavy)" });

  // Foliage blobs
  const foliageColors = ["#11290b", "#1e4214", "#2c5e1e", "#3c7827", "#4f8c32", "#0c1f08", "#74a642"];
  for (let i = 0; i < 45; i++) {
    const cx = rand() * 600 - 40;
    const cy = rand() * 600 - 40;
    const r = 30 + rand() * 70;
    const col = foliageColors[Math.floor(rand() * foliageColors.length)];
    el("circle", { cx, cy, r, fill: col, opacity: 0.4 + rand() * 0.5 }, bgGroup);
  }

  // Sunlight bokeh highlights
  for (let i = 0; i < 18; i++) {
    const cx = rand() * 512;
    const cy = rand() * 350;
    const r = 15 + rand() * 35;
    el("circle", { cx, cy, r, fill: "#b8e673", opacity: 0.15 + rand() * 0.25 }, bgGroup);
  }

  // Distant blurred yellow blooms
  const distantBlooms = [
    { x: 75, y: 120, r: 42 },
    { x: 455, y: 155, r: 52 },
    { x: 400, y: 420, r: 45 },
    { x: 55, y: 390, r: 35 },
    { x: 205, y: 65, r: 30 }
  ];
  distantBlooms.forEach(b => {
    el("ellipse", { cx: b.x, cy: b.y, rx: b.r * 1.1, ry: b.r * 0.8, fill: "#ffae00", opacity: "0.75" }, bgGroup);
    el("ellipse", { cx: b.x, cy: b.y - 3, rx: b.r * 0.85, ry: b.r * 0.6, fill: "#ffea3d", opacity: "0.85" }, bgGroup);
    el("circle", { cx: b.x, cy: b.y, r: b.r * 0.35, fill: "#993d00", opacity: "0.8" }, bgGroup);
  });

  // Secondary closer out-of-focus flower (bottom left)
  const midBgGroup = el("g", { filter: "url(#blur-med)" });
  el("path", { d: "M 120,520 Q 130,440 85,380", stroke: "#284d18", "stroke-width": "10", fill: "none" }, midBgGroup);
  for (let a = 0; a < 360; a += 30) {
    el("ellipse", {
      cx: 85, cy: 365, rx: 10, ry: 32,
      fill: "#ffcc00",
      transform: `rotate(${a} 85 365)`
    }, midBgGroup);
  }
  el("circle", { cx: 85, cy: 365, r: 14, fill: "#662900" }, midBgGroup);

  // Main stem & blurred leaves
  el("path", { d: "M 265,370 Q 255,445 225,525", stroke: "#31591d", "stroke-width": "14", fill: "none", filter: "url(#blur-med)" });
  el("path", { d: "M 250,435 Q 320,415 360,465 Q 300,485 250,435 Z", fill: "#386622", filter: "url(#blur-med)" });
  el("path", { d: "M 245,465 Q 170,445 140,495 Q 200,515 245,465 Z", fill: "#284c17", filter: "url(#blur-med)" });

  // ==================== 2. VIBRANT YELLOW FLOWER ====================
  const flowerGroup = el("g", { transform: "translate(270, 360) scale(1, 0.68)", filter: "url(#drop-shadow)" });

  function createPetal(angle, scaleLen = 1, scaleWid = 1, isBack = false) {
    const g = el("g", { transform: `rotate(${angle})`, filter: "url(#soft-shadow)" }, flowerGroup);
    const l = 138 * scaleLen;
    const w = 23 * scaleWid;
    const tipDip = l * 0.985;
    
    // Main petal path with natural notched tip
    const d = `M 0,0 
               C ${-w * 0.55},${-l * 0.25} ${-w * 1.15},${-l * 0.72} ${-w * 0.35},${-l} 
               L ${-w * 0.12},${-tipDip} 
               L 0,${-l * 1.01} 
               L ${w * 0.12},${-tipDip} 
               L ${w * 0.35},${-l} 
               C ${w * 1.15},${-l * 0.72} ${w * 0.55},${-l * 0.25} 0,0 Z`;
    
    el("path", {
      d,
      fill: isBack ? "url(#petal-grad-dark)" : "url(#petal-grad)",
      stroke: isBack ? "#d47a00" : "#ffea54",
      "stroke-width": "0.6"
    }, g);

    // Delicate petal veins/ridges
    const veinColor = isBack ? "#b85500" : "#e68600";
    el("path", { d: `M 0,-15 Q ${-w * 0.28},${-l * 0.55} ${-w * 0.18},${-l * 0.94}`, stroke: veinColor, "stroke-width": "0.9", opacity: "0.45", fill: "none" }, g);
    el("path", { d: `M 0,-15 Q 0,${-l * 0.55} 0,${-l * 0.96}`, stroke: veinColor, "stroke-width": "0.8", opacity: "0.35", fill: "none" }, g);
    el("path", { d: `M 0,-15 Q ${w * 0.28},${-l * 0.55} ${w * 0.18},${-l * 0.94}`, stroke: veinColor, "stroke-width": "0.9", opacity: "0.45", fill: "none" }, g);
    // Highlight ridge
    if (!isBack) {
      el("path", { d: `M ${-w * 0.08},-30 Q ${-w * 0.15},${-l * 0.6} ${-w * 0.08},${-l * 0.9}`, stroke: "#ffffb5", "stroke-width": "1.2", opacity: "0.5", fill: "none" }, g);
    }
  }

  // Back layer of petals
  const numPetals = 20;
  for (let i = 0; i < numPetals; i++) {
    const baseAngle = (i * 360) / numPetals + (rand() * 6 - 3);
    const sLen = 0.88 + rand() * 0.14;
    const sWid = 0.85 + rand() * 0.2;
    createPetal(baseAngle, sLen, sWid, true);
  }

  // Front layer of petals
  for (let i = 0; i < numPetals; i++) {
    const baseAngle = ((i + 0.5) * 360) / numPetals + (rand() * 5 - 2.5);
    // Slightly shorten top petals for perspective, lengthen bottom-front petals
    const rad = (baseAngle * Math.PI) / 180;
    const perspLen = 0.95 - Math.cos(rad) * 0.08 + rand() * 0.08;
    const sWid = 0.92 + rand() * 0.18;
    createPetal(baseAngle, perspLen, sWid, false);
  }

  // Flower Center Disc (Coneflower/Rudbeckia style rich textured dome)
  const centerGroup = el("g", { transform: "translate(270, 355)" });
  el("ellipse", { cx: 0, cy: 6, rx: 38, ry: 27, fill: "#260d00", opacity: "0.7" }, centerGroup);
  el("ellipse", { cx: 0, cy: 2, rx: 35, ry: 25, fill: "#4a1c03" }, centerGroup);

  // Fibonacci spiral florets
  const goldenAngle = 137.508 * (Math.PI / 180);
  const numFlorets = 280;
  for (let i = 0; i < numFlorets; i++) {
    const ratio = i / numFlorets;
    const r = Math.sqrt(ratio) * 34;
    const theta = i * goldenAngle;
    const fx = r * Math.cos(theta);
    // Dome 3D projection
    const domeHeight = Math.cos(ratio * Math.PI * 0.5) * 14;
    const fy = r * Math.sin(theta) * 0.68 - domeHeight + 6;
    const size = 1.4 + ratio * 1.4;

    let col = "#290d02";
    if (ratio > 0.82) col = "#ffaa00"; // Ring of open yellow pollen florets at edge
    else if (ratio > 0.68) col = "#b84400";
    else if (ratio > 0.4) col = "#632203";

    el("circle", { cx: fx, cy: fy, r: size, fill: col }, centerGroup);
    if (ratio > 0.78 && i % 2 === 0) {
      el("circle", { cx: fx, cy: fy - 0.8, r: size * 0.55, fill: "#ffee55" }, centerGroup);
    } else if (ratio <= 0.78 && i % 3 === 0) {
      el("circle", { cx: fx - 0.4, cy: fy - 0.5, r: size * 0.4, fill: "#8c3808", opacity: "0.7" }, centerGroup);
    }
  }

  // ==================== 3. BUTTERFLY SHADOW & LEGS ====================
  // Cast shadow on flower petals
  el("ellipse", {
    cx: 245, cy: 335, rx: 75, ry: 22,
    fill: "#3d1800", opacity: "0.42",
    transform: "rotate(-10 245 335)",
    filter: "url(#blur-med)"
  });

  // Delicate black legs gripping the flower cone
  const legsGroup = el("g", { stroke: "#0d0d11", "stroke-linecap": "round", "stroke-linejoin": "round", fill: "none" });
  // Left legs
  el("path", { d: "M 236,272 L 218,302 L 224,332 L 220,340", "stroke-width": "2.2" }, legsGroup);
  el("path", { d: "M 239,282 L 232,315 L 242,344 L 240,351", "stroke-width": "2" }, legsGroup);
  // Right legs
  el("path", { d: "M 248,272 L 268,300 L 265,330 L 270,337", "stroke-width": "2.2" }, legsGroup);
  el("path", { d: "M 246,282 L 258,312 L 254,342 L 258,348", "stroke-width": "2" }, legsGroup);

  // Proboscis uncoiled slightly into florets
  el("path", {
    d: "M 243,230 Q 255,275 248,315 Q 245,332 252,338",
    stroke: "#171412", "stroke-width": "1.3", fill: "none"
  }, legsGroup);

  // ==================== 4. BLACK SWALLOWTAIL BUTTERFLY ====================
  // Oriented perched at a natural slight angle
  const bflyGroup = el("g", { transform: "translate(242, 265) rotate(-7)", filter: "url(#drop-shadow)" });

  // Function to build one side of wings (mirrored for left & right)
  function buildWingSide(isRight) {
    const side = el("g", isRight ? { transform: "scale(-1, 1)" } : {}, bflyGroup);

    // ---------- HINDWING ----------
    const hindWing = el("g", {}, side);

    // Main Hindwing Shape with scalloped margin and long Swallowtail projection
    const hwPath = `
      M -4,8
      C -55,-5 -135,10 -158,42
      C -162,56 -153,68 -160,82
      C -152,93 -142,102 -147,118
      C -135,127 -124,136 -127,152
      C -136,178 -150,210 -144,220
      C -138,223 -124,195 -112,166
      C -98,172 -84,166 -77,178
      C -62,180 -48,170 -36,172
      C -23,166 -15,142 -12,115
      C -8,75 -4,35 -4,8 Z
    `;
    el("path", { d: hwPath, fill: "url(#wing-hind)", stroke: "#070709", "stroke-width": "1.5" }, hindWing);

    // Subtle dark-brownish scale sheen near base
    el("path", {
      d: "M -4,8 C -45,2 -95,15 -115,45 C -85,85 -45,105 -12,110 Z",
      fill: "#1c1817", opacity: "0.5"
    }, hindWing);

    // Hindwing Venation
    const hwVeins = [
      "M -10,22 Q -45,32 -78,52", // Discal cell top
      "M -10,22 Q -40,58 -68,90", // Discal cell bottom
      "M -78,52 Q -68,72 -68,90", // Discal cell closure
      "M -78,52 Q -118,38 -158,42",
      "M -75,62 Q -118,62 -160,82",
      "M -72,74 Q -110,94 -147,118",
      "M -68,85 Q -105,135 -143,217", // Tail main vein
      "M -55,78 Q -80,125 -102,169",
      "M -42,70 Q -58,125 -77,178",
      "M -28,55 Q -32,115 -36,172"
    ];
    const hwVeinGroup = el("g", { stroke: "#050507", "stroke-width": "2.2", fill: "none", opacity: "0.85" }, hindWing);
    hwVeins.forEach(d => el("path", { d }, hwVeinGroup));
    // Subtle raised vein highlight
    const hwVeinHi = el("g", { stroke: "#2d2e38", "stroke-width": "0.7", fill: "none", opacity: "0.6" }, hindWing);
    hwVeins.forEach(d => el("path", { d }, hwVeinHi));

    // Iridescent Blue Band (characteristic female Black Swallowtail / Papilio polyxenes)
    const blueBandSpots = [
      { x: -124, y: 50, rx: 13, ry: 9, rot: -15 },
      { x: -115, y: 72, rx: 14, ry: 10, rot: -25 },
      { x: -102, y: 95, rx: 14, ry: 11, rot: -35 },
      { x: -86, y: 115, rx: 13, ry: 10, rot: -48 },
      { x: -66, y: 128, rx: 12, ry: 9, rot: -62 },
      { x: -46, y: 132, rx: 10, ry: 8, rot: -75 }
    ];
    // Outer soft blue glow
    const blueGlowGroup = el("g", { filter: "url(#blue-glow)", opacity: "0.75" }, hindWing);
    blueBandSpots.forEach(s => {
      el("ellipse", {
        cx: s.x, cy: s.y, rx: s.rx * 1.25, ry: s.ry * 1.25,
        fill: "#1a75ff",
        transform: `rotate(${s.rot} ${s.x} ${s.y})`
      }, blueGlowGroup);
    });

    // Crisp metallic blue scale patches
    blueBandSpots.forEach(s => {
      el("ellipse", {
        cx: s.x, cy: s.y, rx: s.rx, ry: s.ry,
        fill: "url(#blue-spot)",
        transform: `rotate(${s.rot} ${s.x} ${s.y})`,
        filter: "url(#wing-velvet)"
      }, hindWing);
      // Shimmering cyan core scales
      el("ellipse", {
        cx: s.x + 1, cy: s.y - 1, rx: s.rx * 0.55, ry: s.ry * 0.45,
        fill: "#a3f3ff", opacity: "0.5",
        transform: `rotate(${s.rot} ${s.x} ${s.y})`,
        filter: "url(#wing-velvet)"
      }, hindWing);
    });

    // Inner row of muted yellow/cream postmedian spots (partially dusted with blue/dark scales)
    const hwInnerSpots = [
      { x: -103, y: 38, rx: 6, ry: 4.5, rot: -12, op: 0.75 },
      { x: -95, y: 56, rx: 6, ry: 4.5, rot: -22, op: 0.65 },
      { x: -84, y: 74, rx: 5.5, ry: 4, rot: -34, op: 0.55 },
      { x: -72, y: 90, rx: 5, ry: 3.5, rot: -45, op: 0.45 },
      { x: -57, y: 102, rx: 5, ry: 3.5, rot: -58, op: 0.4 }
    ];
    hwInnerSpots.forEach(s => {
      el("ellipse", {
        cx: s.x, cy: s.y, rx: s.rx, ry: s.ry,
        fill: "url(#cream-spot)", opacity: s.op,
        transform: `rotate(${s.rot} ${s.x} ${s.y})`
      }, hindWing);
    });

    // Submarginal Yellow/White Crescent Spots on Hindwing
    const hwOuterCrescents = [
      { x: -145, y: 58, r: -18, s: 1 },
      { x: -138, y: 88, r: -28, s: 1.05 },
      { x: -124, y: 118, r: -38, s: 1.05 },
      { x: -105, y: 145, r: -52, s: 1 },
      { x: -81, y: 158, r: -68, s: 0.95 },
      { x: -56, y: 160, r: -80, s: 0.85 }
    ];
    hwOuterCrescents.forEach(c => {
      const cg = el("g", { transform: `translate(${c.x}, ${c.y}) rotate(${c.r}) scale(${c.s})` }, hindWing);
      el("path", {
        d: "M -6,-8 C 2,-10 7,-4 7,0 C 7,4 2,10 -6,8 C -2,4 -2,-4 -6,-8 Z",
        fill: "url(#cream-spot)"
      }, cg);
    });

    // Characteristic Anal Eyespot (Red-Orange with black pupil & blue arch on inner margin)
    const eyeSpot = el("g", { transform: "translate(-27, 148) rotate(-15)" }, hindWing);
    el("ellipse", { cx: 0, cy: 0, rx: 9.5, ry: 11.5, fill: "#ff3b00" }, eyeSpot);
    el("ellipse", { cx: 0, cy: -1, rx: 8, ry: 9.5, fill: "#ff7300" }, eyeSpot);
    el("path", { d: "M -7,-5 Q 0,-12 7,-5", stroke: "#66d9ff", "stroke-width": "2.2", fill: "none", opacity: "0.85" }, eyeSpot);
    el("circle", { cx: 0, cy: 2, r: 4.5, fill: "#070709" }, eyeSpot);

    // Crisp White Edge Fringes (Chequered Cilia) in Hindwing Scallops
    const hwFringes = [
      "M -159,49 Q -156,64 -158,76",
      "M -157,87 Q -146,100 -146,112",
      "M -143,123 Q -130,134 -127,146",
      "M -108,167 Q -92,169 -81,175",
      "M -72,178 Q -56,174 -41,172"
    ];
    hwFringes.forEach(d => {
      el("path", { d, stroke: "#fffdf2", "stroke-width": "2.2", "stroke-linecap": "round", fill: "none" }, hindWing);
    });


    // ---------- FOREWING ----------
    // Overlaps upper portion of hindwing
    const foreWing = el("g", { filter: "url(#soft-shadow)" }, side);

    const fwPath = `
      M -3,-16
      C -48,-68 -118,-132 -188,-154
      C -206,-159 -218,-150 -216,-132
      C -214,-114 -204,-96 -208,-82
      C -202,-68 -191,-54 -195,-40
      C -188,-26 -176,-14 -179,0
      C -171,12 -159,22 -161,34
      C -152,44 -140,51 -136,60
      C -104,56 -48,30 -3,8 Z
    `;
    el("path", { d: fwPath, fill: "url(#wing-fore)", stroke: "#060608", "stroke-width": "1.5" }, foreWing);

    // Forewing Leading Edge Costal Rim
    el("path", {
      d: "M -3,-16 C -48,-68 -118,-132 -188,-154 C -198,-157 -208,-155 -212,-148",
      stroke: "#2b2930", "stroke-width": "2.5", fill: "none"
    }, foreWing);

    // Forewing Venation (Anatomically inspired swallowtail discal cell + radiating veins)
    const fwVeins = [
      "M -6,-14 C -52,-65 -122,-125 -195,-152", // Subcosta
      "M -6,-10 C -45,-48 -88,-82 -118,-96",    // Discal cell top
      "M -6,-4 C -42,-24 -78,-42 -106,-54",     // Discal cell bottom
      "M -118,-96 C -112,-76 -108,-64 -106,-54",// Discal cell closure
      "M -118,-96 Q -165,-122 -214,-140",       // R3/R4 to apex
      "M -115,-86 Q -162,-102 -212,-112",       // R5
      "M -112,-75 Q -158,-80 -204,-75",         // M1
      "M -109,-64 Q -152,-54 -192,-34",         // M2
      "M -106,-54 Q -144,-28 -178,4",           // M3
      "M -84,-42 Q -124,-5 -160,36",            // CuA1
      "M -60,-30 Q -98,12 -136,59",             // CuA2
      "M -4,-2 Q -68,26 -132,57"                // Anal vein
    ];
    const fwVeinGroup = el("g", { stroke: "#040406", "stroke-width": "2.4", fill: "none", opacity: "0.9" }, foreWing);
    fwVeins.forEach(d => el("path", { d }, fwVeinGroup));
    const fwVeinHi = el("g", { stroke: "#32313b", "stroke-width": "0.8", fill: "none", opacity: "0.65" }, foreWing);
    fwVeins.forEach(d => el("path", { d }, fwVeinHi));

    // Tiny pale bar at end of forewing discal cell
    el("path", {
      d: "M -117,-93 L -108,-57",
      stroke: "#fff2b3", "stroke-width": "1.8", "stroke-linecap": "round", opacity: "0.65"
    }, foreWing);

    // Forewing Inner Row (Postmedian) of Bold Cream/Yellow Arrowhead-Oval Spots
    const fwInnerSpots = [
      { x: -168, y: -133, rx: 6.5, ry: 3.8, rot: -35 },
      { x: -169, y: -115, rx: 9.5, ry: 5.2, rot: -22 },
      { x: -163, y: -93,  rx: 10.5, ry: 5.8, rot: -14 },
      { x: -153, y: -68,  rx: 11, ry: 6.2, rot: -6 },
      { x: -141, y: -42,  rx: 11, ry: 6.5, rot: 4 },
      { x: -127, y: -16,  rx: 10.5, ry: 6.2, rot: 14 },
      { x: -112, y: 9,    rx: 10, ry: 6, rot: 22 },
      { x: -97,  y: 32,   rx: 8.5, ry: 5.2, rot: 30 }
    ];
    fwInnerSpots.forEach(s => {
      const sg = el("g", { transform: `translate(${s.x}, ${s.y}) rotate(${s.rot})` }, foreWing);
      // Pointed wedge/oval typical of swallowtail postmedian band
      el("path", {
        d: `M ${-s.rx},0 C ${-s.rx * 0.6},${-s.ry} ${s.rx * 0.5},${-s.ry * 1.1} ${s.rx},0 C ${s.rx * 0.5},${s.ry * 1.1} ${-s.rx * 0.6},${s.ry} ${-s.rx},0 Z`,
        fill: "url(#cream-spot)"
      }, sg);
    });

    // Forewing Outer Row (Submarginal) of Crisp Cream/White Spots
    const fwOuterSpots = [
      { x: -203, y: -132, rx: 4.5, ry: 3, rot: -55 },
      { x: -201, y: -106, rx: 5.8, ry: 3.8, rot: -62 },
      { x: -193, y: -76,  rx: 6.2, ry: 4, rot: -65 },
      { x: -182, y: -47,  rx: 6.2, ry: 4, rot: -66 },
      { x: -169, y: -18,  rx: 6.2, ry: 4, rot: -64 },
      { x: -155, y: 9,    rx: 6, ry: 3.8, rot: -60 },
      { x: -140, y: 33,   rx: 5.5, ry: 3.5, rot: -56 },
      { x: -125, y: 50,   rx: 4.5, ry: 2.8, rot: -50 }
    ];
    fwOuterSpots.forEach(s => {
      el("ellipse", {
        cx: s.x, cy: s.y, rx: s.rx, ry: s.ry,
        fill: "url(#cream-spot)",
        transform: `rotate(${s.rot} ${s.x} ${s.y})`
      }, foreWing);
    });

    // Crisp White Chequered Margin Fringes along Forewing Scallops
    const fwFringes = [
      "M -215,-124 Q -208,-106 -208,-90",
      "M -205,-76 Q -196,-61 -195,-47",
      "M -191,-34 Q -181,-20 -179,-6",
      "M -175,6 Q -164,17 -161,28",
      "M -157,39 Q -146,47 -139,55"
    ];
    fwFringes.forEach(d => {
      el("path", { d, stroke: "#ffffff", "stroke-width": "2", "stroke-linecap": "round", fill: "none" }, foreWing);
    });
  }

  // Build Left & Right Wings
  buildWingSide(false);
  buildWingSide(true);

  // ==================== 5. BUTTERFLY BODY, HEAD & ANTENNAE ====================
  const bodyGroup = el("g", {}, bflyGroup);

  // Antennae (gracefully curved with clubbed tips)
  el("path", {
    d: "M -3,-36 C -10,-68 -32,-102 -56,-112 C -63,-115 -68,-112 -64,-108 C -59,-104 -48,-105 -42,-102",
    stroke: "#0c0c10", "stroke-width": "1.8", fill: "none"
  }, bodyGroup);
  el("ellipse", { cx: -61, cy: -111, rx: 5.5, ry: 2.2, fill: "#181820", transform: "rotate(20 -61 -111)" }, bodyGroup);

  el("path", {
    d: "M 3,-36 C 10,-68 32,-102 56,-112 C 63,-115 68,-112 64,-108 C 59,-104 48,-105 42,-102",
    stroke: "#0c0c10", "stroke-width": "1.8", fill: "none"
  }, bodyGroup);
  el("ellipse", { cx: 61, cy: -111, rx: 5.5, ry: 2.2, fill: "#181820", transform: "rotate(-20 61 -111)" }, bodyGroup);

  // Head
  el("ellipse", { cx: 0, cy: -33, rx: 8.5, ry: 6.5, fill: "#0e0e12" }, bodyGroup);
  // Compound Eyes
  el("circle", { cx: -6.5, cy: -34, r: 4.2, fill: "#050507", stroke: "#292933", "stroke-width": "0.6" }, bodyGroup);
  el("circle", { cx: -7.5, cy: -35.2, r: 1.3, fill: "#ffffff", opacity: "0.7" }, bodyGroup); // Eye specular glint
  el("circle", { cx: 6.5, cy: -34, r: 4.2, fill: "#050507", stroke: "#292933", "stroke-width": "0.6" }, bodyGroup);
  el("circle", { cx: 5.5, cy: -35.2, r: 1.3, fill: "#ffffff", opacity: "0.7" }, bodyGroup);
  // White/yellowish prothoracic collar dots behind eyes
  el("circle", { cx: -4.5, cy: -28, r: 1.5, fill: "#fff2ad" }, bodyGroup);
  el("circle", { cx: 4.5, cy: -28, r: 1.5, fill: "#fff2ad" }, bodyGroup);

  // Thorax (velvety dark with fine hair texture)
  el("ellipse", { cx: 0, cy: -10, rx: 11.5, ry: 19, fill: "url(#body-grad)" }, bodyGroup);
  el("ellipse", { cx: -2, cy: -12, rx: 6, ry: 13, fill: "#282730", opacity: "0.6", filter: "url(#wing-velvet)" }, bodyGroup);
  // Yellowish lateral thoracic stripes/dots
  el("path", { d: "M -8,-22 Q -10,-12 -8,-2", stroke: "#ffe985", "stroke-width": "1.6", "stroke-linecap": "round", fill: "none", opacity: "0.8" }, bodyGroup);
  el("path", { d: "M 8,-22 Q 10,-12 8,-2", stroke: "#ffe985", "stroke-width": "1.6", "stroke-linecap": "round", fill: "none", opacity: "0.8" }, bodyGroup);

  // Abdomen
  el("path", {
    d: "M -8.5,6 C -10,32 -8,68 0,92 C 8,68 10,32 8.5,6 Z",
    fill: "url(#body-grad)"
  }, bodyGroup);

  // Subtle abdominal segmentation rings
  for (let y = 16; y <= 78; y += 9) {
    const w = 8.5 * (1 - (y - 6) / 95);
    el("path", {
      d: `M ${-w},${y} Q 0,${y + 2.5} ${w},${y}`,
      stroke: "#040405", "stroke-width": "1.2", fill: "none", opacity: "0.7"
    }, bodyGroup);
  }

  // Characteristic Row of Yellow Dots along sides of Black Swallowtail Abdomen
  for (let i = 0; i < 7; i++) {
    const y = 14 + i * 9.5;
    const x = 7.2 - i * 0.65;
    const r = 1.9 - i * 0.14;
    el("ellipse", { cx: -x, cy: y, rx: r * 0.85, ry: r * 1.2, fill: "#fff099" }, bodyGroup);
    el("ellipse", { cx: x, cy: y, rx: r * 0.85, ry: r * 1.2, fill: "#fff099" }, bodyGroup);
  }

  // ==================== 6. FINAL ATMOSPHERIC LIGHTING OVERLAY ====================
  // Subtle warm sunlight wash from top-left
  const sunGrad = el("radialGradient", { id: "sun-wash", cx: "15%", cy: "10%", r: "75%" }, defs);
  el("stop", { offset: "0%", "stop-color": "#ffffcc", "stop-opacity": "0.14" }, sunGrad);
  el("stop", { offset: "50%", "stop-color": "#ffd966", "stop-opacity": "0.04" }, sunGrad);
  el("stop", { offset: "100%", "stop-color": "#000000", "stop-opacity": "0" }, sunGrad);

  el("rect", { width: "512", height: "512", fill: "url(#sun-wash)", "pointer-events": "none" });
}