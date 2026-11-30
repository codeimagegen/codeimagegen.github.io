async function render(stage) {
  const W = 512, H = 512;
  const canvas = document.createElement("canvas");
  canvas.width = W * 2;
  canvas.height = H * 2;
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const rand = (a, b) => a + Math.random() * (b - a);

  function path(points, fill, stroke, lineWidth = 1) {
    ctx.beginPath();
    points.forEach((p, i) => {
      if (p.length === 2) i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]);
      else if (p.length === 6) ctx.bezierCurveTo(...p);
    });
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = lineWidth, ctx.stroke();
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

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#8db4cb");
  sky.addColorStop(0.38, "#d7e0d8");
  sky.addColorStop(0.68, "#e9dfc9");
  sky.addColorStop(1, "#8c9b9a");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Clouds
  for (let i = 0; i < 48; i++) {
    const x = rand(-40, 550), y = rand(12, 250);
    const rx = rand(18, 70), ry = rand(5, 18);
    ellipse(x, y, rx, ry, i % 3 ? "#f5f0e5" : "#c6d5d9", rand(.05, .22));
  }

  // Distant city
  const city = ctx.createLinearGradient(0, 270, 0, 360);
  city.addColorStop(0, "#82959a");
  city.addColorStop(1, "#64777d");
  ctx.fillStyle = city;
  for (let x = -8; x < 520;) {
    const bw = rand(8, 23), bh = rand(15, 57);
    ctx.globalAlpha = rand(.3, .7);
    ctx.fillRect(x, 338 - bh, bw, bh);
    if (Math.random() < .28) {
      ctx.fillRect(x + bw * .45, 338 - bh - rand(8, 24), 2, rand(8, 24));
    }
    for (let wy = 338 - bh + 6; wy < 335; wy += 7) {
      if (Math.random() < .4) ctx.fillRect(x + 3, wy, 2, 3);
    }
    x += bw + rand(2, 6);
  }
  ctx.globalAlpha = 1;

  // Water / lower atmosphere
  const water = ctx.createLinearGradient(0, 335, 0, 512);
  water.addColorStop(0, "#758c91");
  water.addColorStop(.5, "#617980");
  water.addColorStop(1, "#314e58");
  ctx.fillStyle = water;
  ctx.fillRect(0, 337, W, H - 337);
  for (let i = 0; i < 170; i++) {
    const y = rand(347, 510), x = rand(0, 512);
    ctx.strokeStyle = `rgba(210,220,205,${rand(.04, .16)})`;
    ctx.lineWidth = rand(.4, 1.5);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + rand(8, 48), y + rand(-1, 1));
    ctx.stroke();
  }

  // Pedestal shadow
  ellipse(257, 477, 177, 22, "#263d43", .5);

  // Pedestal
  const pedestalGrad = ctx.createLinearGradient(0, 350, 0, 500);
  pedestalGrad.addColorStop(0, "#a18463");
  pedestalGrad.addColorStop(.25, "#745d4d");
  pedestalGrad.addColorStop(1, "#302f31");
  path([
    [105, 490], [126, 378], [385, 378], [412, 490],
    [412, 512], [105, 512]
  ], pedestalGrad);

  path([[126,378],[385,378],[371,395],[140,395]], "#ba9870");
  path([[140,395],[371,395],[384,414],[126,414]], "#69574b");
  path([[112,485],[402,485],[412,498],[105,498]], "#2e3234");
  path([[127,415],[371,415],[384,486],[112,486]], null, "#a48765", 1);
  ctx.globalAlpha = .35;
  for (let i = 0; i < 70; i++) {
    ctx.strokeStyle = i % 2 ? "#d1a67a" : "#302f32";
    ctx.lineWidth = rand(.3, 1);
    const y = rand(400, 485);
    ctx.beginPath();
    ctx.moveTo(rand(120, 250), y);
    ctx.lineTo(rand(280, 390), y + rand(-2, 2));
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Statue base
  path([
    [183,391],[329,391],[347,414],[165,414]
  ], "#705844", "#332d2b", 2);
  path([
    [172,414],[340,414],[352,431],[160,431]
  ], "#3a3a38", "#242b2d", 2);

  // Main robe silhouette
  const robe = ctx.createLinearGradient(150, 220, 350, 410);
  robe.addColorStop(0, "#d18a48");
  robe.addColorStop(.18, "#9b552e");
  robe.addColorStop(.48, "#6c3425");
  robe.addColorStop(.72, "#b66a37");
  robe.addColorStop(1, "#4b3029");
  path([
    [238,244],
    [206,262],[185,303],[177,354],
    [160,397],[178,412],[220,410],
    [257,419],[315,412],[346,402],
    [325,365],[315,322],[299,278],[278,253],
    [238,244]
  ], robe, "#392d29", 2);

  // Robe shadow folds
  path([[246,259],[219,294],[214,360],[204,405],[229,412],[244,339],[251,281],[246,259]], "#4c2c27");
  path([[266,267],[286,300],[285,382],[305,407],[327,401],[301,354],[293,287],[266,267]], "#3e2929");
  path([[226,274],[239,304],[227,385],[243,414],[258,414],[251,325],[247,278],[226,274]], "#bd7440");
  path([[255,275],[244,337],[251,414],[268,416],[272,330],[266,280],[255,275]], "#c8793e");
  path([[281,282],[269,338],[280,405],[300,409],[290,339],[300,300],[281,282]], "#8a452b");

  // Fold highlights
  ctx.strokeStyle = "rgba(241,164,91,.55)";
  ctx.lineWidth = 2;
  [[216,290,204,384],[239,282,226,399],[267,285,258,402],[284,290,306,390],[304,319,326,382]].forEach(a => {
    ctx.beginPath(); ctx.moveTo(a[0],a[1]); ctx.quadraticCurveTo((a[0]+a[2])/2+8,(a[1]+a[3])/2,a[2],a[3]); ctx.stroke();
  });

  // Left arm draped down
  const armL = ctx.createLinearGradient(181, 246, 232, 378);
  armL.addColorStop(0, "#c57942");
  armL.addColorStop(.5, "#7b3c2a");
  armL.addColorStop(1, "#4a302b");
  path([
    [229,252],[206,263],[193,291],[185,337],[193,366],
    [211,373],[222,347],[224,310],[244,274],[229,252]
  ], armL, "#412d2a", 1.5);
  path([[204,278],[199,321],[202,354]], null, "#d98a4e", 2);
  path([[215,286],[207,339],[210,363]], null, "#4a2b29", 3);

  // Raised right arm
  const armR = ctx.createLinearGradient(282, 95, 355, 290);
  armR.addColorStop(0, "#d49151");
  armR.addColorStop(.28, "#a65b34");
  armR.addColorStop(.62, "#71372a");
  armR.addColorStop(1, "#4c302c");
  path([
    [275,260],[291,243],[304,207],[314,166],[319,130],
    [337,132],[341,157],[334,194],[326,229],
    [316,265],[298,291],[278,284],[275,260]
  ], armR, "#3a2b29", 2);
  path([[306,220],[319,169],[329,139]], null, "#e09a5b", 2);
  path([[291,255],[309,222],[319,184]], null, "#512d29", 3);

  // Hand
  path([
    [319,135],[316,119],[319,98],[325,97],[327,116],
    [329,93],[335,91],[337,116],[342,100],[347,101],
    [347,130],[341,145],[328,148],[319,135]
  ], "#c97b43", "#452d29", 1.5);
  ctx.strokeStyle = "#713929";
  ctx.lineWidth = 1.2;
  [[325,111,328,130],[334,108,335,132],[342,108,341,129]].forEach(a=>{
    ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(a[2],a[3]);ctx.stroke();
  });

  // Torch
  ctx.strokeStyle = "#55403a";
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(333,101); ctx.lineTo(333,64); ctx.stroke();
  ctx.strokeStyle = "#bc7a4b";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(332,99); ctx.lineTo(332,66); ctx.stroke();

  const flame = ctx.createRadialGradient(333, 51, 2, 333, 58, 25);
  flame.addColorStop(0, "#fff3b0");
  flame.addColorStop(.25, "#f8bc54");
  flame.addColorStop(.7, "#d96830");
  flame.addColorStop(1, "rgba(170,61,25,0)");
  ctx.fillStyle = flame;
  ctx.beginPath();
  ctx.moveTo(333,76);
  ctx.bezierCurveTo(310,64,321,44,331,22);
  ctx.bezierCurveTo(338,40,351,45,348,60);
  ctx.bezierCurveTo(347,69,341,76,333,76);
  ctx.fill();

  // Neck
  path([[237,225],[273,223],[278,252],[264,265],[242,257],[237,225]], "#a85f37", "#432d29", 1.5);

  // Head / face
  const face = ctx.createLinearGradient(221, 157, 279, 238);
  face.addColorStop(0, "#e09a59");
  face.addColorStop(.38, "#bd7040");
  face.addColorStop(.78, "#7d402e");
  face.addColorStop(1, "#4d302d");
  path([
    [235,174],
    [244,157],[267,158],[279,177],
    [277,202],[268,225],[251,234],
    [235,220],[228,199],[235,174]
  ], face, "#3e2c2b", 1.7);

  // Hair / crown
  const crown = "#59372e";
  for (let i = 0; i < 11; i++) {
    const ang = -2.75 + i * .19;
    const x1 = 256 + Math.cos(ang) * 27;
    const y1 = 180 + Math.sin(ang) * 29;
    const x2 = 256 + Math.cos(ang) * (39 + (i % 2) * 7);
    const y2 = 180 + Math.sin(ang) * (45 + (i % 2) * 8);
    ctx.strokeStyle = crown;
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
  }
  path([[232,181],[237,160],[258,151],[277,164],[281,184],[269,176],[256,172],[242,176],[232,181]], "#704132", "#422d2b", 1);

  // Facial features
  ctx.strokeStyle = "#4c2d29";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(238,190); ctx.quadraticCurveTo(246,186,251,190); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(260,189); ctx.quadraticCurveTo(268,185,273,190); ctx.stroke();
  ellipse(246, 193, 2.2, 2, "#30292a");
  ellipse(265, 192, 2.2, 2, "#30292a");
  ctx.beginPath(); ctx.moveTo(255,193); ctx.lineTo(251,207); ctx.lineTo(257,208); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(243,216); ctx.quadraticCurveTo(255,221,267,215); ctx.stroke();
  ctx.strokeStyle = "#e39a5c";
  ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(238,183); ctx.quadraticCurveTo(248,178,252,183); ctx.stroke();

  // Statue patina speckle
  ctx.save();
  ctx.beginPath();
  ctx.rect(155, 110, 200, 300);
  ctx.clip();
  for (let i = 0; i < 900; i++) {
    const x = rand(165, 350), y = rand(150, 414);
    if (Math.random() < .68) {
      ctx.fillStyle = Math.random() < .45 ? "rgba(38,104,95,.18)" : "rgba(245,184,100,.16)";
      ctx.fillRect(x, y, rand(.3, 1.5), rand(.3, 1.5));
    }
  }
  ctx.restore();

  // Foreground vignette
  const vignette = ctx.createRadialGradient(256, 245, 170, 256, 260, 390);
  vignette.addColorStop(.65, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(14,25,29,.42)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}