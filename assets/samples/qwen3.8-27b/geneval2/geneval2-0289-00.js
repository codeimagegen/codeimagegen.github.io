async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.background = "linear-gradient(160deg, #1a0b2e 0%, #2d1b4e 50%, #1a0b2e 100%)";

  const svgNS = "http://www.w3.org/2000/svg";
  const W = 512, H = 512;
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("width", W);
  svg.setAttribute("height", H);
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  stage.appendChild(svg);

  const defs = document.createElementNS(svgNS, "defs");
  svg.appendChild(defs);

  // Gradients
  const lionBodyGrad = document.createElementNS(svgNS, "radialGradient");
  lionBodyGrad.setAttribute("id", "lionBody");
  lionBodyGrad.setAttribute("cx", "50%");
  lionBodyGrad.setAttribute("cy", "40%");
  lionBodyGrad.setAttribute("r", "60%");
  lionBodyGrad.innerHTML = `
    <stop offset="0%" stop-color="#c084fc"/>
    <stop offset="40%" stop-color="#a855f7"/>
    <stop offset="80%" stop-color="#7c3aed"/>
    <stop offset="100%" stop-color="#5b21b6"/>
  `;
  defs.appendChild(lionBodyGrad);

  const maneGrad = document.createElementNS(svgNS, "radialGradient");
  maneGrad.setAttribute("id", "maneGrad");
  maneGrad.setAttribute("cx", "50%");
  maneGrad.setAttribute("cy", "50%");
  maneGrad.setAttribute("r", "50%");
  maneGrad.innerHTML = `
    <stop offset="0%" stop-color="#f0abfc"/>
    <stop offset="30%" stop-color="#c084fc"/>
    <stop offset="70%" stop-color="#9333ea"/>
    <stop offset="100%" stop-color="#581c87"/>
  `;
  defs.appendChild(maneGrad);

  const guitarBodyGrad = document.createElementNS(svgNS, "linearGradient");
  guitarBodyGrad.setAttribute("id", "guitarBody");
  guitarBodyGrad.setAttribute("x1", "0");
  guitarBodyGrad.setAttribute("y1", "0");
  guitarBodyGrad.setAttribute("x2", "1");
  guitarBodyGrad.setAttribute("y2", "1");
  guitarBodyGrad.innerHTML = `
    <stop offset="0%" stop-color="#a855f7"/>
    <stop offset="50%" stop-color="#7c3aed"/>
    <stop offset="100%" stop-color="#4c1d95"/>
  `;
  defs.appendChild(guitarBodyGrad);

  const guitarNeckGrad = document.createElementNS(svgNS, "linearGradient");
  guitarNeckGrad.setAttribute("id", "guitarNeck");
  guitarNeckGrad.setAttribute("x1", "0");
  guitarNeckGrad.setAttribute("y1", "0");
  guitarNeckGrad.setAttribute("x2", "1");
  guitarNeckGrad.setAttribute("y2", "0");
  guitarNeckGrad.innerHTML = `
    <stop offset="0%" stop-color="#6b21a8"/>
    <stop offset="100%" stop-color="#4c1d95"/>
  `;
  defs.appendChild(guitarNeckGrad);

  const stringGrad = document.createElementNS(svgNS, "linearGradient");
  stringGrad.setAttribute("id", "stringGrad");
  stringGrad.setAttribute("x1", "0");
  stringGrad.setAttribute("y1", "0");
  stringGrad.setAttribute("x2", "0");
  stringGrad.setAttribute("y2", "1");
  stringGrad.innerHTML = `
    <stop offset="0%" stop-color="#e9d5ff"/>
    <stop offset="50%" stop-color="#c084fc"/>
    <stop offset="100%" stop-color="#a855f7"/>
  `;
  defs.appendChild(stringGrad);

  const glowFilter = document.createElementNS(svgNS, "filter");
  glowFilter.setAttribute("id", "glow");
  glowFilter.setAttribute("x", "-50%");
  glowFilter.setAttribute("y", "-50%");
  glowFilter.setAttribute("width", "200%");
  glowFilter.setAttribute("height", "200%");
  glowFilter.innerHTML = `
    <feGaussianBlur stdDeviation="3" result="blur"/>
    <feMerge>
      <feMergeNode in="blur"/>
      <feMergeNode in="SourceGraphic"/>
    </feMerge>
  `;
  defs.appendChild(glowFilter);

  const shadowFilter = document.createElementNS(svgNS, "filter");
  shadowFilter.setAttribute("id", "shadow");
  shadowFilter.setAttribute("x", "-20%");
  shadowFilter.setAttribute("y", "-20%");
  shadowFilter.setAttribute("width", "140%");
  shadowFilter.setAttribute("height", "140%");
  shadowFilter.innerHTML = `
    <feDropShadow dx="2" dy="4" stdDeviation="4" flood-color="#000" flood-opacity="0.4"/>
  `;
  defs.appendChild(shadowFilter);

  function makeLion(cx, cy, scale, flip, label) {
    const g = document.createElementNS(svgNS, "g");
    g.setAttribute("transform", `translate(${cx},${cy}) scale(${flip ? -scale : scale},${scale})`);
    g.setAttribute("filter", "url(#shadow)");

    // Mane - layered circles
    const maneRadius = 55;
    // Outer mane spikes
    for (let i = 0; i < 24; i++) {
      const angle = (i / 24) * Math.PI * 2;
      const spikeLen = 18 + Math.sin(i * 1.3) * 8;
      const sx = Math.cos(angle) * (maneRadius + spikeLen * 0.5);
      const sy = Math.sin(angle) * (maneRadius + spikeLen * 0.5);
      const spike = document.createElementNS(svgNS, "ellipse");
      spike.setAttribute("cx", sx);
      spike.setAttribute("cy", sy);
      spike.setAttribute("rx", 10 + Math.cos(i) * 3);
      spike.setAttribute("ry", 16 + Math.sin(i) * 4);
      spike.setAttribute("fill", "url(#maneGrad)");
      spike.setAttribute("opacity", "0.9");
      spike.setAttribute("transform", `rotate(${(angle * 180) / Math.PI + 90},${sx},${sy})`);
      g.appendChild(spike);
    }

    // Inner mane
    const innerMane = document.createElementNS(svgNS, "circle");
    innerMane.setAttribute("cx", 0);
    innerMane.setAttribute("cy", 0);
    innerMane.setAttribute("r", maneRadius + 5);
    innerMane.setAttribute("fill", "url(#maneGrad)");
    g.appendChild(innerMane);

    // Head
    const head = document.createElementNS(svgNS, "circle");
    head.setAttribute("cx", 0);
    head.setAttribute("cy", -5);
    head.setAttribute("r", 38);
    head.setAttribute("fill", "url(#lionBody)");
    g.appendChild(head);

    // Muzzle
    const muzzle = document.createElementNS(svgNS, "ellipse");
    muzzle.setAttribute("cx", 0);
    muzzle.setAttribute("cy", 8);
    muzzle.setAttribute("rx", 22);
    muzzle.setAttribute("ry", 18);
    muzzle.setAttribute("fill", "#c084fc");
    g.appendChild(muzzle);

    // Nose
    const nose = document.createElementNS(svgNS, "path");
    nose.setAttribute("d", `M -6 4 Q 0 12 6 4 Q 3 8 0 6 Q -3 8 -6 4`);
    nose.setAttribute("fill", "#4a1d7a");
    g.appendChild(nose);

    // Nostrils
    for (const nx of [-3, 3]) {
      const nostril = document.createElementNS(svgNS, "ellipse");
      nostril.setAttribute("cx", nx);
      nostril.setAttribute("cy", 6);
      nostril.setAttribute("rx", 1.5);
      nostril.setAttribute("ry", 1);
      nostril.setAttribute("fill", "#3b1666");
      g.appendChild(nostril);
    }

    // Mouth
    const mouth = document.createElementNS(svgNS, "path");
    mouth.setAttribute("d", `M 0 12 Q -5 18 -10 16 M 0 12 Q 5 18 10 16`);
    mouth.setAttribute("stroke", "#4a1d7a");
    mouth.setAttribute("stroke-width", "1.5");
    mouth.setAttribute("fill", "none");
    mouth.setAttribute("stroke-linecap", "round");
    g.appendChild(mouth);

    // Eyes
    for (const ex of [-13, 13]) {
      // Eye white
      const eyeWhite = document.createElementNS(svgNS, "ellipse");
      eyeWhite.setAttribute("cx", ex);
      eyeWhite.setAttribute("cy", -12);
      eyeWhite.setAttribute("rx", 6);
      eyeWhite.setAttribute("ry", 7);
      eyeWhite.setAttribute("fill", "#f5f3ff");
      g.appendChild(eyeWhite);

      // Iris
      const iris = document.createElementNS(svgNS, "circle");
      iris.setAttribute("cx", ex);
      iris.setAttribute("cy", -12);
      iris.setAttribute("r", 4);
      iris.setAttribute("fill", "#7c3aed");
      g.appendChild(iris);

      // Pupil
      const pupil = document.createElementNS(svgNS, "ellipse");
      pupil.setAttribute("cx", ex);
      pupil.setAttribute("cy", -12);
      pupil.setAttribute("rx", 1.8);
      pupil.setAttribute("ry", 3);
      pupil.setAttribute("fill", "#0f0a1a");
      g.appendChild(pupil);

      // Eye shine
      const shine = document.createElementNS(svgNS, "circle");
      shine.setAttribute("cx", ex + 2);
      shine.setAttribute("cy", -14);
      shine.setAttribute("r", 1.2);
      shine.setAttribute("fill", "#fff");
      shine.setAttribute("opacity", "0.9");
      g.appendChild(shine);
    }

    // Eyebrows
    for (const ex of [-13, 13]) {
      const brow = document.createElementNS(svgNS, "path");
      const dir = ex < 0 ? 1 : -1;
      brow.setAttribute("d", `M ${ex - 6} -22 Q ${ex} -26 ${ex + 6 * dir} -22`);
      brow.setAttribute("stroke", "#581c87");
      brow.setAttribute("stroke-width", "2");
      brow.setAttribute("fill", "none");
      brow.setAttribute("stroke-linecap", "round");
      g.appendChild(brow);
    }

    // Ears
    for (const ex of [-30, 30]) {
      const ear = document.createElementNS(svgNS, "ellipse");
      ear.setAttribute("cx", ex);
      ear.setAttribute("cy", -35);
      ear.setAttribute("rx", 12);
      ear.setAttribute("ry", 15);
      ear.setAttribute("fill", "url(#lionBody)");
      g.appendChild(ear);

      const innerEar = document.createElementNS(svgNS, "ellipse");
      innerEar.setAttribute("cx", ex);
      innerEar.setAttribute("cy", -34);
      innerEar.setAttribute("rx", 7);
      innerEar.setAttribute("ry", 9);
      innerEar.setAttribute("fill", "#7c3aed");
      g.appendChild(innerEar);
    }

    // Whiskers
    for (const side of [-1, 1]) {
      for (let w = 0; w < 3; w++) {
        const whisker = document.createElementNS(svgNS, "path");
        const startY = 6 + w * 4;
        whisker.setAttribute("d", `M ${side * 15} ${startY} Q ${side * 35} ${startY - 2} ${side * 48} ${startY - 5}`);
        whisker.setAttribute("stroke", "#e9d5ff");
        whisker.setAttribute("stroke-width", "0.8");
        whisker.setAttribute("fill", "none");
        whisker.setAttribute("opacity", "0.6");
        g.appendChild(whisker);
      }
    }

    // Body (lower portion)
    const body = document.createElementNS(svgNS, "ellipse");
    body.setAttribute("cx", 0);
    body.setAttribute("cy", 55);
    body.setAttribute("rx", 40);
    body.setAttribute("ry", 35);
    body.setAttribute("fill", "url(#lionBody)");
    g.appendChild(body);

    // Chest
    const chest = document.createElementNS(svgNS, "ellipse");
    chest.setAttribute("cx", 0);
    chest.setAttribute("cy", 45);
    chest.setAttribute("rx", 25);
    chest.setAttribute("ry", 20);
    chest.setAttribute("fill", "#c084fc");
    chest.setAttribute("opacity", "0.5");
    g.appendChild(chest);

    // Front paws
    for (const px of [-20, 20]) {
      const paw = document.createElementNS(svgNS, "ellipse");
      paw.setAttribute("cx", px);
      paw.setAttribute("cy", 82);
      paw.setAttribute("rx", 10);
      paw.setAttribute("ry", 8);
      paw.setAttribute("fill", "url(#lionBody)");
      g.appendChild(paw);

      // Toes
      for (let t = -1; t <= 1; t++) {
        const toe = document.createElementNS(svgNS, "circle");
        toe.setAttribute("cx", px + t * 5);
        toe.setAttribute("cy", 86);
        toe.setAttribute("r", 2);
        toe.setAttribute("fill", "#a855f7");
        g.appendChild(toe);
      }
    }

    svg.appendChild(g);
  }

  function makeGuitar(cx, cy, scale, angle, label) {
    const g = document.createElementNS(svgNS, "g");
    g.setAttribute("transform", `translate(${cx},${cy}) rotate(${angle}) scale(${scale})`);
    g.setAttribute("filter", "url(#shadow)");

    // Body - classic guitar shape
    const bodyPath = document.createElementNS(svgNS, "path");
    bodyPath.setAttribute("d", `
      M 0 -20
      C 25 -20, 38 -10, 38 5
      C 38 15, 32 22, 32 30
      C 32 38, 25 48, 20 55
      C 15 62, 10 68, 0 70
      C -10 68, -15 62, -20 55
      C -25 48, -32 38, -32 30
      C -32 22, -38 15, -38 5
      C -38 -10, -25 -20, 0 -20
      Z
    `);
    bodyPath.setAttribute("fill", "url(#guitarBody)");
    bodyPath.setAttribute("stroke", "#4c1d95");
    bodyPath.setAttribute("stroke-width", "1.5");
    g.appendChild(bodyPath);

    // Sound hole
    const soundHole = document.createElementNS(svgNS, "circle");
    soundHole.setAttribute("cx", 0);
    soundHole.setAttribute("cy", 30);
    soundHole.setAttribute("r", 10);
    soundHole.setAttribute("fill", "#1a0b2e");
    g.appendChild(soundHole);

    // Sound hole ring
    const soundRing = document.createElementNS(svgNS, "circle");
    soundRing.setAttribute("cx", 0);
    soundRing.setAttribute("cy", 30);
    soundRing.setAttribute("r", 12);
    soundRing.setAttribute("fill", "none");
    soundRing.setAttribute("stroke", "#c084fc");
    soundRing.setAttribute("stroke-width", "1");
    g.appendChild(soundRing);

    // Bridge
    const bridge = document.createElementNS(svgNS, "rect");
    bridge.setAttribute("x", -15);
    bridge.setAttribute("y", 50);
    bridge.setAttribute("width", 30);
    bridge.setAttribute("height", 4);
    bridge.setAttribute("rx", 1);
    bridge.setAttribute("fill", "#4c1d95");
    g.appendChild(bridge);

    // Neck
    const neck = document.createElementNS(svgNS, "rect");
    neck.setAttribute("x", -5);
    neck.setAttribute("y", -80);
    neck.setAttribute("width", 10);
    neck.setAttribute("height", 62);
    neck.setAttribute("fill", "url(#guitarNeck)");
    g.appendChild(neck);

    // Frets
    for (let f = 0; f < 6; f++) {
      const fretY = -75 + f * 10;
      const fret = document.createElementNS(svgNS, "rect");
      fret.setAttribute("x", -5);
      fret.setAttribute("y", fretY);
      fret.setAttribute("width", 10);
      fret.setAttribute("height", 1);
      fret.setAttribute("fill", "#e9d5ff");
      fret.setAttribute("opacity", "0.7");
      g.appendChild(fret);
    }

    // Fret markers
    for (let f = 1; f <= 5; f += 2) {
      const dotY = -75 + f * 10 + 5;
      const dot = document.createElementNS(svgNS, "circle");
      dot.setAttribute("cx", 0);
      dot.setAttribute("cy", dotY);
      dot.setAttribute("r", 1.5);
      dot.setAttribute("fill", "#e9d5ff");
      dot.setAttribute("opacity", "0.6");
      g.appendChild(dot);
    }

    // Headstock
    const headstock = document.createElementNS(svgNS, "path");
    headstock.setAttribute("d", `M -5 -80 L -8 -95 C -8 -100, 8 -100, 8 -95 L 5 -80 Z`);
    headstock.setAttribute("fill", "url(#guitarNeck)");
    headstock.setAttribute("stroke", "#4c1d95");
    headstock.setAttribute("stroke-width", "0.5");
    g.appendChild(headstock);

    // Tuning pegs
    for (const px of [-10, -6, 6, 10]) {
      const peg = document.createElementNS(svgNS, "circle");
      peg.setAttribute("cx", px);
      peg.setAttribute("cy", -93);
      peg.setAttribute("r", 2.5);
      peg.setAttribute("fill", "#e9d5ff");
      g.appendChild(peg);
    }

    // Strings
    for (let s = 0; s < 6; s++) {
      const sx = -4 + s * 1.6;
      const str = document.createElementNS(svgNS, "line");
      str.setAttribute("x1", sx);
      str.setAttribute("y1", -80);
      str.setAttribute("x2", sx);
      str.setAttribute("y2", 52);
      str.setAttribute("stroke", "url(#stringGrad)");
      str.setAttribute("stroke-width", s < 3 ? "0.5" : "0.8");
      str.setAttribute("opacity", "0.8");
      g.appendChild(str);
    }

    // Pickguard (subtle)
    const pickguard = document.createElementNS(svgNS, "path");
    pickguard.setAttribute("d", `M 8 15 C 15 20, 18 30, 15 40 C 12 45, 5 45, 3 40 Z`);
    pickguard.setAttribute("fill", "#6b21a8");
    pickguard.setAttribute("opacity", "0.3");
    g.appendChild(pickguard);

    svg.appendChild(g);
  }

  // Background particles / stars
  for (let i = 0; i < 30; i++) {
    const star = document.createElementNS(svgNS, "circle");
    const sx = Math.random() * W;
    const sy = Math.random() * H;
    const sr = Math.random() * 1.5 + 0.3;
    star.setAttribute("cx", sx);
    star.setAttribute("cy", sy);
    star.setAttribute("r", sr);
    star.setAttribute("fill", "#e9d5ff");
    star.setAttribute("opacity", Math.random() * 0.5 + 0.2);
    svg.appendChild(star);
  }

  // Make two lions
  makeLion(130, 200, 1.1, false, "lion1");
  makeLion(380, 210, 1.05, true, "lion2");

  // Make two guitars
  makeGuitar(90, 420, 0.85, -15, "guitar1");
  makeGuitar(420, 410, 0.8, 12, "guitar2");

  // Add a subtle vignette overlay
  const vignette = document.createElementNS(svgNS, "radialGradient");
  vignette.setAttribute("id", "vignette");
  vignette.setAttribute("cx", "50%");
  vignette.setAttribute("cy", "50%");
  vignette.setAttribute("r", "50%");
  vignette.innerHTML = `
    <stop offset="60%" stop-color="transparent"/>
    <stop offset="100%" stop-color="rgba(0,0,0,0.4)"/>
  `;
  defs.appendChild(vignette);

  const vignetteRect = document.createElementNS(svgNS, "rect");
  vignetteRect.setAttribute("x", 0);
  vignetteRect.setAttribute("y", 0);
  vignetteRect.setAttribute("width", W);
  vignetteRect.setAttribute("height", H);
  vignetteRect.setAttribute("fill", "url(#vignette)");
  svg.appendChild(vignetteRect);
}