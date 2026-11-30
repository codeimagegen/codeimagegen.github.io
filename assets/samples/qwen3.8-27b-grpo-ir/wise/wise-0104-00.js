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
  const rnd = (() => {
    let s = 731947;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  })();

  function path(points, fill, stroke, width = 1) {
    ctx.beginPath();
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      if (p[0] === "M") ctx.moveTo(p[1], p[2]);
      else if (p[0] === "L") ctx.lineTo(p[1], p[2]);
      else if (p[0] === "C") ctx.bezierCurveTo(p[1], p[2], p[3], p[4], p[5], p[6]);
      else if (p[0] === "Q") ctx.quadraticCurveTo(p[1], p[2], p[3], p[4]);
      else if (p[0] === "Z") ctx.closePath();
    }
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = width, ctx.stroke();
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 360);
  sky.addColorStop(0, "#b9d4dd");
  sky.addColorStop(0.48, "#dbe4df");
  sky.addColorStop(1, "#f0e4ce");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Soft clouds
  ctx.save();
  ctx.globalAlpha = 0.3;
  for (let i = 0; i < 26; i++) {
    const x = rnd() * 560 - 25;
    const y = 28 + rnd() * 175;
    const rx = 35 + rnd() * 90;
    const ry = 8 + rnd() * 23;
    const g = ctx.createRadialGradient(x, y, 2, x, y, rx);
    g.addColorStop(0, "rgba(255,255,247,.9)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Distant city haze
  ctx.fillStyle = "rgba(88,105,105,.18)";
  for (let x = -5; x < 520;) {
    const bw = 8 + rnd() * 20;
    const bh = 18 + rnd() * 55;
    ctx.fillRect(x, 320 - bh, bw, bh);
    if (rnd() > .72) ctx.fillRect(x + bw * .4, 313 - bh, 2, -9 - rnd() * 13);
    x += bw + 3 + rnd() * 6;
  }
  ctx.fillStyle = "rgba(239,235,216,.48)";
  ctx.fillRect(0, 322, W, 100);

  // Water
  const water = ctx.createLinearGradient(0, 335, 0, 512);
  water.addColorStop(0, "#6c9b9d");
  water.addColorStop(.45, "#4d7d82");
  water.addColorStop(1, "#315c66");
  ctx.fillStyle = water;
  ctx.fillRect(0, 337, W, 175);

  ctx.save();
  ctx.globalAlpha = .28;
  for (let i = 0; i < 85; i++) {
    const y = 342 + rnd() * 165;
    const x = rnd() * 512;
    const len = 8 + rnd() * 65;
    ctx.strokeStyle = rnd() > .55 ? "#d6e0ce" : "#1d535f";
    ctx.lineWidth = .5 + rnd() * 1.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(Math.min(512, x + len), y + rnd() * 1.5);
    ctx.stroke();
  }
  ctx.restore();

  // Statue reflection
  ctx.save();
  ctx.globalAlpha = .18;
  ctx.translate(0, 678);
  ctx.scale(1, -.53);
  ctx.fillStyle = "#a66b3f";
  ctx.beginPath();
  ctx.ellipse(271, 445, 98, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Pedestal shadow
  ctx.fillStyle = "rgba(26,48,49,.42)";
  ctx.beginPath();
  ctx.ellipse(269, 476, 138, 24, 0, 0, Math.PI * 2);
  ctx.fill();

  // Base plinth
  const stone = ctx.createLinearGradient(155, 0, 370, 0);
  stone.addColorStop(0, "#6d6659");
  stone.addColorStop(.15, "#a49b82");
  stone.addColorStop(.5, "#c1b59a");
  stone.addColorStop(.83, "#7d7668");
  stone.addColorStop(1, "#514f4a");
  path([
    ["M",171,461],["L",350,461],["L",366,480],["L",151,480],["Z"]
  ], stone, "#55534b", 1);
  path([
    ["M",151,480],["L",366,480],["L",359,498],["L",159,498],["Z"]
  ], "#625f58", "#464844", 1);
  ctx.fillStyle = "rgba(255,244,212,.22)";
  ctx.fillRect(168, 464, 169, 2);

  // Lower robe / torso silhouette
  const copperDark = "#6f381f";
  const copperMid = "#a85a2d";
  const copperLight = "#d68a4c";
  const copperHi = "#edaa68";

  path([
    ["M",209,247],
    ["C",195,274,181,301,174,348],
    ["C",168,386,165,417,160,459],
    ["L",358,459],
    ["C",350,419,347,378,334,334],
    ["C",325,301,310,271,299,248],
    ["Z"]
  ], copperDark, "#552d20", 2);

  // Robe lit plane
  path([
    ["M",226,254],
    ["C",216,290,207,334,207,401],
    ["L",212,458],
    ["L",266,458],
    ["C",259,393,264,315,273,255],
    ["Z"]
  ], copperMid, null);
  path([
    ["M",272,258],
    ["C",283,309,303,363,306,458],
    ["L",344,458],
    ["C",337,390,325,313,300,257],
    ["Z"]
  ], "#8a4526", null);

  // Robe folds
  const folds = [
    [218,272,202,433, "#e09a5d", 8],
    [232,274,224,453, "#f0b16d", 5],
    [247,274,246,455, "#5b2d1f", 9],
    [258,271,267,455, "#d98348", 5],
    [282,267,306,450, "#e69a5a", 6],
    [302,275,327,443, "#572b20", 9],
    [316,286,338,430, "#c7733e", 5]
  ];
  for (const [x, y, ex, ee, col, ww] of folds) {
    ctx.strokeStyle = col;
    ctx.lineWidth = ww;
    ctx.lineCap = "round";
    ctx.globalAlpha = .58;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x - 5, y + 65, ex + 5, ee - 65, ex, ee);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Raised left arm behind head
  path([
    ["M",238,258],
    ["C",220,239,203,217,188,190],
    ["C",176,169,166,143,158,120],
    ["L",174,113],
    ["C",189,141,203,163,222,181],
    ["C",242,201,256,224,267,246],
    ["Z"]
  ], copperMid, "#60301f", 2);

  // Raised arm highlights
  path([
    ["M",164,119],["C",174,148,187,177,204,198],["C",220,217,236,232,247,245]
  ], null, "#e6a061", 7);
  path([
    ["M",160,118],["C",173,144,182,165,200,187]
  ], null, "#f0b675", 2.2);

  // Torso collar / chest drape
  path([
    ["M",213,241],["C",226,225,249,221,269,228],
    ["C",292,232,310,245,319,263],
    ["C",301,278,280,286,258,279],
    ["C",239,273,223,259,213,241],["Z"]
  ], "#b96536", "#66311f", 1.5);
  path([
    ["M",224,242],["C",239,253,251,265,258,279],
    ["C",244,276,228,265,216,250],["Z"]
  ], "#e19a59", null);
  path([
    ["M",270,230],["C",287,244,299,258,311,262]
  ], null, "#6a311e", 4);

  // Right arm and tablet
  path([
    ["M",302,249],
    ["C",319,267,329,287,339,313],
    ["L",354,318],
    ["C",350,285,340,251,320,225],
    ["L",300,213],["Z"]
  ], "#9d512d", "#61301e", 2);
  path([
    ["M",323,229],["C",337,258,343,284,348,315]
  ], null, "#db8750", 5);

  // Tablet held at lower right
  ctx.save();
  ctx.translate(354, 342);
  ctx.rotate(-0.12);
  path([
    ["M",-16,-23],["L",18,-20],["L",15,29],["L",-18,27],["Z"]
  ], "#a65b32", "#5d3020", 2);
  ctx.fillStyle = "#d88b4e";
  ctx.fillRect(-12, -16, 23, 4);
  ctx.fillRect(-10, -7, 21, 3);
  ctx.fillRect(-10, 2, 21, 3);
  ctx.restore();

  // Neck
  path([
    ["M",239,211],["C",239,194,242,180,245,169],
    ["L",273,166],["C",276,184,282,202,288,222],
    ["C",273,232,252,229,239,211],["Z"]
  ], "#9b4e2b", "#5e2e20", 1.5);
  path([
    ["M",250,177],["C",251,198,257,211,269,221]
  ], null, "#db8b51", 5);

  // Head / face in profile
  path([
    ["M",242,99],
    ["C",227,107,220,124,222,141],
    ["C",223,153,217,160,215,168],
    ["L",230,171],
    ["C",235,181,247,190,260,190],
    ["C",275,190,286,177,287,157],
    ["L",285,116],
    ["C",277,96,258,90,242,99],["Z"]
  ], "#a95b32", "#5b2d20", 1.8);

  // Face planes
  path([
    ["M",240,104],["C",230,117,229,135,232,148],
    ["C",238,145,244,139,249,130],
    ["C",250,118,247,109,240,104],["Z"]
  ], "#e29b5d", null);
  path([
    ["M",231,148],["C",238,151,244,150,250,147]
  ], null, "#66301f", 2);
  path([
    ["M",230,164],["C",240,169,250,168,258,164]
  ], null, "#66301f", 1.8);
  path([
    ["M",234,174],["C",245,180,261,179,271,171]
  ], null, "#e09a5b", 2.5);

  // Ear
  ctx.strokeStyle = "#6b321f";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(278, 142, 8, -.9, 1.2);
  ctx.stroke();

  // Coronet
  ctx.save();
  ctx.translate(254, 105);
  ctx.fillStyle = "#a96035";
  ctx.strokeStyle = "#5c3020";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI + i * Math.PI / 6;
    const x = Math.cos(a) * 38;
    const y = Math.sin(a) * 16 - 7;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  for (let i = 6; i >= 0; i--) {
    const a = -Math.PI + i * Math.PI / 6;
    ctx.lineTo(Math.cos(a) * 30, Math.sin(a) * 12 - 4);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Crown rays / spikes
  ctx.save();
  ctx.translate(254, 103);
  ctx.fillStyle = "#a85a31";
  ctx.strokeStyle = "#62301e";
  ctx.lineWidth = 1;
  for (let i = 0; i < 7; i++) {
    const a = -2.65 + i * .52;
    const bx = Math.cos(a) * 27, by = Math.sin(a) * 11;
    const tx = Math.cos(a) * (42 + (i % 2) * 11), ty = Math.sin(a) * (25 + (i % 2) * 8);
    ctx.beginPath();
    ctx.moveTo(bx - 4, by);
    ctx.lineTo(tx, ty);
    ctx.lineTo(bx + 4, by);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();

  // Copper patina speckles
  ctx.save();
  ctx.globalAlpha = .38;
  for (let i = 0; i < 180; i++) {
    const x = 165 + rnd() * 190;
    const y = 110 + rnd() * 348;
    const r = .3 + rnd() * 1.8;
    ctx.fillStyle = rnd() > .52 ? "#416d60" : "#e9a260";
    ctx.beginPath();
    ctx.ellipse(x, y, r * 1.6, r, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Foreground shore
  path([
    ["M",0,478],["C",44,468,80,476,120,483],
    ["C",168,492,187,479,221,482],
    ["C",280,487,319,475,370,480],
    ["C",425,485,467,472,512,478],
    ["L",512,512],["L",0,512],["Z"]
  ], "#354f4a", null);

  // Foreground grasses
  ctx.strokeStyle = "#263f3a";
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 120; i++) {
    const x = rnd() * 512;
    const y = 493 + rnd() * 23;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (rnd() - .5) * 12, y - 12 - rnd() * 20, x + (rnd() - .5) * 18, y - 23 - rnd() * 28);
    ctx.stroke();
  }

  // Warm sunlit edge
  const vignette = ctx.createRadialGradient(256, 235, 150, 256, 260, 390);
  vignette.addColorStop(.62, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(19,31,30,.3)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);

  // Fine atmospheric grain
  ctx.save();
  ctx.globalAlpha = .055;
  for (let i = 0; i < 9000; i++) {
    ctx.fillStyle = rnd() > .5 ? "#fff" : "#182522";
    ctx.fillRect(rnd() * W, rnd() * H, 1, 1);
  }
  ctx.restore();
}