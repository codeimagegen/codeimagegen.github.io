async function render(stage) {
  const W = 512, H = 512, dpr = Math.min(devicePixelRatio || 1, 2);
  const canvas = document.createElement("canvas");
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const rnd = (a, b) => a + Math.random() * (b - a);
  const path = (pts, close = true) => {
    ctx.beginPath();
    pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    if (close) ctx.closePath();
  };
  const ellipse = (x, y, rx, ry, fill) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) ctx.fill();
  };

  // sky
  const sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, "#6396b5");
  sky.addColorStop(.44, "#d3ad80");
  sky.addColorStop(.72, "#e9ba79");
  sky.addColorStop(1, "#b67443");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // hazy clouds
  for (let i = 0; i < 35; i++) {
    ctx.fillStyle = `rgba(255,235,198,${rnd(.015,.055)})`;
    ellipse(rnd(-30, 530), rnd(35, 180), rnd(30, 100), rnd(4, 14), true);
  }

  // distant acacias
  const acacia = (x, y, s) => {
    ctx.strokeStyle = "#39372c";
    ctx.lineWidth = 2 * s;
    ctx.beginPath();
    ctx.moveTo(x, y + 34 * s);
    ctx.lineTo(x + 4 * s, y + 4 * s);
    ctx.moveTo(x + 3 * s, y + 17 * s);
    ctx.lineTo(x - 14 * s, y + 4 * s);
    ctx.moveTo(x + 4 * s, y + 11 * s);
    ctx.lineTo(x + 22 * s, y - 3 * s);
    ctx.stroke();
    ctx.fillStyle = "#354334";
    for (let i = 0; i < 10; i++) {
      ellipse(x + rnd(-22, 25) * s, y + rnd(-11, 5) * s, rnd(8, 19) * s, rnd(3, 8) * s, true);
    }
  };
  acacia(67, 265, .55);
  acacia(452, 257, .7);
  acacia(405, 285, .35);
  acacia(143, 284, .25);

  // ground
  const ground = ctx.createLinearGradient(0, 300, 0, 512);
  ground.addColorStop(0, "#9d6338");
  ground.addColorStop(.38, "#80502e");
  ground.addColorStop(1, "#3f2c20");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 300, W, 212);

  // ground texture
  for (let i = 0; i < 850; i++) {
    const y = rnd(302, 512);
    const alpha = .025 + (y - 300) / 900;
    ctx.strokeStyle = `rgba(${rnd(70,150)},${rnd(42,85)},${rnd(23,47)},${alpha})`;
    ctx.lineWidth = rnd(.25, 1.3);
    ctx.beginPath();
    const x = rnd(0, 512);
    ctx.moveTo(x, y);
    ctx.lineTo(x + rnd(-12, 12), y + rnd(-1, 2));
    ctx.stroke();
  }

  // dry grasses
  for (let i = 0; i < 125; i++) {
    const x = rnd(0, 512), y = rnd(350, 510), h = rnd(5, 30) * ((y - 320) / 190 + .3);
    ctx.strokeStyle = `rgba(185,124,49,${rnd(.18,.58)})`;
    ctx.lineWidth = rnd(.4, 1.4);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + rnd(-5, 5), y - h * .55, x + rnd(-9, 9), y - h);
    ctx.stroke();
  }

  // cast shadows
  ctx.fillStyle = "rgba(29,19,14,.34)";
  ellipse(144, 460, 107, 15, true);
  ellipse(367, 456, 96, 13, true);
  ellipse(265, 465, 75, 10, true);

  function mane(x, y, s) {
    const g = ctx.createRadialGradient(x, y, 5 * s, x, y, 49 * s);
    g.addColorStop(0, "#bd7431");
    g.addColorStop(.48, "#774019");
    g.addColorStop(1, "#352216");
    ctx.fillStyle = g;
    for (let i = 0; i < 80; i++) {
      const a = i / 80 * Math.PI * 2;
      const r = rnd(27, 47) * s;
      ctx.beginPath();
      ctx.arc(x + Math.cos(a) * r, y + Math.sin(a) * r * .86, rnd(5, 13) * s, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function lion(x, y, s, flip) {
    const f = flip || 1;
    // tail
    ctx.strokeStyle = "#b56c2c";
    ctx.lineWidth = 6 * s;
    ctx.beginPath();
    ctx.moveTo(x + 54 * s * f, y + 54 * s);
    ctx.quadraticCurveTo(x + 82 * s * f, y + 75 * s, x + 79 * s * f, y + 104 * s);
    ctx.stroke();
    ctx.fillStyle = "#492916";
    ellipse(x + 80 * s * f, y + 106 * s, 6 * s, 10 * s, true);

    // legs
    const leg = (lx, ly, h, w) => {
      const g = ctx.createLinearGradient(lx, ly, lx + w, ly + h);
      g.addColorStop(0, "#c8863d");
      g.addColorStop(1, "#70401d");
      ctx.fillStyle = g;
      path([[lx,ly],[lx+w,ly],[lx+w*.82,ly+h*.76],[lx+w*1.08,ly+h],[lx-w*.13,ly+h],[lx-w*.1,ly+h*.65]]);
      ctx.fill();
      ctx.strokeStyle = "rgba(55,28,14,.55)";
      ctx.lineWidth = 1.2 * s;
      ctx.stroke();
    };
    leg(x - 39*s*f, y + 42*s, 69*s, 16*s);
    leg(x - 8*s*f, y + 47*s, 70*s, 17*s);
    leg(x + 28*s*f, y + 43*s, 68*s, 16*s);
    leg(x + 48*s*f, y + 39*s, 70*s, 16*s);

    // torso
    const body = ctx.createLinearGradient(x, y, x, y + 85*s);
    body.addColorStop(0, "#dc9b49");
    body.addColorStop(.65, "#b86b2b");
    body.addColorStop(1, "#75401d");
    ctx.fillStyle = body;
    ellipse(x, y + 46*s, 63*s, 43*s, true);
    ctx.strokeStyle = "rgba(78,39,17,.65)";
    ctx.lineWidth = 2*s;
    ctx.stroke();

    // neck and mane
    ctx.fillStyle = "#bd762f";
    ellipse(x + 34*s*f, y + 25*s, 31*s, 37*s, true);
    mane(x + 42*s*f, y + 10*s, s);

    // head
    ctx.fillStyle = "#d89442";
    ellipse(x + 57*s*f, y + 15*s, 27*s, 25*s, true);
    ctx.strokeStyle = "#573018";
    ctx.lineWidth = 1.5*s;
    ctx.stroke();

    // ears
    ctx.fillStyle = "#a85f29";
    ellipse(x + 42*s*f, y - 6*s, 10*s, 10*s, true);
    ellipse(x + 70*s*f, y - 7*s, 9*s, 10*s, true);
    ctx.fillStyle = "#e2a36a";
    ellipse(x + 42*s*f, y - 6*s, 5*s, 5*s, true);
    ellipse(x + 70*s*f, y - 7*s, 4.5*s, 5*s, true);

    // muzzle
    ctx.fillStyle = "#e8b778";
    ellipse(x + 69*s*f, y + 24*s, 13*s, 10*s, true);
    ctx.fillStyle = "#2a1b14";
    ellipse(x + 76*s*f, y + 21*s, 3.4*s, 2.5*s, true);
    ctx.fillStyle = "#211711";
    ellipse(x + 62*s*f, y + 11*s, 2.8*s, 3.3*s, true);
    ctx.strokeStyle = "#4a2515";
    ctx.lineWidth = 1.2*s;
    ctx.beginPath();
    ctx.moveTo(x + 75*s*f, y + 24*s);
    ctx.quadraticCurveTo(x + 69*s*f, y + 31*s, x + 61*s*f, y + 27*s);
    ctx.stroke();

    // whiskers
    ctx.strokeStyle = "rgba(241,214,165,.72)";
    ctx.lineWidth = .65*s;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(x + 69*s*f, y + (25 + i*2)*s);
      ctx.lineTo(x + (84 + i*3)*s*f, y + (23 + i*4)*s);
      ctx.stroke();
    }
  }

  lion(128, 354, 1.04, 1);
  lion(387, 364, .87, -1);

  // glass giraffe shadow/refraction
  ctx.fillStyle = "rgba(27,18,16,.22)";
  ellipse(263, 465, 57, 8, true);

  // giraffe glass legs behind
  const glass = ctx.createLinearGradient(218, 270, 310, 470);
  glass.addColorStop(0, "rgba(224,253,255,.72)");
  glass.addColorStop(.22, "rgba(76,178,197,.29)");
  glass.addColorStop(.55, "rgba(18,76,103,.28)");
  glass.addColorStop(.82, "rgba(161,237,241,.55)");
  glass.addColorStop(1, "rgba(25,86,111,.22)");

  ctx.fillStyle = glass;
  path([[239,391],[253,394],[250,460],[240,464],[235,460]]);
  ctx.fill();
  path([[273,391],[287,389],[295,458],[286,463],[278,460]]);
  ctx.fill();
  path([[253,398],[264,400],[262,461],[253,463],[248,458]]);
  ctx.fill();
  path([[293,390],[304,387],[313,455],[304,460],[297,457]]);
  ctx.fill();

  // long neck
  ctx.fillStyle = glass;
  path([[257,337],[276,333],[288,258],[302,182],[321,177],[315,262],[298,348],[278,374]]);
  ctx.fill();
  ctx.strokeStyle = "rgba(220,255,255,.84)";
  ctx.lineWidth = 2.3;
  ctx.stroke();

  // neck inner refraction
  ctx.strokeStyle = "rgba(12,64,90,.42)";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(282,342);
  ctx.lineTo(303,188);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,.78)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(270,331);
  ctx.lineTo(285,257);
  ctx.lineTo(298,191);
  ctx.stroke();

  // body
  ctx.fillStyle = glass;
  ellipse(265, 373, 55, 38, true);
  ctx.strokeStyle = "rgba(222,255,255,.88)";
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.fillStyle = "rgba(28,101,128,.19)";
  ellipse(265, 379, 43, 27, true);

  // glass giraffe head
  ctx.fillStyle = glass;
  path([[294,181],[300,164],[317,151],[340,156],[351,174],[342,190],[316,194]]);
  ctx.fill();
  ctx.strokeStyle = "rgba(229,255,255,.92)";
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // ears
  ctx.fillStyle = "rgba(133,219,229,.64)";
  path([[304,163],[292,153],[297,169]]);
  ctx.fill();
  ctx.stroke();
  path([[338,158],[348,147],[346,166]]);
  ctx.fill();
  ctx.stroke();

  // ossicones
  ctx.strokeStyle = "rgba(166,239,243,.9)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(308,158); ctx.lineTo(306,143);
  ctx.moveTo(328,153); ctx.lineTo(330,139);
  ctx.stroke();
  ctx.fillStyle = "rgba(220,255,255,.8)";
  ellipse(306,142,4,4,true);
  ellipse(330,138,4,4,true);

  // face
  ctx.fillStyle = "rgba(11,54,72,.75)";
  ellipse(326, 169, 3, 3.4, true);
  ctx.fillStyle = "rgba(235,255,255,.92)";
  ellipse(327, 168, 1, 1, true);
  ctx.fillStyle = "rgba(37,91,104,.72)";
  ellipse(345, 179, 4, 2.5, true);

  // transparent giraffe spots
  const spots = [
    [252,364,9,7],[279,357,8,6],[286,386,10,7],[246,390,7,6],
    [278,318,7,11],[285,292,7,10],[292,267,7,11],[299,239,7,10],
    [302,213,7,9],[309,180,6,6],[326,184,7,5],[315,158,5,4],
    [244,421,6,11],[288,420,6,12]
  ];
  ctx.fillStyle = "rgba(20,76,104,.38)";
  spots.forEach(([x,y,rx,ry]) => ellipse(x,y,rx,ry,true));

  // highlights
  ctx.strokeStyle = "rgba(255,255,255,.85)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(224,358);
  ctx.quadraticCurveTo(245,333,258,344);
  ctx.moveTo(240,396); ctx.lineTo(238,448);
  ctx.moveTo(296,267); ctx.lineTo(302,202);
  ctx.stroke();

  // foreground grass
  for (let i = 0; i < 75; i++) {
    const x = rnd(0,512), y = rnd(458,512);
    ctx.strokeStyle = `rgba(51,43,25,${rnd(.3,.75)})`;
    ctx.lineWidth = rnd(.5,1.4);
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.quadraticCurveTo(x+rnd(-5,5),y-rnd(8,24),x+rnd(-12,12),y-rnd(15,42));
    ctx.stroke();
  }

  // subtle vignette
  const vignette = ctx.createRadialGradient(256, 250, 170, 256, 256, 390);
  vignette.addColorStop(.52, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(20,10,6,.4)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}