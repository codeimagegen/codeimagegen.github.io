async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.width = canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  const W = 512, H = 512;

  let seed = 87421;
  const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const rr = (a, b) => a + rand() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function path(points, fill, stroke, width = 1) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }

  function ellipse(x, y, rx, ry, fill, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }

  function leaf(x, y, angle, len, wid, color, alpha = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(len * .25, -wid, len * .78, -wid * .72, len, 0);
    ctx.bezierCurveTo(len * .72, wid * .7, len * .25, wid, 0, 0);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = "rgba(15,65,35,.35)";
    ctx.lineWidth = .55;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(2, 0);
    ctx.lineTo(len * .88, 0);
    ctx.strokeStyle = "rgba(180,220,110,.28)";
    ctx.stroke();
    ctx.restore();
  }

  function fern(x, y, scale, side, alpha = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale * side, scale);
    ctx.strokeStyle = "rgba(35,105,52,.9)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-8 * side, -42, 20 * side, -88);
    ctx.stroke();
    for (let i = 0; i < 13; i++) {
      const t = i / 13;
      const px = -8 * side * (1 - t) * (1 - t) + 20 * side * t * t;
      const py = -42 * 2 * (1 - t) * t - 88 * t * t;
      const len = 13 + 20 * (1 - t);
      leaf(px, py, -2.7 + t * .7, len, 4.2, i % 2 ? "#398b4a" : "#54a85a", alpha);
      leaf(px, py, -.45 + t * .25, len * .85, 3.8, "#287744", alpha);
    }
    ctx.restore();
  }

  function palm(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.strokeStyle = "#5b4930";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(0, 90);
    ctx.quadraticCurveTo(8, 28, 18, -18);
    ctx.stroke();
    ctx.strokeStyle = "#8b7046";
    ctx.lineWidth = 2;
    ctx.stroke();
    const cx = 18, cy = -18;
    for (let i = 0; i < 9; i++) {
      const a = -2.85 + i * .34;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(30, -10, 66, 0);
      ctx.quadraticCurveTo(34, 8, 0, 3);
      ctx.fillStyle = i % 2 ? "#286f3d" : "#347e43";
      ctx.fill();
      ctx.strokeStyle = "rgba(120,170,75,.35)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  function flower(x, y, scale, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.strokeStyle = "#286b3a";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 18);
    ctx.quadraticCurveTo(-3, 7, 0, -3);
    ctx.stroke();
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.rotate(i * Math.PI * 2 / 5);
      ctx.beginPath();
      ctx.ellipse(0, -7, 5, 10, 0, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.restore();
    }
    ellipse(0, -2, 4, 4, "#f6c842");
    ctx.restore();
  }

  // Sky and deep forest background
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#183e43");
  sky.addColorStop(.38, "#326b5e");
  sky.addColorStop(.72, "#174e46");
  sky.addColorStop(1, "#0b302f");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // distant hazy jungle
  for (let i = 0; i < 110; i++) {
    const x = rr(-20, 532), y = rr(45, 330);
    const r = rr(12, 42);
    ellipse(x, y, r, r * rr(.55, 1.15),
      rand() > .5 ? "#285f4d" : "#1e5948", rr(.25, .65));
  }

  // canyon walls
  path([[0,105],[52,82],[91,112],[119,72],[153,104],[177,76],[177,350],[0,390]], "#173f39");
  path([[512,72],[470,92],[438,68],[405,105],[374,76],[345,120],[345,350],[512,385]], "#163c38");

  // distant cliff rock faces
  for (let i = 0; i < 55; i++) {
    const side = rand() < .5;
    const x = side ? rr(0, 165) : rr(348, 512);
    const y = rr(100, 340);
    path([[x,y],[x+rr(8,28),y+rr(-8,8)],[x+rr(18,35),y+rr(25,65)],[x+rr(-5,10),y+rr(45,75)]],
      rand() > .5 ? "#28534a" : "#315e4c", null);
  }

  // waterfall glow
  const glow = ctx.createRadialGradient(256, 185, 10, 256, 210, 170);
  glow.addColorStop(0, "rgba(205,255,244,.42)");
  glow.addColorStop(1, "rgba(150,240,220,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(130, 40, 255, 330);

  // waterfall body
  const waterGrad = ctx.createLinearGradient(210, 0, 305, 0);
  waterGrad.addColorStop(0, "#9fe6d9");
  waterGrad.addColorStop(.25, "#e4fff5");
  waterGrad.addColorStop(.52, "#baf3e5");
  waterGrad.addColorStop(.78, "#f2fff8");
  waterGrad.addColorStop(1, "#79cbd4");
  path([[211,0],[302,0],[296,112],[308,215],[294,286],[316,356],[256,378],[194,354],[211,284],[198,207],[214,111]], waterGrad);

  // waterfall streaks
  for (let i = 0; i < 75; i++) {
    const x = rr(205, 304);
    const y = rr(15, 345);
    const len = rr(25, 120);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + rr(-5,5), y + len*.35, x + rr(-4,5), y + len*.75, x + rr(-3,4), y + len);
    ctx.strokeStyle = rand() > .45 ? "rgba(255,255,255,.38)" : "rgba(75,188,194,.3)";
    ctx.lineWidth = rr(.5, 2.5);
    ctx.stroke();
  }

  // pool
  const pool = ctx.createRadialGradient(256, 382, 18, 256, 395, 245);
  pool.addColorStop(0, "#b8fff0");
  pool.addColorStop(.22, "#45d7cb");
  pool.addColorStop(.62, "#128f99");
  pool.addColorStop(1, "#075b68");
  ctx.fillStyle = pool;
  ctx.fillRect(0, 337, W, 175);

  // pool ripples
  for (let i = 0; i < 95; i++) {
    const x = rr(55, 460), y = rr(350, 500);
    const rx = rr(8, 55), ry = rr(1, 3.5);
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rr(-.12,.12), 0, Math.PI * 2);
    ctx.strokeStyle = rand() > .45 ? "rgba(210,255,246,.38)" : "rgba(0,91,108,.35)";
    ctx.lineWidth = rr(.4, 1.5);
    ctx.stroke();
  }

  // splash at base
  for (let i = 0; i < 70; i++) {
    const x = rr(177, 337), y = rr(325, 378);
    ellipse(x, y, rr(2, 12), rr(1, 5), rand() > .5 ? "#d8fff5" : "#8ce8dd", rr(.25,.8));
  }

  // mist
  ctx.save();
  ctx.filter = "blur(9px)";
  for (let i = 0; i < 30; i++) {
    ellipse(rr(155,360), rr(285,390), rr(18,55), rr(8,25), "#d9fff4", rr(.08,.28));
  }
  ctx.restore();

  // rocky banks
  path([[0,337],[35,320],[72,335],[101,325],[137,348],[177,365],[158,397],[105,388],[65,405],[0,394]], "#28564b");
  path([[512,329],[478,320],[446,337],[408,326],[373,351],[337,365],[355,395],[410,385],[453,403],[512,391]], "#244f47");

  // rocks with moss
  const rocks = [
    [35,358,48,25],[82,377,42,20],[128,374,30,17],[395,370,48,22],
    [455,355,48,27],[420,397,62,25],[72,414,65,28],[350,407,57,27]
  ];
  rocks.forEach(([x,y,rx,ry], i) => {
    ellipse(x,y,rx,ry, i%2 ? "#47685a" : "#355c50");
    ellipse(x-3,y-ry*.35,rx*.72,ry*.38,"#63846a",.65);
    for(let j=0;j<5;j++) ellipse(x+rr(-rx*.6,rx*.6),y+rr(-ry*.5,ry*.4),rr(2,7),rr(1,3),"#8baa6a",.45);
  });

  // sunlight shafts
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.filter = "blur(5px)";
  const shafts = [
    [[88,0],[135,0],[245,355],[210,355]],
    [[285,0],[315,0],[350,330],[322,330]],
    [[382,0],[412,0],[420,300],[395,300]]
  ];
  shafts.forEach((s,i) => {
    path(s, i === 1 ? "rgba(255,244,177,.13)" : "rgba(255,239,169,.1)");
  });
  ctx.restore();

  // canopy top
  path([[0,0],[512,0],[512,55],[478,68],[447,48],[414,76],[378,54],[344,78],[307,52],[270,75],[232,48],[190,72],[151,45],[112,67],[72,43],[35,65],[0,48]], "#102f2c");
  for (let i = 0; i < 80; i++) {
    const x = rr(-10,522), y = rr(5,90);
    leaf(x, y, rr(-2.8, -.2), rr(18,48), rr(5,13),
      rand() > .5 ? "#174d38" : "#215f40", rr(.65,1));
  }

  // hanging vines
  for (let i = 0; i < 22; i++) {
    const x = rr(5,507);
    ctx.beginPath();
    ctx.moveTo(x, rr(20,75));
    ctx.bezierCurveTo(x+rr(-18,18),130,x+rr(-10,10),190,x+rr(-25,25),rr(210,280));
    ctx.strokeStyle = rand() > .5 ? "#315f35" : "#47753a";
    ctx.lineWidth = rr(.7,2);
    ctx.stroke();
    for(let j=0;j<3;j++) {
      const t = rr(.3,.85);
      const vx = x + rr(-12,12), vy = 70 + t*180;
      leaf(vx,vy,rr(1,2.5),rr(7,17),rr(2,5),"#477d3d",.85);
    }
  }

  // side foliage
  for (let i = 0; i < 100; i++) {
    const side = rand() < .5;
    const x = side ? rr(-15,125) : rr(387,527);
    const y = rr(125,420);
    leaf(x,y, side ? rr(-2.8,-1.1) : rr(1.1,2.8), rr(18,55), rr(5,14),
      ["#174d35","#23633d","#347b42","#4d8d43"][Math.floor(rand()*4)], rr(.65,1));
  }

  // prominent palms and ferns
  palm(53, 270, 1.05);
  palm(465, 250, 1.1);
  palm(112, 300, .72);
  fern(25, 405, 1.5, 1);
  fern(83, 420, 1.15, 1);
  fern(480, 410, 1.45, -1);
  fern(420, 426, 1.1, -1);
  fern(350, 390, .8, -1);
  fern(160, 397, .8, 1);

  // foreground dark leafy frame
  for (let i = 0; i < 55; i++) {
    const x = rr(-10,522), y = rr(420,530);
    leaf(x,y,rr(-2.8,.2),rr(28,70),rr(8,19),
      rand()>.5 ? "#123f31" : "#1b5737", rr(.75,1));
  }

  // flowers
  flower(31, 449, 1.1, "#e85d72");
  flower(67, 468, .85, "#efb52f");
  flower(445, 456, 1.15, "#d95083");
  flower(478, 432, .8, "#f0a52e");
  flower(392, 478, .75, "#e85b65");
  flower(108, 487, .7, "#e8c644");

  // foreground water sheen
  ctx.fillStyle = "rgba(170,255,242,.12)";
  for (let i = 0; i < 18; i++) {
    ctx.fillRect(rr(100,410), rr(420,505), rr(15,80), rr(1,2));
  }

  // subtle vignette
  const vignette = ctx.createRadialGradient(256,250,180,256,250,390);
  vignette.addColorStop(.55,"rgba(0,0,0,0)");
  vignette.addColorStop(1,"rgba(0,18,22,.48)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0,0,W,H);
}