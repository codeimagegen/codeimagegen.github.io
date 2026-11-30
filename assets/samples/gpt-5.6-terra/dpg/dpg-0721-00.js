async function render(stage) {
  const size = 512;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#168ed0;";
  
  const canvas = document.createElement("canvas");
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const rnd = (a, b) => a + Math.random() * (b - a);

  // Water base
  const water = ctx.createLinearGradient(0, 0, 512, 512);
  water.addColorStop(0, "#72d7f2");
  water.addColorStop(0.22, "#32b9e8");
  water.addColorStop(0.5, "#1399d6");
  water.addColorStop(0.78, "#087fc4");
  water.addColorStop(1, "#126cac");
  ctx.fillStyle = water;
  ctx.fillRect(0, 0, 512, 512);

  // Soft sky reflection
  const sky = ctx.createRadialGradient(250, -50, 20, 250, 60, 420);
  sky.addColorStop(0, "rgba(220,250,255,.62)");
  sky.addColorStop(.36, "rgba(134,222,247,.23)");
  sky.addColorStop(1, "rgba(0,100,180,0)");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  // Water texture
  for (let i = 0; i < 2200; i++) {
    const x = rnd(0, 512), y = rnd(0, 512);
    const w = rnd(3, 30), alpha = rnd(.015, .075);
    ctx.beginPath();
    ctx.ellipse(x, y, w, rnd(.22, 1.15), rnd(-.14, .14), 0, Math.PI * 2);
    ctx.fillStyle = Math.random() > .52
      ? `rgba(220,255,255,${alpha})`
      : `rgba(0,65,150,${alpha})`;
    ctx.fill();
  }

  // Reflective horizontal water streaks
  for (let i = 0; i < 90; i++) {
    const y = rnd(0, 512);
    const x = rnd(-20, 460);
    const len = rnd(15, 110);
    ctx.lineCap = "round";
    ctx.strokeStyle = i % 2
      ? `rgba(220,250,255,${rnd(.035, .13)})`
      : `rgba(0,70,145,${rnd(.025, .08)})`;
    ctx.lineWidth = rnd(.35, 1.8);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + len * .28, y + rnd(-2, 2), x + len * .72, y + rnd(-2, 2), x + len, y + rnd(-1, 1));
    ctx.stroke();
  }

  function ripple(cx, cy, rx, ry, offset, alpha) {
    for (let i = 0; i < 4; i++) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(offset + i * .16);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx + i * 17, ry + i * 5.4, 0, 0.15 + i * .14, Math.PI - .17 - i * .12);
      ctx.strokeStyle = `rgba(218,250,255,${alpha - i * .025})`;
      ctx.lineWidth = 1.05 - i * .13;
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, 0, rx + i * 17, ry + i * 5.4, 0, Math.PI + .25 + i * .12, Math.PI * 2 - .13 - i * .1);
      ctx.strokeStyle = `rgba(0,89,165,${Math.max(.025, alpha * .45 - i * .015)})`;
      ctx.stroke();
      ctx.restore();
    }
  }

  ripple(145, 190, 31, 9, -.12, .28);
  ripple(363, 149, 30, 8, .17, .27);
  ripple(278, 357, 38, 10, -.08, .3);

  function pad(x, y, r, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.shadowColor = "rgba(0,51,83,.25)";
    ctx.shadowBlur = 9;
    ctx.shadowOffsetY = 4;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-r * .2, -r * .55, -r * .85, -r * .8, -r, -r * .08);
    ctx.bezierCurveTo(-r * 1.05, r * .58, -.35 * r, r, 0, r);
    ctx.bezierCurveTo(.55 * r, r * .96, r * 1.03, r * .38, r, -.18 * r);
    ctx.bezierCurveTo(.87 * r, -.78 * r, .26 * r, -.82 * r, 0, 0);
    ctx.closePath();
    const pg = ctx.createRadialGradient(-r*.2, -r*.3, 2, 0, 0, r*1.2);
    pg.addColorStop(0, "#61b963");
    pg.addColorStop(.52, "#238650");
    pg.addColorStop(1, "#0a593e");
    ctx.fillStyle = pg;
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "rgba(170,231,139,.32)";
    ctx.lineWidth = .8;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-r*.4, -r*.22, -r*.8, -r*.08);
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-r*.26, r*.38, -r*.42, r*.75);
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(r*.38, r*.2, r*.8, .02*r);
    ctx.stroke();
    ctx.restore();
  }

  pad(144, 197, 50, -.3);
  pad(365, 154, 47, .38);
  pad(280, 365, 57, -.52);

  function petal(cx, cy, angle, length, width, colorA, colorB) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.bezierCurveTo(-width * .42, -length * .12, -width * .68, -length * .63, 0, -length);
    ctx.bezierCurveTo(width * .68, -length * .63, width * .42, -length * .12, 0, 2);
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, 2, 0, -length);
    grad.addColorStop(0, colorA);
    grad.addColorStop(.46, "#ffffff");
    grad.addColorStop(1, colorB);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = "rgba(180,209,222,.58)";
    ctx.lineWidth = .55;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -2);
    ctx.quadraticCurveTo(-1, -length * .43, 0, -length * .86);
    ctx.strokeStyle = "rgba(185,207,219,.38)";
    ctx.lineWidth = .65;
    ctx.stroke();
    ctx.restore();
  }

  function lily(x, y, scale, rotation) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.rotate(rotation);

    ctx.beginPath();
    ctx.ellipse(2, 7, 39, 17, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0,49,86,.22)";
    ctx.filter = "blur(5px)";
    ctx.fill();
    ctx.filter = "none";

    const outer = 13;
    for (let i = 0; i < outer; i++) {
      const a = (Math.PI * 2 * i / outer) + .05;
      petal(0, 0, a, rnd(28, 38), rnd(12, 17), "#d9eaf0", "#fafdff");
    }
    const mid = 10;
    for (let i = 0; i < mid; i++) {
      const a = Math.PI * 2 * i / mid + .21;
      petal(0, -1, a, rnd(20, 29), rnd(10, 14), "#e4f0f3", "#ffffff");
    }
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * 2 * i / 7 + .45;
      petal(0, -1, a, rnd(13, 18), rnd(7, 10), "#edf6f7", "#ffffff");
    }

    const center = ctx.createRadialGradient(-2, -3, 1, 0, 0, 10);
    center.addColorStop(0, "#fffbd0");
    center.addColorStop(.36, "#ffe76a");
    center.addColorStop(.78, "#e7a91c");
    center.addColorStop(1, "#b97907");
    ctx.beginPath();
    ctx.arc(0, 0, 9, 0, Math.PI * 2);
    ctx.fillStyle = center;
    ctx.fill();
    for (let i = 0; i < 28; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * 7;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * r, Math.sin(a) * r, rnd(.45, 1.15), 0, Math.PI * 2);
      ctx.fillStyle = Math.random() > .45 ? "#e59b0c" : "#fff3a0";
      ctx.fill();
    }
    ctx.restore();
  }

  lily(145, 181, 1.03, -.12);
  lily(363, 140, .94, .2);
  lily(279, 348, 1.14, -.16);

  // foreground glints
  ctx.strokeStyle = "rgba(229,255,255,.43)";
  ctx.lineCap = "round";
  for (let i = 0; i < 28; i++) {
    const x = rnd(8, 500), y = rnd(395, 505);
    ctx.lineWidth = rnd(.5, 1.4);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + rnd(8, 32), y + rnd(-.5, .5));
    ctx.stroke();
  }
}