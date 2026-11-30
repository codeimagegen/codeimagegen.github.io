async function render(stage) {
  const W = 1024, H = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  canvas.style.borderRadius = "2px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const rand = (() => {
    let s = 94721;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  })();

  function grad(x0, y0, x1, y1, stops) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(([p, c]) => g.addColorStop(p, c));
    return g;
  }

  function poly(points, fill, stroke, line = 1) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = line;
      ctx.stroke();
    }
  }

  function cloud(x, y, sx, sy, alpha) {
    const g = ctx.createRadialGradient(x, y, 5, x, y, sx);
    g.addColorStop(0, `rgba(255,255,255,${alpha})`);
    g.addColorStop(.55, `rgba(250,252,255,${alpha * .8})`);
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    [
      [0, 0, 1.1], [sx * .38, -sy * .12, .75], [-sx * .42, sy * .05, .72],
      [sx * .7, sy * .1, .55], [-sx * .7, sy * .12, .48]
    ].forEach(([dx, dy, sc]) => {
      ctx.beginPath();
      ctx.ellipse(x + dx, y + dy, sx * sc, sy * sc, 0, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  // Sky
  ctx.fillStyle = grad(0, 0, 0, 590, [
    [0, "#6da2c7"], [.37, "#b9d7e5"], [.72, "#e7edf0"], [1, "#f1eee4"]
  ]);
  ctx.fillRect(0, 0, W, H);

  // Clouds
  cloud(115, 153, 140, 44, .62);
  cloud(320, 99, 172, 56, .5);
  cloud(676, 153, 160, 52, .57);
  cloud(870, 95, 125, 46, .48);
  cloud(815, 286, 210, 48, .33);
  cloud(420, 250, 185, 35, .22);

  // Distant mountain haze
  poly([[0,430],[65,385],[132,404],[205,342],[265,389],[336,344],[408,418],[480,352],[554,399],[635,330],[707,400],[783,339],[855,395],[932,356],[1024,404],[1024,574],[0,574]], "#7e9eab");
  poly([[0,467],[112,420],[184,451],[252,382],[311,442],[380,414],[452,461],[551,386],[613,457],[691,415],[772,467],[860,390],[934,448],[1024,415],[1024,582],[0,582]], "#637d82");
  poly([[0,492],[93,456],[173,488],[245,424],[331,490],[404,448],[486,501],[570,438],[651,493],[741,447],[817,508],[912,430],[1024,487],[1024,613],[0,613]], "#405c57");

  // Lake
  ctx.fillStyle = grad(0, 502, 0, 686, [
    [0, "#9dbbc0"], [.3, "#759ca0"], [1, "#365e60"]
  ]);
  ctx.fillRect(0, 503, W, 205);
  for (let y = 518; y < 702; y += 7) {
    ctx.strokeStyle = `rgba(225,241,237,${Math.max(.05, .28 - (y - 518) / 900)})`;
    ctx.lineWidth = rand() * 2 + 1;
    for (let i = 0; i < 9; i++) {
      const x = rand() * W;
      const len = 18 + rand() * 90;
      ctx.beginPath();
      ctx.moveTo(x, y + rand() * 4);
      ctx.lineTo(Math.min(W, x + len), y + rand() * 4);
      ctx.stroke();
    }
  }

  // Forest banks
  function trees(baseY, minH, maxH, color, count, alpha = 1) {
    ctx.globalAlpha = alpha;
    for (let i = 0; i < count; i++) {
      const x = rand() * W;
      const h = minH + rand() * (maxH - minH);
      const w = h * (.11 + rand() * .12);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x, baseY - h);
      ctx.lineTo(x - w, baseY);
      ctx.lineTo(x + w, baseY);
      ctx.closePath();
      ctx.fill();
      if (rand() > .35) {
        ctx.fillStyle = "rgba(157,181,141,.18)";
        ctx.beginPath();
        ctx.moveTo(x - w * .15, baseY - h * .75);
        ctx.lineTo(x - w * .72, baseY - h * .05);
        ctx.lineTo(x, baseY - h * .16);
        ctx.closePath();
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }
  trees(610, 40, 104, "#38574b", 110, .8);
  trees(649, 67, 178, "#23483b", 100, .95);
  trees(708, 84, 245, "#183a30", 96, 1);

  // Deck base
  poly([[0,654],[1024,645],[1024,1024],[0,1024]], grad(0, 646, 0, 1024, [
    [0, "#855938"], [.3, "#64422c"], [1, "#332319"]
  ]));
  // Deck shadow
  ctx.fillStyle = "rgba(17,14,11,.27)";
  ctx.fillRect(0, 702, W, 322);

  // deck plank perspective
  for (let y = 680; y < 1024; y += 37 + rand() * 9) {
    ctx.strokeStyle = "rgba(24,15,10,.62)";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y + (y - 670) * .045);
    ctx.stroke();
    ctx.strokeStyle = "rgba(190,131,83,.24)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, y + 4);
    ctx.lineTo(W, y + 4 + (y - 670) * .045);
    ctx.stroke();
  }
  for (let x = -150; x < 1160; x += 105) {
    ctx.strokeStyle = "rgba(38,23,15,.42)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(512 + (x - 512) * .42, 660);
    ctx.lineTo(x, 1024);
    ctx.stroke();
  }
  // wood grain
  ctx.lineCap = "round";
  for (let i = 0; i < 115; i++) {
    const y = 693 + rand() * 331;
    const x = rand() * W;
    ctx.strokeStyle = `rgba(205,141,85,${.035 + rand() * .085})`;
    ctx.lineWidth = .8 + rand() * 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + 45, y - 5, x + 105, y + 7, x + 180, y + rand() * 5 - 2);
    ctx.stroke();
  }

  // Hot tub body shadow
  ctx.save();
  ctx.filter = "blur(12px)";
  ctx.fillStyle = "rgba(15,12,10,.52)";
  ctx.beginPath();
  ctx.ellipse(515, 875, 397, 112, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Tub exterior - rounded large perspective panel
  const outer = [[104,687],[891,681],[945,756],[915,938],[829,990],[185,991],[94,932],[73,759]];
  poly(outer, grad(0, 680, 0, 1000, [
    [0, "#353a38"], [.16, "#77817d"], [.5, "#4c5451"], [1, "#222825"]
  ]), "#1b211f", 8);

  // Vertical panels
  for (let x = 132; x < 905; x += 74) {
    const top = 697 + (x - 512) * -.007;
    const bot = 975;
    ctx.fillStyle = "rgba(8,15,14,.17)";
    ctx.fillRect(x, top, 9, bot - top);
    ctx.fillStyle = "rgba(206,221,210,.08)";
    ctx.fillRect(x + 10, top + 8, 2, bot - top - 24);
  }
  ctx.strokeStyle = "rgba(184,199,190,.35)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(107, 697); ctx.quadraticCurveTo(508, 721, 891, 690); ctx.stroke();

  // Top lip
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(103, 682);
  ctx.quadraticCurveTo(132, 605, 227, 588);
  ctx.lineTo(787, 584);
  ctx.quadraticCurveTo(884, 598, 912, 679);
  ctx.quadraticCurveTo(887, 751, 803, 768);
  ctx.lineTo(206, 772);
  ctx.quadraticCurveTo(121, 749, 103, 682);
  ctx.closePath();
  ctx.fillStyle = grad(0, 580, 0, 775, [
    [0, "#aeb5ae"], [.2, "#505957"], [.52, "#252d2b"], [.7, "#737d78"], [1, "#252b29"]
  ]);
  ctx.fill();
  ctx.strokeStyle = "#18201e";
  ctx.lineWidth = 9;
  ctx.stroke();

  // Inner cavity
  ctx.beginPath();
  ctx.moveTo(151, 675);
  ctx.quadraticCurveTo(177, 630, 245, 620);
  ctx.lineTo(756, 615);
  ctx.quadraticCurveTo(830, 622, 864, 676);
  ctx.quadraticCurveTo(840, 724, 779, 735);
  ctx.lineTo(230, 739);
  ctx.quadraticCurveTo(168, 727, 151, 675);
  ctx.closePath();
  ctx.fillStyle = "#152525";
  ctx.fill();

  // Water
  ctx.beginPath();
  ctx.moveTo(173, 675);
  ctx.quadraticCurveTo(202, 641, 257, 635);
  ctx.lineTo(745, 630);
  ctx.quadraticCurveTo(804, 639, 841, 677);
  ctx.quadraticCurveTo(816, 709, 762, 716);
  ctx.lineTo(244, 720);
  ctx.quadraticCurveTo(192, 712, 173, 675);
  ctx.closePath();
  ctx.fillStyle = grad(0, 628, 0, 725, [
    [0, "#83afb4"], [.28, "#477d82"], [.68, "#285d63"], [1, "#14393e"]
  ]);
  ctx.fill();

  // Water shine / ripples
  ctx.save();
  ctx.clip();
  for (let i = 0; i < 42; i++) {
    const y = 645 + rand() * 67;
    const x = 180 + rand() * 640;
    ctx.strokeStyle = `rgba(218,244,238,${.08 + rand() * .17})`;
    ctx.lineWidth = 1 + rand() * 3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + 34, y - 5, x + 63, y + 5, x + 110 + rand() * 60, y);
    ctx.stroke();
  }
  ctx.restore();

  // Headrests
  [[259,646],[463,636],[667,635]].forEach(([x,y]) => {
    ctx.fillStyle = "#192220";
    ctx.beginPath();
    ctx.roundRect(x, y, 101, 25, 10);
    ctx.fill();
    ctx.fillStyle = "rgba(148,162,157,.22)";
    ctx.fillRect(x + 11, y + 4, 78, 3);
  });

  // Jets
  [[285,689],[372,670],[540,686],[649,663],[755,686]].forEach(([x,y]) => {
    ctx.fillStyle = "#1b2b2b";
    ctx.beginPath(); ctx.arc(x,y,11,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle = "#9db9b6";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(x,y,7,0,Math.PI*2); ctx.stroke();
  });

  // Steam
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  for (let i = 0; i < 13; i++) {
    const x = 210 + rand() * 590;
    const y = 615 + rand() * 35;
    ctx.strokeStyle = `rgba(244,249,244,${.07 + rand() * .11})`;
    ctx.lineWidth = 10 + rand() * 13;
    ctx.filter = "blur(8px)";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x - 18, y - 30, x + 24, y - 67, x + rand() * 22 - 11, y - 110 - rand() * 65);
    ctx.stroke();
  }
  ctx.restore();

  // Front badge
  ctx.fillStyle = "#1a201e";
  ctx.beginPath();
  ctx.roundRect(433, 804, 164, 53, 8);
  ctx.fill();
  ctx.strokeStyle = "rgba(167,182,169,.42)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "#e7ece3";
  ctx.font = "600 23px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("ARCTIC SPAS", 515, 837);
  ctx.font = "11px Arial, sans-serif";
  ctx.fillStyle = "#9bac9f";
  ctx.fillText("CANADIAN HOT TUBS", 515, 851);

  // Small hardware highlights
  ctx.fillStyle = "rgba(220,230,219,.25)";
  ctx.fillRect(120, 760, 5, 146);
  ctx.fillRect(899, 760, 5, 146);

  // Vignette
  const vg = ctx.createRadialGradient(512, 500, 350, 512, 500, 790);
  vg.addColorStop(.66, "rgba(0,0,0,0)");
  vg.addColorStop(1, "rgba(7,13,12,.32)");
  ctx.fillStyle = vg;
  ctx.fillRect(0,0,W,H);
}