async function render(stage) {
  const W = 512, H = 512;
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = W + "px";
  stage.style.height = H + "px";
  stage.style.overflow = "hidden";
  stage.style.background = "#9bc8e4";

  const canvas = document.createElement("canvas");
  canvas.width = W * 2;
  canvas.height = H * 2;
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  let seed = 93821;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const rr = (a, b) => a + (b - a) * rand();

  function ellipse(x, y, rx, ry, fill, alpha = 1, rotation = 0) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }

  function path(points, fill, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, "#78b4dc");
  sky.addColorStop(0.54, "#b9d9e2");
  sky.addColorStop(1, "#edf0d2");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Soft clouds
  ctx.save();
  ctx.filter = "blur(10px)";
  ellipse(75, 83, 72, 17, "#ffffff", 0.22);
  ellipse(139, 83, 55, 22, "#ffffff", 0.19);
  ellipse(386, 65, 83, 19, "#ffffff", 0.2);
  ellipse(443, 83, 55, 15, "#ffffff", 0.18);
  ctx.restore();

  // Distant hedge and trees
  const far = ctx.createLinearGradient(0, 145, 0, 275);
  far.addColorStop(0, "#799e76");
  far.addColorStop(1, "#456e53");
  ctx.fillStyle = far;
  ctx.beginPath();
  ctx.moveTo(0, 216);
  for (let x = 0; x <= W; x += 12) {
    const y = 205 + Math.sin(x * .035) * 10 + Math.sin(x * .11) * 7;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(W, 300);
  ctx.lineTo(0, 300);
  ctx.closePath();
  ctx.fill();

  for (let i = 0; i < 25; i++) {
    const x = rr(-20, 532), y = rr(145, 245), r = rr(20, 52);
    ellipse(x, y, r, r * rr(.55, .9), i % 3 ? "#47765a" : "#608a65", rr(.4, .85));
  }

  // Garden path
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(250, 245);
  ctx.bezierCurveTo(283, 294, 304, 348, 391, 512);
  ctx.lineTo(135, 512);
  ctx.bezierCurveTo(205, 380, 220, 304, 250, 245);
  ctx.closePath();
  const dirt = ctx.createLinearGradient(0, 260, 0, 512);
  dirt.addColorStop(0, "#c8a77b");
  dirt.addColorStop(1, "#98734e");
  ctx.fillStyle = dirt;
  ctx.fill();
  ctx.restore();

  // Path stones
  for (let i = 0; i < 28; i++) {
    const y = rr(286, 510);
    const center = 250 + (y - 270) * .58;
    const spread = 25 + (y - 270) * .35;
    ellipse(center + rr(-spread, spread), y, rr(7, 18), rr(3, 8), "#d5bb93", rr(.25, .55), rr(-.4, .4));
  }

  // Ground
  const ground = ctx.createLinearGradient(0, 265, 0, 512);
  ground.addColorStop(0, "#71945b");
  ground.addColorStop(1, "#304f39");
  ctx.fillStyle = ground;
  ctx.beginPath();
  ctx.moveTo(0, 270);
  ctx.quadraticCurveTo(120, 245, 238, 267);
  ctx.quadraticCurveTo(365, 244, 512, 274);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  // Grass texture
  for (let i = 0; i < 500; i++) {
    const x = rr(0, W), y = rr(275, 512);
    if (x > 125 && x < 395 && y > 310 && Math.abs(x - (250 + (y - 270) * .58)) < 75) continue;
    ctx.strokeStyle = rand() > .5 ? "#426b43" : "#88a963";
    ctx.globalAlpha = rr(.18, .5);
    ctx.lineWidth = rr(.35, 1);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + rr(-3, 3), y - rr(2, 8));
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  function leaf(x, y, angle, size, color = "#356b3d") {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(size * .7, -size * .65, size, 0);
    ctx.quadraticCurveTo(size * .55, size * .45, 0, 0);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = "rgba(18,65,39,.55)";
    ctx.lineWidth = .7;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(size * .78, 0);
    ctx.stroke();
    ctx.restore();
  }

  function flower(x, y, s, color, center = "#e7a531", tilt = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);
    ctx.strokeStyle = "#397044";
    ctx.lineWidth = Math.max(1, s * .13);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(s * .08, s * 1.7, s * .12, s * 2.9);
    ctx.stroke();
    leaf(s * .12, s * 2.05, -2.8, s * .9, "#3a7846");
    leaf(s * .11, s * 2.45, -.25, s * .8, "#4a8148");

    const petals = 7;
    for (let i = 0; i < petals; i++) {
      const a = i * Math.PI * 2 / petals;
      ctx.save();
      ctx.rotate(a);
      const g = ctx.createRadialGradient(0, -s * .64, 0, 0, -s * .64, s * .65);
      g.addColorStop(0, "#fff5df");
      g.addColorStop(.32, color);
      g.addColorStop(1, color);
      ellipse(0, -s * .62, s * .35, s * .67, g, .96);
      ctx.restore();
    }
    ellipse(0, 0, s * .29, s * .29, center);
    ellipse(-s * .08, -s * .08, s * .1, s * .08, "#fff0a5", .7);
    ctx.restore();
  }

  // Flower beds and plants
  const flowerColors = ["#e86d72", "#f2a33b", "#ef6e9f", "#d95d73", "#f3d05a", "#9e75b9"];
  for (let i = 0; i < 75; i++) {
    const side = rand() < .5 ? -1 : 1;
    const y = rr(295, 475);
    const x = side < 0 ? rr(8, 190) : rr(330, 504);
    const s = rr(5, 11) * (0.7 + (y - 290) / 230);
    const c = flowerColors[Math.floor(rand() * flowerColors.length)];
    ctx.save();
    ctx.globalAlpha = rr(.75, 1);
    flower(x, y, s, c, rand() > .4 ? "#e9aa36" : "#6e4c2c", rr(-.35, .35));
    ctx.restore();
  }

  // A few foreground blooms
  flower(47, 423, 13, "#e9687d", "#f0b13e", -.12);
  flower(106, 453, 15, "#f0a83e", "#6c4829", .18);
  flower(448, 416, 14, "#e86d98", "#e9b139", -.2);
  flower(398, 466, 12, "#f2c84d", "#694b2c", .1);

  // Butterfly
  const butterflies = [
    {x: 105, y: 153, s: 1.0, c: "#f4a54e", phase: 0.4},
    {x: 389, y: 136, s: .8, c: "#7f9bd0", phase: 2.2},
    {x: 270, y: 206, s: .65, c: "#e7839b", phase: 3.1},
    {x: 454, y: 240, s: .72, c: "#f2c85b", phase: 1.4},
    {x: 176, y: 105, s: .58, c: "#d487bb", phase: 4.1},
    {x: 328, y: 90, s: .62, c: "#67a8b2", phase: 5.2}
  ];

  function drawButterfly(b, t) {
    const flap = Math.sin(t * 7 + b.phase) * .7 + .75;
    const x = b.x + Math.sin(t * 1.2 + b.phase) * 8;
    const y = b.y + Math.cos(t * 1.5 + b.phase) * 5;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(b.s, b.s);

    ctx.save();
    ctx.globalAlpha = .13;
    ctx.filter = "blur(3px)";
    ellipse(0, 4, 13, 19, "#17362f");
    ctx.restore();

    ctx.rotate(Math.sin(t + b.phase) * .08);
    ctx.fillStyle = b.c;
    ctx.strokeStyle = "rgba(74,52,49,.55)";
    ctx.lineWidth = .8;

    ctx.save();
    ctx.scale(flap, 1);
    ctx.beginPath();
    ctx.moveTo(-2, -1);
    ctx.bezierCurveTo(-17, -17, -20, -3, -13, 6);
    ctx.bezierCurveTo(-8, 10, -3, 5, 0, 2);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(2, -1);
    ctx.bezierCurveTo(17, -17, 20, -3, 13, 6);
    ctx.bezierCurveTo(8, 10, 3, 5, 0, 2);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();

    ellipse(0, 1, 2.1, 7, "#3d3030");
    ellipse(-.7, -3.5, .9, .9, "#30282a");
    ellipse(.7, -3.5, .9, .9, "#30282a");
    ctx.strokeStyle = "#3e3030";
    ctx.lineWidth = .55;
    ctx.beginPath();
    ctx.moveTo(-.7, -5); ctx.quadraticCurveTo(-5, -11, -7, -9);
    ctx.moveTo(.7, -5); ctx.quadraticCurveTo(5, -11, 7, -9);
    ctx.stroke();
    ctx.restore();
  }

  let start = performance.now();
  function animate(now) {
    const t = (now - start) / 1000;
    ctx.clearRect(0, 0, W, H);
    renderFrame(t);
    requestAnimationFrame(animate);
  }

  function renderFrame(t) {
    // Repaint static scene each frame for clean butterfly motion
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, H);
    ctx.clip();
    ctx.clearRect(0, 0, W, H);

    const sky = ctx.createLinearGradient(0, 0, 0, 330);
    sky.addColorStop(0, "#78b4dc"); sky.addColorStop(.54, "#b9d9e2"); sky.addColorStop(1, "#edf0d2");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.filter = "blur(10px)";
    ellipse(75,83,72,17,"#fff",.22); ellipse(139,83,55,22,"#fff",.19);
    ellipse(386,65,83,19,"#fff",.2); ellipse(443,83,55,15,"#fff",.18);
    ctx.restore();

    ctx.fillStyle = "#4c7958";
    ctx.beginPath(); ctx.moveTo(0,216);
    for(let x=0;x<=W;x+=12) ctx.lineTo(x,205+Math.sin(x*.035)*10+Math.sin(x*.11)*7);
    ctx.lineTo(W,300);ctx.lineTo(0,300);ctx.closePath();ctx.fill();

    for(let i=0;i<25;i++){
      const x=rr(-20,532),y=rr(145,245),r=rr(20,52);
      ellipse(x,y,r,r*rr(.55,.9),i%3?"#47765a":"#608a65",rr(.4,.85));
    }

    ctx.beginPath();ctx.moveTo(250,245);ctx.bezierCurveTo(283,294,304,348,391,512);
    ctx.lineTo(135,512);ctx.bezierCurveTo(205,380,220,304,250,245);ctx.closePath();
    ctx.fillStyle="#ad895d";ctx.fill();

    const ground=ctx.createLinearGradient(0,265,0,512);ground.addColorStop(0,"#71945b");ground.addColorStop(1,"#304f39");
    ctx.fillStyle=ground;ctx.beginPath();ctx.moveTo(0,270);ctx.quadraticCurveTo(120,245,238,267);ctx.quadraticCurveTo(365,244,512,274);ctx.lineTo(512,512);ctx.lineTo(0,512);ctx.closePath();ctx.fill();

    for(let i=0;i<170;i++){
      const x=rr(0,W),y=rr(275,512);
      ctx.strokeStyle=rand()>.5?"#426b43":"#88a963";ctx.globalAlpha=rr(.16,.45);ctx.lineWidth=rr(.35,1);
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+rr(-3,3),y-rr(2,8));ctx.stroke();
    }
    ctx.globalAlpha=1;

    const colors=["#e86d72","#f2a33b","#ef6e9f","#d95d73","#f3d05a","#9e75b9"];
    for(let i=0;i<62;i++){
      const side=rand()<.5?-1:1,y=rr(295,475);
      const x=side<0?rr(8,190):rr(330,504),s=rr(5,11)*(.7+(y-290)/230);
      flower(x,y,s,colors[Math.floor(rand()*colors.length)],rand()>.4?"#e9aa36":"#6e4c2c",rr(-.35,.35));
    }
    flower(47,423,13,"#e9687d","#f0b13e",-.12);
    flower(106,453,15,"#f0a83e","#6c4829",.18);
    flower(448,416,14,"#e86d98","#e9b139",-.2);
    flower(398,466,12,"#f2c84d","#694b2c",.1);

    butterflies.forEach(b => drawButterfly(b,t));
    ctx.restore();
  }

  renderFrame(0);
  requestAnimationFrame(animate);
}