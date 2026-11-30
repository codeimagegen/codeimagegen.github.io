async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const rand = (a, b) => a + Math.random() * (b - a);

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#788a9a");
  sky.addColorStop(.24, "#b6c1c4");
  sky.addColorStop(.52, "#e6d8bb");
  sky.addColorStop(.74, "#d4ae79");
  sky.addColorStop(1, "#82624a");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Fine cloud layers
  for (let i = 0; i < 70; i++) {
    const y = rand(25, 330);
    const x = rand(-80, 500);
    const w = rand(70, 250);
    ctx.save();
    ctx.globalAlpha = rand(.02, .11);
    ctx.fillStyle = i % 3 === 0 ? "#fff9df" : "#4c6072";
    ctx.beginPath();
    ctx.ellipse(x, y, w, rand(3, 13), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Distant horizon
  ctx.fillStyle = "#6d745d";
  ctx.beginPath();
  ctx.moveTo(0, 330);
  for (let x = 0; x <= W; x += 10) {
    ctx.lineTo(x, 324 + Math.sin(x * .034) * 8 + rand(-7, 7));
  }
  ctx.lineTo(W, 370);
  ctx.lineTo(0, 370);
  ctx.closePath();
  ctx.fill();

  // Park
  const park = ctx.createLinearGradient(0, 326, 0, 512);
  park.addColorStop(0, "#71835f");
  park.addColorStop(1, "#35472f");
  ctx.fillStyle = park;
  ctx.fillRect(0, 330, W, 182);

  // Grass texture
  for (let i = 0; i < 1900; i++) {
    const x = rand(0, W), y = rand(328, H);
    ctx.globalAlpha = rand(.08, .26);
    ctx.strokeStyle = Math.random() > .5 ? "#b6bf78" : "#183924";
    ctx.lineWidth = rand(.25, 1);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + rand(-1.5, 1.5), y - rand(1, 5));
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Ground shadow
  ctx.save();
  ctx.filter = "blur(12px)";
  ctx.fillStyle = "rgba(15,17,12,.52)";
  ctx.beginPath();
  ctx.ellipse(259, 456, 122, 30, -.03, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Pedestal shadow
  ctx.fillStyle = "rgba(31,27,21,.42)";
  ctx.beginPath();
  ctx.moveTo(160, 447);
  ctx.lineTo(354, 447);
  ctx.lineTo(338, 487);
  ctx.lineTo(174, 487);
  ctx.closePath();
  ctx.fill();

  // Pedestal block
  const stone = ctx.createLinearGradient(156, 0, 358, 0);
  stone.addColorStop(0, "#625f56");
  stone.addColorStop(.17, "#aaa28b");
  stone.addColorStop(.52, "#d0c4a3");
  stone.addColorStop(.83, "#998f79");
  stone.addColorStop(1, "#55544c");
  ctx.fillStyle = stone;
  ctx.beginPath();
  ctx.moveTo(154, 408);
  ctx.lineTo(357, 408);
  ctx.lineTo(350, 468);
  ctx.lineTo(164, 468);
  ctx.closePath();
  ctx.fill();

  // Pedestal top
  ctx.fillStyle = "#d0c4a8";
  ctx.beginPath();
  ctx.moveTo(143, 407);
  ctx.lineTo(369, 407);
  ctx.lineTo(355, 422);
  ctx.lineTo(157, 422);
  ctx.closePath();
  ctx.fill();

  // Stone cracks and patina
  ctx.save();
  ctx.globalAlpha = .3;
  for (let i = 0; i < 30; i++) {
    let x = rand(162, 351), y = rand(420, 462);
    ctx.strokeStyle = "#4e4a40";
    ctx.lineWidth = rand(.3, 1);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + rand(-4, 4), y + rand(3, 12));
    ctx.stroke();
  }
  ctx.restore();

  // Statue body base, warm copper
  const bodyGrad = ctx.createLinearGradient(188, 0, 320, 0);
  bodyGrad.addColorStop(0, "#4f2918");
  bodyGrad.addColorStop(.12, "#a25020");
  bodyGrad.addColorStop(.34, "#d98431");
  bodyGrad.addColorStop(.55, "#f0a547");
  bodyGrad.addColorStop(.72, "#9e451b");
  bodyGrad.addColorStop(1, "#3f2117");

  // Back leg
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.moveTo(262, 310);
  ctx.lineTo(309, 310);
  ctx.lineTo(315, 357);
  ctx.lineTo(301, 401);
  ctx.lineTo(268, 402);
  ctx.lineTo(272, 355);
  ctx.closePath();
  ctx.fill();

  // Front leg
  ctx.beginPath();
  ctx.moveTo(228, 306);
  ctx.lineTo(267, 306);
  ctx.lineTo(262, 394);
  ctx.lineTo(244, 404);
  ctx.lineTo(218, 398);
  ctx.lineTo(236, 349);
  ctx.closePath();
  ctx.fill();

  // Boots
  ctx.fillStyle = "#62331c";
  ctx.beginPath();
  ctx.moveTo(218, 394);
  ctx.lineTo(262, 397);
  ctx.lineTo(278, 407);
  ctx.lineTo(266, 417);
  ctx.lineTo(202, 415);
  ctx.lineTo(205, 404);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#c36b2a";
  ctx.beginPath();
  ctx.moveTo(301, 395);
  ctx.lineTo(315, 393);
  ctx.lineTo(330, 406);
  ctx.lineTo(322, 416);
  ctx.lineTo(295, 412);
  ctx.lineTo(291, 400);
  ctx.closePath();
  ctx.fill();

  // Torso
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.moveTo(224, 189);
  ctx.lineTo(267, 177);
  ctx.lineTo(295, 190);
  ctx.lineTo(284, 287);
  ctx.quadraticCurveTo(260, 307, 229, 285);
  ctx.lineTo(213, 223);
  ctx.closePath();
  ctx.fill();

  // Folded shirt details
  ctx.save();
  ctx.lineCap = "round";
  ctx.strokeStyle = "rgba(70,30,14,.62)";
  ctx.lineWidth = 2;
  const folds = [
    [[230,207],[240,234],[229,271]],
    [[247,194],[247,241],[263,285]],
    [[268,191],[263,235],[278,281]],
    [[280,202],[271,240],[285,271]]
  ];
  folds.forEach(f => {
    ctx.beginPath();
    ctx.moveTo(...f[0]);
    ctx.lineTo(...f[1]);
    ctx.lineTo(...f[2]);
    ctx.stroke();
  });
  ctx.restore();

  // Left arm extended forward
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.moveTo(224, 202);
  ctx.lineTo(196, 217);
  ctx.lineTo(151, 258);
  ctx.lineTo(139, 279);
  ctx.lineTo(153, 288);
  ctx.lineTo(170, 264);
  ctx.lineTo(205, 234);
  ctx.lineTo(236, 229);
  ctx.closePath();
  ctx.fill();

  // Right arm bent
  ctx.beginPath();
  ctx.moveTo(283, 196);
  ctx.lineTo(305, 216);
  ctx.lineTo(321, 275);
  ctx.lineTo(306, 285);
  ctx.lineTo(289, 250);
  ctx.lineTo(276, 221);
  ctx.closePath();
  ctx.fill();

  // Right hand
  ctx.fillStyle = "#d78732";
  ctx.beginPath();
  ctx.ellipse(309, 280, 13, 18, -.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(79,35,16,.6)";
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(304 + i * 4, 274);
    ctx.lineTo(308 + i * 4, 283);
    ctx.stroke();
  }

  // Neck
  ctx.fillStyle = "#c16b26";
  ctx.fillRect(249, 167, 28, 30);

  // Head profile looking right
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.moveTo(242, 133);
  ctx.lineTo(278, 130);
  ctx.quadraticCurveTo(290, 142, 285, 157);
  ctx.lineTo(279, 169);
  ctx.lineTo(284, 196);
  ctx.quadraticCurveTo(274, 210, 252, 207);
  ctx.quadraticCurveTo(235, 195, 231, 179);
  ctx.lineTo(237, 154);
  ctx.quadraticCurveTo(225, 148, 235, 139);
  ctx.closePath();
  ctx.fill();

  // Face light
  const faceLight = ctx.createLinearGradient(238, 0, 282, 0);
  faceLight.addColorStop(0, "rgba(250,160,65,.48)");
  faceLight.addColorStop(.52, "rgba(255,183,75,.12)");
  faceLight.addColorStop(1, "rgba(72,27,11,.28)");
  ctx.fillStyle = faceLight;
  ctx.beginPath();
  ctx.moveTo(239, 145);
  ctx.quadraticCurveTo(266, 137, 281, 154);
  ctx.lineTo(277, 183);
  ctx.quadraticCurveTo(267, 190, 252, 189);
  ctx.lineTo(243, 172);
  ctx.closePath();
  ctx.fill();

  // Nose and eye
  ctx.fillStyle = "#703415";
  ctx.beginPath();
  ctx.moveTo(281, 154);
  ctx.lineTo(294, 161);
  ctx.lineTo(280, 164);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#572814";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(257, 157);
  ctx.quadraticCurveTo(263, 160, 269, 158);
  ctx.stroke();

  // Hair / top rim
  ctx.fillStyle = "#633017";
  ctx.beginPath();
  ctx.moveTo(235, 143);
  ctx.quadraticCurveTo(237, 123, 257, 118);
  ctx.quadraticCurveTo(276, 119, 282, 134);
  ctx.lineTo(273, 135);
  ctx.quadraticCurveTo(259, 130, 246, 140);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(226,130,45,.52)";
  ctx.beginPath();
  ctx.arc(249, 133, 4, 0, Math.PI * 2);
  ctx.fill();

  // Coat glints
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.strokeStyle = "rgba(255,211,107,.42)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(238, 214);
  ctx.quadraticCurveTo(223, 249, 227, 274);
  ctx.moveTo(284, 207);
  ctx.quadraticCurveTo(278, 241, 283, 274);
  ctx.stroke();
  ctx.restore();

  // Patina speckles across statue
  ctx.save();
  ctx.globalAlpha = .3;
  for (let i = 0; i < 460; i++) {
    const x = rand(198, 324);
    const y = rand(119, 406);
    ctx.fillStyle = Math.random() > .48 ? "#302017" : "#ffbf5c";
    ctx.fillRect(x, y, rand(.25, 1.3), rand(.25, 1.1));
  }
  ctx.restore();

  // Sun flare
  const sun = ctx.createRadialGradient(386, 178, 2, 386, 178, 95);
  sun.addColorStop(0, "rgba(255,248,207,.56)");
  sun.addColorStop(.32, "rgba(255,220,147,.18)");
  sun.addColorStop(1, "rgba(255,216,145,0)");
  ctx.fillStyle = sun;
  ctx.fillRect(290, 80, 195, 195);

  // Vignette
  const vignette = ctx.createRadialGradient(256, 255, 185, 256, 255, 390);
  vignette.addColorStop(.5, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(17,21,19,.43)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);

  // slight warm photographic grain
  ctx.globalAlpha = .06;
  for (let i = 0; i < 8000; i++) {
    const c = Math.random() > .5 ? 255 : 20;
    ctx.fillStyle = `rgb(${c},${c},${c})`;
    ctx.fillRect(Math.random() * W, Math.random() * H, 1, 1);
  }
  ctx.globalAlpha = 1;
}