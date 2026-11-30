async function render(stage) {
  stage = document.getElementById(stage.id) || stage;
  const S = 512;
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = S + "px";
  stage.style.height = S + "px";
  stage.style.overflow = "hidden";
  stage.style.background = "#8ec97a";

  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("width", S);
  svg.setAttribute("height", S);
  svg.setAttribute("viewBox", `0 0 ${S} ${S}`);
  stage.appendChild(svg);

  // defs
  const defs = document.createElementNS(NS, "defs");

  // grass gradient
  const gg = document.createElementNS(NS, "linearGradient");
  gg.setAttribute("id", "grassG");
  gg.setAttribute("x1", "0"); gg.setAttribute("y1", "0");
  gg.setAttribute("x2", "0"); gg.setAttribute("y2", "1");
  const gs1 = document.createElementNS(NS, "stop");
  gs1.setAttribute("offset", "0%"); gs1.setAttribute("stop-color", "#a6d88a");
  const gs2 = document.createElementNS(NS, "stop");
  gs2.setAttribute("offset", "100%"); gs2.setAttribute("stop-color", "#6fae5a");
  gg.appendChild(gs1); gg.appendChild(gs2);
  defs.appendChild(gg);

  // sky glow
  const sg = document.createElementNS(NS, "radialGradient");
  sg.setAttribute("id", "skyG");
  sg.setAttribute("cx", "50%"); sg.setAttribute("cy", "0%");
  sg.setAttribute("r", "90%");
  const ss1 = document.createElementNS(NS, "stop");
  ss1.setAttribute("offset", "0%"); ss1.setAttribute("stop-color", "#e8f6ff");
  const ss2 = document.createElementNS(NS, "stop");
  ss2.setAttribute("offset", "60%"); ss2.setAttribute("stop-color", "#cde9d4");
  const ss3 = document.createElementNS(NS, "stop");
  ss3.setAttribute("offset", "100%"); ss3.setAttribute("stop-color", "#9fd08b");
  sg.appendChild(ss1); sg.appendChild(ss2); sg.appendChild(ss3);
  defs.appendChild(sg);

  svg.appendChild(defs);

  // background
  const bg = document.createElementNS(NS, "rect");
  bg.setAttribute("width", S); bg.setAttribute("height", S);
  bg.setAttribute("fill", "url(#skyG)");
  svg.appendChild(bg);

  // distant grass texture
  for (let i = 0; i < 220; i++) {
    const x = Math.random() * S;
    const y = Math.random() * S;
    const len = 4 + Math.random() * 10;
    const line = document.createElementNS(NS, "line");
    line.setAttribute("x1", x); line.setAttribute("y1", y);
    line.setAttribute("x2", x + (Math.random() - 0.5) * 3); line.setAttribute("y2", y - len);
    line.setAttribute("stroke", Math.random() < 0.5 ? "#7bbf66" : "#8ed078");
    line.setAttribute("stroke-width", "1");
    line.setAttribute("opacity", "0.5");
    svg.appendChild(line);
  }

  // helper: flower
  function makeFlower(cx, cy, petalColor, centerColor, size, petalCount) {
    const g = document.createElementNS(NS, "g");
    g.setAttribute("transform", `translate(${cx},${cy})`);
    // petals
    for (let i = 0; i < petalCount; i++) {
      const a = (i / petalCount) * Math.PI * 2;
      const px = Math.cos(a) * size;
      const py = Math.sin(a) * size;
      const petal = document.createElementNS(NS, "ellipse");
      petal.setAttribute("cx", px); petal.setAttribute("cy", py);
      petal.setAttribute("rx", size * 0.9); petal.setAttribute("ry", size * 0.5);
      petal.setAttribute("fill", petalColor);
      petal.setAttribute("opacity", "0.92");
      petal.setAttribute("transform", `rotate(${(a * 180) / Math.PI} ${px} ${py})`);
      g.appendChild(petal);
    }
    // center
    const c = document.createElementNS(NS, "circle");
    c.setAttribute("cx", 0); c.setAttribute("cy", 0);
    c.setAttribute("r", size * 0.55);
    c.setAttribute("fill", centerColor);
    g.appendChild(c);
    // center detail
    const c2 = document.createElementNS(NS, "circle");
    c2.setAttribute("cx", 0); c2.setAttribute("cy", 0);
    c2.setAttribute("r", size * 0.3);
    c2.setAttribute("fill", "#ffd54f");
    g.appendChild(c2);
    return g;
  }

  // flowers positions
  const flowerData = [
    { x: 80, y: 180, color: "#f48fb1", center: "#ff9800", size: 22, p: 8 },
    { x: 200, y: 140, color: "#ce93d8", center: "#ff9800", size: 20, p: 7 },
    { x: 330, y: 170, color: "#ef9a9a", center: "#ffb300", size: 24, p: 8 },
    { x: 440, y: 200, color: "#f48fb1", center: "#ff9800", size: 20, p: 7 },
    { x: 140, y: 300, color: "#e1bee7", center: "#ffb300", size: 22, p: 8 },
    { x: 270, y: 280, color: "#f8bbd0", center: "#ff9800", size: 26, p: 9 },
    { x: 400, y: 320, color: "#ce93d8", center: "#ffb300", size: 22, p: 8 },
    { x: 60, y: 380, color: "#ef5350", center: "#ffc107", size: 20, p: 8 },
    { x: 180, y: 420, color: "#f06292", center: "#ff9800", size: 24, p: 8 },
    { x: 320, y: 400, color: "#ba68c8", center: "#ffb300", size: 22, p: 7 },
    { x: 450, y: 440, color: "#ec407a", center: "#ffc107", size: 20, p: 8 },
    { x: 240, y: 360, color: "#f48fb1", center: "#ff9800", size: 18, p: 7 },
    { x: 90, y: 250, color: "#ab47bc", center: "#ffb300", size: 18, p: 7 },
    { x: 370, y: 250, color: "#e91e63", center: "#ffc107", size: 18, p: 8 },
    { x: 480, y: 300, color: "#ba68c8", center: "#ff9800", size: 18, p: 7 },
  ];

  // stems
  flowerData.forEach(f => {
    const stem = document.createElementNS(NS, "line");
    const h = Math.max(20, S - f.y);
    stem.setAttribute("x1", f.x); stem.setAttribute("y1", f.y + f.size);
    stem.setAttribute("x2", f.x + (Math.random() - 0.5) * 8); stem.setAttribute("y2", f.y + f.size + h);
    stem.setAttribute("stroke", "#4a8c3f");
    stem.setAttribute("stroke-width", "2");
    svg.appendChild(stem);

    // leaves
    for (let li = 0; li < 2; li++) {
      const ly = f.y + f.size + h * (0.3 + li * 0.3);
      const side = li === 0 ? 1 : -1;
      const leaf = document.createElementNS(NS, "ellipse");
      leaf.setAttribute("cx", f.x + side * 10);
      leaf.setAttribute("cy", ly);
      leaf.setAttribute("rx", 10); leaf.setAttribute("ry", 5);
      leaf.setAttribute("fill", "#5a9e4a");
      leaf.setAttribute("transform", `rotate(${side * 30} ${f.x + side * 10} ${ly})`);
      svg.appendChild(leaf);
    }

    svg.appendChild(makeFlower(f.x, f.y, f.color, f.center, f.size, f.p));
  });

  // butterflies
  function makeButterfly(color1, color2, wingSize) {
    const g = document.createElementNS(NS, "g");
    // body
    const body = document.createElementNS(NS, "ellipse");
    body.setAttribute("cx", 0); body.setAttribute("cy", 0);
    body.setAttribute("rx", 2); body.setAttribute("ry", 8);
    body.setAttribute("fill", "#3e2723");
    g.appendChild(body);
    // head
    const head = document.createElementNS(NS, "circle");
    head.setAttribute("cx", 0); head.setAttribute("cy", -8);
    head.setAttribute("r", 2.5);
    head.setAttribute("fill", "#3e2723");
    g.appendChild(head);
    // left wing
    const lw = document.createElementNS(NS, "ellipse");
    lw.setAttribute("cx", -wingSize * 0.7); lw.setAttribute("cy", -3);
    lw.setAttribute("rx", wingSize * 0.7); lw.setAttribute("ry", wingSize * 0.5);
    lw.setAttribute("fill", color1);
    lw.setAttribute("opacity", "0.9");
    g.appendChild(lw);
    const lw2 = document.createElementNS(NS, "ellipse");
    lw2.setAttribute("cx", -wingSize * 0.5); lw2.setAttribute("cy", 3);
    lw2.setAttribute("rx", wingSize * 0.5); lw2.setAttribute("ry", wingSize * 0.35);
    lw2.setAttribute("fill", color2);
    lw2.setAttribute("opacity", "0.85");
    g.appendChild(lw2);
    // right wing
    const rw = document.createElementNS(NS, "ellipse");
    rw.setAttribute("cx", wingSize * 0.7); rw.setAttribute("cy", -3);
    rw.setAttribute("rx", wingSize * 0.7); rw.setAttribute("ry", wingSize * 0.5);
    rw.setAttribute("fill", color1);
    rw.setAttribute("opacity", "0.9");
    g.appendChild(rw);
    const rw2 = document.createElementNS(NS, "ellipse");
    rw2.setAttribute("cx", wingSize * 0.5); rw2.setAttribute("cy", 3);
    rw2.setAttribute("rx", wingSize * 0.5); rw2.setAttribute("ry", wingSize * 0.35);
    rw2.setAttribute("fill", color2);
    rw2.setAttribute("opacity", "0.85");
    g.appendChild(rw2);
    // wing detail
    const d1 = document.createElementNS(NS, "circle");
    d1.setAttribute("cx", -wingSize * 0.6); d1.setAttribute("cy", -4);
    d1.setAttribute("r", wingSize * 0.12); d1.setAttribute("fill", "#fff");
    g.appendChild(d1);
    const d2 = document.createElementNS(NS, "circle");
    d2.setAttribute("cx", wingSize * 0.6); d2.setAttribute("cy", -4);
    d2.setAttribute("r", wingSize * 0.12); d2.setAttribute("fill", "#fff");
    g.appendChild(d2);

    g._lw = lw; g._lw2 = lw2; g._rw = rw; g._rw2 = rw2;
    return g;
  }

  const butterflies = [];
  const bflyData = [
    { color1: "#ff80ab", color2: "#ff4081", size: 12, x: 100, y: 200 },
    { color1: "#ffd54f", color2: "#ffb300", size: 10, x: 250, y: 150 },
    { color1: "#b39ddb", color2: "#7e57c2", size: 11, x: 350, y: 180 },
    { color1: "#80cbc4", color2: "#4db6ac", size: 9, x: 450, y: 220 },
    { color1: "#ffab91", color2: "#ff7043", size: 10, x: 150, y: 350 },
    { color1: "#f48fb1", color2: "#e91e63", size: 11, x: 300, y: 300 },
    { color1: "#ce93d8", color2: "#9c27b0", size: 9, x: 420, y: 350 },
    { color1: "#ffe082", color2: "#ffc107", size: 10, x: 80, y: 300 },
  ];

  bflyData.forEach(bd => {
    const b = makeButterfly(bd.color1, bd.color2, bd.size);
    svg.appendChild(b);
    butterflies.push({
      el: b,
      x: bd.x, y: bd.y,
      vx: (Math.random() - 0.5) * 1.5,
      vy: (Math.random() - 0.5) * 1.5,
      size: bd.size,
      phase: Math.random() * Math.PI * 2,
      target: null,
      nextChange: 0
    });
  });

  // animation
  let lastTime = 0;
  const flowerTargets = flowerData.map(f => ({ x: f.x, y: f.y - 10 }));

  function animate(time) {
    const dt = Math.min(50, time - lastTime) / 16;
    lastTime = time;
    const t = time * 0.001;

    butterflies.forEach((b, i) => {
      b.phase += 0.25 * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;

      // gentle wobble
      b.x += Math.sin(b.phase * 0.7 + i) * 0.3 * dt;
      b.y += Math.cos(b.phase * 0.5 + i) * 0.2 * dt;

      // bounds
      if (b.x < 30) b.vx = Math.abs(b.vx) + 0.1;
      if (b.x > S - 30) b.vx = -Math.abs(b.vx) - 0.1;
      if (b.y < 40) b.vy = Math.abs(b.vy) + 0.1;
      if (b.y > S - 30) b.vy = -Math.abs(b.vy) - 0.1;

      // occasional retarget to a flower
      if (Math.random() < 0.005) {
        const ft = flowerTargets[Math.floor(Math.random() * flowerTargets.length)];
        const dx = ft.x - b.x;
        const dy = ft.y - b.y;
        const d = Math.hypot(dx, dy) || 1;
        b.vx = (dx / d) * 1.2;
        b.vy = (dy / d) * 1.2;
      }

      // damping / speed limit
      const sp = Math.hypot(b.vx, b.vy);
      const maxSp = 2.0;
      if (sp > maxSp) { b.vx *= maxSp / sp; b.vy *= maxSp / sp; }

      const angle = Math.atan2(b.vy, b.vx) * (180 / Math.PI) + 90;
      const wingFlap = Math.sin(b.phase) * 0.6;
      const lx = Math.cos(b.phase * 1.5) * 0.3;

      b.el.setAttribute("transform",
        `translate(${b.x},${b.y}) rotate(${angle * 0.3}) `
      );

      // wing flap via skew
      b.el._lw.setAttribute("transform", `scale(${1 - wingFlap * 0.5 + lx * 0.1},1)`);
      b.el._lw2.setAttribute("transform", `scale(${1 - wingFlap * 0.4 + lx * 0.1},1)`);
      b.el._rw.setAttribute("transform", `scale(${-1 + wingFlap * 0.5 - lx * 0.1},1)`);
      b.el._rw2.setAttribute("transform", `scale(${-1 + wingFlap * 0.4 - lx * 0.1},1)`);
    });

    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
}