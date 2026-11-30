async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "position:relative;width:1024px;height:1024px;overflow:hidden;background:#e9dfc5;";
  
  const canvas = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = canvas.height = 1024 * dpr;
  canvas.style.cssText = "width:1024px;height:1024px;display:block;";
  stage.appendChild(canvas);
  
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const W = 1024, H = 1024;
  const rand = (a, b) => a + Math.random() * (b - a);

  // Paper
  const paper = ctx.createRadialGradient(500, 430, 80, 512, 512, 760);
  paper.addColorStop(0, "#fff9e7");
  paper.addColorStop(0.72, "#f4ead0");
  paper.addColorStop(1, "#ded0b2");
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, W, H);

  // Paper fibers and aged marks
  ctx.save();
  for (let i = 0; i < 5200; i++) {
    const x = Math.random() * W, y = Math.random() * H;
    const a = Math.random() * 0.035;
    ctx.fillStyle = Math.random() > 0.48
      ? `rgba(104,78,43,${a})`
      : `rgba(255,255,245,${a * 1.5})`;
    ctx.fillRect(x, y, rand(.3, 1.5), rand(.3, 1.2));
  }
  ctx.restore();

  // Printed border
  ctx.strokeStyle = "#5b5142";
  ctx.lineWidth = 1.1;
  ctx.strokeRect(28, 25, 968, 974);
  ctx.strokeStyle = "rgba(82,67,48,.55)";
  ctx.lineWidth = .55;
  ctx.strokeRect(34, 31, 956, 962);

  // Title
  ctx.textAlign = "center";
  ctx.fillStyle = "#342f29";
  ctx.font = "bold 22px Georgia, serif";
  ctx.letterSpacing = "2px";
  ctx.fillText("THE LEPIDOPTERA", 512, 61);
  ctx.font = "italic 12px Georgia, serif";
  ctx.letterSpacing = "1px";
  ctx.fillText("A Natural History Collection · Twenty-Four Species", 512, 80);
  ctx.strokeStyle = "#5b5142";
  ctx.lineWidth = .7;
  ctx.beginPath();
  ctx.moveTo(285, 91); ctx.lineTo(739, 91); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(507, 87); ctx.lineTo(517, 87); ctx.moveTo(512, 82); ctx.lineTo(512, 92); ctx.stroke();

  const names = [
    "Morpho peleides", "Heliconius melpomene", "Papilio machaon", "Graphium sarpedon",
    "Vanessa atalanta", "Apostolis creta", "Eueides isola", "Nymphalis antiopa",
    "Papilio polyxenes", "Delias hyparete", "Attis tityus", "Papilio demoleus",
    "Junonia orithya", "Caligo memnon", "Mimoides nattereri", "Tirumala limnatia",
    "Papilio palinurus", "Astraptes fulgerator", "Heliconius erato", "Mimusa psidii",
    "Battus philenor", "Eurytides marcellus", "Kallima parthenice", "Iphiclides podalirius"
  ];

  const palettes = [
    ["#071f62","#1768c2","#42b8df","#092552"], ["#e85c18","#f4b52d","#1c2025","#f5d36a"],
    ["#e9d25b","#171a1c","#f0eee0","#b78619"], ["#0b1015","#d7e4e8","#68b8c4","#17232a"],
    ["#d94a1e","#191b20","#f2b43e","#5b2020"], ["#b82e27","#f0c44e","#15191a","#e9e3bc"],
    ["#061d55","#1689b8","#64d5df","#0a2a70"], ["#315b3e","#a9c45c","#1b2020","#d6cf9e"],
    ["#e7c542","#10151a","#f4f0d2","#806b1c"], ["#f0eee0","#296a9b","#182b3a","#b5d9df"],
    ["#d99b19","#181c20","#5d8db0","#f1d66a"], ["#d4c94a","#111719","#f4f0d0","#806b22"],
    ["#7d9eb0","#253440","#d6c89a","#47718a"], ["#c47c32","#3a241d","#161b1c","#d9b05a"],
    ["#235b75","#d4b848","#171c20","#e8d898"], ["#8b9a35","#1a201d","#d8ca55","#3f6b4e"],
    ["#318b70","#d8d28e","#17231f","#f0e9bb"], ["#c8a83c","#1b2020","#e5e1c8","#755f24"],
    ["#d84a25","#171a1c","#f0b83e","#6b2020"], ["#205b48","#d5c45b","#19201d","#a8c47a"],
    ["#244f69","#d9b83c","#151a20","#d5e0d2"], ["#3b7885","#d5b84e","#172026","#e4ddba"],
    ["#9b8a45","#20201c","#c9b86d","#4e5a38"], ["#5b9b9e","#d8cf87","#1a2930","#e8dfb2"]
  ];

  function pathWingUpper(c, side) {
    c.beginPath();
    c.moveTo(0, -3);
    c.bezierCurveTo(side * 7, -18, side * 22, -43, side * 42, -53);
    c.bezierCurveTo(side * 51, -57, side * 52, -43, side * 48, -31);
    c.bezierCurveTo(side * 44, -16, side * 34, -5, side * 13, 4);
    c.closePath();
  }
  function pathWingLower(c, side) {
    c.beginPath();
    c.moveTo(side * 4, 1);
    c.bezierCurveTo(side * 22, 3, side * 36, 17, side * 35, 36);
    c.bezierCurveTo(side * 34, 50, side * 20, 56, side * 8, 47);
    c.bezierCurveTo(side * 1, 42, side * -1, 22, side * 4, 1);
    c.closePath();
  }

  function vein(c, side, upper) {
    c.strokeStyle = "rgba(255,245,210,.48)";
    c.lineWidth = .55;
    c.beginPath();
    if (upper) {
      for (let i = 0; i < 6; i++) {
        const t = i / 6;
        c.moveTo(side * 4, -5);
        c.quadraticCurveTo(side * (14 + t * 13), -18 - t * 12, side * (39 - t * 8), -51 + t * 18);
      }
    } else {
      for (let i = 0; i < 5; i++) {
        c.moveTo(side * 5, 5);
        c.quadraticCurveTo(side * (12 + i * 3), 20, side * (29 - i * 2), 43 + i * 1.5);
      }
    }
    c.stroke();
  }

  function eyespot(c, x, y, r, colors) {
    const g = ctx.createRadialGradient(x - r*.25, y-r*.3, 1, x, y, r);
    g.addColorStop(0, colors[0]);
    g.addColorStop(.45, colors[1]);
    g.addColorStop(.72, colors[2]);
    g.addColorStop(1, colors[3]);
    c.fillStyle = g;
    c.beginPath(); c.arc(x, y, r, 0, Math.PI*2); c.fill();
    c.fillStyle = "#101315";
    c.beginPath(); c.arc(x, y, r*.34, 0, Math.PI*2); c.fill();
    c.fillStyle = "rgba(255,255,235,.8)";
    c.beginPath(); c.arc(x-r*.12, y-r*.16, r*.1, 0, Math.PI*2); c.fill();
  }

  function drawButterfly(x, y, idx) {
    const p = palettes[idx % palettes.length];
    const c = idx % 4;
    ctx.save();
    ctx.translate(x, y);

    // Soft cast shadow
    ctx.save();
    ctx.translate(2, 4);
    ctx.globalAlpha = .18;
    ctx.fillStyle = "#3d3328";
    ctx.beginPath(); ctx.ellipse(0, 21, 45, 9, 0, 0, Math.PI*2); ctx.fill();
    ctx.restore();

    // Wings, mirrored
    for (const side of [-1, 1]) {
      // Upper wing
      pathWingUpper(ctx, side);
      const grad = ctx.createLinearGradient(side * 5, -50, side * 43, 5);
      grad.addColorStop(0, p[3]);
      grad.addColorStop(.35, p[1]);
      grad.addColorStop(.72, p[0]);
      grad.addColorStop(1, p[2]);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = "#1b2024";
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Iridescent blue sheen
      if (idx % 4 === 0 || idx % 4 === 6) {
        ctx.save();
        pathWingUpper(ctx, side); ctx.clip();
        const sheen = ctx.createLinearGradient(0, -55, side*42, 0);
        sheen.addColorStop(0, "rgba(255,255,255,.42)");
        sheen.addColorStop(.25, "rgba(54,210,255,.25)");
        sheen.addColorStop(.65, "rgba(0,35,180,.08)");
        sheen.addColorStop(1, "rgba(255,255,255,.18)");
        ctx.fillStyle = sheen;
        ctx.fillRect(side*0, -60, side*55, 65);
        ctx.restore();
      }

      // Upper wing bands and spots
      ctx.save();
      pathWingUpper(ctx, side); ctx.clip();
      ctx.strokeStyle = idx % 5 === 0 ? "rgba(255,235,110,.75)" : "rgba(20,18,20,.55)";
      ctx.lineWidth = idx % 3 === 0 ? 2.2 : 1;
      ctx.beginPath();
      ctx.moveTo(side*10,-5);
      ctx.quadraticCurveTo(side*25,-20,side*47,-35);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(side*19,-39);
      ctx.quadraticCurveTo(side*31,-29,side*45,-24);
      ctx.stroke();
      for (let j=0;j<3;j++) {
        ctx.fillStyle = idx % 2 ? p[2] : "#f0d85c";
        ctx.beginPath();
        ctx.arc(side*(22+j*8), -34+j*4, 2.1, 0, Math.PI*2);
        ctx.fill();
      }
      ctx.restore();
      vein(ctx, side, true);

      // Lower wing
      pathWingLower(ctx, side);
      const g2 = ctx.createLinearGradient(0, 2, side*34, 50);
      g2.addColorStop(0, p[3]);
      g2.addColorStop(.45, p[2]);
      g2.addColorStop(1, p[0]);
      ctx.fillStyle = g2;
      ctx.fill();
      ctx.strokeStyle = "#1b2024";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.save();
      pathWingLower(ctx, side); ctx.clip();
      ctx.strokeStyle = "rgba(255,220,100,.55)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(side*7,7); ctx.quadraticCurveTo(side*24,22,side*31,39); ctx.stroke();
      ctx.restore();
      vein(ctx, side, false);

      // Eyespots on lower wings
      if (idx % 3 !== 2) {
        eyespot(ctx, side*22, 29, 6.2, ["#f6d85c", "#d96824", "#25202a", "#101418"]);
      }
      if (idx % 5 === 1) {
        eyespot(ctx, side*32, 16, 3.2, ["#e8e4bc", "#8bb5b8", "#233a43", "#11191d"]);
      }
    }

    // Body
    ctx.fillStyle = "#171a1a";
    ctx.beginPath();
    ctx.ellipse(0, 10, 4.2, 25, 0, 0, Math.PI*2);
    ctx.fill();
    ctx.fillStyle = "#5c6255";
    for (let i=0;i<7;i++) {
      ctx.beginPath();
      ctx.ellipse(0, -2+i*5.2, 3.1, 2, 0, 0, Math.PI*2);
      ctx.fill();
    }
    ctx.fillStyle = "#252829";
    ctx.beginPath(); ctx.arc(0,-17,5,0,Math.PI*2); ctx.fill();

    // Antennae
    ctx.strokeStyle = "#202326";
    ctx.lineWidth = .8;
    ctx.beginPath();
    ctx.moveTo(-2,-20); ctx.quadraticCurveTo(-10,-34,-14,-37);
    ctx.moveTo(2,-20); ctx.quadraticCurveTo(10,-34,14,-37);
    ctx.stroke();
    ctx.fillStyle = "#1c2020";
    ctx.beginPath(); ctx.arc(-14,-37,1.5,0,Math.PI*2); ctx.arc(14,-37,1.5,0,Math.PI*2); ctx.fill();

    ctx.restore();

    // Label
    ctx.save();
    ctx.textAlign = "center";
    ctx.fillStyle = "#302d28";
    ctx.font = "italic 8.5px Georgia, serif";
    ctx.fillText(names[idx], x, y + 68);
    ctx.fillStyle = "#756a58";
    ctx.font = "7px Georgia, serif";
    ctx.fillText(String(idx+1).padStart(2,"0"), x, y + 77);
    ctx.restore();
  }

  // Grid: 6 columns x 4 rows
  const cols = 6, rows = 4;
  const left = 57, top = 116, cellW = 151, cellH = 202;
  for (let i = 0; i < 24; i++) {
    const col = i % cols, row = Math.floor(i / cols);
    const x = left + col * cellW + cellW / 2;
    const y = top + row * cellH + 62;
    drawButterfly(x, y, i);
  }

  // Subtle plate footer
  ctx.fillStyle = "#655b4b";
  ctx.font = "9px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("PLATE I  ·  ORDER LEPIDOPTERA  ·  FAMILY NYMPHALIDAE · PAPILIONIDAE · HELICONIIDAE", 512, 978);
}