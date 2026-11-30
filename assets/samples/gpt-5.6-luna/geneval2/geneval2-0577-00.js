async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#17121d;";

  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  const S = 2, W = 1024, H = 1024;

  const rand = (a, b) => a + Math.random() * (b - a);

  function ellipse(x, y, rx, ry, fill, stroke, sw = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = sw; ctx.stroke(); }
  }

  function rounded(x, y, w, h, r, fill, stroke, sw = 1) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = sw; ctx.stroke(); }
  }

  function clock(cx, cy, r, tilt = 0) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tilt);

    ctx.shadowColor = "rgba(0,0,0,.65)";
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 12;
    const rim = ctx.createRadialGradient(-r*.25, -r*.3, r*.08, 0, 0, r);
    rim.addColorStop(0, "#e9d7ac");
    rim.addColorStop(.45, "#9b7047");
    rim.addColorStop(.78, "#4f3024");
    rim.addColorStop(1, "#211817");
    ellipse(0, 0, r, r, rim);
    ctx.shadowColor = "transparent";

    ellipse(0, 0, r*.82, r*.82, "#eee7cd", "#2d211d", r*.045);
    ellipse(-r*.18, -r*.24, r*.47, r*.32, "rgba(255,255,255,.16)");

    ctx.strokeStyle = "#4b3b32";
    ctx.lineCap = "round";
    for (let i = 0; i < 60; i++) {
      const a = i * Math.PI / 30 - Math.PI / 2;
      const outer = r * .72;
      const inner = i % 5 === 0 ? r * .61 : r * .67;
      ctx.lineWidth = i % 5 === 0 ? r*.035 : r*.012;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a)*inner, Math.sin(a)*inner);
      ctx.lineTo(Math.cos(a)*outer, Math.sin(a)*outer);
      ctx.stroke();
    }

    ctx.fillStyle = "#3c2b2a";
    ctx.font = `bold ${r*.2}px Georgia`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (let n = 1; n <= 12; n++) {
      const a = n * Math.PI / 6 - Math.PI/2;
      ctx.fillText(n, Math.cos(a)*r*.53, Math.sin(a)*r*.53);
    }

    const hour = 10 * Math.PI / 6;
    const minute = 2 * Math.PI / 6;
    ctx.strokeStyle = "#302225";
    ctx.lineCap = "round";
    ctx.lineWidth = r*.055;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(hour)*r*.35, Math.sin(hour)*r*.35);
    ctx.stroke();
    ctx.lineWidth = r*.032;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(minute)*r*.55, Math.sin(minute)*r*.55);
    ctx.stroke();
    ellipse(0, 0, r*.06, r*.06, "#a36b43", "#302225", r*.018);

    ctx.restore();
  }

  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#21182a");
  bg.addColorStop(.55, "#3a2740");
  bg.addColorStop(1, "#110e16");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(500, 280, 10, 500, 300, 500);
  glow.addColorStop(0, "rgba(159,100,129,.22)");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Back clocks
  clock(160, 330, 112, -.08);
  clock(365, 265, 125, .04);
  clock(584, 270, 126, -.05);
  clock(820, 335, 111, .09);
  clock(510, 420, 125, .01);

  // Ground shadow
  ctx.save();
  ctx.filter = "blur(25px)";
  ellipse(515, 900, 330, 64, "rgba(0,0,0,.72)");
  ctx.restore();

  // Koala body
  const bodyGrad = ctx.createRadialGradient(460, 665, 60, 510, 760, 300);
  bodyGrad.addColorStop(0, "#a877c4");
  bodyGrad.addColorStop(.52, "#6d3d86");
  bodyGrad.addColorStop(1, "#321c4c");
  ellipse(510, 780, 258, 198, bodyGrad, "#21152d", 10);

  // arms
  ctx.save();
  ctx.rotate(-.2);
  ellipse(270, 730, 75, 180, "#653b7e", "#24172f", 9);
  ctx.restore();
  ctx.save();
  ctx.rotate(.2);
  ellipse(750, 730, 75, 180, "#653b7e", "#24172f", 9);
  ctx.restore();

  // ears behind head
  const ear = ctx.createRadialGradient(-25, -30, 10, 0, 0, 105);
  ear.addColorStop(0, "#c18ed5");
  ear.addColorStop(.55, "#754889");
  ear.addColorStop(1, "#321b4b");
  ellipse(332, 555, 105, 112, ear, "#21142e", 10);
  ellipse(690, 555, 105, 112, ear, "#21142e", 10);
  ellipse(335, 560, 58, 66, "#b17ac0");
  ellipse(687, 560, 58, 66, "#b17ac0");

  // head
  const head = ctx.createRadialGradient(445, 600, 20, 520, 650, 250);
  head.addColorStop(0, "#b27bc5");
  head.addColorStop(.5, "#79458d");
  head.addColorStop(1, "#3b2254");
  ellipse(510, 650, 205, 185, head, "#21142e", 11);

  // muzzle
  ellipse(510, 712, 130, 88, "#c499c4", "#4b2b59", 6);
  ellipse(510, 681, 48, 34, "#241827");
  ctx.strokeStyle = "#392037";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(510, 708);
  ctx.quadraticCurveTo(510, 745, 470, 753);
  ctx.moveTo(510, 708);
  ctx.quadraticCurveTo(510, 745, 550, 753);
  ctx.stroke();

  // eyes
  ellipse(440, 641, 25, 34, "#17131d");
  ellipse(580, 641, 25, 34, "#17131d");
  ellipse(432, 630, 8, 11, "white");
  ellipse(572, 630, 8, 11, "white");

  // feet
  ellipse(390, 904, 108, 48, "#633873", "#26152f", 8);
  ellipse(630, 904, 108, 48, "#633873", "#26152f", 8);

  // stone candle pedestal
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.55)";
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 12;
  const stone = ctx.createLinearGradient(415, 350, 615, 535);
  stone.addColorStop(0, "#d0c4b8");
  stone.addColorStop(.4, "#897c79");
  stone.addColorStop(1, "#403b43");
  rounded(415, 405, 190, 115, 23, stone, "#29262c", 9);
  ctx.restore();

  // stone texture
  ctx.save();
  ctx.globalAlpha = .3;
  for (let i = 0; i < 85; i++) {
    const x = rand(430, 590), y = rand(425, 505);
    ellipse(x, y, rand(1, 5), rand(1, 4), "#302d34");
  }
  ctx.restore();

  // candle
  const wax = ctx.createLinearGradient(442, 0, 580, 0);
  wax.addColorStop(0, "#5c5558");
  wax.addColorStop(.2, "#c2b9ad");
  wax.addColorStop(.55, "#e0d7c8");
  wax.addColorStop(1, "#686267");
  rounded(447, 180, 130, 250, 24, wax, "#29272c", 8);
  ellipse(512, 180, 65, 24, "#d2c8b9", "#373239", 7);
  ctx.strokeStyle = "rgba(62,54,54,.6)";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(480, 245); ctx.quadraticCurveTo(465, 315, 480, 390);
  ctx.moveTo(548, 220); ctx.quadraticCurveTo(565, 300, 550, 390);
  ctx.stroke();

  // wick and flame
  ctx.strokeStyle = "#292126";
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(512, 170); ctx.lineTo(512, 126); ctx.stroke();

  ctx.save();
  ctx.shadowColor = "#ff9d35";
  ctx.shadowBlur = 35;
  const flame = ctx.createRadialGradient(512, 101, 4, 512, 112, 62);
  flame.addColorStop(0, "#fff8bf");
  flame.addColorStop(.35, "#ffd34f");
  flame.addColorStop(.72, "#ef772d");
  flame.addColorStop(1, "rgba(170,45,20,0)");
  ctx.fillStyle = flame;
  ctx.beginPath();
  ctx.moveTo(512, 169);
  ctx.bezierCurveTo(470, 137, 486, 89, 518, 57);
  ctx.bezierCurveTo(554, 101, 550, 139, 512, 169);
  ctx.fill();
  ctx.restore();

  // subtle film grain
  ctx.save();
  ctx.globalAlpha = .055;
  for (let i = 0; i < 9000; i++) {
    ctx.fillStyle = Math.random() > .5 ? "#fff" : "#000";
    ctx.fillRect(Math.random()*W, Math.random()*H, 1, 1);
  }
  ctx.restore();
}