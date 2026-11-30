async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#dce9f3";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const TAU = Math.PI * 2;

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#79afd4");
  sky.addColorStop(0.52, "#c3d8e7");
  sky.addColorStop(1, "#f1d8b4");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Soft high atmosphere
  const haze = ctx.createRadialGradient(395, 92, 4, 395, 92, 210);
  haze.addColorStop(0, "rgba(255,255,255,.32)");
  haze.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 0, W, 270);

  // Thin clouds
  function cloud(x, y, s, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "#f8fbfc";
    ctx.beginPath();
    ctx.ellipse(x, y, 48 * s, 10 * s, 0, 0, TAU);
    ctx.ellipse(x - 25 * s, y + 2 * s, 26 * s, 8 * s, 0, 0, TAU);
    ctx.ellipse(x + 26 * s, y + 1 * s, 30 * s, 8 * s, 0, 0, TAU);
    ctx.ellipse(x - 5 * s, y - 7 * s, 22 * s, 13 * s, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  cloud(80, 93, .85, .2);
  cloud(407, 157, .7, .18);
  cloud(275, 65, .5, .12);

  // Sun
  const sun = ctx.createRadialGradient(427, 89, 2, 427, 89, 29);
  sun.addColorStop(0, "rgba(255,248,205,.95)");
  sun.addColorStop(.35, "rgba(255,239,176,.34)");
  sun.addColorStop(1, "rgba(255,239,176,0)");
  ctx.fillStyle = sun;
  ctx.beginPath();
  ctx.arc(427, 89, 29, 0, TAU);
  ctx.fill();

  // Distant city skyline
  ctx.fillStyle = "#899aa7";
  ctx.beginPath();
  ctx.moveTo(0, 285);
  ctx.lineTo(25, 285);
  ctx.lineTo(25, 269);
  ctx.lineTo(39, 269);
  ctx.lineTo(39, 256);
  ctx.lineTo(55, 256);
  ctx.lineTo(55, 278);
  ctx.lineTo(73, 278);
  ctx.lineTo(73, 245);
  ctx.lineTo(91, 245);
  ctx.lineTo(91, 272);
  ctx.lineTo(111, 272);
  ctx.lineTo(111, 238);
  ctx.lineTo(128, 238);
  ctx.lineTo(128, 278);
  ctx.lineTo(155, 278);
  ctx.lineTo(155, 254);
  ctx.lineTo(178, 254);
  ctx.lineTo(178, 278);
  ctx.lineTo(202, 278);
  ctx.lineTo(202, 263);
  ctx.lineTo(222, 263);
  ctx.lineTo(222, 281);
  ctx.lineTo(250, 281);
  ctx.lineTo(250, 292);
  ctx.lineTo(280, 292);
  ctx.lineTo(280, 270);
  ctx.lineTo(302, 270);
  ctx.lineTo(302, 287);
  ctx.lineTo(330, 287);
  ctx.lineTo(330, 262);
  ctx.lineTo(350, 262);
  ctx.lineTo(350, 287);
  ctx.lineTo(381, 287);
  ctx.lineTo(381, 274);
  ctx.lineTo(402, 274);
  ctx.lineTo(402, 250);
  ctx.lineTo(424, 250);
  ctx.lineTo(424, 286);
  ctx.lineTo(447, 286);
  ctx.lineTo(447, 270);
  ctx.lineTo(467, 270);
  ctx.lineTo(467, 282);
  ctx.lineTo(490, 282);
  ctx.lineTo(490, 267);
  ctx.lineTo(512, 267);
  ctx.lineTo(512, 315);
  ctx.lineTo(0, 315);
  ctx.closePath();
  ctx.fill();

  // Rooftop plane
  const roof = ctx.createLinearGradient(0, 285, 0, 512);
  roof.addColorStop(0, "#8d7768");
  roof.addColorStop(.45, "#755f55");
  roof.addColorStop(1, "#4d403c");
  ctx.fillStyle = roof;
  ctx.beginPath();
  ctx.moveTo(0, 284);
  ctx.lineTo(512, 278);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  // Roof roofline
  ctx.strokeStyle = "rgba(246,222,189,.48)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 284);
  ctx.lineTo(512, 278);
  ctx.stroke();

  // Rooftop masonry seams
  ctx.strokeStyle = "rgba(35,27,25,.18)";
  ctx.lineWidth = 1;
  for (let y = 322; y < 512; y += 37) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y - 7);
    ctx.stroke();
  }
  for (let x = -100; x < 620; x += 92) {
    ctx.beginPath();
    ctx.moveTo(x, 284);
    ctx.lineTo(x + 72, 512);
    ctx.stroke();
  }

  // Roof equipment shadow
  ctx.fillStyle = "rgba(17,19,21,.25)";
  ctx.beginPath();
  ctx.ellipse(266, 405, 153, 31, -.02, 0, TAU);
  ctx.fill();

  // Compass rose label plate
  ctx.save();
  ctx.translate(77, 442);
  ctx.rotate(-.05);
  ctx.fillStyle = "#eee8d8";
  ctx.strokeStyle = "#4b4b43";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-58, -20, 116, 40, 5);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#252d31";
  ctx.font = "700 10px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("COMPASS ROSE", 0, -1);
  ctx.font = "7px Arial, sans-serif";
  ctx.letterSpacing = "1px";
  ctx.fillText("ROOF ORIENTATION", 0, 9);
  ctx.restore();

  // Compass
  ctx.save();
  ctx.translate(165, 431);
  ctx.rotate(.08);

  // Base plate
  ctx.fillStyle = "#c6c4b7";
  ctx.beginPath();
  ctx.arc(0, 0, 45, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = "#393b38";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = "#f2eddb";
  ctx.beginPath();
  ctx.arc(0, 0, 37, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = "#77776d";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Rose points
  const labels = ["N","NE","E","SE","S","SW","W","NW"];
  const angles = [-Math.PI / 2, -.24, .48, 1.18, -1.18, -1.92, -2.74, -1.92];
  const labelAngles = [0, .79, Math.PI, 1.93, Math.PI, .79, .32, 2.74];
  labels.forEach((label, i) => {
    ctx.save();
    ctx.translate(0, 0);
    ctx.rotate(labelAngles[i]);
    ctx.fillStyle = "#404b50";
    ctx.font = "bold 9px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, 39, 0);
    ctx.restore();
  });

  // Rose petals
  ctx.save();
  ctx.translate(0, 0);
  ctx.beginPath();
  for (let i = 0; i < 16; i++) {
    const a = i * TAU / 16;
    const r = i % 2 ? 31 : 43;
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.fillStyle = "#d4a56f";
  ctx.fill();
  ctx.restore();

  // Cardinal ticks
  ctx.strokeStyle = "#394146";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  [[0,-1,0,43], [43,0,0,0], [0,1,0,-43], [-43,0,0,0]]
    .forEach(v => {
      ctx.beginPath();
      ctx.moveTo(v[0],v[1]);
      ctx.lineTo(v[2],v[3]);
      ctx.stroke();
    });

  // Needle
  ctx.save();
  ctx.translate(0, 0);
  ctx.beginPath();
  ctx.moveTo(0, 20);
  ctx.lineTo(5, 13);
  ctx.lineTo(5, -10);
  ctx.lineTo(0, -17);
  ctx.lineTo(-5, -10);
  ctx.lineTo(-5, 13);
  ctx.closePath();
  const needle = ctx.createLinearGradient(-5,0,5,0);
  needle.addColorStop(0, "#293338");
  needle.addColorStop(.48, "#d9b56b");
  needle.addColorStop(.52, "#8c9a9c");
  needle.addColorStop(1, "#20292c");
  ctx.fillStyle = needle;
  ctx.fill();
  ctx.strokeStyle = "#303333";
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();

  ctx.restore();

  // Satellite aim indicator: arrow pointing toward the south horizon
  ctx.save();
  ctx.translate(401, 423);
  ctx.rotate(-.48);
  ctx.fillStyle = "rgba(31,36,38,.9)";
  ctx.beginPath();
  ctx.arc(0, 0, 4, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0, -13);
  ctx.lineTo(7, 17);
  ctx.lineTo(-8, 17);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(237,239,227,.8)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-2, -12);
  ctx.lineTo(0, 16);
  ctx.stroke();
  ctx.restore();

  // Main dish shadow
  ctx.save();
  ctx.translate(278, 371);
  ctx.rotate(-.075);
  ctx.fillStyle = "rgba(11,16,18,.4)";
  ctx.beginPath();
  ctx.ellipse(1, 5, 147, 38, 0, 0, TAU);
  ctx.fill();
  ctx.restore();

  // Dish outer body
  ctx.save();
  ctx.translate(278, 355);
  ctx.rotate(-.075);

  // curved support stem
  ctx.strokeStyle = "#292e31";
  ctx.lineWidth = 11;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(3, 30);
  ctx.lineTo(5, 69);
  ctx.stroke();

  ctx.strokeStyle = "#72797b";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(5, 69);
  ctx.lineTo(37, 75);
  ctx.stroke();

  // Main dish side
  const body = ctx.createLinearGradient(-90, -55, 90, 50);
  body.addColorStop(0, "#4c5153");
  body.addColorStop(.5, "#252b2e");
  body.addColorStop(1, "#111719");
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.moveTo(-130, 0);
  ctx.lineTo(-117, -48);
  ctx.quadraticCurveTo(0, -70, 119, -48);
  ctx.lineTo(132, 0);
  ctx.quadraticCurveTo(115, 48, 0, 56);
  ctx.quadraticCurveTo(-115, 48, -130, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#0b0f10";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Dish face
  ctx.beginPath();
  ctx.moveTo(-126, 0);
  ctx.quadraticCurveTo(-110, -37, -5, -49);
  ctx.quadraticCurveTo(104, -48, 127, 0);
  ctx.quadraticCurveTo(106, 34, -4, 42);
  ctx.quadraticCurveTo(-105, 38, -126, 0);
  ctx.closePath();
  const face = ctx.createRadialGradient(18, -17, 4, -4, 0, 150);
  face.addColorStop(0, "#737b7e");
  face.addColorStop(.36, "#394145");
  face.addColorStop(.78, "#171e21");
  face.addColorStop(1, "#0b1012");
  ctx.fillStyle = face;
  ctx.fill();
  ctx.strokeStyle = "#646b6b";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Dish facets
  ctx.save();
  ctx.globalAlpha = .22;
  ctx.strokeStyle = "#e0e4df";
  ctx.lineWidth = 1;
  for (let i = -70; i <= 70; i += 25) {
    ctx.beginPath();
    ctx.moveTo(i, -45);
    ctx.lineTo(i * 1.35, 42);
    ctx.stroke();
  }
  ctx.restore();

  // Inner feed horn
  ctx.fillStyle = "#0a0e10";
  ctx.beginPath();
  ctx.ellipse(19, 0, 43, 25, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = "#747c7c";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#b6b9b3";
  ctx.beginPath();
  ctx.ellipse(18, 0, 25, 13, -.15, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = "#4b5150";
  ctx.lineWidth = 2;
  ctx.stroke();

  // central mast
  ctx.strokeStyle = "#202729";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(18, -31);
  ctx.lineTo(18, -76);
  ctx.stroke();

  // LNB
  ctx.fillStyle = "#1b2224";
  ctx.beginPath();
  ctx.arc(18, -82, 12, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = "#8d9490";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Dish rim highlights
  ctx.strokeStyle = "rgba(220,225,218,.55)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(-2, 0, 119, Math.PI * 1.12, Math.PI * 1.72);
  ctx.stroke();

  ctx.restore();

  // Tiny cable and ground contact
  ctx.strokeStyle = "#33393a";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(270, 395);
  ctx.bezierCurveTo(278, 424, 262, 435, 250, 450);
  ctx.stroke();

  // Warm edge highlight on rooftop
  ctx.strokeStyle = "rgba(246,209,157,.28)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 284);
  ctx.lineTo(512, 278);
  ctx.stroke();
}