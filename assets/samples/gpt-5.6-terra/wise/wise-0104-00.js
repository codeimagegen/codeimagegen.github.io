async function render(stage) {
  stage.innerHTML = "";
  stage.style.margin = "0";
  stage.style.overflow = "hidden";
  stage.style.position = "relative";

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
  const rand = (() => {
    let s = 845177;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  })();

  function path(points, close = true) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    if (close) ctx.closePath();
  }

  function fillPath(points, fill, stroke, lw = 1) {
    path(points);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw;
      ctx.stroke();
    }
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#75a8c2");
  sky.addColorStop(0.45, "#bcd4d7");
  sky.addColorStop(0.73, "#e5d8bb");
  sky.addColorStop(1, "#5c7781");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // soft cloud banks
  ctx.globalAlpha = 0.22;
  for (let c = 0; c < 28; c++) {
    const x = rand() * 560 - 30;
    const y = 35 + rand() * 185;
    const r = 24 + rand() * 58;
    const g = ctx.createRadialGradient(x, y, 1, x, y, r);
    g.addColorStop(0, "rgba(255,255,245,.9)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, r * 1.8, r * .48, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // distant city / land
  ctx.fillStyle = "#607d7c";
  ctx.globalAlpha = 0.45;
  ctx.fillRect(0, 343, 512, 10);
  for (let i = 0; i < 52; i++) {
    const x = i * 11 + rand() * 5;
    const bh = 5 + rand() * 20;
    ctx.fillRect(x, 343 - bh, 6 + rand() * 9, bh);
  }
  ctx.globalAlpha = 1;

  // Water
  const water = ctx.createLinearGradient(0, 350, 0, 512);
  water.addColorStop(0, "#527e89");
  water.addColorStop(1, "#183d52");
  ctx.fillStyle = water;
  ctx.fillRect(0, 350, 512, 162);

  for (let i = 0; i < 170; i++) {
    const y = 354 + rand() * 158;
    const x = rand() * 512;
    const len = 8 + rand() * 55;
    ctx.strokeStyle = `rgba(${120 + rand() * 100},${165 + rand() * 70},${174 + rand() * 65},${0.10 + rand() * .22})`;
    ctx.lineWidth = 0.4 + rand() * 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y + (rand() - .5) * 2);
    ctx.stroke();
  }

  // pedestal foundation
  const baseGrad = ctx.createLinearGradient(100, 390, 400, 470);
  baseGrad.addColorStop(0, "#5c5b52");
  baseGrad.addColorStop(.45, "#aaa492");
  baseGrad.addColorStop(1, "#454943");
  fillPath([[86,444],[430,444],[458,474],[54,474]], baseGrad, "#3f403a", 1);
  fillPath([[103,407],[409,407],[430,444],[85,444]], "#74766c", "#3e4640", 1);
  fillPath([[117,381],[395,381],[409,407],[102,407]], "#929081", "#494b43", 1);
  fillPath([[132,354],[380,354],[395,381],[117,381]], "#77796f", "#3f443e", 1);

  // pedestal facade
  const ped = ctx.createLinearGradient(0, 350, 0, 443);
  ped.addColorStop(0, "#827f70");
  ped.addColorStop(.5, "#c4bca6");
  ped.addColorStop(1, "#686961");
  fillPath([[153,294],[359,294],[380,354],[132,354]], ped, "#4c514a", 1.2);
  fillPath([[145,286],[367,286],[359,300],[153,300]], "#afa893", "#474c45", 1);
  fillPath([[159,304],[353,304],[357,346],[155,346]], "rgba(67,72,68,.22)", null);

  // pedestal details
  ctx.strokeStyle = "rgba(67,67,58,.55)";
  ctx.lineWidth = 1;
  for (let x = 166; x < 353; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 306);
    ctx.lineTo(x - 3, 345);
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(230,220,190,.34)";
  ctx.beginPath(); ctx.moveTo(157, 302); ctx.lineTo(353, 302); ctx.stroke();

  // Statue overall shadow / robes
  const darkCopper = "#1d5d5a";
  const copper = ctx.createLinearGradient(165, 135, 350, 385);
  copper.addColorStop(0, "#75a69a");
  copper.addColorStop(.24, "#4d8a82");
  copper.addColorStop(.55, "#286b67");
  copper.addColorStop(.82, "#174d51");
  copper.addColorStop(1, "#133f47");

  // cloak silhouette
  fillPath([
    [230,213],[213,227],[204,260],[188,293],[174,337],
    [159,384],[156,393],[345,393],[338,365],[327,329],
    [315,279],[307,239],[290,216],[272,208],[248,207]
  ], copper, "#164c4d", 1.6);

  // right flowing edge
  fillPath([[290,217],[310,242],[321,281],[326,321],[344,385],[315,387],[298,324],[286,274]], "#195b5a", "#164849", 1);

  // left shoulder drape
  fillPath([[230,218],[211,239],[202,278],[181,331],[163,384],[198,384],[220,331],[237,275],[253,240]], "#3f8279", "#1b5e5a", 1.2);

  // raised arm (left in image)
  fillPath([[229,230],[213,233],[198,203],[184,166],[172,128],[160,95],[171,89],[187,123],[202,157],[221,187],[245,218]], copper, "#154e50", 1.4);
  fillPath([[172,130],[182,129],[202,170],[218,201],[209,214],[191,179]], "#79a99a", null);

  // torch handle
  const torchHandle = ctx.createLinearGradient(0, 110, 0, 190);
  torchHandle.addColorStop(0, "#6da293");
  torchHandle.addColorStop(1, "#1b5c5b");
  fillPath([[154,78],[169,75],[180,132],[169,137]], torchHandle, "#16494c", 1.2);
  fillPath([[150,82],[172,78],[177,90],[154,95]], "#497f76", "#154c4d", 1);
  fillPath([[150,74],[171,71],[174,81],[151,85]], "#77a494", "#184f4c", 1);

  // flame / beacon
  ctx.save();
  const flame = ctx.createRadialGradient(160, 51, 3, 160, 51, 25);
  flame.addColorStop(0, "#fff8be");
  flame.addColorStop(.2, "#ffd95d");
  flame.addColorStop(.58, "#dd8d34");
  flame.addColorStop(1, "rgba(207,89,29,0)");
  ctx.fillStyle = flame;
  ctx.globalAlpha = .88;
  ctx.beginPath();
  ctx.arc(160, 52, 27, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  fillPath([[153,75],[150,59],[157,42],[160,24],[168,45],[174,56],[170,74]], "#e49b38", "#6e6741", 1);
  fillPath([[157,67],[158,53],[161,39],[166,56],[164,69]], "#ffe58d", null);
  ctx.restore();

  // torso tunic
  fillPath([[228,218],[272,214],[291,248],[293,297],[309,386],[205,386],[216,329],[215,272]], "#397b73", "#165352", 1.3);
  fillPath([[244,218],[267,217],[277,258],[275,360],[252,383],[231,354],[232,277]], "#5a9386", null);
  fillPath([[257,220],[272,223],[280,281],[277,346],[266,378],[259,327]], "#8eb5a1", null);

  // tablet arm
  fillPath([[283,231],[303,238],[319,266],[317,303],[302,310],[294,276],[278,253]], "#377b73", "#175453", 1.2);

  // tablet
  const tablet = ctx.createLinearGradient(288, 240, 324, 302);
  tablet.addColorStop(0, "#83aa96");
  tablet.addColorStop(.55, "#34766e");
  tablet.addColorStop(1, "#174f50");
  fillPath([[294,237],[323,247],[318,307],[290,299]], tablet, "#164b4d", 1.3);
  ctx.strokeStyle = "rgba(199,214,182,.45)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(300,251); ctx.lineTo(316,256);
  ctx.moveTo(298,258); ctx.lineTo(314,263);
  ctx.moveTo(297,266); ctx.lineTo(313,271);
  ctx.stroke();

  // robe folds
  const folds = [
    [[220,257],[231,265],[220,370],[208,386]],
    [[238,250],[248,263],[240,381],[227,386]],
    [[272,253],[282,278],[277,382],[265,386]],
    [[289,270],[297,315],[300,384],[286,386]],
    [[202,293],[214,305],[190,384],[177,387]],
    [[304,300],[318,335],[329,385],[313,387]]
  ];
  folds.forEach((f, i) => fillPath(f, i % 2 ? "rgba(167,196,173,.24)" : "rgba(7,55,57,.42)", null));
  ctx.strokeStyle = "rgba(176,207,184,.31)";
  ctx.lineWidth = 1.1;
  [[229,250,216,366],[251,253,248,373],[269,252,273,370],[286,265,300,376]].forEach(a => {
    ctx.beginPath(); ctx.moveTo(a[0],a[1]); ctx.bezierCurveTo(a[0]-5,a[1]+48,a[2]+7,a[3]-35,a[2],a[3]); ctx.stroke();
  });

  // neck
  fillPath([[242,201],[267,199],[271,220],[258,232],[241,220]], "#5c9587", "#185451", 1);

  // face
  const face = ctx.createLinearGradient(230, 160, 275, 220);
  face.addColorStop(0, "#9bb9a1");
  face.addColorStop(.4, "#62968a");
  face.addColorStop(1, "#286b68");
  fillPath([[240,156],[258,148],[274,158],[276,180],[268,201],[255,211],[240,201],[233,181]], face, "#175251", 1.15);

  // hair and face contours
  fillPath([[237,158],[246,148],[258,145],[271,152],[277,165],[270,162],[261,155],[251,155],[243,169]], "#245f5d", null);
  ctx.strokeStyle = "rgba(19,67,67,.72)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(248,176); ctx.lineTo(253,175);
  ctx.moveTo(263,174); ctx.lineTo(268,173);
  ctx.moveTo(257,177); ctx.lineTo(256,188); ctx.lineTo(261,190);
  ctx.moveTo(250,197); ctx.quadraticCurveTo(258,201,266,196);
  ctx.stroke();

  // crown band
  fillPath([[237,154],[246,145],[263,144],[275,153],[273,161],[258,155],[242,162]], "#5d9788", "#164d4e", 1);

  // crown rays
  const rays = [
    [[241,151],[229,130],[245,148]],
    [[247,147],[242,120],[252,146]],
    [[254,145],[255,116],[260,145]],
    [[261,145],[270,119],[268,149]],
    [[268,149],[286,129],[273,154]],
    [[273,153],[296,142],[276,159]],
    [[238,156],[218,146],[240,162]]
  ];
  rays.forEach(r => fillPath(r, "#5e9989", "#154d4e", .8));

  // crown highlights
  ctx.strokeStyle = "rgba(201,224,195,.5)";
  ctx.lineWidth = .8;
  ctx.beginPath();
  ctx.moveTo(241,151); ctx.lineTo(257,148); ctx.lineTo(272,153);
  ctx.stroke();

  // hand around torch
  fillPath([[157,97],[164,88],[173,92],[180,108],[177,121],[169,122],[164,110]], "#78a693", "#185452", 1);
  ctx.strokeStyle = "rgba(207,222,191,.5)";
  ctx.lineWidth = 1;
  for (let y = 98; y < 115; y += 5) {
    ctx.beginPath(); ctx.moveTo(159, y); ctx.lineTo(171, y + 4); ctx.stroke();
  }

  // oxidized copper flecks
  for (let i = 0; i < 250; i++) {
    const x = 157 + rand() * 190;
    const y = 145 + rand() * 245;
    const cx = 255;
    const width = 110 - Math.max(0, y - 260) * .18;
    if (Math.abs(x - cx) < width + rand() * 15) {
      ctx.fillStyle = `rgba(${110 + rand()*50},${165 + rand()*45},${144 + rand()*40},${.08 + rand()*.18})`;
      ctx.fillRect(x, y, 0.5 + rand() * 2, 0.5 + rand() * 2);
    }
  }

  // atmospheric glow and vignette
  const glow = ctx.createRadialGradient(253, 204, 80, 253, 204, 330);
  glow.addColorStop(0, "rgba(255,244,201,.08)");
  glow.addColorStop(1, "rgba(0,20,32,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  const vignette = ctx.createRadialGradient(256, 240, 200, 256, 240, 420);
  vignette.addColorStop(.6, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(4,20,28,.38)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);

  // subtle film grain
  ctx.fillStyle = "rgba(10,30,31,.08)";
  for (let i = 0; i < 5000; i++) {
    const x = rand() * W, y = rand() * H;
    ctx.fillRect(x, y, 1, 1);
  }
}