<script>
async function render(stage) {
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.background = "#000";

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  // ---------- helpers ----------
  function lerp(a, b, t) { return a + (b - a) * t; }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function rand(seed) {
    let s = seed;
    return function () {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }
  const R = rand(12345);

  function ellipse(x, y, rx, ry, fill) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function path(points, close) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    if (close) ctx.closePath();
  }

  function grain(x, y, w, h, n, colors, seed, alpha) {
    const r = rand(seed);
    for (let i = 0; i < n; i++) {
      const c = colors[Math.floor(r() * colors.length)];
      ctx.globalAlpha = alpha * (0.4 + r() * 0.6);
      ctx.fillStyle = c;
      const s = 1 + r() * 3;
      ctx.fillRect(x + r() * w, y + r() * h, s, s * (0.5 + r()));
    }
    ctx.globalAlpha = 1;
  }

  function softShadow(x, y, rx, ry, alpha) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, rx);
    g.addColorStop(0, "rgba(0,0,0," + alpha + ")");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, ry / rx);
    ctx.translate(-x, -y);
    ctx.beginPath();
    ctx.arc(x, y, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // ---------- sky ----------
  const sky = ctx.createLinearGradient(0, 0, 0, 400);
  sky.addColorStop(0, "#8ec9e8");
  sky.addColorStop(0.55, "#c8e6f2");
  sky.addColorStop(1, "#f2ecd8");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  // sun glow
  const sun = ctx.createRadialGradient(430, 70, 5, 430, 70, 90);
  sun.addColorStop(0, "rgba(255,250,220,0.95)");
  sun.addColorStop(0.25, "rgba(255,244,200,0.55)");
  sun.addColorStop(1, "rgba(255,244,200,0)");
  ctx.fillStyle = sun;
  ctx.fillRect(330, 0, 182, 180);

  // distant clouds
  function cloud(cx, cy, s, a) {
    ctx.fillStyle = "rgba(255,255,255," + a + ")";
    ellipse(cx, cy, 46 * s, 14 * s, "rgba(255,255,255," + a + ")");
    ellipse(cx - 28 * s, cy + 4 * s, 26 * s, 10 * s, "rgba(255,255,255," + a + ")");
    ellipse(cx + 30 * s, cy + 3 * s, 30 * s, 11 * s, "rgba(255,255,255," + a + ")");
    ellipse(cx + 4 * s, cy - 9 * s, 26 * s, 11 * s, "rgba(255,255,255," + a + ")");
  }
  cloud(90, 70, 1.0, 0.85);
  cloud(210, 45, 0.7, 0.7);
  cloud(330, 110, 0.55, 0.6);

  // distant hills
  ctx.fillStyle = "#b9cf9a";
  ctx.beginPath();
  ctx.moveTo(0, 330);
  ctx.quadraticCurveTo(120, 285, 260, 320);
  ctx.quadraticCurveTo(400, 350, 512, 315);
  ctx.lineTo(512, 400);
  ctx.lineTo(0, 400);
  ctx.closePath();
  ctx.fill();

  // ---------- ground ----------
  const gnd = ctx.createLinearGradient(0, 330, 0, 512);
  gnd.addColorStop(0, "#a9bf72");
  gnd.addColorStop(0.5, "#8fae58");
  gnd.addColorStop(1, "#6f8f42");
  ctx.fillStyle = gnd;
  ctx.fillRect(0, 330, 512, 182);

  // grass texture strokes
  const gr = rand(777);
  for (let i = 0; i < 900; i++) {
    const x = gr() * 512;
    const y = 335 + gr() * 175;
    const len = 3 + gr() * 7;
    const shade = gr();
    ctx.strokeStyle = shade < 0.5 ? "rgba(90,130,50,0.5)" : (shade < 0.8 ? "rgba(140,170,80,0.5)" : "rgba(70,110,40,0.55)");
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (gr() - 0.5) * 3, y - len);
    ctx.stroke();
  }

  // dirt patch under subjects
  softShadow(250, 452, 210, 34, 0.25);
  ellipse(255, 445, 200, 30, "rgba(120,100,60,0.18)");

  // ---------- stone mushroom ----------
  // ground shadow
  softShadow(160, 448, 105, 20, 0.4);

  // stem (rock pedestal)
  function rockStem() {
    const stemGrad = ctx.createLinearGradient(105, 300, 215, 450);
    stemGrad.addColorStop(0, "#b9b4ab");
    stemGrad.addColorStop(0.4, "#8f8a81");
    stemGrad.addColorStop(1, "#5f5a52");
    ctx.beginPath();
    ctx.moveTo(122, 448);
    ctx.bezierCurveTo(112, 400, 118, 350, 128, 318);
    ctx.bezierCurveTo(134, 300, 150, 292, 162, 294);
    ctx.bezierCurveTo(176, 296, 190, 308, 194, 330);
    ctx.bezierCurveTo(200, 365, 198, 410, 192, 448);
    ctx.closePath();
    ctx.fillStyle = stemGrad;
    ctx.fill();

    // shading on stem right side
    ctx.save();
    ctx.clip();
    const sh = ctx.createLinearGradient(160, 0, 200, 0);
    sh.addColorStop(0, "rgba(255,255,255,0.18)");
    sh.addColorStop(0.5, "rgba(0,0,0,0)");
    sh.addColorStop(1, "rgba(0,0,0,0.35)");
    ctx.fillStyle = sh;
    ctx.fillRect(105, 290, 100, 165);
    // cracks
    ctx.strokeStyle = "rgba(40,38,34,0.55)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(150, 310);
    ctx.lineTo(144, 340); ctx.lineTo(152, 368); ctx.lineTo(146, 400);
    ctx.moveTo(176, 330);
    ctx.lineTo(182, 360); ctx.lineTo(174, 395);
    ctx.moveTo(130, 380);
    ctx.lineTo(138, 410); ctx.lineTo(133, 435);
    ctx.stroke();
    // ledge lines
    ctx.strokeStyle = "rgba(60,58,52,0.35)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(120, 350); ctx.quadraticCurveTo(158, 358, 196, 348);
    ctx.moveTo(118, 405); ctx.quadraticCurveTo(158, 413, 194, 402);
    ctx.stroke();
    ctx.restore();

    // stone speckles
    grain(112, 295, 84, 155, 260, ["#d8d4cc", "#7a756c", "#4c4841", "#c4bfb5", "#6b665e"], 42, 0.5);
  }
  rockStem();

  // cap (stone dome)
  function rockCap() {
    const capGrad = ctx.createLinearGradient(0, 120, 0, 310);
    capGrad.addColorStop(0, "#d6d1c7");
    capGrad.addColorStop(0.45, "#a29c91");
    capGrad.addColorStop(0.8, "#6e695f");
    capGrad.addColorStop(1, "#57534b");
    ctx.beginPath();
    ctx.moveTo(160, 150); // top center
    ctx.bezierCurveTo(60, 152, 22, 210, 26, 262);
    ctx.bezierCurveTo(28, 292, 50, 308, 88, 312);
    ctx.bezierCurveTo(120, 315, 200, 315, 232, 312);
    ctx.bezierCurveTo(268, 308, 292, 290, 294, 260);
    ctx.bezierCurveTo(296, 208, 260, 152, 160, 150);
    ctx.closePath();
    ctx.fillStyle = capGrad;
    ctx.fill();

    ctx.save();
    ctx.clip();

    // top highlight
    const hi = ctx.createRadialGradient(120, 175, 10, 120, 175, 150);
    hi.addColorStop(0, "rgba(255,255,255,0.5)");
    hi.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = hi;
    ctx.fillRect(0, 120, 320, 210);

    // bottom shadow of cap
    const bo = ctx.createLinearGradient(0, 260, 0, 320);
    bo.addColorStop(0, "rgba(0,0,0,0)");
    bo.addColorStop(1, "rgba(0,0,0,0.45)");
    ctx.fillStyle = bo;
    ctx.fillRect(0, 250, 320, 75);

    // rock facets / cracks
    ctx.strokeStyle = "rgba(45,42,38,0.6)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(90, 190); ctx.lineTo(110, 230); ctx.lineTo(100, 265);
    ctx.moveTo(160, 155); ctx.lineTo(150, 200); ctx.lineTo(168, 245); ctx.lineTo(158, 290);
    ctx.moveTo(225, 180); ctx.lineTo(215, 225); ctx.lineTo(230, 262);
    ctx.moveTo(60, 245); ctx.lineTo(95, 250);
    ctx.moveTo(255, 240); ctx.lineTo(285, 248);
    ctx.stroke();

    ctx.strokeStyle = "rgba(50,47,42,0.35)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(130, 170); ctx.lineTo(140, 210); ctx.lineTo(128, 250);
    ctx.moveTo(195, 165); ctx.lineTo(188, 205);
    ctx.moveTo(45, 275); ctx.lineTo(80, 285);
    ctx.stroke();

    // moss patches on cap
    function moss(x, y, r, seed) {
      const m = rand(seed);
      for (let i = 0; i < 40; i++) {
        const a = m() * Math.PI * 2;
        const d = Math.sqrt(m()) * r;
        const g = 90 + m() * 60;
        ctx.fillStyle = "rgba(" + Math.floor(50 + m() * 30) + "," + Math.floor(g) + "," + Math.floor(40 + m() * 25) + ",0.55)";
        ctx.beginPath();
        ctx.arc(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.6, 1 + m() * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    moss(95, 215, 26, 9);
    moss(210, 200, 30, 17);
    moss(255, 265, 20, 23);
    moss(140, 175, 18, 31);

    // lichen dots
    const l = rand(55);
    for (let i = 0; i < 60; i++) {
      const x = 30 + l() * 260;
      const y = 155 + l() * 150;
      ctx.fillStyle = l() < 0.5 ? "rgba(190,200,150,0.5)" : "rgba(230,225,200,0.4)";
      ctx.beginPath();
      ctx.arc(x, y, 0.8 + l() * 1.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // speckles
    grain(25, 150, 272, 165, 420, ["#e2ddd3", "#8a857b", "#55514a", "#c9c4b9", "#6f6a61"], 99, 0.45);
    ctx.restore();

    // rim highlight
    ctx.strokeStyle = "rgba(255,255,255,0.25)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(40, 250);
    ctx.bezierCurveTo(45, 215, 80, 175, 130, 158);
    ctx.stroke();
  }
  rockCap();

  // small pebbles at base
  function pebble(x, y, r, seed) {
    const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.4, r * 0.1, x, y, r);
    g.addColorStop(0, "#c9c4ba");
    g.addColorStop(1, "#5c574f");
    ellipse(x, y, r, r * 0.75, g);
    grain(x - r, y - r, r * 2, r * 1.5, 12, ["#e0dbd1", "#4a463f"], seed, 0.5);
  }
  pebble(85, 452, 9, 3);
  pebble(205, 456, 7, 5);
  pebble(228, 448, 5, 7);

  // ---------- giraffe ----------
  // The giraffe stands to the right of the mushroom, head reaching above the cap.
  const G = {
    bodyX: 372, bodyY: 330,
  };

  // ground shadow
  softShadow(390, 470, 95, 16, 0.38);

  // far legs (darker)
  function farLeg(x, hipY, hoofY, w) {
    ctx.fillStyle = "#a9741f";
    ctx.beginPath();
    ctx.moveTo(x - w / 2, hipY);
    ctx.lineTo(x - w / 2 + 2, hoofY - 14);
    ctx.lineTo(x + w / 2 - 2, hoofY - 14);
    ctx.lineTo(x + w / 2, hipY);
    ctx.closePath();
    ctx.fill();
    // hoof
    ctx.fillStyle = "#4a3413";
    ctx.fillRect(x - w / 2 - 1, hoofY - 14, w + 2, 14);
  }

  // tail (behind body)
  ctx.strokeStyle = "#b07c22";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(438, 310);
  ctx.quadraticCurveTo(458, 340, 452, 380);
  ctx.stroke();
  ctx.fillStyle = "#3d2c10";
  ellipse(452, 388, 5, 10, "#3d2c10");

  // far legs
  farLeg(340, 350, 468, 13);
  farLeg(415, 352, 468, 13);

  // body
  function giraffeBody() {
    const g = ctx.createLinearGradient(0, 285, 0, 370);
    g.addColorStop(0, "#e8b64c");
    g.addColorStop(0.55, "#d99b33");
    g.addColorStop(1, "#b57a22");
    ctx.beginPath();
    ctx.ellipse(G.bodyX, G.bodyY, 62, 44, -0.06, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
  }
  giraffeBody();

  // belly shadow
  const belly = ctx.createLinearGradient(0, 340, 0, 375);
  belly.addColorStop(0, "rgba(0,0,0,0)");
  belly.addColorStop(1, "rgba(90,50,10,0.35)");
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(G.bodyX, G.bodyY, 62, 44, -0.06, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = belly;
  ctx.fillRect(300, 330, 150, 50);
  ctx.restore();

  // neck
  function neck() {
    const ng = ctx.createLinearGradient(320, 120, 360, 330);
    ng.addColorStop(0, "#eec25a");
    ng.addColorStop(0.6, "#dda034");
    ng.addColorStop(1, "#c08426");
    ctx.beginPath();
    // back of neck (left side going up)
    ctx.moveTo(330, 330);
    ctx.bezierCurveTo(318, 270, 312, 210, 318, 150);
    ctx.bezierCurveTo(320, 128, 330, 112, 342, 108);
    ctx.lineTo(360, 118);
    ctx.bezierCurveTo(352, 160, 352, 220, 366, 280);
    ctx.bezierCurveTo(372, 305, 378, 320, 384, 332);
    ctx.closePath();
    ctx.fillStyle = ng;
    ctx.fill();
  }
  neck();

  // neck shading (right/back edge darker)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(352, 130);
  ctx.bezierCurveTo(348, 190, 350, 250, 366, 310);
  ctx.bezierCurveTo(360, 250, 356, 180, 360, 130);
  ctx.closePath();
  ctx.fillStyle = "rgba(120,70,15,0.25)";
  ctx.fill();
  ctx.restore();

  // mane along back of neck
  ctx.strokeStyle = "#6b4413";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(320, 148);
  ctx.bezierCurveTo(312, 210, 318, 270, 330, 328);
  ctx.stroke();

  // head
  function head() {
    const x = 348, y = 100;
    const hg = ctx.createLinearGradient(x - 20, y - 20, x + 30, y + 30);
    hg.addColorStop(0, "#f0c65e");
    hg.addColorStop(1, "#cf9430");
    // skull
    ctx.beginPath();
    ctx.ellipse(x, y, 20, 17, -0.15, 0, Math.PI * 2);
    ctx.fillStyle = hg;
    ctx.fill();
    // muzzle
    ctx.beginPath();
    ctx.ellipse(x + 22, y + 8, 15, 11, 0.1, 0, Math.PI * 2);
    ctx.fillStyle = "#e2ab45";
    ctx.fill();
    // nose
    ctx.fillStyle = "#5a3d14";
    ellipse(x + 33, y + 6, 3.4, 2.6, "#5a3d14");
    ellipse(x + 32, y + 11, 2.6, 2, "#5a3d14");
    // mouth line
    ctx.strokeStyle = "rgba(90,61,20,0.7)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x + 14, y + 15);
    ctx.quadraticCurveTo(x + 26, y + 19, x + 36, y + 14);
    ctx.stroke();
    // eye
    ellipse(x + 4, y - 4, 3.6, 4.2, "#2a1c08");
    ellipse(x + 5.2, y - 5.4, 1.2, 1.4, "rgba(255,255,255,0.85)");
    // ears
    ctx.fillStyle = "#dfa53c";
    ctx.beginPath();
    ctx.ellipse(x - 12, y - 14, 9, 5, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x + 6, y - 17, 8, 4.5, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(120,70,15,0.5)";
    ctx.beginPath();
    ctx.ellipse(x - 12, y - 14, 5, 2.6, -0.5, 0, Math.PI * 2);
    ctx.fill();
    // ossicones
    ctx.strokeStyle = "#8a5a1c";
    ctx.lineWidth = 3.4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x - 4, y - 14); ctx.lineTo(x - 6, y - 26);
    ctx.moveTo(x + 6, y - 15); ctx.lineTo(x + 7, y - 27);
    ctx.stroke();
    ellipse(x - 6, y - 28, 3.4, 3.4, "#4a3413");
    ellipse(x + 7, y - 29, 3.4, 3.4, "#4a3413");
  }
  head();

  // near legs (in front of body)
  function nearLeg(x, hipY, hoofY, w, bend) {
    const g = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
    g.addColorStop(0, "#f0c05a");
    g.addColorStop(0.6, "#dda034");
    g.addColorStop(1, "#b57a22");
    ctx.beginPath();
    ctx.moveTo(x - w / 2, hipY);
    ctx.lineTo(x - w / 2 + 1, hoofY - 16);
    ctx.lineTo(x + w / 2 - 1, hoofY - 16);
    ctx.lineTo(x + w / 2, hipY);
    ctx.closePath();
    ctx.fillStyle = g;
    ctx.fill();
    // knee shading
    ctx.fillStyle = "rgba(120,70,15,0.18)";
    ctx.fillRect(x - w / 2, (hipY + hoofY) / 2 - 8, w, 8);
    // hoof
    ctx.fillStyle = "#4a3413";
    ctx.fillRect(x - w / 2 - 1.5, hoofY - 16, w + 3, 16);
    ctx.fillStyle = "rgba(255,255,255,0.12)";
    ctx.fillRect(x - w / 2 - 1.5, hoofY - 16, w + 3, 3);
  }
  nearLeg(358, 356, 472, 16, 0);
  nearLeg(402, 358, 472, 16, 0);

  // giraffe spots (drawn over body, neck, legs, head)
  function spotsOnRegion(x, y, rx, ry, rot, n, seed, minR, maxR) {
    const r = rand(seed);
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
    ctx.clip();
    for (let i = 0; i < n; i++) {
      const px = x + (r() * 2 - 1) * rx;
      const py = y + (r() * 2 - 1) * ry;
      const s = minR + r() * (maxR - minR);
      ctx.fillStyle = "rgba(122,74,20,0.85)";
      ctx.beginPath();
      // irregular blob
      const pts = [];
      const k = 7;
      for (let j = 0; j < k; j++) {
        const a = (j / k) * Math.PI * 2;
        const rr = s * (0.7 + r() * 0.5);
        pts.push([px + Math.cos(a) * rr, py + Math.sin(a) * rr * 0.85]);
      }
      path(pts, true);
      ctx.fill();
    }
    ctx.restore();
  }
  spotsOnRegion(G.bodyX, G.bodyY, 60, 42, -0.06, 16, 201, 5, 11);
  spotsOnRegion(346, 230, 22, 95, 0.06, 14, 202, 4, 8);
  spotsOnRegion(358, 410, 9, 60, 0, 6, 203, 3, 5);
  spotsOnRegion(402, 412, 9, 60, 0, 6, 204, 3, 5);
  spotsOnRegion(340, 410, 8, 60, 0, 5, 205, 3, 5);
  spotsOnRegion(415, 412, 8, 60, 0, 5, 206, 3, 5);
  spotsOnRegion(348, 100, 18, 15, -0.15, 3, 207, 2.5, 4);
  spotsOnRegion(370, 108, 13, 9, 0.1, 2, 208, 2, 3.5);
  // chest / shoulder patch
  spotsOnRegion(392, 322, 16, 20, 0, 4, 209, 4, 6);

  // body outline soft shading
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(G.bodyX, G.bodyY, 62, 44, -0.06, 0, Math.PI * 2);
  ctx.clip();
  const bs = ctx.createLinearGradient(310, 0, 440, 0);
  bs.addColorStop(0, "rgba(255,240,200,0.25)");
  bs.addColorStop(0.4, "rgba(255,240,200,0)");
  bs.addColorStop(1, "rgba(80,45,10,0.3)");
  ctx.fillStyle = bs;
  ctx.fillRect(300, 280, 150, 100);
  ctx.restore();

  // a few grass blades in front of hooves
  const fg = rand(888);
  for (let i = 0; i < 160; i++) {
    const x = fg() * 512;
    const y = 440 + fg() * 72;
    const len = 5 + fg() * 10;
    ctx.strokeStyle = fg() < 0.5 ? "rgba(60,100,35,0.7)" : "rgba(120,150,65,0.7)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (fg() - 0.5) * 4, y - len * 0.6, x + (fg() - 0.5) * 7, y - len);
    ctx.stroke();
  }

  // small flowers
  const fl = rand(999);
  for (let i = 0; i < 14; i++) {
    const x = fl() * 512;
    const y = 380 + fl() * 125;
    const col = ["#f2f2f2", "#f7d774", "#e88fb0", "#c9a0e8"][Math.floor(fl() * 4)];
    ctx.strokeStyle = "rgba(70,110,40,0.8)";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 6); ctx.stroke();
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      ellipse(x + Math.cos(a) * 2.4, y - 7 + Math.sin(a) * 2.4, 1.8, 1.8, col);
    }
    ellipse(x, y - 7, 1.4, 1.4, "#e8b93c");
  }

  // soft vignette
  const vg = ctx.createRadialGradient(256, 256, 180, 256, 256, 360);
  vg.addColorStop(0, "rgba(0,0,0,0)");
  vg.addColorStop(1, "rgba(20,20,10,0.28)");
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, 512, 512);
}
</script>