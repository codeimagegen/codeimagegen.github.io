async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#d9e0d0;";
  
  const c = document.createElement("canvas");
  c.width = c.height = 1024;
  c.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(c);
  const x = c.getContext("2d");
  x.scale(2, 2);

  const W = 512, H = 512;
  const rand = (() => {
    let s = 93271;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  })();

  function path(points, fill, stroke, lw = 1) {
    x.beginPath();
    points.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]));
    x.closePath();
    if (fill) { x.fillStyle = fill; x.fill(); }
    if (stroke) { x.strokeStyle = stroke; x.lineWidth = lw; x.stroke(); }
  }
  function ellipse(cx, cy, rx, ry, fill, rot = 0) {
    x.save(); x.translate(cx, cy); x.rotate(rot);
    x.beginPath(); x.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    x.fillStyle = fill; x.fill(); x.restore();
  }
  function line(a, b, color, w) {
    x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]);
    x.strokeStyle = color; x.lineWidth = w; x.lineCap = "round"; x.stroke();
  }

  // soft painterly sky
  let sky = x.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, "#bfd1d2");
  sky.addColorStop(.42, "#d9dfca");
  sky.addColorStop(1, "#849177");
  x.fillStyle = sky; x.fillRect(0, 0, W, H);

  // distant woodland
  for (let i = 0; i < 45; i++) {
    const px = rand() * 530 - 10, py = 85 + rand() * 185;
    const r = 18 + rand() * 38;
    ellipse(px, py, r, r * (0.7 + rand() * .5),
      `rgba(${55 + rand()*35|0},${78 + rand()*40|0},${57 + rand()*24|0},${.18 + rand()*.22})`,
      rand() * .8);
  }

  // tree trunks behind
  const trunks = [
    [42, 0, 57, 385], [117, 0, 128, 306], [185, 0, 177, 270],
    [425, 0, 415, 332], [475, 0, 468, 400], [347, 0, 356, 280]
  ];
  trunks.forEach(([lx, ty, bx, by], i) => {
    x.beginPath();
    x.moveTo(lx - 13, ty); x.lineTo(lx + 15, ty);
    x.lineTo(bx + 19, by); x.lineTo(bx - 20, by);
    x.closePath();
    let g = x.createLinearGradient(lx, 0, bx, 0);
    g.addColorStop(0, "#27372c"); g.addColorStop(.45, "#56634b"); g.addColorStop(1, "#1f2c24");
    x.fillStyle = g; x.fill();
    for (let j = 0; j < 8; j++) {
      line([lx + (rand()-.5)*12, ty + rand()*by], [bx + (rand()-.5)*15, ty + rand()*by],
        "rgba(145,151,112,.24)", .8 + rand()*1.5);
    }
    // branches
    line([lx, 75 + i*9], [lx - 55 - rand()*30, 35 + rand()*90], "#314434", 5);
    line([lx + 3, 116 + i*4], [lx + 62 + rand()*26, 64 + rand()*70], "#314434", 4);
  });

  // dense canopy
  for (let i = 0; i < 150; i++) {
    const side = rand() < .52 ? rand() * 190 - 25 : 330 + rand() * 210;
    const py = rand() * 205;
    const r = 9 + rand() * 27;
    const cols = ["#314b37","#3e5a3d","#506846","#6e7b50","#263d31"];
    ellipse(side, py, r, r * (.58 + rand()*.35),
      cols[rand()*cols.length|0], rand() * Math.PI);
  }

  // sunlit gaps
  for (let i = 0; i < 32; i++) {
    const px = 135 + rand()*245, py = 35 + rand()*215;
    ellipse(px, py, 5 + rand()*14, 3 + rand()*8, "rgba(232,234,195,.18)", rand()*3);
  }

  // ground
  let ground = x.createLinearGradient(0, 290, 0, 512);
  ground.addColorStop(0, "#788064"); ground.addColorStop(1, "#404d3b");
  x.fillStyle = ground; x.fillRect(0, 286, W, 226);
  for (let i = 0; i < 280; i++) {
    const px = rand()*W, py = 290 + rand()*222;
    line([px, py], [px + (rand()-.5)*16, py + 2 + rand()*9],
      `rgba(${90+rand()*45|0},${105+rand()*45|0},${65+rand()*30|0},${.25+rand()*.45})`,
      .5 + rand()*1.3);
  }

  // dinosaur shadow
  ellipse(349, 397, 116, 22, "rgba(20,32,25,.34)", -.04);

  // dinosaur tail behind
  x.beginPath();
  x.moveTo(321, 345);
  x.bezierCurveTo(274, 356, 245, 381, 207, 401);
  x.bezierCurveTo(257, 403, 300, 390, 344, 372);
  x.closePath();
  x.fillStyle = "#234936"; x.fill();
  x.strokeStyle = "#173226"; x.lineWidth = 2; x.stroke();

  // dinosaur legs
  path([[315,340],[342,342],[338,399],[321,421],[304,419],[310,393]], "#244a36", "#163025", 2);
  path([[371,332],[398,330],[407,393],[390,420],[371,416],[377,389]], "#294f39", "#163025", 2);
  ellipse(314, 419, 18, 7, "#1a3529", -.12);
  ellipse(393, 417, 20, 7, "#1a3529", .1);

  // dinosaur body
  x.beginPath();
  x.moveTo(280, 300);
  x.bezierCurveTo(298, 266, 351, 257, 393, 278);
  x.bezierCurveTo(426, 294, 425, 340, 398, 359);
  x.bezierCurveTo(363, 382, 305, 369, 279, 339);
  x.bezierCurveTo(270, 327, 272, 311, 280, 300);
  x.closePath();
  let din = x.createRadialGradient(345, 292, 10, 344, 323, 88);
  din.addColorStop(0, "#527a4c"); din.addColorStop(.55, "#2e603e"); din.addColorStop(1, "#193b2d");
  x.fillStyle = din; x.fill(); x.strokeStyle="#163426"; x.lineWidth=2.2; x.stroke();

  // dinosaur neck rising
  x.beginPath();
  x.moveTo(345, 296);
  x.bezierCurveTo(357, 255, 356, 204, 370, 161);
  x.bezierCurveTo(379, 132, 398, 119, 418, 128);
  x.bezierCurveTo(432, 135, 430, 154, 418, 165);
  x.bezierCurveTo(398, 180, 393, 209, 392, 244);
  x.bezierCurveTo(391, 274, 397, 303, 382, 326);
  x.closePath();
  let neck = x.createLinearGradient(350, 130, 410, 310);
  neck.addColorStop(0, "#5d8450"); neck.addColorStop(.45, "#356640"); neck.addColorStop(1, "#1e452f");
  x.fillStyle=neck; x.fill(); x.strokeStyle="#173425"; x.lineWidth=2; x.stroke();

  // dinosaur head and snout
  x.beginPath();
  x.moveTo(386, 140);
  x.bezierCurveTo(388, 108, 406, 92, 435, 96);
  x.bezierCurveTo(459, 99, 474, 113, 480, 127);
  x.lineTo(506, 140);
  x.bezierCurveTo(511, 145, 506, 153, 494, 154);
  x.lineTo(455, 153);
  x.bezierCurveTo(446, 174, 421, 180, 399, 166);
  x.closePath();
  x.fillStyle="#315f3c"; x.fill(); x.strokeStyle="#173426"; x.lineWidth=2; x.stroke();
  // jaw
  x.beginPath();
  x.moveTo(420, 154); x.bezierCurveTo(443, 163, 469, 160, 495, 153);
  x.bezierCurveTo(481, 174, 444, 181, 414, 164); x.closePath();
  x.fillStyle="#214931"; x.fill();
  // eye
  ellipse(437, 119, 7, 6, "#111a14");
  ellipse(439, 117, 2.2, 2.2, "#d7d59a");
  // nostril
  ellipse(479, 132, 3, 2.2, "#12271c");

  // dinosaur skin scales
  x.save();
  x.beginPath(); x.rect(265, 90, 250, 310); x.clip();
  for (let i=0;i<210;i++) {
    const px=276+rand()*222, py=102+rand()*267;
    if (px < 310 && py > 300) continue;
    const rr=1+rand()*2.6;
    x.beginPath();
    x.arc(px,py,rr,0,Math.PI*2);
    x.strokeStyle = rand()>.45 ? "rgba(126,157,91,.38)" : "rgba(12,44,29,.55)";
    x.lineWidth=.7; x.stroke();
  }
  x.restore();
  // back spines
  for (let i=0;i<14;i++) {
    const px=371+i*3.2, py=154+i*9;
    path([[px-5,py+8],[px,py-7],[px+6,py+7]], "#173a2a", "#102b20", .7);
  }

  // foreground ferns
  for (let i=0;i<34;i++) {
    const px=rand()*512, py=410+rand()*100;
    line([px,py],[px+(rand()-.5)*18,py-25-rand()*30],"rgba(74,111,62,.65)",1);
  }

  // bird shadow
  ellipse(220, 464, 92, 16, "rgba(20,30,22,.36)", -.08);

  // bird body
  x.beginPath();
  x.moveTo(142, 390);
  x.bezierCurveTo(148, 350, 183, 331, 220, 342);
  x.bezierCurveTo(259, 353, 278, 391, 267, 432);
  x.bezierCurveTo(258, 464, 218, 478, 176, 460);
  x.bezierCurveTo(148, 448, 134, 423, 142, 390);
  x.closePath();
  let bird = x.createRadialGradient(196, 369, 12, 207, 405, 92);
  bird.addColorStop(0, "#ffffff"); bird.addColorStop(.55, "#f1f3ed"); bird.addColorStop(1, "#c5d0c8");
  x.fillStyle=bird; x.fill(); x.strokeStyle="#aebdb5"; x.lineWidth=1.2; x.stroke();

  // long elegant neck
  x.beginPath();
  x.moveTo(179, 375);
  x.bezierCurveTo(181, 334, 183, 286, 171, 252);
  x.bezierCurveTo(162, 226, 165, 190, 184, 169);
  x.bezierCurveTo(197, 155, 216, 157, 221, 173);
  x.bezierCurveTo(226, 188, 213, 202, 203, 215);
  x.bezierCurveTo(193, 230, 194, 253, 201, 280);
  x.bezierCurveTo(210, 316, 218, 350, 224, 378);
  x.closePath();
  let ng=x.createLinearGradient(165,170,225,380);
  ng.addColorStop(0,"#ffffff"); ng.addColorStop(.5,"#f7f8f3"); ng.addColorStop(1,"#c7d3ce");
  x.fillStyle=ng; x.fill(); x.strokeStyle="#b7c4bd"; x.lineWidth=1.2; x.stroke();

  // bird head
  ellipse(192, 164, 26, 25, "#fafbf7", -.25);
  ellipse(204, 158, 10, 12, "#ffffff", -.2);
  // beak
  path([[212,162],[246,169],[215,176],[204,171]], "#8c9184", "#646b61", .8);
  path([[215,170],[246,169],[216,174]], "#c1a76c", "#77755f", .6);
  // eye
  ellipse(199,156,4.4,4.4,"#252a25");
  ellipse(200.3,154.8,1.35,1.35,"#fff");
  // black facial line
  line([201,164],[215,167],"#555e56",1);

  // layered wing feathers
  x.beginPath();
  x.moveTo(166, 373);
  x.bezierCurveTo(184, 347, 226, 353, 248, 378);
  x.bezierCurveTo(260, 393, 253, 425, 231, 444);
  x.bezierCurveTo(204, 458, 170, 442, 157, 417);
  x.closePath();
  x.fillStyle="#e7ece8"; x.fill();
  for (let i=0;i<18;i++) {
    const px=164+(i%6)*13, py=381+Math.floor(i/6)*15;
    x.beginPath();
    x.moveTo(px,py);
    x.quadraticCurveTo(px+18,py+7,px+32,py+28);
    x.quadraticCurveTo(px+17,py+19,px+3,py+12);
    x.closePath();
    x.fillStyle = i%3===0 ? "#d2dcda" : "#f8faf7";
    x.fill();
    x.strokeStyle="rgba(157,177,170,.55)"; x.lineWidth=.7; x.stroke();
  }

  // tail feathers
  for (let i=0;i<5;i++) {
    path([[163,426],[106-i*6,473+i*2],[173,445]], "#e6ece8", "#b2c1ba", .7);
  }
  // legs and feet
  line([184,457],[180,487],"#9b9c8b",2);
  line([222,460],[224,489],"#969887",2);
  for (const [px,py] of [[180,487],[224,489]]) {
    line([px,py],[px-13,py+5],"#8b8c7c",1.5);
    line([px,py],[px+2,py+7],"#8b8c7c",1.5);
    line([px,py],[px+13,py+4],"#8b8c7c",1.5);
  }

  // fine white feather highlights
  for (let i=0;i<32;i++) {
    const px=153+rand()*102, py=353+rand()*87;
    line([px,py],[px+8+rand()*12,py+3+rand()*8],"rgba(255,255,255,.72)",.7);
  }

  // dappled sunlight over foreground
  x.globalCompositeOperation = "screen";
  for (let i=0;i<28;i++) {
    const px=rand()*512, py=280+rand()*190;
    ellipse(px,py,5+rand()*16,2+rand()*6,"rgba(244,230,165,.12)",rand()*2);
  }
  x.globalCompositeOperation = "source-over";
}