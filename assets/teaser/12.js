async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";

  const canvas = document.createElement("canvas");
  const size = 512;
  const dpr = Math.max(1, Math.min(2, devicePixelRatio || 1));
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.imageSmoothingEnabled = true;

  let seed = 18473;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const lerp = (a, b, t) => a + (b - a) * t;

  function poly(points, fill, stroke, width = 1) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }

  function line(points, color, width = 1, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
    ctx.restore();
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 310);
  sky.addColorStop(0, "#392d63");
  sky.addColorStop(0.28, "#73517d");
  sky.addColorStop(0.56, "#d77b78");
  sky.addColorStop(0.78, "#f3a46d");
  sky.addColorStop(1, "#ffd08b");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  // Soft sunrise glow
  const glow = ctx.createRadialGradient(350, 178, 4, 350, 178, 145);
  glow.addColorStop(0, "rgba(255,239,177,.9)");
  glow.addColorStop(0.25, "rgba(255,190,126,.45)");
  glow.addColorStop(1, "rgba(255,160,110,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(180, 30, 330, 290);

  // Sun
  ctx.save();
  ctx.shadowColor = "rgba(255,210,130,.8)";
  ctx.shadowBlur = 22;
  ctx.fillStyle = "#ffe4a1";
  ctx.beginPath();
  ctx.arc(351, 174, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Faceted clouds
  poly([[35,91],[78,78],[116,87],[143,108],[112,116],[67,111]], "rgba(245,183,169,.42)");
  poly([[78,78],[103,62],[137,73],[116,87]], "rgba(255,205,180,.34)");
  poly([[210,53],[242,43],[278,55],[296,72],[265,78],[229,72]], "rgba(244,183,174,.30)");
  poly([[242,43],[261,27],[286,42],[278,55]], "rgba(255,210,190,.27)");
  poly([[397,105],[431,88],[477,94],[500,113],[469,119],[425,113]], "rgba(250,190,170,.34)");
  poly([[431,88],[451,72],[477,83],[477,94]], "rgba(255,210,183,.27)");

  // Distant mountain range
  poly([[0,238],[0,190],[31,169],[61,187],[91,143],[119,177],[151,128],[184,170],[215,145],[247,188],[278,137],[310,178],[345,151],[382,190],[414,145],[447,179],[480,153],[512,181],[512,270]], "#654d72");
  poly([[0,190],[31,169],[48,201],[61,187],[0,238]], "#7f5876");
  poly([[31,169],[91,143],[77,195],[48,201]], "#9a6279");
  poly([[91,143],[119,177],[101,204],[77,195]], "#c27a7d");
  poly([[91,143],[151,128],[139,178],[119,177]], "#e09582");
  poly([[151,128],[184,170],[157,190],[139,178]], "#8d5a78");
  poly([[215,145],[247,188],[222,207],[195,181]], "#9b6079");
  poly([[278,137],[310,178],[292,197],[258,171]], "#d27d78");
  poly([[278,137],[345,151],[310,178]], "#e99a7d");
  poly([[345,151],[382,190],[354,199],[310,178]], "#825372");
  poly([[414,145],[447,179],[426,202],[382,190]], "#a86176");
  poly([[414,145],[480,153],[447,179]], "#d78379");
  poly([[480,153],[512,181],[512,215],[447,179]], "#754d70");

  // Mist behind main range
  ctx.save();
  ctx.filter = "blur(5px)";
  poly([[-15,218],[62,207],[132,222],[191,211],[265,226],[337,207],[410,221],[527,205],[527,235],[-15,240]], "rgba(246,190,174,.48)");
  ctx.restore();

  // Main mountain massif
  const main = [[0,282],[0,244],[38,220],[72,237],[111,177],[145,210],[184,119],[224,184],[263,151],[302,205],[341,132],[383,204],[420,168],[463,218],[512,192],[512,302]];
  poly(main, "#69496f");

  // Main facet planes
  poly([[0,244],[38,220],[55,273],[0,282]], "#805573");
  poly([[38,220],[111,177],[94,232],[55,273]], "#b86c79");
  poly([[111,177],[145,210],[126,246],[94,232]], "#e08a7c");
  poly([[111,177],[184,119],[171,211],[145,210]], "#ef9c7d");
  poly([[184,119],[224,184],[194,226],[171,211]], "#a65d78");
  poly([[184,119],[263,151],[224,184]], "#c9787c");
  poly([[263,151],[302,205],[274,224],[224,184]], "#744c70");
  poly([[263,151],[341,132],[302,205]], "#d77f79");
  poly([[341,132],[383,204],[352,225],[302,205]], "#8b536f");
  poly([[341,132],[420,168],[383,204]], "#e39479");
  poly([[420,168],[463,218],[435,232],[383,204]], "#9d5b75");
  poly([[420,168],[512,192],[480,238],[463,218]], "#c87378");
  poly([[0,282],[55,273],[94,232],[126,246],[194,226],[274,224],[352,225],[435,232],[480,238],[512,230],[512,302]], "#554163");

  // Snow and rock highlights
  poly([[153,160],[184,119],[171,211],[158,190]], "#f2b09a");
  poly([[184,119],[204,151],[194,164],[178,151]], "#f8c3a0");
  poly([[310,169],[341,132],[352,174],[333,181]], "#edb097");
  poly([[341,132],[359,155],[352,174],[333,181]], "#c87980");
  poly([[111,177],[126,192],[145,210],[126,246]], "#b86678");
  line([[184,119],[171,211]], "rgba(255,190,155,.45)", 1);
  line([[341,132],[352,225]], "rgba(255,177,145,.35)", 1);

  // Foreground ridge
  poly([[0,278],[42,265],[82,278],[122,258],[166,281],[213,263],[257,280],[304,262],[350,279],[397,259],[441,276],[483,264],[512,271],[512,326],[0,326]], "#3d425d");
  poly([[0,278],[42,265],[70,303],[0,318]], "#514964");
  poly([[42,265],[82,278],[70,303]], "#704e67");
  poly([[82,278],[122,258],[143,304],[70,303]], "#574560");
  poly([[122,258],[166,281],[143,304]], "#8c5869");
  poly([[166,281],[213,263],[237,305],[143,304]], "#4d4561");
  poly([[213,263],[257,280],[237,305]], "#76506a");
  poly([[257,280],[304,262],[330,304],[237,305]], "#4a4260");
  poly([[304,262],[350,279],[330,304]], "#82526a");
  poly([[350,279],[397,259],[424,305],[330,304]], "#49435f");
  poly([[397,259],[441,276],[424,305]], "#754b65");
  poly([[441,276],[483,264],[512,271],[512,306],[424,305]], "#3e405c");

  // Mist bands between ridges
  ctx.save();
  ctx.filter = "blur(7px)";
  ctx.globalAlpha = 0.55;
  poly([[-20,252],[65,239],[143,250],[207,241],[274,253],[347,241],[430,251],[535,238],[535,263],[430,267],[347,257],[274,269],[207,258],[143,267],[65,255]], "#f3b4a4");
  poly([[-10,286],[80,276],[153,289],[238,278],[319,289],[405,276],[525,286],[525,306],[405,297],[319,307],[238,298],[153,308],[80,298]], "#dca6a5");
  ctx.restore();

  // Lake
  const lake = ctx.createLinearGradient(0, 294, 0, 512);
  lake.addColorStop(0, "#58627e");
  lake.addColorStop(0.25, "#485d78");
  lake.addColorStop(0.65, "#354b68");
  lake.addColorStop(1, "#263d59");
  ctx.fillStyle = lake;
  ctx.fillRect(0, 294, 512, 218);

  // Mountain reflection, softened and inverted
  ctx.save();
  ctx.globalAlpha = 0.28;
  ctx.filter = "blur(2px)";
  poly([[0,294],[0,326],[55,315],[94,350],[126,333],[171,382],[194,357],[224,329],[274,358],[302,329],[341,370],[352,350],[383,329],[435,365],[480,337],[512,321],[512,294]], "#b86f7e");
  poly([[184,294],[171,382],[158,345]], "#edaa91");
  poly([[341,294],[352,350],[333,340]], "#e59b88");
  ctx.restore();

  // Water horizontal facets
  for (let y = 307; y < 505; y += 7) {
    const count = 3 + Math.floor(rand() * 5);
    for (let j = 0; j < count; j++) {
      const x = rand() * 512;
      const len = 8 + rand() * 42;
      const warm = y < 365 && rand() > 0.5;
      const color = warm ? "rgba(232,157,137,.22)" : "rgba(143,177,194,.16)";
      line([[x, y + rand() * 2], [Math.min(512, x + len), y + rand() * 2]], color, 0.7 + rand());
    }
  }

  // Reflected sun path
  for (let y = 306; y < 430; y += 5) {
    const center = 351 + (rand() - 0.5) * 20;
    const width = 3 + (y - 300) * 0.18;
    line([[center - width, y], [center + width, y]], "rgba(255,190,130,.28)", 1 + rand() * 2);
  }

  // Pine forest silhouettes
  function pine(x, base, h, color) {
    const w = h * 0.34;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, base - h);
    ctx.lineTo(x - w * 0.38, base - h * 0.62);
    ctx.lineTo(x - w * 0.20, base - h * 0.62);
    ctx.lineTo(x - w * 0.62, base - h * 0.30);
    ctx.lineTo(x - w * 0.28, base - h * 0.30);
    ctx.lineTo(x - w, base);
    ctx.lineTo(x + w, base);
    ctx.lineTo(x + w * 0.28, base - h * 0.30);
    ctx.lineTo(x + w * 0.62, base - h * 0.30);
    ctx.lineTo(x + w * 0.20, base - h * 0.62);
    ctx.lineTo(x + w * 0.38, base - h * 0.62);
    ctx.closePath();
    ctx.fill();
  }

  for (let x = -8; x < 520; x += 11 + rand() * 10) {
    const h = 22 + rand() * 43;
    const base = 326 + rand() * 18;
    pine(x, base, h, rand() > 0.45 ? "#263d4d" : "#304455");
  }
  for (let x = 0; x < 180; x += 8) {
    const h = 28 + rand() * 55;
    pine(x, 355 + rand() * 12, h, "#203946");
  }

  // Shoreline
  poly([[0,348],[54,342],[105,349],[153,341],[207,348],[260,342],[310,350],[365,343],[420,349],[470,341],[512,347],[512,361],[0,361]], "#293e4b");
  line([[0,350],[62,345],[121,351],[181,345],[239,351],[302,345],[365,351],[426,344],[512,350]], "rgba(194,137,116,.5)", 1);

  // Cabin
  ctx.save();
  ctx.shadowColor = "rgba(20,25,35,.45)";
  ctx.shadowBlur = 5;
  poly([[337,307],[382,307],[382,343],[337,343]], "#6b493e");
  poly([[331,309],[359,287],[389,309]], "#402f39");
  poly([[337,307],[359,291],[382,307]], "#8b5a48");
  ctx.restore();
  poly([[344,319],[356,319],[356,342],[344,342]], "#292f3a");
  poly([[365,320],[377,320],[377,329],[365,329]], "#e9a063");
  line([[337,326],[382,326]], "#9b6650", 1);
  line([[352,309],[352,342]], "rgba(30,35,42,.35)", 1);

  // Chimney and smoke
  poly([[371,293],[378,293],[378,307],[371,307]], "#493c42");
  ctx.save();
  ctx.globalAlpha = 0.38;
  ctx.filter = "blur(3px)";
  ctx.fillStyle = "#d8c6c4";
  ctx.beginPath();
  ctx.arc(375, 286, 5, 0, Math.PI * 2);
  ctx.arc(380, 277, 7, 0, Math.PI * 2);
  ctx.arc(376, 266, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Canoe
  ctx.save();
  ctx.translate(266, 382);
  ctx.rotate(-0.035);
  poly([[-29,0],[27,0],[19,8],[-21,8]], "#3a2930");
  poly([[-25,-1],[23,-1],[17,2],[-20,2]], "#b36e4e");
  line([[-18,1],[16,1]], "#e0a06a", 1);
  ctx.restore();
  // paddle
  line([[266,378],[279,360]], "#382f36", 1.3);
  poly([[278,360],[284,357],[286,361],[280,365]], "#b37a55");

  // Foreground reeds
  for (let i = 0; i < 22; i++) {
    const x = 440 + rand() * 75;
    const y = 430 + rand() * 55;
    line([[x, y], [x - 3 + rand() * 8, y - 25 - rand() * 35]], "#203a45", 1);
  }

  // Subtle vignette
  const vignette = ctx.createRadialGradient(256, 255, 180, 256, 255, 370);
  vignette.addColorStop(0.65, "rgba(15,20,40,0)");
  vignette.addColorStop(1, "rgba(12,18,35,.32)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}