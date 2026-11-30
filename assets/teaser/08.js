async function render(stage) {
  const canvas = document.createElement("canvas");
  const dpr = 2;
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const W = 512, H = 512;
  const cream = "#eadcc1";
  const navy = "#102d4c";
  const coral = "#d95e4e";
  const darkCoral = "#b8473f";
  const lightNavy = "#1d4665";

  let seed = 73121;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  ctx.fillStyle = cream;
  ctx.fillRect(0, 0, W, H);

  function path(points, close = true) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    if (close) ctx.closePath();
  }

  function strokePath(points, color, width, close = false) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    path(points, close);
    ctx.stroke();
  }

  // Fine paper grain
  for (let i = 0; i < 2600; i++) {
    const x = rnd() * W, y = rnd() * H;
    ctx.fillStyle = rnd() > 0.5 ? "rgba(16,45,76,.045)" : "rgba(255,250,229,.12)";
    ctx.fillRect(x, y, rnd() * 1.4 + .3, rnd() * 1.4 + .3);
  }

  // Rough circular border
  ctx.strokeStyle = navy;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.ellipse(256, 256, 238, 238, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = coral;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(256, 256, 231, 231, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.save();
  ctx.beginPath();
  ctx.arc(256, 256, 226, 0, Math.PI * 2);
  ctx.clip();

  // Sky field
  ctx.fillStyle = cream;
  ctx.fillRect(0, 0, W, H);

  // Sun / carved sky disc
  ctx.fillStyle = coral;
  ctx.beginPath();
  ctx.arc(365, 111, 57, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = navy;
  ctx.lineWidth = 4;
  ctx.stroke();

  // Sky rays
  for (let i = 0; i < 16; i++) {
    const a = i * Math.PI * 2 / 16 + .1;
    const r1 = 64, r2 = 78 + (i % 3) * 8;
    strokePath([
      [365 + Math.cos(a) * r1, 111 + Math.sin(a) * r1],
      [365 + Math.cos(a) * r2, 111 + Math.sin(a) * r2]
    ], navy, 3);
  }

  // Clouds, carved linocut style
  function cloud(x, y, s) {
    ctx.fillStyle = navy;
    ctx.beginPath();
    ctx.ellipse(x, y, 38 * s, 12 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(x - 27 * s, y + 2 * s, 22 * s, 10 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 22 * s, y - 3 * s, 27 * s, 14 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    strokePath([
      [x - 43 * s, y + 10 * s], [x - 25 * s, y + 5 * s],
      [x - 4 * s, y + 9 * s], [x + 18 * s, y + 4 * s], [x + 47 * s, y + 9 * s]
    ], cream, 3);
  }
  cloud(112, 105, .9);
  cloud(430, 184, .65);

  // Seagulls
  function gull(x, y, s) {
    ctx.strokeStyle = navy;
    ctx.lineWidth = 3.2 * s;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x - 18 * s, y);
    ctx.quadraticCurveTo(x - 8 * s, y - 11 * s, x, y);
    ctx.quadraticCurveTo(x + 8 * s, y - 11 * s, x + 19 * s, y + 2 * s);
    ctx.stroke();
  }
  gull(177, 78, .8);
  gull(224, 126, .55);
  gull(420, 83, .7);
  gull(462, 139, .45);
  gull(91, 177, .5);

  // Distant horizon
  ctx.fillStyle = lightNavy;
  ctx.fillRect(0, 274, 512, 9);
  for (let x = 0; x < 512; x += 18) {
    strokePath([[x, 274], [x + 10, 270 + rnd() * 4], [x + 18, 274]], cream, 1.5);
  }

  // Ocean base
  ctx.fillStyle = lightNavy;
  ctx.fillRect(0, 282, 512, 230);

  // Horizontal carved water bands
  for (let y = 294; y < 505; y += 13) {
    const wave = (y - 282) * .025;
    ctx.strokeStyle = y % 26 === 0 ? coral : cream;
    ctx.lineWidth = y % 26 === 0 ? 3 : 2;
    ctx.beginPath();
    for (let x = -10; x < 530; x += 12) {
      const yy = y + Math.sin(x * .07 + wave) * 3 + Math.sin(x * .19) * 1.5;
      x === -10 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }

  // Bold curling water patterns
  function waterCurl(x, y, w, h, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + w * .25, y - h, x + w * .72, y - h * .85, x + w, y - h * .2);
    ctx.bezierCurveTo(x + w * .82, y + h * .25, x + w * .42, y + h * .25, x + w * .28, y);
    ctx.stroke();
    ctx.strokeStyle = cream;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 8, y - 4);
    ctx.bezierCurveTo(x + w * .35, y - h * .55, x + w * .68, y - h * .48, x + w * .88, y - h * .22);
    ctx.stroke();
  }
  waterCurl(18, 354, 92, 30, coral);
  waterCurl(105, 407, 72, 25, coral);
  waterCurl(22, 464, 105, 28, coral);
  waterCurl(354, 370, 112, 32, coral);
  waterCurl(397, 438, 91, 27, coral);
  waterCurl(151, 475, 83, 24, coral);
  waterCurl(291, 320, 58, 18, cream);

  // Lighthouse rocks
  path([
    [116, 512], [119, 445], [137, 420], [157, 407], [174, 382],
    [201, 370], [226, 383], [248, 378], [270, 397], [292, 405],
    [311, 432], [326, 466], [331, 512]
  ]);
  ctx.fillStyle = navy;
  ctx.fill();

  // Rock facets
  strokePath([[132,462],[160,431],[177,449],[157,483],[137,497]], cream, 3);
  strokePath([[177,449],[207,414],[226,442],[207,472]], coral, 4);
  strokePath([[226,442],[252,411],[273,443],[253,475],[224,486]], cream, 3);
  strokePath([[273,443],[300,431],[316,474],[287,493]], coral, 4);
  strokePath([[157,483],[184,474],[198,512]], navy, 5);
  strokePath([[253,475],[270,463],[287,512]], navy, 5);
  strokePath([[298,493],[322,472],[331,512]], navy, 5);

  // Lighthouse tower shadow
  ctx.fillStyle = navy;
  path([[190, 383], [207, 177], [282, 177], [300, 383]]);
  ctx.fill();

  // Lighthouse body
  ctx.fillStyle = coral;
  path([[196, 378], [211, 181], [278, 181], [294, 378]]);
  ctx.fill();
  ctx.strokeStyle = navy;
  ctx.lineWidth = 5;
  ctx.stroke();

  // Tower horizontal carved bands
  for (let y = 207; y < 370; y += 27) {
    const left = 211 - (y - 181) * .09;
    const right = 278 + (y - 181) * .09;
    strokePath([[left + 2, y], [right - 2, y]], navy, 6);
    strokePath([[left + 4, y + 5], [right - 4, y + 5]], cream, 2);
  }

  // Vertical carved tower highlights
  strokePath([[224,188],[216,371]], cream, 3);
  strokePath([[265,187],[277,372]], navy, 4);

  // Gallery / lantern platform
  ctx.fillStyle = navy;
  ctx.fillRect(201, 171, 82, 12);
  ctx.fillRect(194, 166, 96, 7);
  ctx.fillStyle = coral;
  ctx.fillRect(211, 157, 62, 10);
  ctx.strokeStyle = navy;
  ctx.lineWidth = 4;
  ctx.strokeRect(211, 157, 62, 10);

  // Lantern room
  ctx.fillStyle = cream;
  path([[218, 121], [266, 121], [273, 158], [211, 158]]);
  ctx.fill();
  ctx.strokeStyle = navy;
  ctx.lineWidth = 5;
  ctx.stroke();

  ctx.fillStyle = coral;
  ctx.fillRect(222, 126, 40, 29);
  ctx.strokeStyle = navy;
  ctx.lineWidth = 4;
  for (let x = 224; x <= 260; x += 9) {
    strokePath([[x, 124], [x - 2, 158]], navy, 3);
  }

  // Roof
  ctx.fillStyle = navy;
  path([[208, 121], [275, 121], [259, 105], [224, 105]]);
  ctx.fill();
  path([[220, 105], [263, 105], [247, 91], [235, 91]]);
  ctx.fill();
  ctx.fillStyle = coral;
  ctx.fillRect(243, 78, 4, 14);
  ctx.beginPath();
  ctx.arc(245, 76, 5, 0, Math.PI * 2);
  ctx.fill();

  // Door and windows
  ctx.fillStyle = navy;
  ctx.beginPath();
  ctx.arc(245, 354, 14, Math.PI, 0);
  ctx.lineTo(259, 378);
  ctx.lineTo(231, 378);
  ctx.closePath();
  ctx.fill();

  for (let y = 222; y < 335; y += 37) {
    ctx.fillStyle = navy;
    ctx.fillRect(237, y, 16, 20);
    ctx.fillStyle = cream;
    ctx.fillRect(241, y + 4, 8, 12);
  }

  // Foreground crashing foam
  function foam(x, y, w, h) {
    ctx.strokeStyle = cream;
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + w * .2, y - h, x + w * .38, y - h * .35);
    ctx.quadraticCurveTo(x + w * .55, y + h * .2, x + w * .72, y - h * .55);
    ctx.quadraticCurveTo(x + w * .88, y - h * .8, x + w, y - h * .25);
    ctx.stroke();
    ctx.strokeStyle = coral;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + 5, y + 7);
    ctx.quadraticCurveTo(x + w * .35, y + 2, x + w * .55, y + 10);
    ctx.quadraticCurveTo(x + w * .8, y + 17, x + w, y + 7);
    ctx.stroke();
  }
  foam(52, 395, 90, 38);
  foam(330, 402, 112, 45);
  foam(170, 455, 82, 28);
  foam(8, 442, 62, 25);
  foam(421, 481, 80, 28);

  // Spray droplets
  for (let i = 0; i < 45; i++) {
    const side = rnd() < .5;
    const x = side ? 20 + rnd() * 125 : 365 + rnd() * 125;
    const y = 340 + rnd() * 95;
    ctx.strokeStyle = rnd() > .45 ? coral : cream;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rnd() - .5) * 12, y - 8 - rnd() * 14);
    ctx.stroke();
  }

  ctx.restore();

  // Ink imperfections over border
  for (let i = 0; i < 90; i++) {
    const a = rnd() * Math.PI * 2;
    const r = 229 + rnd() * 8;
    const x = 256 + Math.cos(a) * r;
    const y = 256 + Math.sin(a) * r;
    ctx.fillStyle = rnd() > .5 ? "rgba(234,220,193,.35)" : "rgba(16,45,76,.25)";
    ctx.beginPath();
    ctx.arc(x, y, rnd() * 1.5 + .4, 0, Math.PI * 2);
    ctx.fill();
  }
}