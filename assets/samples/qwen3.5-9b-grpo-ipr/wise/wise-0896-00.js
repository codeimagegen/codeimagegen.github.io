async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#e9eef1";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;

  // Background
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#f5f8fa");
  bg.addColorStop(0.58, "#e8edf0");
  bg.addColorStop(1, "#dce4e8");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle laboratory wall glow
  const glow = ctx.createRadialGradient(130, 65, 8, 130, 65, 260);
  glow.addColorStop(0, "rgba(255,255,255,.75)");
  glow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, 360);

  // Ground shadow
  ctx.save();
  ctx.filter = "blur(16px)";
  ctx.fillStyle = "rgba(37,55,65,.23)";
  ctx.beginPath();
  ctx.ellipse(256, 457, 119, 17, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Beaker body clip region
  const bodyPath = new Path2D();
  bodyPath.moveTo(174, 137);
  bodyPath.lineTo(187, 128);
  bodyPath.quadraticCurveTo(256, 119, 325, 128);
  bodyPath.lineTo(337, 137);
  bodyPath.lineTo(310, 428);
  bodyPath.quadraticCurveTo(307, 445, 286, 449);
  bodyPath.quadraticCurveTo(256, 454, 222, 449);
  bodyPath.quadraticCurveTo(201, 445, 198, 428);
  bodyPath.closePath();

  ctx.save();
  ctx.clip(bodyPath);

  // Water interior
  const water = ctx.createLinearGradient(0, 145, 0, 442);
  water.addColorStop(0, "rgba(164,202,211,.54)");
  water.addColorStop(.3, "rgba(196,226,231,.47)");
  water.addColorStop(1, "rgba(151,199,211,.56)");
  ctx.fillStyle = water;
  ctx.fillRect(155, 135, 205, 320);

  // Refracted water variation
  const waterShade = ctx.createLinearGradient(155, 0, 350, 0);
  waterShade.addColorStop(0, "rgba(90,160,177,.18)");
  waterShade.addColorStop(.18, "rgba(255,255,255,.08)");
  waterShade.addColorStop(.52, "rgba(255,255,255,.12)");
  waterShade.addColorStop(1, "rgba(56,120,141,.18)");
  ctx.fillStyle = waterShade;
  ctx.fillRect(150, 130, 220, 330);

  // Crystal density under water
  const seed = 731;
  function random() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  for (let i = 0; i < 850; i++) {
    const x = 163 + random() * 190;
    const y = 165 + random() * 270;
    const size = 0.35 + random() * 1.35;
    const alpha = 0.10 + random() * 0.28;
    const warm = random() > 0.7;
    ctx.fillStyle = warm
      ? `rgba(245,232,188,${alpha})`
      : `rgba(73,130,149,${alpha * .72})`;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }

  // Larger salt crystals
  for (let i = 0; i < 125; i++) {
    const x = 166 + random() * 188;
    const y = 170 + random() * 264;
    const s = 0.9 + random() * 2.6;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(random() * Math.PI);
    ctx.fillStyle = `rgba(232,229,201,${0.38 + random() * .38})`;
    ctx.strokeStyle = `rgba(255,255,236,${0.28 + random() * .28})`;
    ctx.lineWidth = .45;
    ctx.beginPath();
    ctx.moveTo(-s, -s * .55);
    ctx.lineTo(s * .55, -s);
    ctx.lineTo(s, s * .25);
    ctx.lineTo(s * .35, s);
    ctx.lineTo(-s, s * .45);
    ctx.lineTo(-s * .55, s);
    ctx.lineTo(-s * .2, s * .12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Faint suspended particles
  for (let i = 0; i < 210; i++) {
    const x = 165 + random() * 190;
    const y = 160 + random() * 270;
    const r = .2 + random() * .7;
    ctx.fillStyle = `rgba(255,255,255,${.18 + random() * .42})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Beaker glass side body, subtle tint
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(174, 137);
  ctx.lineTo(187, 128);
  ctx.quadraticCurveTo(256, 119, 325, 128);
  ctx.lineTo(337, 137);
  ctx.lineTo(310, 428);
  ctx.quadraticCurveTo(307, 445, 286, 449);
  ctx.quadraticCurveTo(256, 454, 222, 449);
  ctx.quadraticCurveTo(201, 445, 198, 428);
  ctx.closePath();
  ctx.clip();

  const glassTint = ctx.createLinearGradient(170, 0, 340, 0);
  glassTint.addColorStop(0, "rgba(105,178,196,.19)");
  glassTint.addColorStop(.16, "rgba(255,255,255,.12)");
  glassTint.addColorStop(.47, "rgba(255,255,255,.02)");
  glassTint.addColorStop(.82, "rgba(75,155,177,.14)");
  glassTint.addColorStop(1, "rgba(195,239,244,.12)");
  ctx.fillStyle = glassTint;
  ctx.fillRect(150, 120, 220, 340);
  ctx.restore();

  // Right glass edge
  ctx.beginPath();
  ctx.moveTo(325, 137);
  ctx.lineTo(337, 140);
  ctx.lineTo(310, 428);
  ctx.quadraticCurveTo(307, 443, 288, 447);
  ctx.quadraticCurveTo(280, 449, 277, 443);
  ctx.lineTo(310, 428);
  ctx.closePath();
  const rightEdge = ctx.createLinearGradient(280, 0, 335, 0);
  rightEdge.addColorStop(0, "rgba(255,255,255,.13)");
  rightEdge.addColorStop(.55, "rgba(51,120,140,.17)");
  rightEdge.addColorStop(1, "rgba(230,250,250,.23)");
  ctx.strokeStyle = rightEdge;
  ctx.lineWidth = 2.1;
  ctx.stroke();

  // Left glass edge
  ctx.beginPath();
  ctx.moveTo(174, 137);
  ctx.lineTo(187, 128);
  ctx.quadraticCurveTo(256, 119, 325, 128);
  ctx.lineTo(337, 137);
  ctx.lineTo(310, 428);
  ctx.quadraticCurveTo(307, 445, 286, 449);
  ctx.quadraticCurveTo(256, 454, 222, 449);
  ctx.quadraticCurveTo(201, 445, 198, 428);
  ctx.closePath();
  ctx.strokeStyle = "rgba(106,172,188,.52)";
  ctx.lineWidth = 1.7;
  ctx.stroke();

  // Inner liquid line
  ctx.beginPath();
  ctx.moveTo(199, 210);
  ctx.quadraticCurveTo(256, 216, 313, 209);
  ctx.strokeStyle = "rgba(123,190,201,.27)";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Beaker lip
  ctx.beginPath();
  ctx.moveTo(174, 137);
  ctx.quadraticCurveTo(256, 124, 337, 137);
  ctx.lineTo(331, 147);
  ctx.quadraticCurveTo(256, 137, 180, 147);
  ctx.closePath();
  const rim = ctx.createLinearGradient(180, 130, 330, 148);
  rim.addColorStop(0, "rgba(255,255,255,.57)");
  rim.addColorStop(.24, "rgba(173,220,227,.48)");
  rim.addColorStop(.68, "rgba(139,205,215,.38)");
  rim.addColorStop(1, "rgba(255,255,255,.62)");
  ctx.fillStyle = rim;
  ctx.fill();
  ctx.strokeStyle = "rgba(110,178,193,.72)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Inside lip opening
  ctx.beginPath();
  ctx.ellipse(256, 137, 82, 9.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(101,166,179,.20)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,.58)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Liquid meniscus
  ctx.beginPath();
  ctx.moveTo(190, 211);
  ctx.quadraticCurveTo(256, 220, 322, 210);
  ctx.strokeStyle = "rgba(239,255,255,.48)";
  ctx.lineWidth = 1.25;
  ctx.stroke();

  // Beaker front glass highlights
  ctx.beginPath();
  ctx.moveTo(193, 157);
  ctx.quadraticCurveTo(187, 270, 199, 399);
  ctx.quadraticCurveTo(200, 421, 213, 430);
  ctx.strokeStyle = "rgba(255,255,255,.52)";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(313, 160);
  ctx.lineTo(306, 385);
  ctx.strokeStyle = "rgba(255,255,255,.21)";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Bottom thick glass
  ctx.beginPath();
  ctx.moveTo(199, 428);
  ctx.quadraticCurveTo(256, 440, 310, 428);
  ctx.lineTo(307, 444);
  ctx.quadraticCurveTo(256, 457, 202, 444);
  ctx.closePath();
  const base = ctx.createLinearGradient(0, 427, 0, 453);
  base.addColorStop(0, "rgba(158,214,222,.25)");
  base.addColorStop(1, "rgba(235,253,253,.62)");
  ctx.fillStyle = base;
  ctx.fill();
  ctx.strokeStyle = "rgba(102,171,188,.48)";
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Small reflected light
  ctx.beginPath();
  ctx.ellipse(215, 273, 8, 55, -.08, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,.10)";
  ctx.filter = "blur(3px)";
  ctx.fill();
  ctx.filter = "none";
}