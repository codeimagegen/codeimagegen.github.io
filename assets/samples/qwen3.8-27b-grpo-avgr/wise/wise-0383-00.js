async function render(stage) {
  stage.innerHTML = "";
  stage.style.margin = "0";
  stage.style.overflow = "hidden";
  stage.style.position = "relative";
  stage.style.background = "#08151b";

  const canvas = document.createElement("canvas");
  const W = 512, H = 512, S = 2;
  canvas.width = W * S;
  canvas.height = H * S;
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(S, S);

  const rand = (() => {
    let s = 827193;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  })();

  function pathLung(side) {
    const p = new Path2D();
    if (side === "left") {
      p.moveTo(247, 91);
      p.bezierCurveTo(220, 83, 193, 88, 167, 104);
      p.bezierCurveTo(124, 128, 95, 177, 90, 235);
      p.bezierCurveTo(85, 293, 96, 348, 127, 384);
      p.bezierCurveTo(148, 408, 179, 422, 211, 422);
      p.bezierCurveTo(235, 422, 249, 407, 253, 382);
      p.bezierCurveTo(257, 345, 251, 303, 252, 264);
      p.bezierCurveTo(254, 209, 258, 151, 247, 91);
    } else {
      p.moveTo(265, 91);
      p.bezierCurveTo(293, 83, 320, 88, 346, 104);
      p.bezierCurveTo(389, 128, 418, 177, 423, 235);
      p.bezierCurveTo(428, 293, 417, 348, 386, 384);
      p.bezierCurveTo(365, 408, 334, 422, 302, 422);
      p.bezierCurveTo(278, 422, 264, 407, 260, 382);
      p.bezierCurveTo(256, 345, 262, 303, 261, 264);
      p.bezierCurveTo(259, 209, 255, 151, 265, 91);
    }
    p.closePath();
    return p;
  }

  // Background
  const bg = ctx.createRadialGradient(256, 245, 35, 256, 255, 410);
  bg.addColorStop(0, "#1d5360");
  bg.addColorStop(0.42, "#102f38");
  bg.addColorStop(1, "#061218");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Soft atmospheric circles
  for (let i = 0; i < 28; i++) {
    const x = rand() * W, y = rand() * H;
    const r = 8 + rand() * 34;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(91,192,195,${0.025 + rand() * 0.04})`);
    g.addColorStop(1, "rgba(35,100,110,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Shoulder / chest silhouette
  ctx.save();
  const chest = ctx.createLinearGradient(0, 340, 0, 512);
  chest.addColorStop(0, "rgba(19,71,76,.10)");
  chest.addColorStop(1, "rgba(3,13,19,.75)");
  ctx.fillStyle = chest;
  ctx.beginPath();
  ctx.moveTo(24, 512);
  ctx.quadraticCurveTo(36, 407, 119, 383);
  ctx.quadraticCurveTo(205, 362, 256, 388);
  ctx.quadraticCurveTo(307, 362, 393, 383);
  ctx.quadraticCurveTo(476, 407, 488, 512);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Neck behind organ
  const neck = ctx.createLinearGradient(214, 0, 298, 0);
  neck.addColorStop(0, "#70483e");
  neck.addColorStop(.28, "#b26f58");
  neck.addColorStop(.55, "#d18a69");
  neck.addColorStop(.8, "#9a5849");
  neck.addColorStop(1, "#573732");
  ctx.fillStyle = neck;
  ctx.beginPath();
  ctx.moveTo(206, 0);
  ctx.lineTo(306, 0);
  ctx.lineTo(302, 126);
  ctx.bezierCurveTo(293, 151, 218, 151, 210, 126);
  ctx.closePath();
  ctx.fill();

  // Neck shadow
  ctx.fillStyle = "rgba(45,20,24,.28)";
  ctx.beginPath();
  ctx.moveTo(210, 68);
  ctx.quadraticCurveTo(256, 103, 302, 68);
  ctx.lineTo(302, 130);
  ctx.quadraticCurveTo(256, 161, 210, 130);
  ctx.closePath();
  ctx.fill();

  // Rib hints
  ctx.save();
  ctx.strokeStyle = "rgba(180,116,93,.19)";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  for (let i = 0; i < 5; i++) {
    const y = 290 + i * 31;
    ctx.beginPath();
    ctx.moveTo(83, y + 12);
    ctx.quadraticCurveTo(155, y - 27, 239, y + 14);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(429, y + 12);
    ctx.quadraticCurveTo(357, y - 27, 273, y + 14);
    ctx.stroke();
  }
  ctx.restore();

  // Trachea
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#6f4140";
  ctx.lineWidth = 31;
  ctx.beginPath();
  ctx.moveTo(256, -12);
  ctx.bezierCurveTo(255, 38, 254, 71, 256, 112);
  ctx.stroke();

  ctx.strokeStyle = "#c78571";
  ctx.lineWidth = 22;
  ctx.beginPath();
  ctx.moveTo(256, -12);
  ctx.bezierCurveTo(255, 38, 254, 71, 256, 112);
  ctx.stroke();

  ctx.strokeStyle = "rgba(255,210,184,.38)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(250, -6);
  ctx.bezierCurveTo(249, 40, 248, 75, 250, 109);
  ctx.stroke();

  for (let y = 4; y < 112; y += 15) {
    ctx.strokeStyle = "rgba(95,49,49,.68)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(244, y);
    ctx.quadraticCurveTo(256, y + 5, 268, y);
    ctx.stroke();
  }

  // Bronchi
  ctx.strokeStyle = "#7d4a47";
  ctx.lineWidth = 27;
  ctx.beginPath();
  ctx.moveTo(256, 105);
  ctx.quadraticCurveTo(252, 146, 206, 170);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(256, 105);
  ctx.quadraticCurveTo(261, 146, 307, 170);
  ctx.stroke();

  ctx.strokeStyle = "#c77e69";
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.moveTo(256, 105);
  ctx.quadraticCurveTo(252, 146, 206, 170);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(256, 105);
  ctx.quadraticCurveTo(261, 146, 307, 170);
  ctx.stroke();
  ctx.restore();

  // Lungs base shapes
  const leftLung = pathLung("left");
  const rightLung = pathLung("right");

  function fillLung(path, side) {
    ctx.save();
    ctx.clip(path);

    const g = ctx.createLinearGradient(side === "left" ? 85 : 427, 80, side === "left" ? 257 : 255, 425);
    g.addColorStop(0, "#6d302f");
    g.addColorStop(.16, "#b75d55");
    g.addColorStop(.42, "#d17a6b");
    g.addColorStop(.67, "#a94f4c");
    g.addColorStop(1, "#54272d");
    ctx.fillStyle = g;
    ctx.fillRect(70, 70, 372, 365);

    // Internal alveolar mottling
    for (let i = 0; i < 420; i++) {
      const x = 88 + rand() * 336;
      const y = 89 + rand() * 334;
      const r = .6 + rand() * 3.8;
      const bright = rand() > .52;
      ctx.fillStyle = bright
        ? `rgba(255,180,148,${0.035 + rand() * .10})`
        : `rgba(71,18,28,${0.035 + rand() * .10})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Fine vasculature
    ctx.strokeStyle = "rgba(77,28,38,.42)";
    ctx.lineWidth = 1.15;
    for (let i = 0; i < 42; i++) {
      const sx = side === "left" ? 241 + rand() * 13 : 258 + rand() * 13;
      const sy = 112 + rand() * 115;
      const ex = side === "left" ? 105 + rand() * 140 : 268 + rand() * 140;
      const ey = 140 + rand() * 250;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.bezierCurveTo(sx + (rand() - .5) * 65, sy + 25, ex + (rand() - .5) * 60, ey - 45, ex, ey);
      ctx.stroke();

      if (rand() > .35) {
        ctx.beginPath();
        ctx.moveTo((sx + ex) / 2, (sy + ey) / 2);
        ctx.lineTo(ex + (side === "left" ? -1 : 1) * (8 + rand() * 22), ey - 9 - rand() * 20);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  fillLung(leftLung, "left");
  fillLung(rightLung, "right");

  // Lung outer contours and highlights
  function strokeLung(path) {
    ctx.save();
    ctx.strokeStyle = "rgba(39,14,22,.9)";
    ctx.lineWidth = 6;
    ctx.stroke(path);
    ctx.strokeStyle = "rgba(245,151,125,.44)";
    ctx.lineWidth = 1.4;
    ctx.stroke(path);
    ctx.restore();
  }
  strokeLung(leftLung);
  strokeLung(rightLung);

  // Cardiac notch on inner left lung edge
  ctx.save();
  ctx.strokeStyle = "rgba(61,22,29,.8)";
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(244, 234);
  ctx.quadraticCurveTo(222, 262, 238, 299);
  ctx.quadraticCurveTo(249, 317, 244, 350);
  ctx.stroke();
  ctx.strokeStyle = "rgba(240,142,117,.4)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(241, 235);
  ctx.quadraticCurveTo(221, 263, 237, 298);
  ctx.stroke();
  ctx.restore();

  // Major bronchial trees over lungs
  function bronchialTree(side) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const startX = side === "left" ? 207 : 305;
    const endX = side === "left" ? -1 : 1;

    function branch(x, y, len, angle, depth) {
      if (depth === 0 || len < 8) return;
      const x2 = x + Math.cos(angle) * len;
      const y2 = y + Math.sin(angle) * len;
      ctx.strokeStyle = depth > 2 ? "rgba(108,47,46,.88)" : "rgba(100,41,44,.74)";
      ctx.lineWidth = Math.max(1.2, depth * 1.75);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(
        x + Math.cos(angle - .25) * len * .52,
        y + Math.sin(angle - .25) * len * .52,
        x2, y2
      );
      ctx.stroke();
      branch(x2, y2, len * .67, angle - .42 - rand() * .18, depth - 1);
      branch(x2, y2, len * .66, angle + .38 + rand() * .18, depth - 1);
    }
    branch(startX, 170, 42, side === "left" ? 2.67 : .48, 5);
    ctx.restore();
  }
  bronchialTree("left");
  bronchialTree("right");

  // Central heart shadow and partial heart
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(256, 260);
  ctx.bezierCurveTo(231, 237, 193, 252, 196, 287);
  ctx.bezierCurveTo(199, 323, 228, 348, 256, 365);
  ctx.bezierCurveTo(285, 347, 316, 319, 317, 283);
  ctx.bezierCurveTo(318, 251, 281, 238, 256, 260);
  ctx.closePath();
  const heart = ctx.createLinearGradient(205, 248, 300, 365);
  heart.addColorStop(0, "#a94d4f");
  heart.addColorStop(.5, "#d57768");
  heart.addColorStop(1, "#642b38");
  ctx.fillStyle = heart;
  ctx.fill();
  ctx.strokeStyle = "rgba(67,22,31,.8)";
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.strokeStyle = "rgba(249,160,131,.45)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(249, 255);
  ctx.bezierCurveTo(240, 278, 244, 320, 256, 355);
  ctx.stroke();

  ctx.strokeStyle = "rgba(76,27,36,.65)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(220, 280);
  ctx.quadraticCurveTo(245, 292, 269, 274);
  ctx.moveTo(214, 300);
  ctx.quadraticCurveTo(241, 316, 282, 293);
  ctx.stroke();
  ctx.restore();

  // Lungs foreground rim glow
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.strokeStyle = "rgba(255,143,116,.16)";
  ctx.lineWidth = 7;
  ctx.stroke(leftLung);
  ctx.stroke(rightLung);
  ctx.restore();

  // Foreground vignette
  const vignette = ctx.createRadialGradient(256, 245, 190, 256, 256, 390);
  vignette.addColorStop(.55, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,5,10,.62)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);

  // Subtle caption
  ctx.save();
  ctx.fillStyle = "rgba(220,246,239,.82)";
  ctx.font = "500 12px Arial, sans-serif";
  ctx.letterSpacing = "3px";
  ctx.textAlign = "center";
  ctx.fillText("THE LUNGS", 256, 477);
  ctx.fillStyle = "rgba(163,207,201,.58)";
  ctx.font = "10px Arial, sans-serif";
  ctx.fillText("GAS EXCHANGE ORGAN", 256, 493);
  ctx.restore();
}