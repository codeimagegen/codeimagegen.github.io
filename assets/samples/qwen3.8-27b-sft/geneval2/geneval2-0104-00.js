async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#090a0d;";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;

  function path(points, close = true) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    if (close) ctx.closePath();
  }

  function ellipse(x, y, rx, ry, fill, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Background
  const bg = ctx.createRadialGradient(265, 220, 20, 260, 260, 400);
  bg.addColorStop(0, "#30333a");
  bg.addColorStop(.34, "#17191d");
  bg.addColorStop(1, "#050608");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const floor = ctx.createLinearGradient(0, 340, 0, 512);
  floor.addColorStop(0, "rgba(24,26,30,0)");
  floor.addColorStop(1, "rgba(0,0,0,.72)");
  ctx.fillStyle = floor;
  ctx.fillRect(0, 300, W, 212);

  // Soft window-like ambient reflection
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const halo = ctx.createRadialGradient(340, 105, 8, 340, 105, 180);
  halo.addColorStop(0, "rgba(128,174,190,.12)");
  halo.addColorStop(1, "rgba(80,120,135,0)");
  ctx.fillStyle = halo;
  ctx.fillRect(120, 0, 390, 280);
  ctx.restore();

  // Ground shadows
  ctx.save();
  ctx.filter = "blur(16px)";
  ellipse(260, 443, 144, 22, "#000", .72);
  ellipse(363, 449, 104, 17, "#000", .78);
  ctx.restore();

  // Glass trumpet behind candle
  ctx.save();

  // Bell body shadow
  ctx.filter = "blur(8px)";
  path([[20,173],[53,155],[214,129],[318,151],[334,181],[320,221],[204,230],[54,210],[20,194]]);
  ctx.fillStyle = "rgba(0,0,0,.48)";
  ctx.fill();
  ctx.restore();

  // Bell interior
  const bellInner = ctx.createLinearGradient(18, 170, 240, 190);
  bellInner.addColorStop(0, "#d7f7f5");
  bellInner.addColorStop(.12, "#5f8f98");
  bellInner.addColorStop(.38, "#142d36");
  bellInner.addColorStop(.72, "#07151b");
  bellInner.addColorStop(1, "#78a9ad");
  ctx.fillStyle = bellInner;
  path([[16,174],[39,157],[205,133],[249,153],[250,204],[201,222],[40,209],[16,191]]);
  ctx.fill();

  // Bell dark opening
  const opening = ctx.createRadialGradient(45, 181, 4, 45, 181, 52);
  opening.addColorStop(0, "#030609");
  opening.addColorStop(.55, "#09171d");
  opening.addColorStop(.83, "#4c858c");
  opening.addColorStop(1, "#c7eeee");
  ctx.fillStyle = opening;
  path([[15,174],[32,157],[57,159],[70,180],[61,204],[41,210],[17,195]]);
  ctx.fill();

  // Glass bell outer contour
  const glassBell = ctx.createLinearGradient(20, 130, 245, 235);
  glassBell.addColorStop(0, "rgba(230,255,252,.8)");
  glassBell.addColorStop(.12, "rgba(116,205,207,.28)");
  glassBell.addColorStop(.34, "rgba(17,91,101,.18)");
  glassBell.addColorStop(.6, "rgba(144,235,233,.45)");
  glassBell.addColorStop(.8, "rgba(14,54,66,.3)");
  glassBell.addColorStop(1, "rgba(226,255,247,.72)");
  ctx.fillStyle = glassBell;
  path([[20,174],[43,153],[206,130],[243,144],[257,166],[257,191],[244,211],[203,224],[42,211],[20,195]]);
  ctx.fill();

  // Bell contour and highlights
  ctx.strokeStyle = "rgba(215,255,251,.74)";
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.moveTo(19,174); ctx.quadraticCurveTo(39,143,206,128);
  ctx.quadraticCurveTo(241,130,258,160);
  ctx.stroke();
  ctx.strokeStyle = "rgba(41,125,137,.72)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(19,195); ctx.quadraticCurveTo(47,219,204,226);
  ctx.quadraticCurveTo(242,225,257,194);
  ctx.stroke();

  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.strokeStyle = "rgba(242,255,252,.7)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(37,160); ctx.quadraticCurveTo(107,144,191,141);
  ctx.stroke();
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(57,204); ctx.quadraticCurveTo(132,218,213,215);
  ctx.stroke();
  ctx.restore();

  // Leadpipe
  const pipe = ctx.createLinearGradient(0, 158, 0, 198);
  pipe.addColorStop(0, "rgba(217,255,250,.75)");
  pipe.addColorStop(.2, "rgba(39,122,133,.32)");
  pipe.addColorStop(.52, "rgba(180,247,241,.68)");
  pipe.addColorStop(.78, "rgba(15,74,84,.3)");
  pipe.addColorStop(1, "rgba(239,255,250,.7)");
  ctx.fillStyle = pipe;
  ctx.beginPath();
  ctx.moveTo(239,158); ctx.lineTo(354,158); ctx.lineTo(354,190); ctx.lineTo(239,190); ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(217,255,250,.62)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Valve casing behind candle
  ctx.fillStyle = "rgba(43,132,143,.38)";
  ctx.fillRect(278, 128, 59, 126);
  ctx.strokeStyle = "rgba(201,255,249,.7)";
  ctx.lineWidth = 2;
  ctx.strokeRect(278, 128, 59, 126);

  [290, 308, 326].forEach((x, i) => {
    const vg = ctx.createLinearGradient(x, 0, x + 12, 0);
    vg.addColorStop(0, "rgba(15,57,67,.72)");
    vg.addColorStop(.38, "rgba(239,255,250,.85)");
    vg.addColorStop(.65, "rgba(74,175,181,.48)");
    vg.addColorStop(1, "rgba(9,48,57,.7)");
    ctx.fillStyle = vg;
    ctx.fillRect(x, 143, 13, 91);
    ctx.strokeStyle = "rgba(225,255,250,.75)";
    ctx.strokeRect(x, 143, 13, 91);

    ctx.fillStyle = "rgba(179,244,238,.78)";
    ctx.fillRect(x - 2, 137, 17, 8);
    ctx.fillStyle = "rgba(37,96,104,.7)";
    ctx.fillRect(x - 2, 230, 17, 8);
    ctx.fillStyle = "rgba(221,255,248,.85)";
    ctx.fillRect(x - 3, 130, 19, 7);
    ctx.strokeStyle = "rgba(242,255,251,.8)";
    ctx.strokeRect(x - 3, 130, 19, 7);
  });

  // Valve stems
  ctx.strokeStyle = "rgba(224,255,250,.7)";
  ctx.lineWidth = 3;
  [296, 314, 332].forEach(x => {
    ctx.beginPath();
    ctx.moveTo(x, 132); ctx.lineTo(x, 113);
    ctx.moveTo(x - 8, 113); ctx.lineTo(x + 8, 113);
    ctx.stroke();
  });

  // Lower tuning loop
  ctx.strokeStyle = "rgba(192,247,241,.63)";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(309,247); ctx.lineTo(309,276);
  ctx.quadraticCurveTo(309,289,325,289);
  ctx.lineTo(360,289);
  ctx.quadraticCurveTo(371,289,371,278);
  ctx.lineTo(371,252);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,.45)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Glass gleams
  ctx.globalCompositeOperation = "screen";
  ctx.strokeStyle = "rgba(255,255,255,.7)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(78,151); ctx.quadraticCurveTo(130,139,176,138);
  ctx.moveTo(271,151); ctx.lineTo(271,222);
  ctx.moveTo(286,137); ctx.lineTo(286,225);
  ctx.stroke();
  ctx.restore();

  // Candle in foreground
  ctx.save();
  // candle aura
  ctx.globalCompositeOperation = "screen";
  const aura = ctx.createRadialGradient(363, 245, 10, 363, 260, 145);
  aura.addColorStop(0, "rgba(255,177,72,.2)");
  aura.addColorStop(.4, "rgba(255,133,35,.07)");
  aura.addColorStop(1, "rgba(255,116,20,0)");
  ctx.fillStyle = aura;
  ctx.fillRect(215, 110, 300, 340);
  ctx.restore();

  // candle body
  const wax = ctx.createLinearGradient(329, 0, 401, 0);
  wax.addColorStop(0, "#764022");
  wax.addColorStop(.12, "#c17b3e");
  wax.addColorStop(.31, "#f0b766");
  wax.addColorStop(.52, "#f6ca7c");
  wax.addColorStop(.73, "#bd7134");
  wax.addColorStop(.93, "#6d351f");
  wax.addColorStop(1, "#321713");
  ctx.fillStyle = wax;
  ctx.beginPath();
  ctx.moveTo(330,244);
  ctx.lineTo(400,244);
  ctx.lineTo(398,438);
  ctx.quadraticCurveTo(389,447,365,449);
  ctx.quadraticCurveTo(340,447,331,438);
  ctx.closePath();
  ctx.fill();

  // wax top
  const top = ctx.createRadialGradient(360, 239, 3, 360, 241, 38);
  top.addColorStop(0, "#ffd58b");
  top.addColorStop(.55, "#c97938");
  top.addColorStop(1, "#62301e");
  ctx.fillStyle = top;
  ctx.beginPath();
  ctx.ellipse(365, 244, 35, 13, 0, 0, Math.PI * 2);
  ctx.fill();

  // wax ridges and drips
  ctx.fillStyle = "rgba(255,213,139,.46)";
  ctx.beginPath();
  ctx.moveTo(335,247); ctx.lineTo(344,250); ctx.lineTo(344,326);
  ctx.quadraticCurveTo(350,335,355,323); ctx.lineTo(355,252);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "rgba(91,39,21,.28)";
  ctx.beginPath();
  ctx.moveTo(386,252); ctx.quadraticCurveTo(391,282,388,318);
  ctx.lineTo(398,315); ctx.lineTo(400,252); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(255,218,147,.3)";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(348,258); ctx.lineTo(348,420);
  ctx.moveTo(376,258); ctx.lineTo(376,430);
  ctx.stroke();

  // wick
  ctx.strokeStyle = "#24130e";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(365,242); ctx.quadraticCurveTo(365,232,369,225);
  ctx.stroke();

  // Flame glow
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const flameGlow = ctx.createRadialGradient(369, 211, 2, 369, 211, 70);
  flameGlow.addColorStop(0, "rgba(255,241,170,.8)");
  flameGlow.addColorStop(.16, "rgba(255,184,65,.36)");
  flameGlow.addColorStop(1, "rgba(255,115,15,0)");
  ctx.fillStyle = flameGlow;
  ctx.beginPath();
  ctx.arc(369, 211, 70, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Flame
  ctx.save();
  ctx.shadowColor = "#ff9d28";
  ctx.shadowBlur = 13;
  const flame = ctx.createLinearGradient(369, 178, 369, 230);
  flame.addColorStop(0, "#fff6bf");
  flame.addColorStop(.35, "#fff0a0");
  flame.addColorStop(.7, "#ff9f2f");
  flame.addColorStop(1, "#d84c18");
  ctx.fillStyle = flame;
  ctx.beginPath();
  ctx.moveTo(369,232);
  ctx.bezierCurveTo(350,218,359,204,370,184);
  ctx.bezierCurveTo(368,201,389,204,380,221);
  ctx.bezierCurveTo(377,228,373,232,369,232);
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = "#fffce2";
  ctx.beginPath();
  ctx.moveTo(369,226);
  ctx.bezierCurveTo(362,216,369,207,373,201);
  ctx.bezierCurveTo(376,212,377,218,369,226);
  ctx.fill();

  // subtle foreground vignette
  const vignette = ctx.createRadialGradient(256, 250, 180, 256, 256, 370);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,.52)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}