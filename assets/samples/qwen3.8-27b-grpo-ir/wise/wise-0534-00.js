async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#d8a85d;";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  const W = 512, H = 512;
  let seed = 82173;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const rr = (a, b) => a + (b - a) * rnd();

  function poly(points, fill, stroke, width = 1) {
    ctx.beginPath();
    points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 245);
  sky.addColorStop(0, "#7e9cae");
  sky.addColorStop(.45, "#b6c2bd");
  sky.addColorStop(1, "#e4c583");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 250);

  // Soft distant clouds
  ctx.globalAlpha = .18;
  for (let i = 0; i < 18; i++) {
    const x = rr(-30, 520), y = rr(25, 135);
    const g = ctx.createRadialGradient(x, y, 2, x, y, rr(28, 75));
    g.addColorStop(0, "#fff6dc");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, rr(35, 90), rr(6, 17), 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Horizon field and tree line
  ctx.fillStyle = "#71805a";
  ctx.fillRect(0, 188, W, 57);
  for (let i = 0; i < 52; i++) {
    const x = i * 11 + rr(-5, 4), y = rr(160, 198);
    ctx.fillStyle = ["#536447", "#68724b", "#7d7650", "#85754d"][i % 4];
    ctx.beginPath();
    ctx.arc(x, y, rr(7, 17), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "#9a8749";
  ctx.fillRect(0, 220, W, 28);

  // Barn silhouette
  poly([[347, 116], [403, 75], [473, 116], [473, 193], [347, 193]], "#5c4637");
  poly([[337, 120], [404, 68], [482, 120], [473, 126], [404, 82], [347, 127]], "#765343");
  ctx.fillStyle = "#3d342d";
  ctx.fillRect(421, 137, 31, 56);
  ctx.fillStyle = "#9b7650";
  ctx.fillRect(426, 142, 21, 48);
  ctx.fillStyle = "#3d342d";
  ctx.fillRect(366, 143, 38, 32);
  ctx.fillStyle = "#c5b183";
  ctx.fillRect(371, 148, 27, 22);
  ctx.strokeStyle = "rgba(47,38,30,.6)";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(384.5, 148); ctx.lineTo(384.5, 170); ctx.moveTo(371, 159); ctx.lineTo(398, 159); ctx.stroke();

  // Ground
  const earth = ctx.createLinearGradient(0, 225, 0, 512);
  earth.addColorStop(0, "#8c753c");
  earth.addColorStop(.42, "#9e7636");
  earth.addColorStop(1, "#5d472c");
  ctx.fillStyle = earth;
  ctx.fillRect(0, 225, W, H - 225);

  // Furrows
  for (let r = 0; r < 8; r++) {
    const y = 248 + r * 34;
    ctx.beginPath();
    ctx.moveTo(0, y + rr(-3, 3));
    ctx.bezierCurveTo(130, y - 12, 350, y + 16, 512, y - 8);
    ctx.strokeStyle = "rgba(71,54,28,.42)";
    ctx.lineWidth = rr(5, 10);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, y - 4);
    ctx.bezierCurveTo(160, y - 18, 355, y + 4, 512, y - 14);
    ctx.strokeStyle = "rgba(180,143,65,.35)";
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  // Scattered leaves and weeds
  for (let i = 0; i < 400; i++) {
    const x = rr(0, W), y = rr(228, H);
    const s = rr(.5, 2.2) * (y / H);
    ctx.fillStyle = ["#4d502c", "#66552b", "#a87632", "#786131", "#b59649"][i % 5];
    ctx.fillRect(x, y, s * 1.8, s);
  }

  function vine(y, x1, x2) {
    ctx.beginPath();
    ctx.moveTo(x1, y);
    ctx.bezierCurveTo(x1 + 25, y - 12, x2 - 25, y + 10, x2, y - 5);
    ctx.strokeStyle = "#465127";
    ctx.lineWidth = 2;
    ctx.stroke();
    for (let i = 0; i < 4; i++) {
      const x = rr(x1, x2), yy = y + rr(-5, 4);
      ctx.fillStyle = i % 2 ? "#6f7a31" : "#899143";
      ctx.beginPath();
      ctx.ellipse(x, yy, 6, 2.5, rr(-.5, .5), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  vine(280, 0, 154); vine(337, 260, 512); vine(405, 0, 220); vine(454, 310, 512);

  function pumpkin(x, y, rx, ry, color, detail = true) {
    ctx.save();
    ctx.translate(x, y);
    ctx.shadowColor = "rgba(31,22,10,.48)";
    ctx.shadowBlur = 7;
    ctx.shadowOffsetY = 5;
    const grad = ctx.createRadialGradient(-rx * .32, -ry * .35, 2, 0, 0, rx * 1.2);
    grad.addColorStop(0, color === "#d87920" ? "#f3ad45" : color === "#d49532" ? "#efc363" : "#e2872f");
    grad.addColorStop(.55, color);
    grad.addColorStop(1, "#824219");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowColor = "transparent";
    if (detail) {
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.ellipse(i * rx * .22, 0, rx * (.33 - Math.abs(i) * .035), ry * .94, 0, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(104,54,17,.22)";
        ctx.lineWidth = Math.max(1, rx * .035);
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(255,210,102,.18)";
      ctx.beginPath(); ctx.ellipse(-rx * .32, -ry * .38, rx * .18, ry * .13, -.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = "#5b4c27";
    ctx.beginPath();
    ctx.roundRect(-rx * .09, -ry - 5, rx * .18, ry * .22, 2);
    ctx.fill();
    ctx.fillStyle = "#66703b";
    ctx.beginPath();
    ctx.moveTo(0, -ry - 3);
    ctx.quadraticCurveTo(rx * .35, -ry - rx * .32, rx * .43, -ry + rx * .02);
    ctx.quadraticCurveTo(rx * .15, -ry + 1, 0, -ry + 3);
    ctx.fill();
    ctx.restore();
  }

  // Distant pumpkin rows
  [[24,270,11,8],[62,262,9,7],[109,278,12,8],[157,260,9,7],[207,276,10,7],
   [277,259,10,7],[329,277,13,9],[456,264,11,8],[489,278,13,8]]
    .forEach(p => pumpkin(...p, "#bd6720", false));

  // Midground pumpkins
  pumpkin(50, 321, 31, 23, "#c96c1c");
  pumpkin(113, 302, 22, 17, "#d79732");
  pumpkin(181, 332, 27, 21, "#b95c1b");
  pumpkin(252, 299, 23, 18, "#d17a20");
  pumpkin(342, 323, 32, 24, "#d5912b");
  pumpkin(444, 316, 27, 21, "#b95c1c");
  pumpkin(489, 346, 22, 17, "#d68325");

  // Foreground pumpkins
  pumpkin(79, 411, 57, 43, "#d66f1d");
  pumpkin(180, 382, 48, 36, "#dc962f");
  pumpkin(294, 419, 65, 48, "#c85d18");
  pumpkin(410, 385, 51, 39, "#d78320");
  pumpkin(482, 442, 46, 35, "#bd5c18");
  pumpkin(260, 486, 42, 28, "#dc8d28");

  // A few leafy pumpkin plants in foreground
  function leaf(x, y, a, s, c) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.quadraticCurveTo(s, -s*.8, s*1.6, 0);
    ctx.quadraticCurveTo(s, s*.8, 0, 0); ctx.fill();
    ctx.restore();
  }
  [[40,400,.3,13],[102,388,-.5,16],[234,426,.4,15],[364,422,-.2,16],[447,389,.5,14],[146,456,-.5,12]]
    .forEach(p => { leaf(...p, "#53602d"); leaf(...p, "#71803a"); });

  // Fine warm atmospheric light
  const light = ctx.createLinearGradient(0, 0, W, H);
  light.addColorStop(0, "rgba(255,220,133,.08)");
  light.addColorStop(1, "rgba(70,34,15,.12)");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, W, H);
}