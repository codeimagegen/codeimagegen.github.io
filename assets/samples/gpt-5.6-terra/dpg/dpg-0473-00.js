async function render(stage) {
  const W = 512, H = 512, dpr = Math.max(1, window.devicePixelRatio || 1);
  stage.innerHTML = "";
  stage.style.cssText = "position:relative;overflow:hidden;width:512px;height:512px;background:#2b8fc1;";
  const canvas = document.createElement("canvas");
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  let seed = 11831;
  const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const lerp = (a, b, t) => a + (b - a) * t;

  function path(points, close = true) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    if (close) ctx.closePath();
  }

  function smoothPath(points, close = true) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length - 1; i++) {
      const mx = (points[i][0] + points[i + 1][0]) / 2;
      const my = (points[i][1] + points[i + 1][1]) / 2;
      ctx.quadraticCurveTo(points[i][0], points[i][1], mx, my);
    }
    if (close) {
      const p = points.length - 1;
      ctx.quadraticCurveTo(points[p][0], points[p][1], points[0][0], points[0][1]);
      ctx.closePath();
    }
  }

  // Sky and distant atmosphere
  const sky = ctx.createLinearGradient(0, 0, 0, 190);
  sky.addColorStop(0, "#c8edf2");
  sky.addColorStop(.45, "#91d4ea");
  sky.addColorStop(1, "#4aa6cc");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Subtle cloud wisps
  ctx.save();
  ctx.globalAlpha = 0.22;
  ctx.filter = "blur(10px)";
  for (let i = 0; i < 15; i++) {
    ctx.fillStyle = "#efffff";
    ctx.beginPath();
    ctx.ellipse(40 + i * 38 + rand() * 25, 22 + rand() * 60, 32 + rand() * 36, 4 + rand() * 8, -.12, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Water base
  const water = ctx.createLinearGradient(0, 104, 0, H);
  water.addColorStop(0, "#319cc8");
  water.addColorStop(.34, "#158cbd");
  water.addColorStop(.72, "#187eae");
  water.addColorStop(1, "#0d6f9e");
  ctx.fillStyle = water;
  ctx.fillRect(0, 102, W, H - 102);

  // Reflected sky glow
  const glow = ctx.createRadialGradient(270, 160, 10, 270, 190, 330);
  glow.addColorStop(0, "rgba(187,241,247,.40)");
  glow.addColorStop(.45, "rgba(94,197,222,.18)");
  glow.addColorStop(1, "rgba(35,137,180,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 104, W, H);

  // Distant wooded bank
  const distant = [[0,104],[0,76],[18,73],[37,77],[55,66],[71,70],[86,55],[106,61],[125,49],[145,54],[165,43],[184,54],[204,47],[225,62],[247,58],[267,64],[289,53],[310,61],[332,49],[352,54],[374,43],[396,51],[415,43],[434,54],[453,48],[472,58],[492,53],[512,62],[512,111]];
  const dg = ctx.createLinearGradient(0, 42, 0, 112);
  dg.addColorStop(0, "#215f3b");
  dg.addColorStop(.48, "#287749");
  dg.addColorStop(1, "#155c46");
  ctx.fillStyle = dg;
  smoothPath(distant);
  ctx.fill();

  // Individual foliage crowns
  for (let i = 0; i < 120; i++) {
    const x = i * 4.7 + rand() * 7;
    const y = 50 + rand() * 42 - Math.sin(i * .31) * 8;
    const r = 5 + rand() * 10;
    const colors = ["#155638", "#286d3a", "#377d42", "#4d9149", "#1b603c", "#6ba34e"];
    ctx.fillStyle = colors[(rand() * colors.length) | 0];
    ctx.globalAlpha = .92;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Far shoreline
  ctx.fillStyle = "#144f43";
  ctx.fillRect(0, 101, W, 7);
  ctx.fillStyle = "rgba(184,209,115,.55)";
  ctx.fillRect(0, 106, W, 2);

  // Reflections of distant trees
  ctx.save();
  ctx.globalAlpha = .23;
  ctx.filter = "blur(1px)";
  for (let i = 0; i < 100; i++) {
    const x = i * 5.5 + rand() * 8;
    const h = 16 + rand() * 67;
    const w = 4 + rand() * 8;
    const rg = ctx.createLinearGradient(0, 109, 0, 109 + h);
    rg.addColorStop(0, "#1e704a");
    rg.addColorStop(1, "rgba(28,117,91,0)");
    ctx.fillStyle = rg;
    ctx.fillRect(x, 109, w, h);
  }
  ctx.restore();

  // Fine lake ripples
  ctx.save();
  ctx.lineCap = "round";
  for (let i = 0; i < 340; i++) {
    const y = 112 + rand() * 312;
    const x = rand() * 512;
    const len = 8 + rand() * (y / 512) * 54;
    ctx.strokeStyle = rand() > .54 ? `rgba(201,244,243,${.035 + rand() * .12})` : `rgba(1,69,109,${.025 + rand() * .08})`;
    ctx.lineWidth = .35 + rand() * 1.05;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * .48, y + (rand() - .5) * 1.3, x + len, y + (rand() - .5) * 1.4);
    ctx.stroke();
  }
  ctx.restore();

  // Left near bank
  const leftBank = [[0,130],[13,126],[25,137],[34,153],[46,163],[59,180],[62,199],[76,217],[79,241],[91,262],[95,284],[107,302],[103,326],[115,350],[108,384],[124,414],[117,455],[101,481],[91,512],[0,512]];
  const lb = ctx.createLinearGradient(0, 118, 126, 490);
  lb.addColorStop(0, "#3e843a");
  lb.addColorStop(.26, "#6a9a3b");
  lb.addColorStop(.54, "#506c2e");
  lb.addColorStop(1, "#2f4827");
  ctx.fillStyle = lb;
  smoothPath(leftBank);
  ctx.fill();

  // Right near bank
  const rightBank = [[512,126],[494,131],[483,149],[469,164],[465,184],[451,197],[449,218],[433,239],[434,264],[418,291],[425,318],[411,344],[420,370],[403,399],[410,423],[396,455],[401,483],[389,512],[512,512]];
  const rb = ctx.createLinearGradient(401, 134, 512, 500);
  rb.addColorStop(0, "#4d8d41");
  rb.addColorStop(.4, "#637d32");
  rb.addColorStop(1, "#314425");
  ctx.fillStyle = rb;
  smoothPath(rightBank);
  ctx.fill();

  // Shore stones / grass texture
  function bankTexture(side) {
    const left = side === "left";
    for (let i = 0; i < 245; i++) {
      const y = 130 + rand() * 378;
      const edge = left ? (55 + (y - 130) * .14) : (457 - (y - 130) * .14);
      const x = left ? rand() * Math.max(8, edge) : edge + rand() * Math.max(8, 512 - edge);
      const green = ["#274f2b", "#3e692d", "#769842", "#90ab50", "#1c472a", "#577b32"][(rand() * 6) | 0];
      ctx.fillStyle = green;
      ctx.globalAlpha = .52 + rand() * .38;
      ctx.beginPath();
      ctx.ellipse(x, y, 1 + rand() * 4, .7 + rand() * 2.5, rand() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  bankTexture("left");
  bankTexture("right");
  ctx.globalAlpha = 1;

  // Shore edge highlights
  ctx.strokeStyle = "rgba(171,185,87,.72)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(2,130); ctx.bezierCurveTo(47,147,59,201,82,247); ctx.bezierCurveTo(96,283,105,321,111,362); ctx.bezierCurveTo(118,408,106,465,91,511);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(510,127); ctx.bezierCurveTo(469,163,456,207,442,249); ctx.bezierCurveTo(428,297,421,348,413,391); ctx.bezierCurveTo(405,439,401,480,389,512);
  ctx.stroke();

  // Boat renderer
  function boat(cx, cy, scale, angle, hue) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.scale(scale, scale);

    // soft reflection/shadow
    ctx.save();
    ctx.translate(3, 11);
    ctx.scale(1, .38);
    ctx.filter = "blur(4px)";
    ctx.fillStyle = "rgba(4,47,63,.35)";
    ctx.beginPath();
    ctx.ellipse(0, 0, 87, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Outer hull silhouette, bow at right
    ctx.shadowColor = "rgba(0,30,25,.55)";
    ctx.shadowBlur = 9;
    ctx.shadowOffsetY = 6;
    const hull = [[-91,0],[-76,-16],[-43,-24],[23,-27],[61,-20],[91,-2],[65,16],[27,25],[-45,25],[-77,17]];
    const g = ctx.createLinearGradient(0,-28,0,29);
    g.addColorStop(0, "#2b170d");
    g.addColorStop(.30, hue || "#5b2f19");
    g.addColorStop(.56, "#24150e");
    g.addColorStop(1, "#100e0a");
    ctx.fillStyle = g;
    smoothPath(hull);
    ctx.fill();
    ctx.shadowColor = "transparent";

    // Gloss along rim
    ctx.strokeStyle = "#b36f37";
    ctx.lineWidth = 2.2;
    ctx.globalAlpha = .78;
    ctx.beginPath();
    ctx.moveTo(-85,-1); ctx.quadraticCurveTo(-56,-23,-18,-23); ctx.quadraticCurveTo(46,-27,85,-3); ctx.quadraticCurveTo(56,20,18,21); ctx.quadraticCurveTo(-51,23,-84,10);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Interior well
    const inner = [[-73,0],[-57,-12],[-27,-17],[26,-18],[66,-4],[49,9],[18,16],[-42,15],[-67,8]];
    const ig = ctx.createLinearGradient(0,-18,0,17);
    ig.addColorStop(0, "#160f0b");
    ig.addColorStop(.65, "#342017");
    ig.addColorStop(1, "#6a371e");
    ctx.fillStyle = ig;
    smoothPath(inner);
    ctx.fill();

    // inner side highlights
    ctx.strokeStyle = "rgba(189,111,54,.75)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-70,-1); ctx.quadraticCurveTo(-34,-15,23,-15); ctx.quadraticCurveTo(51,-14,66,-4);
    ctx.stroke();

    // bench seats
    for (const x of [-38, -3, 31]) {
      ctx.save();
      ctx.translate(x, 0);
      ctx.rotate(.035);
      const seat = ctx.createLinearGradient(0,-5,0,6);
      seat.addColorStop(0, "#bd7437");
      seat.addColorStop(.45, "#713a1f");
      seat.addColorStop(1, "#2f1a11");
      ctx.fillStyle = seat;
      ctx.fillRect(-5, -15, 10, 29);
      ctx.strokeStyle = "rgba(220,148,76,.52)";
      ctx.lineWidth = .8;
      ctx.strokeRect(-5, -15, 10, 29);
      ctx.restore();
    }

    // wood grain
    ctx.save();
    ctx.clip();
    for (let i = 0; i < 17; i++) {
      ctx.strokeStyle = i % 2 ? "rgba(223,132,60,.18)" : "rgba(15,8,4,.25)";
      ctx.lineWidth = .45 + rand() * .75;
      ctx.beginPath();
      ctx.moveTo(-77 + rand()*7, -16 + rand()*35);
      ctx.bezierCurveTo(-30,-17 + rand()*33, 30,-22 + rand()*41, 80, -8 + rand()*24);
      ctx.stroke();
    }
    ctx.restore();

    // oars resting inside
    function oar(y, flip) {
      ctx.save();
      ctx.rotate(flip ? -.12 : .10);
      ctx.strokeStyle = "#a4612e";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-53, y);
      ctx.lineTo(56, y + 4);
      ctx.stroke();
      ctx.fillStyle = "#c68847";
      path([[53,y],[70,y-7],[80,y-3],[67,y+7]], true);
      ctx.fill();
      ctx.strokeStyle = "rgba(61,29,11,.5)";
      ctx.lineWidth = .7;
      ctx.stroke();
      ctx.restore();
    }
    oar(-5, false);
    oar(7, true);

    // edge rivets
    for (let x = -58; x < 63; x += 18) {
      ctx.fillStyle = "#d0944f";
      ctx.beginPath();
      ctx.arc(x, x % 36 ? -18 : 18, 1.2, 0, Math.PI*2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Water shadows beneath clustered boats
  ctx.save();
  ctx.filter = "blur(7px)";
  ctx.fillStyle = "rgba(0,43,61,.30)";
  ctx.ellipse(263, 375, 138, 20, -.12, 0, Math.PI * 2);
  ctx.ellipse(292, 287, 118, 15, -.08, 0, Math.PI * 2);
  ctx.restore();

  // Boats, arranged along lower shore
  boat(245, 304, .82, -.15, "#63391f");
  boat(303, 367, 1.00, .16, "#4e2a18");
  boat(202, 421, .91, -.25, "#663719");

  // Foreground reeds
  ctx.save();
  ctx.lineCap = "round";
  for (let i = 0; i < 28; i++) {
    const x = 5 + rand()*105;
    const y = 512;
    ctx.strokeStyle = ["#294d28","#476b2e","#718a3c","#93a74d"][(rand()*4)|0];
    ctx.lineWidth = .7 + rand()*1.8;
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.quadraticCurveTo(x + (rand()-.5)*20, y-30-rand()*65, x+(rand()-.5)*32, y-55-rand()*100);
    ctx.stroke();
  }
  for (let i = 0; i < 24; i++) {
    const x = 400 + rand()*112;
    const y = 512;
    ctx.strokeStyle = ["#2b5028","#4d6f31","#798d42","#9aad50"][(rand()*4)|0];
    ctx.lineWidth = .7 + rand()*1.7;
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.quadraticCurveTo(x + (rand()-.5)*18, y-35-rand()*63, x+(rand()-.5)*25, y-65-rand()*90);
    ctx.stroke();
  }
  ctx.restore();

  // Warm overall sunlight glaze
  const vignette = ctx.createRadialGradient(250, 225, 120, 256, 260, 390);
  vignette.addColorStop(.68, "rgba(255,255,220,0)");
  vignette.addColorStop(1, "rgba(8,39,35,.22)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}