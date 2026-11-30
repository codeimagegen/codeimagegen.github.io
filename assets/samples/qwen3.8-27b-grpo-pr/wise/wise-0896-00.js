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

  function ellipse(cx, cy, rx, ry, fill, stroke, lineWidth = 1) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
  }

  function roundedRect(x, y, w, h, r, fill, stroke, lineWidth = 1) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
  }

  // Soft neutral studio background
  const bg = ctx.createRadialGradient(256, 205, 30, 256, 256, 360);
  bg.addColorStop(0, "#f8fafb");
  bg.addColorStop(0.68, "#e6ebef");
  bg.addColorStop(1, "#cdd5da");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle surface
  const surface = ctx.createLinearGradient(0, 375, 0, 512);
  surface.addColorStop(0, "rgba(181,191,196,0)");
  surface.addColorStop(1, "rgba(142,153,160,.28)");
  ctx.fillStyle = surface;
  ctx.fillRect(0, 370, W, 142);

  // Ground shadow
  ctx.save();
  ctx.filter = "blur(15px)";
  ellipse(258, 443, 145, 22, "rgba(30,45,52,.27)");
  ctx.restore();
  ctx.save();
  ctx.filter = "blur(5px)";
  ellipse(258, 438, 105, 9, "rgba(38,51,58,.18)");
  ctx.restore();

  // Beaker outer silhouette
  const beakerPath = () => {
    ctx.beginPath();
    ctx.moveTo(108, 121);
    ctx.lineTo(108, 394);
    ctx.quadraticCurveTo(109, 429, 145, 438);
    ctx.quadraticCurveTo(256, 458, 367, 438);
    ctx.quadraticCurveTo(403, 429, 404, 394);
    ctx.lineTo(404, 121);
  };

  // Outer glass body fill
  ctx.save();
  beakerPath();
  const glass = ctx.createLinearGradient(105, 0, 407, 0);
  glass.addColorStop(0, "rgba(255,255,255,.36)");
  glass.addColorStop(.08, "rgba(211,232,238,.13)");
  glass.addColorStop(.25, "rgba(255,255,255,.07)");
  glass.addColorStop(.52, "rgba(187,222,230,.08)");
  glass.addColorStop(.78, "rgba(255,255,255,.19)");
  glass.addColorStop(.94, "rgba(141,191,201,.19)");
  glass.addColorStop(1, "rgba(255,255,255,.46)");
  ctx.fillStyle = glass;
  ctx.fill();
  ctx.restore();

  // Liquid region, clipped to beaker
  ctx.save();
  beakerPath();
  ctx.clip();

  // Saturated brine
  const brine = ctx.createLinearGradient(0, 181, 0, 418);
  brine.addColorStop(0, "rgba(170,208,214,.47)");
  brine.addColorStop(.18, "rgba(175,217,218,.57)");
  brine.addColorStop(.62, "rgba(216,237,228,.35)");
  brine.addColorStop(1, "rgba(155,202,202,.30)");
  ctx.fillStyle = brine;
  ctx.fillRect(105, 181, 305, 240);

  // Slight blue-green optical depth
  const depth = ctx.createRadialGradient(255, 270, 35, 255, 305, 210);
  depth.addColorStop(0, "rgba(255,255,255,.18)");
  depth.addColorStop(.56, "rgba(128,184,190,.07)");
  depth.addColorStop(1, "rgba(52,123,133,.17)");
  ctx.fillStyle = depth;
  ctx.fillRect(105, 181, 305, 255);

  // Dissolved salt shimmer / suspended microscopic texture
  ctx.globalCompositeOperation = "screen";
  for (let i = 0; i < 260; i++) {
    const x = 116 + Math.random() * 280;
    const y = 195 + Math.random() * 211;
    const r = Math.random() * 1.15 + .15;
    ctx.globalAlpha = Math.random() * .14 + .025;
    ctx.fillStyle = Math.random() > .5 ? "#ffffff" : "#bce9e1";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // A few larger suspension motes
  ctx.globalAlpha = .14;
  for (let i = 0; i < 24; i++) {
    const x = 125 + Math.random() * 260;
    const y = 205 + Math.random() * 195;
    ctx.fillStyle = "#fafff9";
    ctx.beginPath();
    ctx.arc(x, y, Math.random() * 1.8 + .5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.restore();

  // Salt crystals settled at the bottom
  ctx.save();
  beakerPath();
  ctx.clip();
  for (let i = 0; i < 185; i++) {
    const x = 128 + Math.random() * 254;
    const y = 397 + Math.random() * 27;
    const s = Math.random() * 3.1 + .7;
    const hue = Math.random() > .2 ? "#f9ffff" : "#d5eeee";
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.random() * Math.PI);
    ctx.globalAlpha = .24 + Math.random() * .47;
    ctx.fillStyle = hue;
    ctx.beginPath();
    ctx.moveTo(-s * .8, -s * .45);
    ctx.lineTo(s * .35, -s * .95);
    ctx.lineTo(s, -s * .15);
    ctx.lineTo(s * .45, s * .8);
    ctx.lineTo(-s * .5, s * .75);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  // Liquid meniscus
  const meniscus = ctx.createRadialGradient(256, 188, 25, 256, 188, 150);
  meniscus.addColorStop(0, "rgba(244,255,252,.28)");
  meniscus.addColorStop(.7, "rgba(119,181,188,.28)");
  meniscus.addColorStop(1, "rgba(54,115,125,.48)");
  ellipse(256, 188, 148, 14, meniscus, "rgba(255,255,255,.46)", 1);
  ctx.beginPath();
  ctx.ellipse(256, 187, 145, 11, 0, 0, Math.PI);
  ctx.strokeStyle = "rgba(72,135,145,.32)";
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Glass wall edges and thick base
  beakerPath();
  ctx.strokeStyle = "rgba(55,102,111,.58)";
  ctx.lineWidth = 2.1;
  ctx.stroke();

  // Strong left and right glass reflections
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(119, 137);
  ctx.lineTo(119, 390);
  ctx.quadraticCurveTo(120, 414, 143, 422);
  ctx.strokeStyle = "rgba(255,255,255,.72)";
  ctx.lineWidth = 5;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(393, 137);
  ctx.lineTo(393, 389);
  ctx.quadraticCurveTo(392, 414, 370, 423);
  ctx.strokeStyle = "rgba(255,255,255,.42)";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Vertical subtle refractions
  ctx.globalCompositeOperation = "screen";
  const ref = ctx.createLinearGradient(140, 0, 180, 0);
  ref.addColorStop(0, "rgba(255,255,255,0)");
  ref.addColorStop(.48, "rgba(255,255,255,.2)");
  ref.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = ref;
  ctx.fillRect(137, 188, 47, 220);
  ctx.restore();

  // Bottom glass ring
  ctx.beginPath();
  ctx.moveTo(112, 393);
  ctx.quadraticCurveTo(256, 447, 400, 393);
  ctx.strokeStyle = "rgba(255,255,255,.62)";
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(128, 407);
  ctx.quadraticCurveTo(256, 436, 384, 407);
  ctx.strokeStyle = "rgba(83,137,144,.25)";
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Rim, lip and pouring lip
  const rim = ctx.createLinearGradient(105, 108, 405, 125);
  rim.addColorStop(0, "rgba(255,255,255,.78)");
  rim.addColorStop(.15, "rgba(104,164,174,.55)");
  rim.addColorStop(.38, "rgba(255,255,255,.88)");
  rim.addColorStop(.65, "rgba(79,139,150,.5)");
  rim.addColorStop(1, "rgba(255,255,255,.72)");
  ellipse(256, 119, 149, 16, null, rim, 4.5);
  ellipse(256, 120, 144, 11, "rgba(214,244,245,.10)", "rgba(51,112,123,.58)", 1.5);

  // Thick upper lip highlight
  ctx.beginPath();
  ctx.ellipse(256, 115, 145, 12, 0, Math.PI * 1.08, Math.PI * 1.92);
  ctx.strokeStyle = "rgba(255,255,255,.9)";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Measurement marks
  ctx.save();
  ctx.font = "italic 10px Arial";
  ctx.fillStyle = "rgba(65,111,119,.58)";
  ctx.textAlign = "right";
  for (let i = 0; i < 4; i++) {
    const y = 244 + i * 34;
    ctx.beginPath();
    ctx.moveTo(126, y);
    ctx.lineTo(153, y);
    ctx.strokeStyle = "rgba(55,105,114,.63)";
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillText(i === 0 ? "100" : i === 1 ? "75" : i === 2 ? "50" : "25", 220, y + 3);
  }
  ctx.restore();

  // Fine front highlight over glass
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const shine = ctx.createLinearGradient(160, 0, 215, 0);
  shine.addColorStop(0, "rgba(255,255,255,0)");
  shine.addColorStop(.5, "rgba(255,255,255,.2)");
  shine.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = shine;
  ctx.fillRect(155, 145, 65, 265);
  ctx.restore();

  // A tiny bubble inside liquid
  ctx.beginPath();
  ctx.arc(323, 254, 3.3, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,.32)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,.7)";
  ctx.lineWidth = .7;
  ctx.stroke();

  // Small foreground glass glints
  ctx.beginPath();
  ctx.moveTo(151, 158);
  ctx.lineTo(151, 177);
  ctx.strokeStyle = "rgba(255,255,255,.82)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(368, 148);
  ctx.lineTo(368, 161);
  ctx.strokeStyle = "rgba(255,255,255,.62)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
}