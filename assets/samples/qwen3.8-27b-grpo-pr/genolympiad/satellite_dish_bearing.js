async function render(stage) {
  const canvas = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  const W = 512, H = 512;
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#73a9cf");
  sky.addColorStop(.54, "#b8d2dd");
  sky.addColorStop(1, "#e5e4d6");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  function cloud(x, y, s, a) {
    ctx.save();
    ctx.globalAlpha = a;
    ctx.filter = `blur(${3 * s}px)`;
    const g = ctx.createRadialGradient(x, y, 2, x, y, 70 * s);
    g.addColorStop(0, "white");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, 75 * s, 20 * s, -.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  cloud(85, 92, .8, .38);
  cloud(405, 125, 1.05, .28);
  cloud(278, 52, .55, .2);

  function poly(points, fill, stroke) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.stroke(); }
  }

  // Distant Berlin skyline
  const buildings = [
    [0,302,42,76,"#778b8c"], [39,281,55,97,"#667b7d"], [88,315,68,63,"#8a9690"],
    [143,272,80,106,"#687d80"], [198,304,112,74,"#829090"], [252,260,132,118,"#657b7e"],
    [303,292,342,86,"#7b8887"], [349,255,393,123,"#607679"], [390,296,438,82,"#7c8985"],
    [432,271,478,107,"#687b7d"], [473,292,512,86,"#84908c"]
  ];
  buildings.forEach(([x,y,w,h,c]) => {
    ctx.fillStyle = c;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "rgba(235,225,177,.48)";
    for (let yy = y + 13; yy < y + h - 5; yy += 14) {
      for (let xx = x + 8; xx < x + w - 5; xx += 13) {
        if ((xx + yy) % 3 !== 0) ctx.fillRect(xx, yy, 5, 7);
      }
    }
  });
  // TV tower
  ctx.strokeStyle = "#536c70";
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(367, 255); ctx.lineTo(370, 137); ctx.stroke();
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(370,157); ctx.lineTo(370,132); ctx.stroke();
  ctx.fillStyle = "#5c7375";
  ctx.beginPath(); ctx.ellipse(370, 151, 10, 7, 0, 0, Math.PI*2); ctx.fill();

  // Rooftop plane
  poly([[0,352],[512,330],[512,512],[0,512]], "#a8a59a");
  poly([[0,352],[512,330],[512,359],[0,382]], "#d0cbc0");
  ctx.fillStyle = "rgba(70,72,68,.28)";
  ctx.fillRect(0, 379, 512, 7);

  // Roof seams and tiles
  ctx.strokeStyle = "rgba(87,85,78,.28)";
  ctx.lineWidth = 1;
  for (let x = -100; x < 620; x += 34) {
    ctx.beginPath(); ctx.moveTo(x, 385); ctx.lineTo(x + 110, 512); ctx.stroke();
  }
  for (let y = 400; y < 512; y += 28) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y - 18); ctx.stroke();
  }

  // HVAC equipment
  ctx.fillStyle = "#777d79";
  ctx.fillRect(32, 350, 54, 31);
  ctx.fillStyle = "#c2c0b5";
  ctx.fillRect(37, 345, 44, 10);
  ctx.strokeStyle = "#555d5a"; ctx.lineWidth = 2;
  ctx.strokeRect(32, 350, 54, 31);
  ctx.fillStyle = "#666e6b";
  ctx.fillRect(105, 365, 30, 22);
  ctx.fillStyle = "#d0cec2";
  ctx.fillRect(109, 360, 22, 8);

  // Compass rose shadow
  ctx.save();
  ctx.translate(386, 421);
  ctx.rotate(-.055);
  ctx.fillStyle = "rgba(35,38,37,.25)";
  ctx.beginPath(); ctx.ellipse(5, 8, 76, 56, 0, 0, Math.PI*2); ctx.fill();
  ctx.fillStyle = "#f3f0e4";
  ctx.beginPath(); ctx.ellipse(0, 0, 76, 57, 0, 0, Math.PI*2); ctx.fill();
  ctx.strokeStyle = "#555b58"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(0, 0, 76, 57, 0, 0, Math.PI*2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 0, 61, 44, 0, 0, Math.PI*2); ctx.stroke();

  // Compass star
  const pts = [];
  for (let i = 0; i < 16; i++) {
    const a = -Math.PI/2 + i * Math.PI/8;
    const r = i % 2 === 0 ? 43 : 12;
    pts.push([Math.cos(a)*r, Math.sin(a)*r*.78]);
  }
  poly(pts, "#d7d4c8", "#656a65");
  ctx.fillStyle = "#a83e35";
  ctx.beginPath();
  ctx.moveTo(0,-43); ctx.lineTo(6,-3); ctx.lineTo(-6,-3); ctx.closePath(); ctx.fill();

  ctx.fillStyle = "#343b39";
  ctx.font = "bold 13px Arial, sans-serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  const labels = [
    ["N",0,-49],["NE",34,-35],["E",51,0],["SE",34,35],
    ["S",0,49],["SW",-34,35],["W",-51,0],["NW",-34,-35]
  ];
  labels.forEach(([t,x,y]) => ctx.fillText(t,x,y));
  ctx.restore();

  // Dish shadow
  ctx.save();
  ctx.translate(190, 347);
  ctx.rotate(-.06);
  ctx.fillStyle = "rgba(35,38,37,.3)";
  ctx.beginPath(); ctx.ellipse(12, 48, 72, 17, 0, 0, Math.PI*2); ctx.fill();

  // Mast and base
  ctx.strokeStyle = "#4b5554"; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(0, 45); ctx.lineTo(8, -17); ctx.stroke();
  ctx.strokeStyle = "#aeb5ae"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, 45); ctx.lineTo(8, -17); ctx.stroke();
  ctx.fillStyle = "#59625f";
  ctx.fillRect(-18, 42, 38, 8);

  // Dish aimed toward south / equator: broad face tilted down toward horizon
  ctx.save();
  ctx.translate(8, -22);
  ctx.rotate(.48);
  const dish = ctx.createLinearGradient(-55, -40, 55, 45);
  dish.addColorStop(0, "#e8e9e2");
  dish.addColorStop(.45, "#b9c0bc");
  dish.addColorStop(1, "#6f7a78");
  ctx.fillStyle = dish;
  ctx.strokeStyle = "#4d5755";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(0, 0, 57, 42, 0, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();

  ctx.strokeStyle = "rgba(255,255,255,.65)";
  ctx.lineWidth = 1.5;
  for (let r = 12; r < 54; r += 11) {
    ctx.beginPath(); ctx.ellipse(0, 0, r, r * .72, 0, 0, Math.PI * 2); ctx.stroke();
  }
  // Feed arm
  ctx.strokeStyle = "#4b5554"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(42, 5); ctx.lineTo(58, 18); ctx.stroke();
  ctx.fillStyle = "#394240";
  ctx.beginPath(); ctx.ellipse(61, 20, 6, 4, .2, 0, Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.restore();

  // Aim arrow toward south, matching compass rose
  ctx.save();
  ctx.strokeStyle = "#2d6570";
  ctx.fillStyle = "#2d6570";
  ctx.lineWidth = 3.5;
  ctx.shadowColor = "rgba(255,255,255,.7)";
  ctx.shadowBlur = 3;
  ctx.beginPath();
  ctx.moveTo(224, 306);
  ctx.lineTo(286, 365);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(298, 376);
  ctx.lineTo(278, 373);
  ctx.lineTo(288, 355);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Foreground edge
  ctx.fillStyle = "rgba(255,255,255,.18)";
  ctx.fillRect(0, 380, 512, 3);
}