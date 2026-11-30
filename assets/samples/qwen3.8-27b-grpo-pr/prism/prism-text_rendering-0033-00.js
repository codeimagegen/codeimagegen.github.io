async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#e8e6e1;";
  const canvas = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = canvas.height = 512 * dpr;
  canvas.style.width = canvas.style.height = "512px";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const W = 512, H = 512;
  const rr = (x, y, w, h, r) => {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  };
  const shadow = (blur, color, ox = 0, oy = 0) => {
    ctx.shadowBlur = blur;
    ctx.shadowColor = color;
    ctx.shadowOffsetX = ox;
    ctx.shadowOffsetY = oy;
  };
  const reset = () => {
    ctx.shadowBlur = 0;
    ctx.shadowColor = "transparent";
    ctx.shadowOffsetX = ctx.shadowOffsetY = 0;
  };
  const text = (s, x, y, size, color, weight = "400", align = "left", family = "Arial") => {
    ctx.font = `${weight} ${size}px ${family}`;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.fillText(s, x, y);
  };

  // softly lit neutral studio background
  const bg = ctx.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0, "#f6f5f2");
  bg.addColorStop(.62, "#dedcd7");
  bg.addColorStop(1, "#bdbbb7");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  const glow = ctx.createRadialGradient(255, 145, 20, 255, 190, 370);
  glow.addColorStop(0, "rgba(255,255,255,.95)");
  glow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 512);

  // tabletop seam / grounding shadow
  ctx.fillStyle = "rgba(80,76,70,.11)";
  ctx.fillRect(0, 408, 512, 2);
  ctx.save();
  ctx.translate(0, 410);
  ctx.scale(1, .30);
  ctx.filter = "blur(13px)";
  ctx.fillStyle = "rgba(0,0,0,.38)";
  ctx.beginPath();
  ctx.ellipse(260, 43, 190, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // packaging box, angled right
  ctx.save();
  ctx.translate(254, 33);
  ctx.rotate(-0.055);

  // box side
  const sideGrad = ctx.createLinearGradient(0, 0, 264, 0);
  sideGrad.addColorStop(0, "#f8f7f1");
  sideGrad.addColorStop(.72, "#d9d7d0");
  sideGrad.addColorStop(1, "#bdbab2");
  shadow(18, "rgba(0,0,0,.35)", 10, 14);
  ctx.fillStyle = sideGrad;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(255, 0);
  ctx.lineTo(264, 402);
  ctx.lineTo(7, 414);
  ctx.closePath();
  ctx.fill();
  reset();

  // subtle paper edge
  ctx.strokeStyle = "rgba(100,97,91,.35)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // box face panel
  const face = ctx.createLinearGradient(0, 0, 245, 0);
  face.addColorStop(0, "#fffefa");
  face.addColorStop(.52, "#f5f4ee");
  face.addColorStop(1, "#dedcd5");
  ctx.fillStyle = face;
  ctx.fillRect(10, 10, 237, 393);

  // top seam
  ctx.strokeStyle = "rgba(60,58,55,.22)";
  ctx.beginPath();
  ctx.moveTo(10, 10); ctx.lineTo(247, 10); ctx.lineTo(252, 400);
  ctx.stroke();

  // bear outline illustration on box
  ctx.save();
  ctx.translate(128, 172);
  ctx.scale(.74, .74);
  ctx.strokeStyle = "rgba(45,45,43,.73)";
  ctx.lineWidth = 2.2;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(0, -55, 34, 0, Math.PI * 2); // head
  ctx.moveTo(-34, -54); ctx.quadraticCurveTo(-45, -81, -24, -88);
  ctx.moveTo(34, -54); ctx.quadraticCurveTo(45, -81, 24, -88);
  ctx.moveTo(-22, -21); ctx.lineTo(-38, 50); ctx.lineTo(-31, 114);
  ctx.lineTo(-5, 114); ctx.lineTo(0, 44); ctx.lineTo(5, 114);
  ctx.lineTo(31, 114); ctx.lineTo(38, 50); ctx.lineTo(22, -21);
  ctx.quadraticCurveTo(0, -4, -22, -21);
  ctx.moveTo(-25, -1); ctx.lineTo(-63, 39);
  ctx.moveTo(25, -1); ctx.lineTo(63, 39);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(-13, -58, 2, 0, Math.PI * 2);
  ctx.arc(13, -58, 2, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // box typography
  text("BE@RBRICK™", 128, 50, 22, "#171716", "700", "center", "Arial");
  ctx.strokeStyle = "rgba(0,0,0,.2)";
  ctx.lineWidth = .6;
  ctx.beginPath(); ctx.moveTo(42, 73); ctx.lineTo(214, 73); ctx.stroke();
  text("15th", 128, 91, 15, "#454441", "700", "center", "Georgia");
  text("Anniversary", 128, 108, 13, "#454441", "700", "center", "Georgia");
  text("1999 — 2014", 128, 329, 8.5, "#77746e", "400", "center", "Arial");
  text("Puckele Odes Buicking • Mealibs", 128, 351, 8, "#56534e", "700", "center", "Arial");
  text("Cimenes de Baimares • Choff Morissy", 128, 365, 7.4, "#56534e", "400", "center", "Arial");
  text("COLLECTIBLE FIGURE", 128, 384, 6.5, "#8a8780", "700", "center", "Arial");
  ctx.restore();

  // figurine ground shadow
  ctx.save();
  ctx.translate(137, 405);
  ctx.scale(1, .27);
  ctx.filter = "blur(7px)";
  ctx.fillStyle = "rgba(0,0,0,.55)";
  ctx.beginPath(); ctx.ellipse(0, 0, 93, 30, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // figurine body
  ctx.save();
  ctx.translate(137, 205);

  const bodyGrad = ctx.createLinearGradient(-62, 0, 67, 260);
  bodyGrad.addColorStop(0, "#333436");
  bodyGrad.addColorStop(.22, "#090a0b");
  bodyGrad.addColorStop(.58, "#171819");
  bodyGrad.addColorStop(.82, "#020303");
  bodyGrad.addColorStop(1, "#292a2b");

  // legs
  shadow(8, "rgba(0,0,0,.55)", 3, 8);
  ctx.fillStyle = bodyGrad;
  rr(-49, 132, 42, 104, 12); ctx.fill();
  rr(7, 132, 42, 104, 12); ctx.fill();
  reset();

  // feet / soles
  ctx.fillStyle = "#080909";
  rr(-52, 218, 47, 25, 9); ctx.fill();
  rr(4, 218, 47, 25, 9); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.13)";
  rr(-46, 222, 33, 4, 2); ctx.fill();
  rr(10, 222, 33, 4, 2); ctx.fill();

  // torso
  shadow(10, "rgba(0,0,0,.6)", 4, 8);
  ctx.fillStyle = bodyGrad;
  rr(-62, -3, 124, 155, 27); ctx.fill();
  reset();

  // arms
  ctx.fillStyle = bodyGrad;
  rr(-91, 7, 33, 108, 16); ctx.fill();
  rr(58, 7, 33, 108, 16); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.1)";
  rr(-77, 18, 9, 65, 5); ctx.fill();
  rr(75, 18, 8, 57, 4); ctx.fill();

  // head
  const headGrad = ctx.createRadialGradient(-16, -42, 5, 0, -42, 79);
  headGrad.addColorStop(0, "#3d3e3f");
  headGrad.addColorStop(.28, "#121314");
  headGrad.addColorStop(.8, "#030404");
  headGrad.addColorStop(1, "#292a2b");
  shadow(10, "rgba(0,0,0,.65)", 3, 5);
  ctx.fillStyle = headGrad;
  ctx.beginPath();
  ctx.arc(0, -57, 69, 0, Math.PI * 2);
  ctx.fill();
  reset();

  // ears
  ctx.fillStyle = "#090a0a";
  ctx.beginPath(); ctx.arc(-50, -108, 25, 0, Math.PI * 2); ctx.arc(50, -108, 25, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.1)";
  ctx.beginPath(); ctx.arc(-56, -114, 10, 0, Math.PI * 2); ctx.arc(44, -114, 10, 0, Math.PI * 2); ctx.fill();

  // face plate
  ctx.fillStyle = "rgba(5,6,6,.72)";
  ctx.beginPath();
  ctx.ellipse(0, -54, 43, 36, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,.12)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // eyes and nose
  ctx.fillStyle = "#e9e8e1";
  ctx.beginPath(); ctx.arc(-16, -59, 5.8, 0, Math.PI * 2); ctx.arc(16, -59, 5.8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#090909";
  ctx.beginPath(); ctx.arc(-16, -59, 2.2, 0, Math.PI * 2); ctx.arc(16, -59, 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#c8c7c1";
  ctx.beginPath(); ctx.ellipse(0, -43, 8, 5.5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#090909";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, -39); ctx.lineTo(0, -30); ctx.quadraticCurveTo(-10, -24, -16, -31); ctx.moveTo(0, -30); ctx.quadraticCurveTo(10, -24, 16, -31); ctx.stroke();

  // chest emblem
  ctx.fillStyle = "rgba(255,255,255,.16)";
  rr(-30, 37, 60, 26, 4); ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,.32)";
  ctx.lineWidth = 1;
  ctx.stroke();
  text("BE@RBRICK™", 0, 50, 9, "#e5e4df", "700", "center", "Arial");
  text("15th ANNIVERSARY", 0, 64, 5.8, "#aaa9a4", "700", "center", "Arial");

  // glossy reflected edge
  ctx.strokeStyle = "rgba(255,255,255,.25)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(-4, -57, 61, Math.PI * 1.05, Math.PI * 1.63);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,.12)";
  ctx.beginPath(); ctx.moveTo(-48, 18); ctx.lineTo(-48, 105); ctx.stroke();
  ctx.restore();

  // foreground tiny contact highlights
  ctx.fillStyle = "rgba(255,255,255,.12)";
  ctx.beginPath();
  ctx.ellipse(104, 430, 39, 4, 0, 0, Math.PI * 2);
  ctx.fill();
}