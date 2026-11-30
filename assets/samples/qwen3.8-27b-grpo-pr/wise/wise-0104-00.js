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
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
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

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 390);
  sky.addColorStop(0, "#79b8d4");
  sky.addColorStop(0.42, "#b8d9df");
  sky.addColorStop(0.75, "#e8d9b8");
  sky.addColorStop(1, "#d9b98a");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Soft clouds
  ctx.globalAlpha = 0.28;
  for (let i = 0; i < 22; i++) {
    const x = rand() * 560 - 25, y = 35 + rand() * 180;
    const rw = 35 + rand() * 90, rh = 8 + rand() * 22;
    const g = ctx.createRadialGradient(x, y, 2, x, y, rw);
    g.addColorStop(0, "rgba(255,255,248,.9)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.save();
    ctx.scale(1, rh / rw);
    ctx.beginPath();
    ctx.arc(x, y * rw / rh, rw, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.globalAlpha = 1;

  // Distant haze and city
  ctx.fillStyle = "rgba(104,119,116,.22)";
  for (let i = 0; i < 45; i++) {
    const x = i * 13 + rand() * 8;
    const h = 8 + rand() * 35;
    ctx.fillRect(x, 355 - h, 7 + rand() * 10, h);
  }
  ctx.fillStyle = "rgba(255,244,211,.35)";
  ctx.fillRect(0, 345, W, 35);

  // Pediment / base shadows
  const baseShadow = ctx.createLinearGradient(0, 370, 0, 512);
  baseShadow.addColorStop(0, "#8b7054");
  baseShadow.addColorStop(1, "#3d3028");
  ctx.fillStyle = baseShadow;
  ctx.fillRect(0, 388, W, 124);

  // Statue pedestal
  path([[116, 512], [139, 378], [373, 378], [407, 512]], "#80644a", "#4d392c", 2);
  path([[139, 378], [373, 378], [391, 407], [121, 407]], "#b18a5e", "#5d4431", 2);
  path([[121, 407], [391, 407], [386, 427], [126, 427]], "#6f523c", "#49352a", 2);
  path([[126, 427], [386, 427], [407, 512], [116, 512]], "#9a7651", "#513b2d", 2);

  // Pedestal stone texture
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(116, 512); ctx.lineTo(139, 378); ctx.lineTo(373, 378); ctx.lineTo(407, 512);
  ctx.clip();
  for (let i = 0; i < 450; i++) {
    const x = 110 + rand() * 305, y = 380 + rand() * 135;
    ctx.fillStyle = rand() > .5 ? "rgba(255,220,160,.10)" : "rgba(45,28,19,.12)";
    ctx.fillRect(x, y, 1 + rand() * 3, 1 + rand() * 2);
  }
  ctx.restore();

  // Pedestal inscription
  ctx.fillStyle = "rgba(52,37,28,.72)";
  ctx.font = "bold 10px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("LIBERTY", 256, 462);
  ctx.font = "8px Georgia, serif";
  ctx.fillText("1776  •  FREEDOM  •  DEMOCRACY", 256, 478);

  // Statue robe silhouette
  const robe = ctx.createLinearGradient(165, 0, 350, 0);
  robe.addColorStop(0, "#5e3423");
  robe.addColorStop(.18, "#a85e35");
  robe.addColorStop(.42, "#d48a4c");
  robe.addColorStop(.62, "#8b452a");
  robe.addColorStop(.82, "#c4763f");
  robe.addColorStop(1, "#542d22");
  path([[207, 207], [181, 252], [174, 326], [151, 380], [361, 380],
        [337, 319], [330, 253], [306, 210], [278, 195], [232, 196]], robe, "#542e22", 2);

  // Robe folds
  ctx.lineCap = "round";
  const folds = [
    [[220,220],[207,278],[190,365]], [[239,216],[232,286],[224,376]],
    [[260,215],[264,282],[258,378]], [[280,216],[296,280],[319,374]],
    [[302,235],[322,290],[342,365]], [[194,260],[181,316],[171,365]]
  ];
  folds.forEach((f, i) => {
    ctx.beginPath();
    ctx.moveTo(...f[0]);
    ctx.quadraticCurveTo(f[1][0] + (i % 2 ? 8 : -5), f[1][1], ...f[2]);
    ctx.strokeStyle = i % 2 ? "rgba(67,31,22,.55)" : "rgba(244,166,91,.38)";
    ctx.lineWidth = i % 2 ? 7 : 5;
    ctx.stroke();
  });

  // Table / tablet in left hand
  ctx.save();
  ctx.translate(194, 282);
  ctx.rotate(-0.12);
  path([[-28,-39],[22,-32],[18,35],[-25,28]], "#a96136", "#542e22", 2);
  path([[-22,-31],[16,-26],[13,25],[-19,20]], "#c47a42", "#e0a060", 1);
  ctx.strokeStyle = "rgba(77,39,27,.65)";
  ctx.lineWidth = 1;
  for (let y = -18; y < 20; y += 8) {
    ctx.beginPath(); ctx.moveTo(-14, y); ctx.lineTo(10, y + 2); ctx.stroke();
  }
  ctx.fillStyle = "#6b3827";
  ctx.font = "bold 11px Georgia";
  ctx.textAlign = "center";
  ctx.fillText("JULY IV", -3, 7);
  ctx.restore();

  // Left arm holding tablet
  path([[211,222],[190,237],[177,273],[188,286],[204,270],[220,244]], "#b96839", "#593025", 2);
  ellipse(187, 276, 10, 8, "#c87a43", "#593025", 1);

  // Right arm raised
  path([[294,224],[316,218],[337,177],[350,132],[365,136],[357,188],[337,235],[310,252]], "#a95731", "#542d22", 2);
  path([[300,229],[320,220],[337,178],[348,137],[354,139],[345,190],[326,235]], "rgba(232,143,76,.45)");

  // Torch handle
  ctx.save();
  ctx.translate(360, 130);
  ctx.rotate(0.12);
  ctx.fillStyle = "#71402a";
  ctx.fillRect(-5, 5, 10, 62);
  ctx.fillStyle = "#b86b38";
  ctx.fillRect(-2, 7, 3, 57);
  ellipse(0, 7, 12, 5, "#8a4c2c", "#4e2c21", 1);
  ctx.restore();

  // Torch flame
  const flame = ctx.createRadialGradient(360, 78, 2, 360, 78, 38);
  flame.addColorStop(0, "#fff9c4");
  flame.addColorStop(.25, "#ffd35a");
  flame.addColorStop(.6, "#e87827");
  flame.addColorStop(1, "rgba(211,76,23,0)");
  ctx.fillStyle = flame;
  ctx.beginPath();
  ctx.moveTo(360, 108);
  ctx.bezierCurveTo(337, 91, 347, 70, 359, 42);
  ctx.bezierCurveTo(359, 66, 378, 72, 374, 91);
  ctx.bezierCurveTo(372, 101, 367, 106, 360, 108);
  ctx.fill();
  ctx.fillStyle = "#fff5b0";
  ctx.beginPath();
  ctx.moveTo(360, 99);
  ctx.bezierCurveTo(351, 86, 359, 75, 362, 65);
  ctx.bezierCurveTo(372, 81, 369, 91, 360, 99);
  ctx.fill();

  // Neck
  path([[239,194],[241,174],[274,174],[279,199],[264,211],[248,207]], "#a95732", "#542d22", 2);

  // Head and face
  const face = ctx.createLinearGradient(220, 0, 285, 0);
  face.addColorStop(0, "#713722");
  face.addColorStop(.35, "#c47640");
  face.addColorStop(.65, "#d98b4d");
  face.addColorStop(1, "#713522");
  ellipse(257, 151, 31, 39, face, "#542d22", 2);

  // Hair / crown base
  ctx.fillStyle = "#6b3525";
  ctx.beginPath();
  ctx.arc(257, 145, 32, Math.PI * 1.05, Math.PI * 1.95);
  ctx.lineTo(286, 157); ctx.lineTo(228, 157); ctx.closePath(); ctx.fill();

  // Laurel crown leaves
  ctx.strokeStyle = "#d09a42";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(257, 139, 34, Math.PI * 1.12, Math.PI * 1.88);
  ctx.stroke();
  for (let i = 0; i < 9; i++) {
    const a = Math.PI * 1.12 + i * .14;
    const x = 257 + Math.cos(a) * 34, y = 139 + Math.sin(a) * 34;
    ctx.save();
    ctx.translate(x, y); ctx.rotate(a + .5);
    ellipse(0, 0, 8, 3, "#b87a31", "#60371f", .7);
    ctx.restore();
  }

  // Facial features
  ctx.strokeStyle = "#633122";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(242, 151); ctx.quadraticCurveTo(248, 148, 253, 151);
  ctx.moveTo(263, 151); ctx.quadraticCurveTo(269, 148, 274, 152);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(258, 153); ctx.lineTo(255, 164); ctx.lineTo(260, 165);
  ctx.moveTo(248, 174); ctx.quadraticCurveTo(257, 179, 268, 173);
  ctx.stroke();

  // Statue patina and highlights
  ctx.globalAlpha = 0.22;
  for (let i = 0; i < 220; i++) {
    const x = 155 + rand() * 205, y = 130 + rand() * 245;
    if (x > 175 && x < 345) {
      ctx.fillStyle = rand() > .5 ? "#d9b35a" : "#315c52";
      ctx.fillRect(x, y, 1 + rand() * 2, 1 + rand() * 2);
    }
  }
  ctx.globalAlpha = 1;

  // Foreground vignette
  const vignette = ctx.createRadialGradient(256, 245, 180, 256, 256, 390);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(24,15,12,.38)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);

  // Warm sunlight glow
  const glow = ctx.createRadialGradient(355, 85, 5, 355, 85, 145);
  glow.addColorStop(0, "rgba(255,220,130,.22)");
  glow.addColorStop(1, "rgba(255,220,130,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(200, 0, 312, 250);
}