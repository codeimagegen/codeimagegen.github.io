async function render(stage) {
  stage.replaceChildren();
  Object.assign(stage.style, {
    width: "512px",
    height: "512px",
    overflow: "hidden",
    position: "relative",
    background: "#17101f"
  });

  const canvas = document.createElement("canvas");
  const dpr = Math.min(3, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.setAttribute("aria-label", "Five antique clocks behind a stone candle balanced on a purple koala");
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  let seed = 719631;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const ellipse = (x, y, rx, ry, fill, stroke, width = 1) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.lineWidth = width;
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  };

  const line = (x1, y1, x2, y2, stroke, width = 1) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke();
  };

  function roundedRect(x, y, w, h, r, fill, stroke, sw = 1) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = sw;
      ctx.stroke();
    }
  }

  function radial(x0, y0, r0, x1, y1, r1, stops) {
    const g = ctx.createRadialGradient(x0, y0, r0, x1, y1, r1);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    return g;
  }

  function linear(x0, y0, x1, y1, stops) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    return g;
  }

  // Atmospheric background
  ctx.fillStyle = radial(256, 210, 20, 256, 235, 370, [
    [0, "#4c315d"],
    [0.37, "#2c1d38"],
    [0.74, "#191220"],
    [1, "#0c0910"]
  ]);
  ctx.fillRect(0, 0, 512, 512);

  ctx.save();
  ctx.globalAlpha = 0.22;
  for (let i = 0; i < 750; i++) {
    const x = random() * 512;
    const y = random() * 512;
    const a = random() * 0.08;
    ctx.fillStyle = `rgba(232,204,255,${a})`;
    ctx.fillRect(x, y, random() * 1.8 + 0.3, random() * 1.8 + 0.3);
  }
  ctx.restore();

  // Faint candle glow
  ctx.fillStyle = radial(258, 71, 2, 258, 75, 145, [
    [0, "rgba(255,218,121,.34)"],
    [0.3, "rgba(219,134,91,.12)"],
    [1, "rgba(85,39,74,0)"]
  ]);
  ctx.fillRect(80, -40, 360, 300);

  // Shadow beneath the creature
  ellipse(256, 497, 200, 29, radial(256, 489, 4, 256, 489, 200, [
    [0, "rgba(0,0,0,.72)"],
    [1, "rgba(0,0,0,0)"]
  ]));

  // Koala body
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.55)";
  ctx.shadowBlur = 20;
  ctx.shadowOffsetY = 12;
  ctx.beginPath();
  ctx.moveTo(144, 512);
  ctx.bezierCurveTo(137, 452, 151, 408, 185, 383);
  ctx.bezierCurveTo(205, 367, 224, 365, 256, 367);
  ctx.bezierCurveTo(290, 364, 316, 372, 336, 392);
  ctx.bezierCurveTo(365, 419, 375, 465, 369, 512);
  ctx.closePath();
  ctx.fillStyle = linear(135, 390, 374, 498, [
    [0, "#432052"],
    [0.24, "#713582"],
    [0.52, "#8d4a9c"],
    [0.78, "#5b296c"],
    [1, "#30153d"]
  ]);
  ctx.fill();
  ctx.restore();

  // Shoulders and arms
  ellipse(161, 466, 49, 78, linear(124, 416, 194, 507, [
    [0, "#764087"],
    [0.55, "#50245f"],
    [1, "#2b1536"]
  ]), "#26122f", 3);
  ellipse(351, 466, 49, 78, linear(384, 416, 325, 505, [
    [0, "#704080"],
    [0.55, "#4b2359"],
    [1, "#291432"]
  ]), "#25112d", 3);

  // Chest
  ctx.beginPath();
  ctx.moveTo(207, 389);
  ctx.bezierCurveTo(181, 426, 188, 487, 213, 512);
  ctx.lineTo(303, 512);
  ctx.bezierCurveTo(328, 472, 326, 420, 302, 389);
  ctx.bezierCurveTo(274, 406, 235, 405, 207, 389);
  ctx.closePath();
  ctx.fillStyle = radial(249, 414, 4, 256, 472, 115, [
    [0, "#b57ac0"],
    [0.48, "#895092"],
    [1, "#55275f"]
  ]);
  ctx.fill();

  // Ears
  function ear(x, y, flip) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip, 1);
    ctx.shadowColor = "rgba(0,0,0,.45)";
    ctx.shadowBlur = 14;
    ellipse(0, 0, 67, 72, linear(-45, -48, 48, 59, [
      [0, "#774087"],
      [0.44, "#5d2b70"],
      [1, "#31183d"]
    ]), "#24102d", 4);
    ctx.shadowBlur = 0;
    ellipse(-3, 3, 45, 51, radial(-17, -14, 2, -1, 2, 53, [
      [0, "#bd84c5"],
      [0.36, "#925697"],
      [0.76, "#66396d"],
      [1, "#3b2143"]
    ]));
    for (let i = 0; i < 34; i++) {
      const a = random() * Math.PI * 2;
      const r = 14 + random() * 34;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r * 1.05;
      line(px, py, px + 5 + random() * 8, py - 4 + random() * 8,
        `rgba(225,174,225,${0.08 + random() * 0.13})`, 1);
    }
    ctx.restore();
  }
  ear(111, 321, 1);
  ear(401, 321, -1);

  // Head
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.5)";
  ctx.shadowBlur = 15;
  ctx.shadowOffsetY = 8;
  ctx.beginPath();
  ctx.moveTo(145, 323);
  ctx.bezierCurveTo(147, 272, 189, 237, 254, 236);
  ctx.bezierCurveTo(319, 235, 365, 267, 368, 320);
  ctx.bezierCurveTo(373, 387, 327, 427, 257, 431);
  ctx.bezierCurveTo(188, 429, 139, 388, 145, 323);
  ctx.closePath();
  ctx.fillStyle = radial(228, 289, 5, 258, 345, 140, [
    [0, "#a362ac"],
    [0.36, "#84458f"],
    [0.72, "#5c2b6e"],
    [1, "#341741"]
  ]);
  ctx.fill();
  ctx.restore();

  // Fur texture
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  for (let i = 0; i < 280; i++) {
    const x = 151 + random() * 210;
    const y = 247 + random() * 176;
    const nx = (x - 256) / 112;
    const ny = (y - 337) / 95;
    if (nx * nx + ny * ny < 1.06) {
      const l = 2 + random() * 7;
      line(x, y, x + (random() - .5) * 3, y - l,
        `rgba(220,166,226,${.025 + random() * .085})`, .5 + random());
    }
  }
  ctx.restore();

  // Five clocks
  const romans = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];

  function clock(x, y, r, time, metal, tilt = 0, style = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);
    ctx.shadowColor = "rgba(0,0,0,.65)";
    ctx.shadowBlur = 13;
    ctx.shadowOffsetY = 7;

    if (style === 1) {
      ctx.beginPath();
      ctx.moveTo(-r * .62, -r * .77);
      ctx.quadraticCurveTo(-r * .86, -r * 1.26, -r * .29, -r * 1.2);
      ctx.strokeStyle = "#806441";
      ctx.lineWidth = 7;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(r * .62, -r * .77);
      ctx.quadraticCurveTo(r * .86, -r * 1.26, r * .29, -r * 1.2);
      ctx.stroke();
    } else if (style === 2) {
      roundedRect(-r * .24, -r - 14, r * .48, 16, 4, "#806b52", "#32281f", 2);
      ellipse(0, -r - 17, r * .2, 8, null, "#9f8359", 4);
    } else {
      ellipse(0, -r - 8, 11, 8, metal, "#3b2c23", 2);
      roundedRect(-4, -r - 19, 8, 13, 2, "#8d7048", "#31251d", 1);
    }

    ctx.shadowBlur = 0;
    ellipse(0, 0, r + 8, r + 8, linear(-r, -r, r, r, [
      [0, "#32251d"],
      [.16, metal],
      [.48, "#d1ad68"],
      [.72, "#705231"],
      [1, "#271b17"]
    ]), "#211713", 3);
    ellipse(0, 0, r + 2, r + 2, "#594124", "#e1bd75", 2);
    ellipse(0, 0, r - 5, r - 5, radial(-r * .3, -r * .38, 2, 0, 0, r, [
      [0, "#fff7d9"],
      [.55, "#ded2aa"],
      [1, "#9e916e"]
    ]), "#2e261e", 2);

    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, r - 7, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = linear(-r, -r, r, r, [
      [0, "rgba(255,255,255,.28)"],
      [.35, "rgba(255,255,255,.02)"],
      [.55, "rgba(58,41,24,.1)"],
      [1, "rgba(70,45,24,.28)"]
    ]);
    ctx.fillRect(-r, -r, r * 2, r * 2);
    for (let i = 0; i < 22; i++) {
      const px = (random() * 2 - 1) * r * .8;
      const py = (random() * 2 - 1) * r * .8;
      ellipse(px, py, random() * 1.2, random() * .8, `rgba(76,57,37,${random() * .12})`);
    }
    ctx.restore();

    for (let i = 0; i < 60; i++) {
      const a = i * Math.PI / 30 - Math.PI / 2;
      const major = i % 5 === 0;
      const rr1 = r - (major ? 15 : 10);
      const rr2 = r - 7;
      line(Math.cos(a) * rr1, Math.sin(a) * rr1,
        Math.cos(a) * rr2, Math.sin(a) * rr2,
        major ? "#2c241b" : "#615744", major ? 1.7 : .65);
    }

    if (r >= 38) {
      ctx.fillStyle = "#30271e";
      ctx.font = `${Math.max(7, r * .14)}px Georgia, serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let i = 0; i < 12; i++) {
        const a = i * Math.PI / 6 - Math.PI / 2;
        ctx.fillText(romans[i], Math.cos(a) * (r - 22), Math.sin(a) * (r - 22));
      }
    }

    const minute = time[1] * Math.PI / 30 - Math.PI / 2;
    const hour = (time[0] % 12 + time[1] / 60) * Math.PI / 6 - Math.PI / 2;
    ctx.shadowColor = "rgba(0,0,0,.3)";
    ctx.shadowBlur = 2;
    line(0, 1, Math.cos(hour) * r * .43, Math.sin(hour) * r * .43, "#211c18", 4);
    line(0, 1, Math.cos(minute) * r * .67, Math.sin(minute) * r * .67, "#30251d", 2.3);
    const second = (time[1] + 17) * Math.PI / 30 - Math.PI / 2;
    line(-Math.cos(second) * 6, -Math.sin(second) * 6,
      Math.cos(second) * r * .72, Math.sin(second) * r * .72, "#8f2f28", .9);
    ellipse(0, 0, 4, 4, "#b39155", "#33261c", 1);

    ctx.strokeStyle = "rgba(255,255,255,.17)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(-5, -4, r - 11, Math.PI * 1.06, Math.PI * 1.64);
    ctx.stroke();

    ctx.restore();
  }

  clock(111, 206, 49, [10, 9], "#9f7044", -0.11, 1);
  clock(184, 177, 55, [1, 38], "#a3834e", -0.05, 2);
  clock(257, 164, 61, [11, 57], "#927045", 0.015, 0);
  clock(332, 181, 54, [4, 22], "#b08a4d", 0.07, 2);
  clock(404, 211, 47, [7, 48], "#8e6840", 0.12, 1);

  // Clocks' small feet resting on the koala
  for (const [x, y, s] of [[78, 248, 1], [142, 246, 1], [369, 251, -1], [432, 250, -1]]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, 1);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-11, 18);
    ctx.lineTo(8, 17);
    ctx.closePath();
    ctx.fillStyle = "#6c4d31";
    ctx.fill();
    ctx.strokeStyle = "#2d2018";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  // Stone candle
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.65)";
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 7;

  // Candle base
  ellipse(257, 279, 43, 12, "#3c3b42", "#211f25", 3);
  roundedRect(219, 257, 76, 22, 7, linear(219, 257, 295, 279, [
    [0, "#4a484d"],
    [.2, "#89868a"],
    [.54, "#5b595f"],
    [.83, "#9c9998"],
    [1, "#35343a"]
  ]), "#29272d", 2);

  ctx.beginPath();
  ctx.moveTo(228, 255);
  ctx.lineTo(227, 116);
  ctx.bezierCurveTo(232, 110, 239, 112, 244, 108);
  ctx.bezierCurveTo(250, 116, 258, 106, 265, 113);
  ctx.bezierCurveTo(274, 107, 282, 114, 286, 118);
  ctx.lineTo(288, 257);
  ctx.bezierCurveTo(270, 264, 245, 264, 228, 255);
  ctx.closePath();
  ctx.fillStyle = linear(225, 0, 291, 0, [
    [0, "#34343a"],
    [.12, "#6e6e72"],
    [.34, "#a2a09d"],
    [.54, "#77767a"],
    [.76, "#aaa8a3"],
    [1, "#3a3940"]
  ]);
  ctx.fill();
  ctx.strokeStyle = "#29282d";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.shadowBlur = 0;

  // Stone grain
  ctx.save();
  ctx.beginPath();
  ctx.rect(228, 112, 60, 147);
  ctx.clip();
  for (let i = 0; i < 110; i++) {
    const x = 229 + random() * 58;
    const y = 114 + random() * 143;
    ellipse(x, y, .4 + random() * 1.5, .25 + random() * .8,
      random() > .45 ? "rgba(30,29,34,.2)" : "rgba(235,230,218,.14)");
  }
  ctx.restore();

  // Cracks
  ctx.strokeStyle = "rgba(42,41,46,.72)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(239, 136);
  ctx.lineTo(247, 150);
  ctx.lineTo(243, 165);
  ctx.lineTo(250, 177);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(278, 190);
  ctx.lineTo(268, 202);
  ctx.lineTo(271, 216);
  ctx.lineTo(264, 225);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(229, 226);
  ctx.lineTo(241, 219);
  ctx.lineTo(245, 208);
  ctx.stroke();

  // Top rim and melted stone
  ellipse(257, 115, 30, 9, radial(251, 111, 2, 257, 115, 32, [
    [0, "#c1beba"],
    [.5, "#7b797b"],
    [1, "#333238"]
  ]), "#29282d", 2);
  ellipse(257, 114, 20, 5.5, "#39383d", "#777477", 1);
  ctx.beginPath();
  ctx.moveTo(232, 116);
  ctx.bezierCurveTo(235, 124, 235, 142, 240, 145);
  ctx.bezierCurveTo(247, 144, 243, 121, 250, 116);
  ctx.closePath();
  ctx.fillStyle = "#8f8c8c";
  ctx.fill();

  // Wick
  line(257, 113, 256, 95, "#201b18", 3);
  line(257, 108, 256, 96, "#8c5b37", 1);

  // Flame glow and flame
  ctx.globalCompositeOperation = "screen";
  ctx.fillStyle = radial(257, 73, 1, 257, 78, 55, [
    [0, "rgba(255,237,154,.6)"],
    [.35, "rgba(255,165,76,.25)"],
    [1, "rgba(255,91,33,0)"]
  ]);
  ctx.fillRect(195, 15, 124, 125);
  ctx.globalCompositeOperation = "source-over";

  ctx.beginPath();
  ctx.moveTo(257, 98);
  ctx.bezierCurveTo(239, 84, 249, 67, 261, 44);
  ctx.bezierCurveTo(265, 65, 280, 77, 267, 94);
  ctx.bezierCurveTo(264, 98, 260, 100, 257, 98);
  ctx.closePath();
  ctx.fillStyle = linear(257, 42, 257, 100, [
    [0, "#fff7b6"],
    [.28, "#ffd15c"],
    [.68, "#ff822f"],
    [1, "#8e2f27"]
  ]);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(258, 94);
  ctx.bezierCurveTo(250, 84, 257, 73, 261, 65);
  ctx.bezierCurveTo(269, 81, 264, 91, 258, 94);
  ctx.closePath();
  ctx.fillStyle = "#fff5c4";
  ctx.fill();
  ctx.restore();

  // Koala face, visible beneath the objects
  ellipse(208, 347, 25, 18, radial(200, 340, 1, 208, 347, 26, [
    [0, "#a66cb0"],
    [1, "#5b3068"]
  ]));
  ellipse(304, 347, 25, 18, radial(296, 340, 1, 304, 347, 26, [
    [0, "#a66cb0"],
    [1, "#5b3068"]
  ]));

  ellipse(208, 348, 12, 13, "#1b151e", "#c695cb", 2);
  ellipse(304, 348, 12, 13, "#1b151e", "#c695cb", 2);
  ellipse(204, 344, 3.2, 3.8, "#f5eaf5");
  ellipse(300, 344, 3.2, 3.8, "#f5eaf5");
  ellipse(211, 353, 1.4, 1.4, "rgba(255,255,255,.55)");
  ellipse(307, 353, 1.4, 1.4, "rgba(255,255,255,.55)");

  ctx.beginPath();
  ctx.moveTo(251, 351);
  ctx.bezierCurveTo(229, 352, 225, 372, 235, 388);
  ctx.bezierCurveTo(245, 402, 266, 402, 278, 387);
  ctx.bezierCurveTo(290, 372, 282, 351, 261, 350);
  ctx.closePath();
  ctx.fillStyle = linear(233, 350, 279, 397, [
    [0, "#3b2d3e"],
    [.34, "#17131a"],
    [.7, "#282029"],
    [1, "#08070a"]
  ]);
  ctx.fill();
  ctx.strokeStyle = "#b479af";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(248, 365, 12, 3.55, 4.95);
  ctx.strokeStyle = "rgba(255,255,255,.18)";
  ctx.lineWidth = 2;
  ctx.stroke();

  line(256, 398, 256, 406, "#29182f", 2);
  ctx.beginPath();
  ctx.moveTo(256, 405);
  ctx.bezierCurveTo(247, 414, 239, 412, 234, 407);
  ctx.moveTo(256, 405);
  ctx.bezierCurveTo(264, 414, 274, 412, 279, 406);
  ctx.strokeStyle = "#321a39";
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // Facial fur tufts
  for (let i = 0; i < 28; i++) {
    const yy = 318 + i * 2.7;
    const dx = 1 + random() * 6;
    line(161 + random() * 8, yy, 153 - dx, yy - 3 + random() * 6,
      "rgba(195,126,202,.35)", 1);
    line(351 - random() * 8, yy, 359 + dx, yy - 3 + random() * 6,
      "rgba(195,126,202,.3)", 1);
  }

  // Forepaws
  ellipse(183, 486, 31, 20, linear(160, 475, 204, 499, [
    [0, "#875092"],
    [1, "#452150"]
  ]), "#28132f", 2);
  ellipse(329, 486, 31, 20, linear(352, 475, 308, 499, [
    [0, "#875092"],
    [1, "#452150"]
  ]), "#28132f", 2);
  for (let i = 0; i < 3; i++) {
    line(169 + i * 9, 482, 167 + i * 10, 494, "rgba(38,20,44,.72)", 1.2);
    line(343 - i * 9, 482, 345 - i * 10, 494, "rgba(38,20,44,.72)", 1.2);
  }

  // Final vignette
  const vignette = radial(256, 250, 150, 256, 255, 365, [
    [0, "rgba(0,0,0,0)"],
    [.65, "rgba(0,0,0,.05)"],
    [1, "rgba(0,0,0,.62)"]
  ]);
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);

  await new Promise(resolve => requestAnimationFrame(resolve));
}