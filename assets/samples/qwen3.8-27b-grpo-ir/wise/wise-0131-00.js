async function render(stage) {
  const W = 512, H = 512, dpr = Math.min(devicePixelRatio || 1, 2);
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";

  const canvas = document.createElement("canvas");
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 192847;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const rr = (a, b) => a + (b - a) * rand();

  function path(points, close = true) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    if (close) ctx.closePath();
  }

  function ellipse(x, y, rx, ry, fill, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#6fa5bd");
  sky.addColorStop(.38, "#b9d0cf");
  sky.addColorStop(.66, "#f0d49a");
  sky.addColorStop(1, "#c89152");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Soft clouds
  for (let i = 0; i < 20; i++) {
    const x = rr(-30, 540), y = rr(22, 175);
    ellipse(x, y, rr(25, 80), rr(5, 15), "#f8f1d7", rr(.04, .14));
  }

  // Sun
  const sun = ctx.createRadialGradient(392, 105, 5, 392, 105, 78);
  sun.addColorStop(0, "rgba(255,250,210,.96)");
  sun.addColorStop(.22, "rgba(255,235,166,.46)");
  sun.addColorStop(1, "rgba(255,232,163,0)");
  ctx.fillStyle = sun;
  ctx.fillRect(300, 15, 190, 180);
  ellipse(392, 105, 24, 24, "#fff4c9", .9);

  // Distant mountains
  path([[0,248],[48,204],[89,226],[141,166],[194,224],[245,190],[303,232],[355,179],[413,223],[466,195],[512,224],[512,330],[0,330]]);
  const mountain = ctx.createLinearGradient(0, 170, 0, 320);
  mountain.addColorStop(0, "#81949a");
  mountain.addColorStop(1, "#a3a87d");
  ctx.fillStyle = mountain;
  ctx.fill();

  // Mountain haze
  ctx.fillStyle = "rgba(238,224,183,.26)";
  path([[0,250],[51,215],[91,237],[141,187],[192,239],[247,207],[303,250],[355,205],[413,245],[468,217],[512,242],[512,315],[0,315]]);
  ctx.fill();

  // Distant olive grove
  for (let i = 0; i < 100; i++) {
    const x = rr(0, 512), y = rr(265, 330);
    const s = rr(3, 11) * ((y - 255) / 75);
    ellipse(x, y, s * 1.5, s, ["#536d47","#617a4d","#718455","#476844"][i % 4], .72);
  }

  // Ground
  const ground = ctx.createLinearGradient(0, 295, 0, 512);
  ground.addColorStop(0, "#9e9b5c");
  ground.addColorStop(.35, "#788146");
  ground.addColorStop(1, "#40532f");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 295, W, 217);

  // Terraced hills
  ctx.save();
  ctx.strokeStyle = "rgba(221,184,104,.43)";
  ctx.lineWidth = 3;
  for (let y = 337; y < 500; y += 27) {
    ctx.beginPath();
    ctx.moveTo(-20, y);
    ctx.bezierCurveTo(85, y - 28, 160, y + 12, 253, y - 10);
    ctx.bezierCurveTo(350, y - 35, 425, y + 8, 535, y - 18);
    ctx.stroke();
  }
  ctx.restore();

  // Field rows
  ctx.save();
  ctx.strokeStyle = "rgba(48,72,35,.38)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 16; i++) {
    const bx = rr(-20, 530);
    ctx.beginPath();
    ctx.moveTo(bx, 512);
    ctx.quadraticCurveTo(bx + rr(-60, 60), 400, bx + rr(-35, 35), 305);
    ctx.stroke();
  }
  ctx.restore();

  // Ground texture
  for (let i = 0; i < 1000; i++) {
    const x = rr(0, W), y = rr(300, H);
    const len = rr(1, 7);
    ctx.strokeStyle = rand() > .5 ? "rgba(216,184,91,.22)" : "rgba(30,63,31,.22)";
    ctx.lineWidth = rr(.35, 1.2);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + rr(-2, 2), y - len);
    ctx.stroke();
  }

  // Tree shadow
  ellipse(253, 434, 161, 25, "#263827", .28);
  ellipse(249, 428, 115, 14, "#253520", .18);

  // Trunk silhouette
  path([
    [213,426],[224,364],[220,314],[231,266],[244,224],[239,180],
    [252,151],[264,183],[270,225],[284,266],[281,312],[296,365],[306,426],
    [275,438],[247,434]
  ]);
  const trunk = ctx.createLinearGradient(210, 0, 305, 0);
  trunk.addColorStop(0, "#3c2d20");
  trunk.addColorStop(.28, "#6e5134");
  trunk.addColorStop(.52, "#9a7247");
  trunk.addColorStop(.75, "#5b432b");
  trunk.addColorStop(1, "#30271e");
  ctx.fillStyle = trunk;
  ctx.fill();

  // Major limbs
  ctx.lineCap = "round";
  const branches = [
    [[253,304],[225,242],[184,214],[146,198]],
    [[252,277],[282,218],[326,188],[373,181]],
    [[248,245],[225,185],[202,143]],
    [[260,249],[275,178],[298,128]],
    [[238,290],[194,260],[151,267]],
    [[274,286],[322,254],[371,249]],
    [[253,211],[250,151],[239,104]],
    [[263,204],[288,161],[336,143]],
    [[228,236],[188,185],[157,153]]
  ];
  branches.forEach((b, n) => {
    ctx.strokeStyle = n % 2 ? "#513a26" : "#62462a";
    ctx.lineWidth = n < 2 ? 15 : 8;
    ctx.beginPath();
    ctx.moveTo(...b[0]);
    for (let i = 1; i < b.length; i++) ctx.lineTo(...b[i]);
    ctx.stroke();
    ctx.strokeStyle = "rgba(165,121,72,.35)";
    ctx.lineWidth = Math.max(2, (n < 2 ? 15 : 8) * .24);
    ctx.beginPath();
    ctx.moveTo(...b[0]);
    for (let i = 1; i < b.length; i++) ctx.lineTo(...b[i]);
    ctx.stroke();
  });

  // Fine twig network
  const tips = [[145,196],[184,154],[202,143],[239,104],[298,128],[336,143],[373,181],[157,153],[333,249]];
  ctx.strokeStyle = "#4b3927";
  for (const [x, y] of tips) {
    for (let j = 0; j < 10; j++) {
      ctx.lineWidth = rr(.6, 2);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + rr(-18,18), y + rr(-24,-7), x + rr(-34,34), y + rr(-26,8));
      ctx.stroke();
    }
  }

  // Trunk bark grooves
  ctx.save();
  ctx.clip();
  for (let i = 0; i < 75; i++) {
    const x = rr(218, 292), y = rr(178, 430);
    ctx.strokeStyle = rand() > .55 ? "rgba(35,27,20,.45)" : "rgba(194,142,84,.28)";
    ctx.lineWidth = rr(.7, 2.4);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + rr(-8,8), y + 18, x + rr(-10,10), y + 37, x + rr(-5,5), y + rr(35,75));
    ctx.stroke();
  }
  ctx.restore();

  // Root system
  ctx.strokeStyle = "#4a3424";
  ctx.lineCap = "round";
  [
    [[241,414],[204,426],[151,432],[108,448]],
    [[254,422],[222,447],[179,458]],
    [[275,416],[318,432],[377,440],[420,456]],
    [[267,423],[301,450],[333,462]],
    [[231,421],[210,443],[181,445]]
  ].forEach((b, i) => {
    ctx.lineWidth = i % 2 ? 8 : 11;
    ctx.beginPath();
    ctx.moveTo(...b[0]);
    for (let k = 1; k < b.length; k++) ctx.lineTo(...b[k]);
    ctx.stroke();
  });

  // Canopy shadow masses
  const masses = [
    [155,176,69,43],[205,143,65,55],[265,130,70,54],[326,157,72,52],
    [139,222,58,39],[204,205,80,55],[282,202,78,58],[354,207,66,43],
    [177,253,62,40],[244,253,79,48],[315,254,69,43]
  ];
  masses.forEach(([x,y,rx,ry]) => ellipse(x,y,rx,ry,"#38583b",.98));

  // Dense olive foliage blobs
  const colors = ["#526f42","#66834c","#718c50","#4a6a3d","#839657","#3e603a"];
  for (let i = 0; i < 470; i++) {
    const a = rr(0, Math.PI * 2);
    const r = Math.sqrt(rand());
    const x = 248 + Math.cos(a) * r * 137 * (1 - rr(0,.18));
    const y = 190 + Math.sin(a) * r * 104;
    const edge = Math.pow(r, .72);
    const size = rr(4, 11) * (1.05 - edge * .25);
    const col = colors[Math.floor(rand()*colors.length)];
    ellipse(x, y, size * rr(.8,1.35), size * rr(.62,.92), col, rr(.78,.98));
  }

  // Sunlit crown highlights
  for (let i = 0; i < 155; i++) {
    const x = rr(135, 350), y = rr(105, 235);
    const dx = (x - 247) / 125, dy = (y - 180) / 91;
    if (dx*dx + dy*dy < 1 && rand() < .62) {
      ellipse(x, y, rr(2, 5), rr(1.3, 3), rand() > .4 ? "#9aa75d" : "#b1ae65", rr(.28,.7));
    }
  }

  // Scattered leaves in foreground
  for (let i = 0; i < 100; i++) {
    const x = rr(70, 445), y = rr(290, 470);
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(rr(-1,1));
    ctx.fillStyle = rand()>.5 ? "#60743c" : "#8a8c48";
    ctx.globalAlpha = rr(.3,.8);
    ctx.beginPath();
    ctx.ellipse(0,0,rr(1.5,4),rr(.6,1.5),0,0,Math.PI*2);
    ctx.fill();
    ctx.restore();
  }

  // Warm vignette
  const vignette = ctx.createRadialGradient(256, 245, 180, 256, 250, 390);
  vignette.addColorStop(.65, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(31,28,18,.32)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0,0,W,H);

  // Fine atmospheric grain
  const image = ctx.getImageData(0, 0, W, H);
  const data = image.data;
  for (let i = 0; i < data.length; i += 4) {
    const n = (rand() - .5) * 5;
    data[i] += n;
    data[i+1] += n;
    data[i+2] += n;
  }
  ctx.putImageData(image, 0, 0);
}