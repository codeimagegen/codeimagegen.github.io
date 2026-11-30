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
  const rand = (() => {
    let s = 73189;
    return () => ((s = (s * 16807) % 2147483647) / 2147483647);
  })();

  function path(points, close = true) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    if (close) ctx.closePath();
  }

  function gradient(x1, y1, x2, y2, stops) {
    const g = ctx.createLinearGradient(x1, y1, x2, y2);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    return g;
  }

  // Sky
  ctx.fillStyle = gradient(0, 0, 0, H, [
    [0, "#8eb8cc"], [0.38, "#d5e1df"], [0.67, "#f0d6ae"], [1, "#b38765"]
  ]);
  ctx.fillRect(0, 0, W, H);

  // Soft clouds
  for (let i = 0; i < 32; i++) {
    const x = rand() * W;
    const y = 25 + rand() * 220;
    const rw = 30 + rand() * 110;
    const rh = 5 + rand() * 17;
    const cloud = ctx.createRadialGradient(x, y, 1, x, y, rw);
    cloud.addColorStop(0, `rgba(255,248,232,${0.04 + rand() * .10})`);
    cloud.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = cloud;
    ctx.fillRect(x - rw, y - rh * 3, rw * 2, rh * 6);
  }

  // distant city haze
  ctx.fillStyle = "rgba(114,105,92,.18)";
  for (let i = 0; i < 48; i++) {
    const x = i * 13 + rand() * 8;
    const h = 16 + rand() * 56;
    ctx.fillRect(x, 365 - h, 7 + rand() * 12, h);
  }
  ctx.fillStyle = "rgba(255,235,194,.20)";
  ctx.fillRect(0, 354, W, 18);

  // pedestal base shadow
  ctx.fillStyle = "rgba(44,39,34,.38)";
  ctx.beginPath();
  ctx.ellipse(257, 489, 229, 30, 0, 0, Math.PI * 2);
  ctx.fill();

  // Pedestal
  path([[72, 405], [428, 405], [462, 468], [47, 468]]);
  ctx.fillStyle = gradient(70, 405, 450, 475, [
    [0, "#674c36"], [.18, "#b28356"], [.48, "#d3a36d"], [.72, "#725138"], [1, "#3d3028"]
  ]);
  ctx.fill();
  ctx.strokeStyle = "rgba(47,31,20,.75)";
  ctx.lineWidth = 2;
  ctx.stroke();

  path([[91, 413], [413, 413], [442, 455], [68, 455]]);
  ctx.fillStyle = gradient(80, 414, 440, 455, [
    [0, "#9b6b43"], [.28, "#d7a66b"], [.58, "#a9774b"], [1, "#58412f"]
  ]);
  ctx.fill();

  // pedestal front panel
  path([[116, 433], [389, 433], [399, 453], [104, 453]]);
  ctx.fillStyle = "rgba(82,54,36,.34)";
  ctx.fill();
  ctx.fillStyle = "rgba(238,190,124,.25)";
  ctx.fillRect(119, 435, 269, 1);

  // base top rim
  path([[49, 467], [462, 467], [474, 482], [37, 482]]);
  ctx.fillStyle = gradient(40, 467, 475, 482, [
    [0, "#4d392d"], [.25, "#b58456"], [.52, "#d3a36c"], [1, "#4b362a"]
  ]);
  ctx.fill();
  ctx.strokeStyle = "#473225";
  ctx.stroke();

  // pedestal texture
  for (let i = 0; i < 240; i++) {
    const x = 55 + rand() * 400, y = 409 + rand() * 66;
    ctx.fillStyle = `rgba(53,32,19,${rand() * .15})`;
    ctx.fillRect(x, y, 1 + rand() * 3, 1);
  }

  // Statue body / robe
  path([
    [185, 294], [209, 280], [232, 276], [260, 278], [285, 287],
    [306, 312], [322, 349], [348, 405], [355, 417],
    [161, 417], [171, 373], [174, 335]
  ]);
  ctx.fillStyle = gradient(165, 278, 348, 417, [
    [0, "#3e5d50"], [.16, "#94754c"], [.34, "#c18d51"], [.52, "#76583c"], [.72, "#d19a55"], [1, "#3b594d"]
  ]);
  ctx.fill();
  ctx.strokeStyle = "rgba(67,52,35,.8)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // robe folds
  const folds = [
    [[204,300],[191,406],[205,412],[223,302]],
    [[229,291],[218,412],[236,415],[244,290]],
    [[255,291],[258,415],[277,414],[267,288]],
    [[278,296],[297,410],[316,411],[292,291]],
    [[200,334],[181,405],[194,413],[218,334]]
  ];
  folds.forEach((f, i) => {
    path(f);
    ctx.fillStyle = i % 2
      ? "rgba(230,165,84,.28)"
      : "rgba(31,54,49,.40)";
    ctx.fill();
  });
  for (let i = 0; i < 52; i++) {
    const x = 174 + rand() * 170, y = 288 + rand() * 125;
    ctx.strokeStyle = `rgba(58,48,31,${.10 + rand() * .15})`;
    ctx.lineWidth = .5 + rand();
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 6 + rand() * 12, y + 8 + rand() * 20);
    ctx.stroke();
  }

  // left raised arm behind head
  path([[215,299],[203,272],[199,243],[193,221],[197,214],[208,218],[218,243],[222,271],[231,285]]);
  ctx.fillStyle = gradient(190, 210, 230, 300, [
    [0, "#536c59"], [.3, "#bc8750"], [.62, "#d7a15d"], [1, "#4c6452"]
  ]);
  ctx.fill();
  ctx.strokeStyle = "rgba(68,50,32,.85)";
  ctx.stroke();

  // right arm raised
  path([[286,299],[298,267],[308,233],[315,197],[321,159],[328,145],[336,148],[334,169],[333,199],[327,239],[321,274],[311,308]]);
  ctx.fillStyle = gradient(286, 290, 337, 145, [
    [0, "#455e50"], [.22, "#a57647"], [.47, "#d9a663"], [.72, "#7c633e"], [1, "#3e5c52"]
  ]);
  ctx.fill();
  ctx.strokeStyle = "rgba(62,47,31,.9)";
  ctx.stroke();

  // arm creases
  ctx.strokeStyle = "rgba(71,55,34,.65)";
  ctx.lineWidth = 1.3;
  [[309,267,325,260],[305,246,321,240],[311,224,326,221],[316,204,329,201],[319,184,330,184]].forEach(a => {
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(a[2], a[3]); ctx.stroke();
  });

  // hand
  path([[322,158],[320,147],[322,136],[327,137],[328,126],[332,126],[333,139],[336,127],[340,128],[339,143],[341,135],[345,137],[343,151],[339,161],[331,165]]);
  ctx.fillStyle = gradient(321, 126, 344, 165, [
    [0, "#d2a064"], [.4, "#896b43"], [1, "#475e51"]
  ]);
  ctx.fill();
  ctx.strokeStyle = "rgba(60,45,30,.8)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // torch flame
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const flame = ctx.createRadialGradient(332, 107, 2, 332, 107, 26);
  flame.addColorStop(0, "rgba(255,246,181,.95)");
  flame.addColorStop(.35, "rgba(231,155,54,.65)");
  flame.addColorStop(1, "rgba(222,112,36,0)");
  ctx.fillStyle = flame;
  ctx.beginPath();
  ctx.moveTo(333, 128);
  ctx.bezierCurveTo(316, 113, 330, 101, 326, 86);
  ctx.bezierCurveTo(343, 100, 346, 112, 339, 126);
  ctx.fill();
  ctx.restore();
  path([[328,128],[331,124],[338,128],[336,138],[329,138]]);
  ctx.fillStyle = "#83613a";
  ctx.fill();

  // neck
  path([[225,262],[226,247],[262,245],[269,267],[261,285],[233,282]]);
  ctx.fillStyle = gradient(224, 246, 270, 284, [
    [0, "#4d6251"], [.4, "#b27e4a"], [1, "#4a604e"]
  ]);
  ctx.fill();

  // head
  ctx.beginPath();
  ctx.moveTo(220, 215);
  ctx.bezierCurveTo(219, 193, 232, 178, 251, 179);
  ctx.bezierCurveTo(271, 179, 280, 197, 276, 219);
  ctx.bezierCurveTo(274, 238, 265, 252, 249, 255);
  ctx.bezierCurveTo(231, 252, 221, 237, 220, 215);
  ctx.closePath();
  ctx.fillStyle = gradient(218, 182, 277, 252, [
    [0, "#516b59"], [.28, "#c49458"], [.55, "#dfa962"], [.77, "#805f3e"], [1, "#435c50"]
  ]);
  ctx.fill();
  ctx.strokeStyle = "rgba(61,45,30,.85)";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // face features
  ctx.strokeStyle = "rgba(74,56,37,.78)";
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(230, 214); ctx.lineTo(240, 211); ctx.moveTo(257, 211); ctx.lineTo(267, 214);
  ctx.moveTo(248, 214); ctx.lineTo(245, 229); ctx.lineTo(251, 231);
  ctx.moveTo(237, 240); ctx.quadraticCurveTo(248, 245, 259, 239);
  ctx.stroke();

  // crown
  const crown = [[222,199],[226,177],[237,190],[244,165],[251,188],[260,168],[264,193],[274,179],[276,204],[270,211],[228,210]];
  path(crown);
  ctx.fillStyle = gradient(225, 168, 273, 211, [
    [0, "#496656"], [.25, "#bd8d52"], [.5, "#d8a65f"], [.8, "#795d3b"], [1, "#445f50"]
  ]);
  ctx.fill();
  ctx.strokeStyle = "rgba(58,44,28,.9)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // crown band
  path([[225,201],[273,201],[270,210],[228,210]]);
  ctx.fillStyle = "#b88950";
  ctx.fill();
  for (let x = 231; x < 271; x += 8) {
    ctx.fillStyle = "#6d5638";
    ctx.beginPath();
    ctx.arc(x, 205, 1.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // patina highlights
  ctx.save();
  ctx.globalAlpha = .32;
  for (let i = 0; i < 95; i++) {
    const x = 190 + rand() * 150;
    const y = 175 + rand() * 245;
    if (x < 220 || x > 315 || y < 220) continue;
    ctx.fillStyle = rand() > .5 ? "#4b7662" : "#efb96b";
    ctx.beginPath();
    ctx.arc(x, y, .5 + rand() * 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Atmospheric glow and vignette
  const vignette = ctx.createRadialGradient(256, 248, 175, 256, 248, 380);
  vignette.addColorStop(.58, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(32,25,20,.34)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "rgba(255,203,128,.10)";
  ctx.fillRect(0, 0, W, H);
}