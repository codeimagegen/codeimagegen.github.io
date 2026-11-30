async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#557249;";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  const W = 512, H = 512;
  const rnd = (() => {
    let s = 937451;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  })();

  function ellipse(x, y, rx, ry, fill, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function blurBlob(x, y, r, color, alpha) {
    ctx.save();
    ctx.filter = `blur(${r * .45}px)`;
    ellipse(x, y, r, r * (.72 + rnd() * .3), color, alpha);
    ctx.restore();
  }

  // Soft garden background
  const bg = ctx.createLinearGradient(0, 0, 512, 512);
  bg.addColorStop(0, "#405f37");
  bg.addColorStop(.38, "#6e9148");
  bg.addColorStop(.7, "#355b37");
  bg.addColorStop(1, "#1e452e");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Out-of-focus foliage
  for (let i = 0; i < 75; i++) {
    const x = rnd() * 560 - 24;
    const y = rnd() * 500 - 20;
    const r = 12 + rnd() * 42;
    const colors = ["#769748", "#a3b95d", "#294f32", "#49753b", "#d1d56a", "#8eae53"];
    blurBlob(x, y, r, colors[i % colors.length], .22 + rnd() * .22);
  }

  // Blurred distant flowers
  for (let i = 0; i < 22; i++) {
    const x = rnd() * 540 - 15;
    const y = rnd() * 420;
    const r = 4 + rnd() * 13;
    ctx.save();
    ctx.filter = "blur(4px)";
    for (let j = 0; j < 5; j++) {
      const a = j * Math.PI * 2 / 5;
      ellipse(x + Math.cos(a) * r, y + Math.sin(a) * r, r * .7, r * .45,
        i % 3 === 0 ? "#f6cf51" : "#e8e5cb", .42);
    }
    ellipse(x, y, r * .5, r * .5, "#a66a22", .55);
    ctx.restore();
  }

  // Foreground leaves
  ctx.save();
  ctx.filter = "blur(1.3px)";
  for (let i = 0; i < 12; i++) {
    const x = rnd() * 540 - 20;
    const y = 390 + rnd() * 130;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-.7 + rnd() * 1.4);
    const g = ctx.createLinearGradient(-35, 0, 35, 0);
    g.addColorStop(0, "#21472c");
    g.addColorStop(.55, "#507a39");
    g.addColorStop(1, "#264c2e");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-38, 0);
    ctx.quadraticCurveTo(0, -20 - rnd() * 13, 45, 0);
    ctx.quadraticCurveTo(0, 18, -38, 0);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  // Flower stem behind butterfly
  ctx.save();
  ctx.strokeStyle = "#426b30";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(275, 483);
  ctx.bezierCurveTo(276, 442, 282, 398, 281, 353);
  ctx.stroke();
  ctx.strokeStyle = "#799646";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(277, 483);
  ctx.bezierCurveTo(278, 436, 285, 397, 283, 354);
  ctx.stroke();
  ctx.restore();

  // Flower petals
  const fx = 281, fy = 350;
  ctx.save();
  ctx.translate(fx, fy);
  for (let i = 0; i < 15; i++) {
    const a = i * Math.PI * 2 / 15 + rnd() * .12;
    const len = 36 + rnd() * 16;
    ctx.save();
    ctx.rotate(a);
    const pg = ctx.createLinearGradient(0, -4, 0, -len);
    pg.addColorStop(0, "#d89a13");
    pg.addColorStop(.45, "#f5c922");
    pg.addColorStop(1, "#ffe967");
    ctx.fillStyle = pg;
    ctx.shadowColor = "rgba(59,54,5,.35)";
    ctx.shadowBlur = 4;
    ctx.beginPath();
    ctx.moveTo(-8, 1);
    ctx.quadraticCurveTo(-15, -len * .38, -4, -len);
    ctx.quadraticCurveTo(0, -len - 10, 5, -len);
    ctx.quadraticCurveTo(15, -len * .38, 8, 1);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  // Flower center
  const center = ctx.createRadialGradient(fx - 5, fy - 7, 2, fx, fy, 24);
  center.addColorStop(0, "#6d4311");
  center.addColorStop(.45, "#9a5c10");
  center.addColorStop(1, "#d79413");
  ellipse(fx, fy, 23, 20, center);
  for (let i = 0; i < 38; i++) {
    const a = rnd() * Math.PI * 2, r = rnd() * 18;
    ellipse(fx + Math.cos(a) * r, fy + Math.sin(a) * r * .75, 1.4, 1.4, "#4f2c0b", .75);
  }

  // Butterfly shadow
  ctx.save();
  ctx.filter = "blur(7px)";
  ellipse(264, 331, 90, 17, "#142214", .28);
  ctx.restore();

  // Butterfly wings geometry
  function upperLeftPath() {
    ctx.beginPath();
    ctx.moveTo(253, 281);
    ctx.bezierCurveTo(219, 264, 174, 231, 151, 174);
    ctx.bezierCurveTo(139, 143, 151, 102, 180, 77);
    ctx.bezierCurveTo(207, 54, 245, 76, 257, 123);
    ctx.bezierCurveTo(267, 161, 266, 221, 264, 267);
    ctx.closePath();
  }

  function lowerLeftPath() {
    ctx.beginPath();
    ctx.moveTo(257, 286);
    ctx.bezierCurveTo(234, 293, 199, 309, 177, 340);
    ctx.bezierCurveTo(161, 363, 170, 386, 191, 383);
    ctx.bezierCurveTo(213, 380, 237, 351, 253, 326);
    ctx.bezierCurveTo(260, 315, 265, 297, 257, 286);
    ctx.closePath();
  }

  function upperRightPath() {
    ctx.beginPath();
    ctx.moveTo(260, 278);
    ctx.bezierCurveTo(284, 247, 326, 207, 346, 157);
    ctx.bezierCurveTo(361, 119, 357, 86, 383, 68);
    ctx.bezierCurveTo(408, 50, 431, 76, 426, 112);
    ctx.bezierCurveTo(419, 166, 374, 224, 311, 272);
    ctx.bezierCurveTo(287, 290, 270, 294, 260, 278);
    ctx.closePath();
  }

  function lowerRightPath() {
    ctx.beginPath();
    ctx.moveTo(259, 289);
    ctx.bezierCurveTo(291, 291, 328, 303, 352, 327);
    ctx.bezierCurveTo(372, 347, 370, 371, 348, 378);
    ctx.bezierCurveTo(323, 387, 290, 353, 269, 324);
    ctx.bezierCurveTo(260, 311, 255, 298, 259, 289);
    ctx.closePath();
  }

  function fillWing(pathFn, base, accent) {
    ctx.save();
    pathFn();
    ctx.shadowColor = "rgba(0,0,0,.48)";
    ctx.shadowBlur = 7;
    ctx.shadowOffsetY = 3;
    const g = ctx.createLinearGradient(170, 75, 350, 390);
    g.addColorStop(0, base);
    g.addColorStop(.55, "#101b1b");
    g.addColorStop(1, accent);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.clip();

    // iridescent patches
    for (let i = 0; i < 24; i++) {
      const x = 155 + rnd() * 270;
      const y = 75 + rnd() * 300;
      ellipse(x, y, 3 + rnd() * 12, 2 + rnd() * 8, i % 2 ? "#4d8ca8" : "#f0f0dc", .08);
    }

    // fine wing veins
    ctx.strokeStyle = "rgba(210,224,212,.34)";
    ctx.lineWidth = .7;
    for (let i = 0; i < 12; i++) {
      ctx.beginPath();
      ctx.moveTo(258, 280);
      ctx.quadraticCurveTo(215 + i * 11, 200 + rnd() * 70, 145 + rnd() * 280, 60 + rnd() * 280);
      ctx.stroke();
    }
    ctx.restore();
  }

  fillWing(upperLeftPath, "#263d42", "#071313");
  fillWing(lowerLeftPath, "#182d31", "#0a1516");
  fillWing(upperRightPath, "#253c40", "#081414");
  fillWing(lowerRightPath, "#172a2e", "#0a1415");

  // White/yellow swallowtail markings, left upper
  ctx.save();
  upperLeftPath();
  ctx.clip();
  const marks = [
    [177,104,12,7,-.55],[193,126,15,8,-.52],[211,145,16,9,-.5],
    [160,151,12,7,-.8],[184,174,15,8,-.42],[207,195,14,8,-.28],
    [170,203,13,8,-.72],[200,225,15,8,-.34],[225,246,14,8,-.18]
  ];
  for (const [x,y,rx,ry,r] of marks) {
    ctx.save(); ctx.translate(x,y); ctx.rotate(r);
    const mg = ctx.createLinearGradient(-rx,0,rx,0);
    mg.addColorStop(0,"#c7d2ca"); mg.addColorStop(.5,"#f4f0d6"); mg.addColorStop(1,"#6d9da7");
    ctx.fillStyle=mg;
    ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,0,Math.PI*2);ctx.fill();ctx.restore();
  }
  ctx.restore();

  // Right upper white/blue marks
  ctx.save();
  upperRightPath();
  ctx.clip();
  const marksR = [
    [397,88,13,7,.7],[380,111,16,8,.64],[363,137,16,9,.48],
    [411,132,13,7,.9],[378,164,16,8,.42],[347,193,16,8,.22],
    [398,181,13,8,.74],[358,218,16,8,.2],[321,244,14,8,-.08]
  ];
  for (const [x,y,rx,ry,r] of marksR) {
    ctx.save();ctx.translate(x,y);ctx.rotate(r);
    const mg=ctx.createLinearGradient(-rx,0,rx,0);
    mg.addColorStop(0,"#789fae");mg.addColorStop(.48,"#f4efcf");mg.addColorStop(1,"#d9dfd1");
    ctx.fillStyle=mg;ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,0,Math.PI*2);ctx.fill();ctx.restore();
  }
  ctx.restore();

  // Lower wing pale marks
  ctx.save();
  ctx.fillStyle="#e7e5ca";
  [[193,348,10,6,-.5],[211,337,9,5,-.45],[337,348,11,6,.55],[319,337,9,5,.45]].forEach(([x,y,rx,ry,r])=>{
    ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,0,Math.PI*2);ctx.fill();ctx.restore();
  });
  ctx.restore();

  // Wing borders
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = "#02090a";
  upperLeftPath();ctx.stroke();
  lowerLeftPath();ctx.stroke();
  upperRightPath();ctx.stroke();
  lowerRightPath();ctx.stroke();

  // Body
  ctx.save();
  ctx.translate(258, 282);
  ctx.rotate(.08);
  const body = ctx.createLinearGradient(-8,0,8,0);
  body.addColorStop(0,"#071011");
  body.addColorStop(.48,"#35494a");
  body.addColorStop(1,"#020809");
  ctx.fillStyle=body;
  ctx.beginPath();
  ctx.ellipse(0,17,8,47,0,0,Math.PI*2);
  ctx.fill();
  for(let y=-6;y<53;y+=8){
    ctx.strokeStyle="rgba(170,205,199,.35)";
    ctx.lineWidth=1;
    ctx.beginPath();ctx.moveTo(-6,y);ctx.lineTo(6,y+1);ctx.stroke();
  }
  // head
  ellipse(0,-14,10,10,"#0a1213");
  // antennae
  ctx.strokeStyle="#111a1a";ctx.lineWidth=1.4;
  ctx.beginPath();ctx.moveTo(-4,-20);ctx.quadraticCurveTo(-21,-46,-33,-49);ctx.quadraticCurveTo(-39,-50,-40,-46);ctx.stroke();
  ctx.beginPath();ctx.moveTo(4,-20);ctx.quadraticCurveTo(20,-44,32,-47);ctx.quadraticCurveTo(38,-48,39,-44);ctx.stroke();
  ellipse(-40,-46,2.4,2.4,"#101b1b");
  ellipse(39,-44,2.4,2.4,"#101b1b");
  ctx.restore();

  // Subtle foreground vignette
  const vignette = ctx.createRadialGradient(256,250,180,256,256,390);
  vignette.addColorStop(.55,"rgba(0,0,0,0)");
  vignette.addColorStop(1,"rgba(0,16,8,.28)");
  ctx.fillStyle=vignette;
  ctx.fillRect(0,0,W,H);
}