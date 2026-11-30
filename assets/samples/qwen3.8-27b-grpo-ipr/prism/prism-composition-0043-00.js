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
    let s = 918273;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  })();

  function path(points, fill, stroke, width = 1) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }

  function ellipse(x, y, rx, ry, fill, stroke, width = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }

  function tree(x, base, h, w, color, trunk) {
    ctx.fillStyle = trunk || "#3a2e25";
    ctx.fillRect(x - w * .035, base - h * .45, w * .07, h * .48);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, base - h);
    ctx.lineTo(x - w * .28, base - h * .55);
    ctx.lineTo(x - w * .12, base - h * .55);
    ctx.lineTo(x - w * .42, base - h * .22);
    ctx.lineTo(x - w * .18, base - h * .22);
    ctx.lineTo(x - w * .5, base);
    ctx.lineTo(x + w * .5, base);
    ctx.lineTo(x + w * .18, base - h * .22);
    ctx.lineTo(x + w * .42, base - h * .22);
    ctx.lineTo(x + w * .12, base - h * .55);
    ctx.lineTo(x + w * .28, base - h * .55);
    ctx.closePath();
    ctx.fill();
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 285);
  sky.addColorStop(0, "#7eb8d4");
  sky.addColorStop(.45, "#b8d8e3");
  sky.addColorStop(1, "#e8e4d5");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 290);

  // Clouds
  ctx.globalAlpha = .72;
  [[72,62,48,13],[125,54,38,16],[188,78,55,14],[390,48,62,15],[445,72,48,12],[285,35,35,10]].forEach(([x,y,rx,ry]) => {
    ellipse(x, y, rx, ry, "#f7f8f4");
    ellipse(x-rx*.35, y+3, rx*.55, ry*.75, "#f7f8f4");
    ellipse(x+rx*.35, y+2, rx*.5, ry*.8, "#f7f8f4");
  });
  ctx.globalAlpha = .25;
  [[30,112,70,8],[220,105,90,10],[420,115,80,9]].forEach(([x,y,rx,ry]) => ellipse(x,y,rx,ry,"#ffffff"));
  ctx.globalAlpha = 1;

  // Distant mountains
  path([[0,218],[45,178],[78,198],[125,145],[168,190],[218,132],[267,188],[315,151],[355,193],[405,125],[455,181],[512,145],[512,270],[0,270]], "#718b91");
  path([[0,225],[48,188],[78,207],[125,158],[145,181],[168,193],[218,143],[242,174],[267,190],[315,160],[337,184],[355,198],[405,137],[430,170],[455,188],[512,153],[512,270],[0,270]], "#526f76");
  ctx.globalAlpha = .45;
  path([[105,170],[125,145],[143,174],[132,166],[125,177],[118,164]], "#d8e2df");
  path([[198,157],[218,132],[242,174],[226,158],[218,169],[211,153]], "#dce5e1");
  path([[385,151],[405,125],[430,170],[414,151],[405,163],[398,148]], "#dce5e1");
  ctx.globalAlpha = 1;

  // Valley forest
  const valley = ctx.createLinearGradient(0, 205, 0, 340);
  valley.addColorStop(0, "#4d704f");
  valley.addColorStop(1, "#294b39");
  ctx.fillStyle = valley;
  ctx.fillRect(0, 210, W, 135);

  // Lake
  path([[0,278],[80,267],[165,273],[245,263],[330,270],[410,258],[512,267],[512,337],[0,337]], "#7eaeb0");
  ctx.globalAlpha = .35;
  for (let i = 0; i < 22; i++) {
    const y = 275 + i * 2.5;
    ctx.strokeStyle = i % 3 === 0 ? "#d4e3df" : "#4d8588";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(rand() * 80, y);
    ctx.lineTo(512 - rand() * 60, y + rand() * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Forest layers
  for (let i = 0; i < 90; i++) {
    const x = rand() * 512;
    const base = 275 + rand() * 75;
    const h = 25 + rand() * 55;
    tree(x, base, h, h * (.35 + rand() * .2), rand() > .5 ? "#315941" : "#3d6848", "#3b3428");
  }
  for (let i = 0; i < 45; i++) {
    const x = rand() * 512;
    const base = 315 + rand() * 45;
    const h = 35 + rand() * 65;
    tree(x, base, h, h * .42, "#234832", "#302a22");
  }

  // Deck edge and railing
  ctx.fillStyle = "#5a3825";
  ctx.fillRect(0, 337, 512, 12);
  ctx.fillStyle = "#8b5a37";
  ctx.fillRect(0, 337, 512, 5);

  // Railing posts
  ctx.fillStyle = "#6b432b";
  [18, 112, 207, 302, 397, 492].forEach(x => {
    ctx.fillRect(x, 285, 7, 62);
    ctx.fillStyle = "#9b6840";
    ctx.fillRect(x, 285, 3, 62);
    ctx.fillStyle = "#6b432b";
  });
  ctx.fillStyle = "#75482d";
  ctx.fillRect(0, 291, 512, 6);
  ctx.fillStyle = "#a26d43";
  ctx.fillRect(0, 291, 512, 2);
  ctx.fillStyle = "#6b432b";
  ctx.fillRect(0, 318, 512, 5);

  // Deck planks
  const deck = ctx.createLinearGradient(0, 348, 0, 512);
  deck.addColorStop(0, "#9b6840");
  deck.addColorStop(1, "#6e4329");
  ctx.fillStyle = deck;
  ctx.fillRect(0, 349, 512, 163);

  ctx.strokeStyle = "rgba(55,31,18,.55)";
  ctx.lineWidth = 2;
  for (let y = 365; y < 512; y += 22) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y + 8); ctx.stroke();
  }
  for (let x = -80; x < 600; x += 58) {
    ctx.beginPath(); ctx.moveTo(256, 349); ctx.lineTo(x, 512); ctx.stroke();
  }
  ctx.globalAlpha = .18;
  for (let i = 0; i < 120; i++) {
    ctx.strokeStyle = i % 2 ? "#d49a62" : "#3d2417";
    ctx.lineWidth = .5;
    const y = 350 + rand() * 162;
    ctx.beginPath(); ctx.moveTo(rand()*512, y); ctx.lineTo(rand()*512, y + rand()*2); ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Hot tub shadow
  ellipse(258, 466, 178, 38, "rgba(30,18,12,.42)");

  // Hot tub outer body
  const tubBody = ctx.createLinearGradient(0, 365, 0, 485);
  tubBody.addColorStop(0, "#8b6040");
  tubBody.addColorStop(.35, "#6e472e");
  tubBody.addColorStop(1, "#432b20");
  path([[91,382],[112,365],[378,365],[421,386],[407,462],[378,480],[137,480],[103,462]], tubBody, "#3b261c", 3);

  // Wooden paneling
  ctx.strokeStyle = "rgba(35,20,13,.55)";
  ctx.lineWidth = 2;
  for (let x = 115; x < 410; x += 22) {
    ctx.beginPath();
    ctx.moveTo(x, 390);
    ctx.lineTo(x + (x < 256 ? -3 : 3), 466);
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(190,130,78,.35)";
  ctx.lineWidth = 1;
  for (let x = 120; x < 405; x += 22) {
    ctx.beginPath(); ctx.moveTo(x+2, 393); ctx.lineTo(x+1, 460); ctx.stroke();
  }

  // Tub rim
  ellipse(256, 383, 166, 48, "#3b281e");
  ellipse(256, 379, 163, 45, "#b08358", "#4a3021", 3);
  ellipse(256, 378, 148, 36, "#29251f");
  ellipse(256, 376, 141, 31, "#5e8e91");

  // Water
  const water = ctx.createRadialGradient(256, 370, 10, 256, 378, 145);
  water.addColorStop(0, "#b8d8d2");
  water.addColorStop(.45, "#6fa8a8");
  water.addColorStop(1, "#315e65");
  ellipse(256, 376, 139, 29, water);

  // Water ripples
  ctx.globalAlpha = .55;
  for (let i = 0; i < 18; i++) {
    ctx.strokeStyle = i % 2 ? "#d4eee5" : "#285e68";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(256 + (rand()-.5)*20, 376 + (rand()-.5)*8, 25 + rand()*75, 3 + rand()*7, 0, 0, Math.PI*2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Seating ledges
  ctx.fillStyle = "#c39a6d";
  ctx.beginPath();
  ctx.arc(256, 378, 128, Math.PI * 1.08, Math.PI * 1.92);
  ctx.lineWidth = 10;
  ctx.strokeStyle = "#c39a6d";
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(256, 378, 128, Math.PI * .08, Math.PI * .92);
  ctx.strokeStyle = "#c39a6d";
  ctx.stroke();

  // Control panel
  ctx.fillStyle = "#2b2927";
  ctx.fillRect(365, 397, 31, 22);
  ctx.fillStyle = "#161a19";
  ctx.fillRect(368, 400, 25, 12);
  ctx.fillStyle = "#79c4a8";
  ctx.fillRect(371, 403, 8, 3);
  ctx.fillStyle = "#d4a847";
  ctx.fillRect(382, 403, 7, 3);
  ellipse(380, 416, 3, 2, "#d8d8d0");

  // Steam
  ctx.globalAlpha = .22;
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 3;
  for (let i = 0; i < 7; i++) {
    const x = 170 + i * 27;
    ctx.beginPath();
    ctx.moveTo(x, 355);
    ctx.bezierCurveTo(x - 10, 340, x + 12, 328, x + 2, 310);
    ctx.bezierCurveTo(x - 5, 298, x + 8, 290, x + 4, 278);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Foreground warmth
  const vignette = ctx.createRadialGradient(256, 270, 180, 256, 270, 390);
  vignette.addColorStop(.65, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(20,12,8,.22)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}