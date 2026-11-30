async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#d8f0fb;";
  
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;

  function rr(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function ellipse(x, y, rx, ry, fill) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) ctx.fill();
  }

  function shadow(x, y, rx, ry, alpha = 0.18) {
    ctx.save();
    ctx.fillStyle = `rgba(55,62,72,${alpha})`;
    ctx.filter = "blur(5px)";
    ellipse(x, y, rx, ry, true);
    ctx.restore();
  }

  // sky
  const sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, "#8ed7f2");
  sky.addColorStop(0.7, "#d9f4fb");
  sky.addColorStop(1, "#eef9f6");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 330);

  // clouds
  ctx.fillStyle = "rgba(255,255,255,.78)";
  [[62,65,28],[92,58,20],[410,68,31],[441,60,21],[267,42,17]].forEach(([x,y,r]) => {
    ellipse(x,y,r,r*.55,true);
    ellipse(x+r*.65,y+4,r*.65,r*.42,true);
    ellipse(x-r*.65,y+6,r*.55,r*.35,true);
  });

  // distant hills
  ctx.fillStyle = "#a4d6a1";
  ctx.beginPath();
  ctx.moveTo(0, 262);
  ctx.quadraticCurveTo(70, 211, 142, 255);
  ctx.quadraticCurveTo(220, 183, 306, 249);
  ctx.quadraticCurveTo(390, 198, 512, 247);
  ctx.lineTo(512, 342);
  ctx.lineTo(0, 342);
  ctx.closePath();
  ctx.fill();

  // ground
  const ground = ctx.createLinearGradient(0, 290, 0, 512);
  ground.addColorStop(0, "#94cf70");
  ground.addColorStop(1, "#5ca94e");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 292, W, 220);

  // little flowers
  for (let i = 0; i < 28; i++) {
    const x = (i * 47 + 17) % 505;
    const y = 309 + ((i * 31) % 185);
    ctx.strokeStyle = "rgba(46,119,53,.55)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y + 4);
    ctx.lineTo(x + 1, y + 10);
    ctx.stroke();
    ctx.fillStyle = i % 3 === 0 ? "#ffd86d" : i % 3 === 1 ? "#fff8ef" : "#f69ab7";
    ellipse(x, y, 2.2, 2.2, true);
  }

  function bear(x, y, s, pose) {
    const fur = ctx.createRadialGradient(x - 4*s, y - 12*s, 2, x, y, 30*s);
    fur.addColorStop(0, "#c9925d");
    fur.addColorStop(1, "#8b5635");
    const light = "#e4b379";
    const dark = "#673b28";

    shadow(x, y + 27*s, 18*s, 4*s, .17);

    // legs
    ctx.fillStyle = dark;
    rr(x - 13*s, y + 11*s, 10*s, 19*s, 4*s); ctx.fill();
    rr(x + 3*s, y + 11*s, 10*s, 19*s, 4*s); ctx.fill();

    // arms behind
    ctx.fillStyle = "#9a633e";
    ctx.strokeStyle = "#704329";
    ctx.lineWidth = 1.3*s;
    if (pose === 1) {
      ctx.beginPath();
      ctx.ellipse(x - 18*s, y + 4*s, 5*s, 14*s, -.45, 0, Math.PI*2);
      ctx.fill(); ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.ellipse(x - 17*s, y + 5*s, 5*s, 13*s, .25, 0, Math.PI*2);
      ctx.fill(); ctx.stroke();
    }
    ctx.beginPath();
    ctx.ellipse(x + 18*s, y + 4*s, 5*s, 14*s, pose === 2 ? -.7 : .45, 0, Math.PI*2);
    ctx.fill(); ctx.stroke();

    // body
    ctx.fillStyle = fur;
    ctx.strokeStyle = "#704329";
    ctx.lineWidth = 1.4*s;
    ellipse(x, y + 4*s, 17*s, 20*s, true); ctx.stroke();

    // belly
    ctx.fillStyle = "#dfb17a";
    ellipse(x, y + 8*s, 9*s, 11*s, true);

    // ears
    ctx.fillStyle = "#8d5838";
    ellipse(x - 12*s, y - 16*s, 7*s, 7*s, true); ctx.stroke();
    ellipse(x + 12*s, y - 16*s, 7*s, 7*s, true); ctx.stroke();
    ctx.fillStyle = "#e4a583";
    ellipse(x - 12*s, y - 16*s, 3.5*s, 3.5*s, true);
    ellipse(x + 12*s, y - 16*s, 3.5*s, 3.5*s, true);

    // head
    ctx.fillStyle = fur;
    ellipse(x, y - 8*s, 17*s, 16*s, true);
    ctx.strokeStyle = "#704329";
    ctx.stroke();

    // muzzle
    ctx.fillStyle = light;
    ellipse(x, y - 3*s, 8*s, 6*s, true);
    ctx.fillStyle = "#3b2924";
    ellipse(x, y - 6*s, 2.5*s, 1.8*s, true);

    // eyes
    ctx.fillStyle = "#2c211e";
    ellipse(x - 5.5*s, y - 10*s, 1.65*s, 2*s, true);
    ellipse(x + 5.5*s, y - 10*s, 1.65*s, 2*s, true);

    // smile
    ctx.strokeStyle = "#603724";
    ctx.lineWidth = 1*s;
    ctx.beginPath();
    ctx.arc(x, y - 3*s, 3.8*s, .18, Math.PI - .18);
    ctx.stroke();

    // feet
    ctx.fillStyle = "#6a3e2a";
    ellipse(x - 8*s, y + 28*s, 7*s, 3.5*s, true);
    ellipse(x + 8*s, y + 28*s, 7*s, 3.5*s, true);
  }

  // Seven bears on left
  const bears = [
    [50, 186, .78, 0], [111, 178, .82, 1], [170, 190, .75, 2],
    [72, 266, .86, 1], [139, 264, .82, 0],
    [55, 354, .92, 2], [129, 354, .92, 1]
  ];
  bears.forEach(b => bear(...b));

  function car(x, y, s, color) {
    shadow(x + 25*s, y + 23*s, 31*s, 5*s, .18);

    // car body lower
    const body = ctx.createLinearGradient(x, y - 4*s, x, y + 20*s);
    body.addColorStop(0, "#ffb2ce");
    body.addColorStop(.55, color);
    body.addColorStop(1, "#c7467c");
    ctx.fillStyle = body;
    ctx.strokeStyle = "#9f315f";
    ctx.lineWidth = 1.4*s;
    rr(x - 30*s, y, 60*s, 19*s, 6*s);
    ctx.fill(); ctx.stroke();

    // roof
    ctx.beginPath();
    ctx.moveTo(x - 17*s, y);
    ctx.lineTo(x - 8*s, y - 15*s);
    ctx.quadraticCurveTo(x, y - 20*s, x + 10*s, y - 15*s);
    ctx.lineTo(x + 19*s, y);
    ctx.closePath();
    ctx.fillStyle = "#ef80aa";
    ctx.fill(); ctx.stroke();

    // windows
    ctx.fillStyle = "#bcebf5";
    ctx.strokeStyle = "#9b456c";
    ctx.lineWidth = 1*s;
    ctx.beginPath();
    ctx.moveTo(x - 13*s, y - 1*s);
    ctx.lineTo(x - 6*s, y - 12*s);
    ctx.lineTo(x - 1*s, y - 13*s);
    ctx.lineTo(x - 1*s, y - 1*s);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + 2*s, y - 13*s);
    ctx.lineTo(x + 8*s, y - 12*s);
    ctx.lineTo(x + 15*s, y - 1*s);
    ctx.lineTo(x + 2*s, y - 1*s);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // highlights
    ctx.fillStyle = "rgba(255,255,255,.58)";
    rr(x - 25*s, y + 4*s, 18*s, 3*s, 1.5*s); ctx.fill();
    ctx.fillStyle = "#fff4a8";
    ellipse(x + 28*s, y + 7*s, 3*s, 2.3*s, true);

    // wheels
    for (const wx of [x - 17*s, x + 17*s]) {
      ctx.fillStyle = "#30333b";
      ellipse(wx, y + 19*s, 7*s, 7*s, true);
      ctx.fillStyle = "#aeb5c1";
      ellipse(wx, y + 19*s, 3.1*s, 3.1*s, true);
      ctx.fillStyle = "#5c636e";
      ellipse(wx, y + 19*s, 1.2*s, 1.2*s, true);
    }
  }

  // Four pink cars to the right
  car(338, 171, .88, "#e975a2");
  car(430, 171, .88, "#ec76a4");
  car(338, 286, .88, "#dc5b91");
  car(430, 286, .88, "#ec76a4");

  // foreground subtle grass strokes
  ctx.strokeStyle = "rgba(41,122,51,.35)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 40; i++) {
    const x = (i * 71 + 9) % 512;
    const y = 460 + ((i * 17) % 44);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 2, y - 7, x + 5, y - 10);
    ctx.stroke();
  }
}