async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#e9f2f3;";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;

  // Background
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#dceef2");
  sky.addColorStop(0.55, "#f4eee5");
  sky.addColorStop(0.56, "#b8c9a8");
  sky.addColorStop(1, "#8ea879");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Soft clouds
  ctx.fillStyle = "rgba(255,255,255,.55)";
  [[65,72,42],[115,58,31],[390,68,48],[445,92,35],[285,45,28]].forEach(([x,y,r]) => {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.arc(x + r * .7, y + 5, r * .7, 0, Math.PI * 2);
    ctx.arc(x - r * .7, y + 9, r * .6, 0, Math.PI * 2);
    ctx.fill();
  });

  // Distant trees
  for (let i = 0; i < 18; i++) {
    const x = i * 32 - 10;
    const y = 218 + (i % 4) * 5;
    ctx.fillStyle = i % 2 ? "#718f68" : "#7e9d72";
    ctx.beginPath();
    ctx.arc(x, y, 22 + (i % 3) * 5, 0, Math.PI * 2);
    ctx.arc(x + 17, y + 5, 18, 0, Math.PI * 2);
    ctx.fill();
  }

  // Ground
  const ground = ctx.createLinearGradient(0, 250, 0, 512);
  ground.addColorStop(0, "#a9bd8c");
  ground.addColorStop(1, "#6f8b61");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 245, W, 267);

  // Road
  ctx.fillStyle = "#777b78";
  ctx.beginPath();
  ctx.moveTo(245, 265);
  ctx.lineTo(512, 238);
  ctx.lineTo(512, 490);
  ctx.lineTo(225, 512);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "rgba(255,255,255,.7)";
  ctx.lineWidth = 3;
  ctx.setLineDash([18, 14]);
  ctx.beginPath();
  ctx.moveTo(330, 278);
  ctx.lineTo(330, 512);
  ctx.stroke();
  ctx.setLineDash([]);

  // Grass texture
  ctx.strokeStyle = "rgba(48,91,48,.35)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 120; i++) {
    const x = (i * 47) % 250;
    const y = 270 + ((i * 73) % 230);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + ((i % 3) - 1) * 3, y - 5 - (i % 5));
    ctx.stroke();
  }

  function shadow(x, y, rx, ry) {
    ctx.fillStyle = "rgba(35,45,30,.25)";
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function bear(x, y, s, pose) {
    shadow(x, y + 31 * s, 25 * s, 7 * s);

    // legs
    ctx.fillStyle = "#75482e";
    ctx.beginPath();
    ctx.ellipse(x - 10 * s, y + 20 * s, 8 * s, 13 * s, -.15, 0, Math.PI * 2);
    ctx.ellipse(x + 11 * s, y + 20 * s, 8 * s, 13 * s, .15, 0, Math.PI * 2);
    ctx.fill();

    // body
    const body = ctx.createRadialGradient(x - 7*s, y - 8*s, 3*s, x, y, 28*s);
    body.addColorStop(0, "#b87948");
    body.addColorStop(1, "#6e4028");
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.ellipse(x, y + 2 * s, 22 * s, 27 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    // arms
    ctx.strokeStyle = "#704129";
    ctx.lineWidth = 9 * s;
    ctx.lineCap = "round";
    ctx.beginPath();
    if (pose === 1) {
      ctx.moveTo(x - 17*s, y - 2*s);
      ctx.lineTo(x - 29*s, y - 18*s);
      ctx.moveTo(x + 17*s, y - 2*s);
      ctx.lineTo(x + 27*s, y + 10*s);
    } else if (pose === 2) {
      ctx.moveTo(x - 17*s, y - 2*s);
      ctx.lineTo(x - 27*s, y + 12*s);
      ctx.moveTo(x + 17*s, y - 2*s);
      ctx.lineTo(x + 28*s, y - 16*s);
    } else {
      ctx.moveTo(x - 17*s, y);
      ctx.lineTo(x - 27*s, y + 14*s);
      ctx.moveTo(x + 17*s, y);
      ctx.lineTo(x + 27*s, y + 14*s);
    }
    ctx.stroke();

    // ears
    ctx.fillStyle = "#704129";
    ctx.beginPath();
    ctx.arc(x - 13*s, y - 28*s, 9*s, 0, Math.PI * 2);
    ctx.arc(x + 13*s, y - 28*s, 9*s, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#c18a61";
    ctx.beginPath();
    ctx.arc(x - 13*s, y - 28*s, 4*s, 0, Math.PI * 2);
    ctx.arc(x + 13*s, y - 28*s, 4*s, 0, Math.PI * 2);
    ctx.fill();

    // head
    const head = ctx.createRadialGradient(x - 6*s, y - 34*s, 2*s, x, y - 25*s, 22*s);
    head.addColorStop(0, "#c18a58");
    head.addColorStop(1, "#75452c");
    ctx.fillStyle = head;
    ctx.beginPath();
    ctx.ellipse(x, y - 25*s, 20*s, 19*s, 0, 0, Math.PI * 2);
    ctx.fill();

    // muzzle
    ctx.fillStyle = "#d4a477";
    ctx.beginPath();
    ctx.ellipse(x, y - 19*s, 10*s, 8*s, 0, 0, Math.PI * 2);
    ctx.fill();

    // eyes
    ctx.fillStyle = "#241914";
    ctx.beginPath();
    ctx.arc(x - 7*s, y - 29*s, 2.2*s, 0, Math.PI * 2);
    ctx.arc(x + 7*s, y - 29*s, 2.2*s, 0, Math.PI * 2);
    ctx.fill();

    // nose and smile
    ctx.fillStyle = "#2e1c16";
    ctx.beginPath();
    ctx.ellipse(x, y - 21*s, 3.5*s, 2.5*s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#3b241a";
    ctx.lineWidth = 1.2*s;
    ctx.beginPath();
    ctx.moveTo(x, y - 18*s);
    ctx.quadraticCurveTo(x - 3*s, y - 14*s, x - 6*s, y - 16*s);
    ctx.moveTo(x, y - 18*s);
    ctx.quadraticCurveTo(x + 3*s, y - 14*s, x + 6*s, y - 16*s);
    ctx.stroke();
  }

  // Seven bears, all on the left
  const bears = [
    [42, 292, .72, 0], [96, 282, .78, 1], [151, 294, .70, 2],
    [198, 278, .76, 0], [62, 365, .88, 2], [132, 375, .92, 1], [202, 360, .86, 0]
  ];
  bears.forEach(b => bear(...b));

  function car(x, y, s) {
    shadow(x + 4*s, y + 22*s, 39*s, 8*s);

    // wheels behind body
    ctx.fillStyle = "#25282a";
    ctx.beginPath();
    ctx.arc(x - 22*s, y + 14*s, 10*s, 0, Math.PI * 2);
    ctx.arc(x + 24*s, y + 14*s, 10*s, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#c8cdd0";
    ctx.beginPath();
    ctx.arc(x - 22*s, y + 14*s, 4*s, 0, Math.PI * 2);
    ctx.arc(x + 24*s, y + 14*s, 4*s, 0, Math.PI * 2);
    ctx.fill();

    // car body
    const pink = ctx.createLinearGradient(x, y - 18*s, x, y + 20*s);
    pink.addColorStop(0, "#ffb1c8");
    pink.addColorStop(.45, "#ee6f9b");
    pink.addColorStop(1, "#b93d68");
    ctx.fillStyle = pink;
    ctx.beginPath();
    ctx.moveTo(x - 39*s, y + 8*s);
    ctx.lineTo(x - 33*s, y - 5*s);
    ctx.lineTo(x - 17*s, y - 8*s);
    ctx.lineTo(x - 7*s, y - 22*s);
    ctx.lineTo(x + 18*s, y - 22*s);
    ctx.lineTo(x + 31*s, y - 7*s);
    ctx.lineTo(x + 40*s, y - 3*s);
    ctx.lineTo(x + 38*s, y + 12*s);
    ctx.quadraticCurveTo(x + 35*s, y + 18*s, x + 27*s, y + 18*s);
    ctx.lineTo(x - 29*s, y + 18*s);
    ctx.quadraticCurveTo(x - 39*s, y + 17*s, x - 39*s, y + 8*s);
    ctx.closePath();
    ctx.fill();

    // windows
    ctx.fillStyle = "#a8d4dd";
    ctx.beginPath();
    ctx.moveTo(x - 13*s, y - 7*s);
    ctx.lineTo(x - 5*s, y - 18*s);
    ctx.lineTo(x + 4*s, y - 18*s);
    ctx.lineTo(x + 4*s, y - 7*s);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x + 7*s, y - 18*s);
    ctx.lineTo(x + 17*s, y - 17*s);
    ctx.lineTo(x + 27*s, y - 7*s);
    ctx.lineTo(x + 7*s, y - 7*s);
    ctx.closePath();
    ctx.fill();

    // highlights and details
    ctx.strokeStyle = "rgba(255,255,255,.7)";
    ctx.lineWidth = 2*s;
    ctx.beginPath();
    ctx.moveTo(x - 30*s, y - 2*s);
    ctx.lineTo(x + 28*s, y - 2*s);
    ctx.stroke();
    ctx.fillStyle = "#fff3a6";
    ctx.beginPath();
    ctx.ellipse(x + 36*s, y + 3*s, 3*s, 4*s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#8e2850";
    ctx.fillRect(x - 1*s, y - 1*s, 9*s, 2*s);
  }

  // Four pink cars, all to the right of the bears
  car(337, 300, .62);
  car(438, 286, .66);
  car(326, 405, .82);
  car(442, 397, .88);

  // Foreground flowers
  for (let i = 0; i < 18; i++) {
    const x = 8 + ((i * 37) % 235);
    const y = 445 + ((i * 29) % 60);
    ctx.fillStyle = i % 3 === 0 ? "#f5d8e2" : "#e8c85c";
    ctx.beginPath();
    ctx.arc(x, y, 2.5, 0, Math.PI * 2);
    ctx.arc(x + 3, y + 1, 2.5, 0, Math.PI * 2);
    ctx.arc(x + 1, y + 3, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
}