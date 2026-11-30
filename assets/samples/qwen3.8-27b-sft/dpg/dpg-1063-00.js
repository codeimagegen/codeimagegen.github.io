async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#fff;";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  canvas.style.cssText = "display:block;width:512px;height:512px;";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const poly = (pts, fill, stroke, sw = 1) => {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = sw; ctx.stroke(); }
  };
  const roundRect = (x, y, w, h, r, fill, stroke, sw = 1) => {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = sw; ctx.stroke(); }
  };
  const ellipse = (x, y, rx, ry, fill, stroke, sw = 1) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = sw; ctx.stroke(); }
  };

  // ambient room
  const wall = ctx.createLinearGradient(0, 0, 0, 335);
  wall.addColorStop(0, "#ffffff");
  wall.addColorStop(.68, "#fafafa");
  wall.addColorStop(1, "#f0f0ef");
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 512, 335);

  // soft daylight from left
  const light = ctx.createLinearGradient(0, 0, 210, 350);
  light.addColorStop(0, "rgba(255,255,255,.9)");
  light.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, 240, 340);

  // window and frame
  ctx.fillStyle = "rgba(0,0,0,.07)";
  ctx.fillRect(25, 48, 106, 146);
  ctx.fillStyle = "#f9f9f8";
  ctx.fillRect(18, 38, 120, 158);
  const windowGrad = ctx.createLinearGradient(27, 45, 128, 187);
  windowGrad.addColorStop(0, "#e8f4f5");
  windowGrad.addColorStop(.45, "#fff");
  windowGrad.addColorStop(1, "#dcebed");
  ctx.fillStyle = windowGrad;
  ctx.fillRect(27, 45, 102, 142);
  ctx.fillStyle = "rgba(155,190,190,.2)";
  ctx.fillRect(27, 45, 102, 142);
  ctx.fillStyle = "#f7f7f5";
  ctx.fillRect(75, 45, 5, 142);
  ctx.fillRect(27, 112, 102, 5);
  ctx.strokeStyle = "#dededb";
  ctx.lineWidth = 2;
  ctx.strokeRect(27, 45, 102, 142);

  // subtle wall panel seams
  ctx.strokeStyle = "rgba(180,180,178,.15)";
  ctx.lineWidth = 1;
  [156, 328].forEach(x => {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 330); ctx.stroke();
  });
  ctx.beginPath(); ctx.moveTo(0, 229); ctx.lineTo(512, 229); ctx.stroke();

  // framed minimalist art
  ctx.shadowColor = "rgba(0,0,0,.1)";
  ctx.shadowBlur = 7;
  ctx.shadowOffsetY = 2;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(324, 57, 111, 103);
  ctx.shadowColor = "transparent";
  ctx.strokeStyle = "#dededb";
  ctx.strokeRect(324.5, 57.5, 111, 103);
  ctx.fillStyle = "#f1f0ed";
  ctx.fillRect(332, 65, 95, 87);
  ctx.fillStyle = "#d4d0c9";
  ctx.beginPath();
  ctx.arc(380, 103, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#aaa69f";
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(335, 139); ctx.quadraticCurveTo(380, 94, 425, 136); ctx.stroke();

  // floor perspective
  const floor = ctx.createLinearGradient(0, 320, 0, 512);
  floor.addColorStop(0, "#eeeeec");
  floor.addColorStop(1, "#d6d7d5");
  poly([[0, 320], [512, 320], [512, 512], [0, 512]], floor);

  // tile perspective lines
  ctx.strokeStyle = "rgba(155,158,157,.28)";
  ctx.lineWidth = 1;
  const vanX = 256, vanY = 314;
  for (let x = -400; x <= 920; x += 72) {
    ctx.beginPath(); ctx.moveTo(x, 512); ctx.lineTo(vanX + (x - vanX) * .13, 320); ctx.stroke();
  }
  [344, 374, 412, 460].forEach(y => {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke();
  });

  // floor shadows
  ctx.save();
  ctx.filter = "blur(13px)";
  ctx.fillStyle = "rgba(0,0,0,.18)";
  ctx.beginPath(); ctx.ellipse(185, 447, 151, 32, -.08, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(391, 411, 80, 18, -.05, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // sink pedestal behind tub
  const pedestal = ctx.createLinearGradient(348, 250, 430, 412);
  pedestal.addColorStop(0, "#ffffff");
  pedestal.addColorStop(.55, "#f5f5f3");
  pedestal.addColorStop(1, "#d8d8d5");
  poly([[350, 257], [425, 257], [421, 401], [386, 420], [350, 402]], pedestal, "#d0d0cd", 1);
  ctx.fillStyle = "rgba(150,150,145,.15)";
  ctx.fillRect(357, 270, 4, 128);
  roundRect(337, 244, 101, 29, 13, "#fdfdfc", "#d1d1ce", 1);
  ellipse(387, 258, 42, 10, "#f7f7f5", "#d3d3d0", 1);
  ellipse(387, 257, 27, 5, "#e8e8e5");

  // sink faucet
  ctx.strokeStyle = "#a9aba8";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(414, 244); ctx.lineTo(414, 222); ctx.quadraticCurveTo(414, 213, 405, 213); ctx.lineTo(399, 213); ctx.stroke();
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#f3f3f1";
  ctx.beginPath(); ctx.moveTo(414, 243); ctx.lineTo(414, 223); ctx.quadraticCurveTo(414, 215, 405, 215); ctx.stroke();
  ellipse(400, 213, 3, 3, "#b5b7b4");

  // tub body, slightly perspective
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.18)";
  ctx.shadowBlur = 11;
  ctx.shadowOffsetY = 7;
  const tub = ctx.createLinearGradient(61, 285, 335, 448);
  tub.addColorStop(0, "#ffffff");
  tub.addColorStop(.45, "#f7f7f5");
  tub.addColorStop(1, "#d8d8d5");
  ctx.beginPath();
  ctx.moveTo(62, 310);
  ctx.quadraticCurveTo(70, 286, 101, 282);
  ctx.lineTo(294, 282);
  ctx.quadraticCurveTo(324, 286, 331, 310);
  ctx.lineTo(314, 425);
  ctx.quadraticCurveTo(307, 450, 277, 456);
  ctx.lineTo(105, 456);
  ctx.quadraticCurveTo(74, 450, 69, 425);
  ctx.closePath();
  ctx.fillStyle = tub; ctx.fill();
  ctx.restore();

  // tub inner rim
  ellipse(196, 307, 132, 30, "#d9d9d5", "#bdbdb9", 1.2);
  ellipse(196, 306, 121, 23, "#fdfdfc", "#e5e5e2", 1);
  ellipse(196, 307, 109, 16, "#ecece9");
  ctx.strokeStyle = "rgba(255,255,255,.9)";
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(196, 302, 123, 25, 0, Math.PI, Math.PI * 2); ctx.stroke();

  // tub front highlight
  const frontGlow = ctx.createLinearGradient(0, 325, 0, 450);
  frontGlow.addColorStop(0, "rgba(255,255,255,.75)");
  frontGlow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = frontGlow;
  ctx.beginPath(); ctx.ellipse(196, 360, 120, 85, 0, 0, Math.PI * 2); ctx.fill();

  // chrome tub faucet
  ctx.strokeStyle = "#989b99";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(286, 313); ctx.lineTo(286, 280); ctx.quadraticCurveTo(286, 270, 275, 270); ctx.lineTo(266, 270); ctx.stroke();
  ctx.strokeStyle = "#f2f3f1";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(286, 312); ctx.lineTo(286, 281); ctx.quadraticCurveTo(286, 273, 276, 273); ctx.lineTo(267, 273); ctx.stroke();
  ellipse(267, 270, 3, 3, "#b3b5b1");
  ellipse(302, 326, 5, 3, "#bfc0bd");

  // small chrome feet / base line
  ctx.fillStyle = "#c2c3c0";
  ctx.fillRect(91, 449, 18, 5);
  ctx.fillRect(278, 449, 18, 5);

  // plant at right
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.14)";
  ctx.shadowBlur = 7;
  ctx.fillStyle = "#d8d4cc";
  ctx.beginPath(); ctx.moveTo(454, 420); ctx.lineTo(500, 420); ctx.lineTo(493, 469); ctx.quadraticCurveTo(477, 477, 459, 469); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = "#667d68";
  ctx.lineWidth = 2;
  [[474,420,458,365],[477,420,480,353],[475,420,497,376],[475,420,466,382],[478,420,493,398]].forEach(a => {
    ctx.beginPath(); ctx.moveTo(a[0],a[1]); ctx.quadraticCurveTo(a[0]-2,a[1]-30,a[2],a[3]); ctx.stroke();
  });
  ctx.fillStyle = "#718a70";
  [[457,367],[480,354],[496,377],[466,382],[493,399],[470,370]].forEach(([x,y]) => {
    ctx.beginPath(); ctx.ellipse(x,y,7,14,-.5,0,Math.PI*2); ctx.fill();
  });

  // tiny reflections
  ctx.fillStyle = "rgba(255,255,255,.7)";
  ctx.fillRect(15, 279, 1, 37);
  ctx.fillRect(31, 279, 1, 37);
  ctx.strokeStyle = "rgba(255,255,255,.5)";
  ctx.beginPath(); ctx.moveTo(112, 331); ctx.quadraticCurveTo(190, 319, 275, 331); ctx.stroke();
}