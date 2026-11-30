async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1536;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  stage.style.cssText += ";overflow:hidden;background:#1c1713;";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(3, 3);
  let seed = 7943;
  const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const gradient = (x, y, x2, y2, stops) => {
    const g = ctx.createLinearGradient(x, y, x2, y2);
    stops.forEach(([p, c]) => g.addColorStop(p, c));
    return g;
  };
  function path(points, fill, stroke, width = 1) {
    ctx.beginPath();
    points(ctx);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }
  function ellipse(x, y, rx, ry, fill, stroke, lw = 1) {
    path(c => c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2), fill, stroke, lw);
  }
  function rounded(x, y, w, h, r, fill, stroke, lw = 1) {
    path(c => c.roundRect(x, y, w, h, r), fill, stroke, lw);
  }
  function text(t, x, y, size, color, family = "Georgia", weight = "normal") {
    ctx.font = `${weight} ${size}px ${family}`;
    ctx.textAlign = "center";
    ctx.fillStyle = color;
    ctx.fillText(t, x, y);
  }
  function spaced(t, x, y, size, spacing, color, family = "Arial") {
    ctx.font = `${size}px ${family}`;
    const widths = [...t].map(v => ctx.measureText(v).width);
    let xx = x - (widths.reduce((a, b) => a + b, 0) + spacing * (t.length - 1)) / 2;
    ctx.textAlign = "left";
    ctx.fillStyle = color;
    [...t].forEach((v, i) => { ctx.fillText(v, xx, y); xx += widths[i] + spacing; });
  }

  ctx.fillStyle = gradient(0, 0, 512, 400, [[0, "#30271e"], [.45, "#27231e"], [1, "#0c1110"]]);
  ctx.fillRect(0, 0, 512, 512);
  let glow = ctx.createRadialGradient(173, 160, 8, 173, 160, 295);
  glow.addColorStop(0, "rgba(160,121,73,.24)");
  glow.addColorStop(1, "rgba(30,20,10,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 512);

  // Soft, out-of-focus vertical background planes.
  ctx.save();
  ctx.filter = "blur(17px)";
  ctx.fillStyle = "rgba(174,143,101,.07)";
  ctx.fillRect(49, -30, 25, 370);
  ctx.fillRect(284, -30, 12, 365);
  ctx.fillStyle = "rgba(0,0,0,.28)";
  ctx.fillRect(391, -20, 70, 390);
  ctx.restore();

  ctx.fillStyle = gradient(0, 345, 0, 512, [[0, "#302820"], [.12, "#493829"], [.63, "#594330"], [1, "#34291f"]]);
  path(c => { c.moveTo(0, 357); c.lineTo(512, 345); c.lineTo(512, 512); c.lineTo(0, 512); c.closePath(); }, ctx.fillStyle);
  for (let i = 0; i < 720; i++) {
    let y = 357 + rand() * 155;
    const x = rand() * 512;
    ctx.strokeStyle = `rgba(${rand() > .48 ? "185,145,99" : "12,9,6"},${rand() * .1})`;
    ctx.lineWidth = .15 + rand() * .65;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + 50, y - 1, x + 100, y + 2, x + 175 + rand() * 160, y - 4);
    ctx.stroke();
  }
  ctx.save();
  ctx.filter = "blur(12px)";
  ellipse(195, 423, 111, 19, "rgba(0,0,0,.65)");
  ellipse(361, 429, 104, 14, "rgba(0,0,0,.64)");
  ctx.restore();

  // Thick, squared bottle with gently sloping shoulders.
  const bottle = c => {
    c.moveTo(151, 84);
    c.lineTo(151, 123);
    c.bezierCurveTo(149, 140, 125, 147, 113, 162);
    c.bezierCurveTo(105, 172, 105, 190, 105, 214);
    c.lineTo(105, 398);
    c.quadraticCurveTo(105, 416, 124, 420);
    c.quadraticCurveTo(181, 429, 237, 418);
    c.quadraticCurveTo(250, 416, 251, 401);
    c.lineTo(251, 188);
    c.bezierCurveTo(251, 166, 245, 157, 229, 147);
    c.bezierCurveTo(214, 138, 204, 134, 204, 121);
    c.lineTo(204, 84);
    c.closePath();
  };
  path(bottle, gradient(105, 0, 251, 0, [
    [0, "#4f3921"], [.035, "#b39b68"], [.075, "#5d3a15"],
    [.2, "#8b531b"], [.46, "#57300c"], [.72, "#4e2a0d"],
    [.92, "#241b10"], [.975, "#8f825f"], [1, "#2c2a20"]
  ]), "rgba(214,205,162,.35)", .8);
  ctx.save();
  path(bottle);
  ctx.clip();
  ctx.fillStyle = gradient(0, 161, 0, 419, [[0, "rgba(134,69,12,.15)"], [.3, "rgba(170,83,5,.38)"], [.82, "rgba(194,94,8,.46)"], [1, "rgba(238,155,34,.36)"]]);
  ctx.fillRect(112, 164, 132, 250);
  ellipse(178, 166, 63, 7, "rgba(202,139,50,.18)", "rgba(226,185,102,.16)", .7);
  ctx.fillStyle = gradient(110, 0, 144, 0, [[0, "rgba(255,245,201,0)"], [.18, "rgba(255,230,161,.29)"], [.32, "rgba(255,248,218,.66)"], [.45, "rgba(255,226,169,.1)"], [1, "rgba(255,219,139,0)"]]);
  ctx.fillRect(109, 175, 35, 232);
  path(c => {
    c.moveTo(119, 166); c.bezierCurveTo(131, 150, 159, 142, 159, 122);
    c.lineTo(159, 89); c.lineTo(165, 89); c.lineTo(164, 128);
    c.bezierCurveTo(162, 146, 134, 156, 126, 171);
    c.closePath();
  }, "rgba(241,229,179,.36)");
  path(c => { c.moveTo(237, 178); c.bezierCurveTo(244, 202, 244, 375, 239, 405); }, null, "rgba(241,222,168,.36)", 2);
  path(c => { c.moveTo(247, 185); c.lineTo(247, 396); }, null, "rgba(246,239,207,.24)", 1);
  ellipse(179, 408, 64, 9, "rgba(34,21,8,.55)", "rgba(243,202,111,.38)", 2);
  path(c => { c.moveTo(115, 410); c.quadraticCurveTo(177, 426, 241, 410); }, null, "rgba(235,221,173,.48)", 2.2);
  ctx.restore();

  // Dark capsule and knurled cap.
  rounded(147, 59, 61, 49, 5, gradient(147, 0, 208, 0, [[0, "#151713"], [.18, "#42433b"], [.4, "#242722"], [.8, "#0d100e"], [1, "#30312a"]]), "#535246", .65);
  ellipse(177.5, 61, 29.5, 4.5, "#414037", "#74705d", .6);
  for (let i = 0; i < 29; i++) {
    const x = 149 + i * 2;
    ctx.strokeStyle = i % 3 ? "rgba(220,211,172,.12)" : "rgba(0,0,0,.5)";
    ctx.lineWidth = .6;
    ctx.beginPath(); ctx.moveTo(x, 66); ctx.lineTo(x, 96); ctx.stroke();
  }
  rounded(148, 98, 59, 9, 1, "#292c24", "#5b5844", .6);
  spaced("WHISTLEPIG", 177, 104, 4.5, 1, "#b9ad86");
  rounded(153, 109, 49, 20, 1, gradient(153, 0, 202, 0, [[0, "#8c734a"], [.2, "#bba174"], [1, "#635034"]]));
  spaced("SMALL BATCH", 177, 119, 4.3, .65, "#30291e");
  path(c => { c.moveTo(155, 124); c.lineTo(199, 124); }, null, "#463a27", .4);

  // Warm, lightly textured paper label.
  ctx.save();
  const label = c => {
    c.moveTo(119, 206); c.quadraticCurveTo(177, 210, 238, 204);
    c.lineTo(238, 365); c.quadraticCurveTo(179, 372, 119, 365); c.closePath();
  };
  path(label, gradient(118, 0, 239, 0, [[0, "#b8ac8e"], [.09, "#e4d9b9"], [.48, "#eee4c9"], [.86, "#d9ceb0"], [1, "#b3a68a"]]), "#98896b", .6);
  ctx.clip();
  for (let i = 0; i < 4700; i++) {
    ctx.fillStyle = rand() > .5 ? "rgba(83,65,38,.045)" : "rgba(255,255,245,.07)";
    ctx.fillRect(119 + rand() * 119, 205 + rand() * 166, .4 + rand(), .4 + rand());
  }
  ctx.restore();
  text("WHISTLEPIG", 178.5, 234, 18.2, "#24271f", "Georgia", "bold");
  spaced("FARM • DISTILLERY", 178, 246, 5.1, 1.5, "#55513c");
  path(c => { c.moveTo(134, 254); c.lineTo(222, 254); }, null, "#7c7359", .55);

  // Engraved pig emblem.
  ctx.save();
  ctx.translate(179, 279);
  const ink = "#4c4a37";
  path(c => {
    c.moveTo(-25, -5); c.bezierCurveTo(-19, -17, 9, -18, 18, -8);
    c.lineTo(26, -7); c.lineTo(30, -1); c.lineTo(26, 4);
    c.lineTo(17, 5); c.lineTo(12, 13); c.lineTo(7, 13);
    c.lineTo(8, 5); c.quadraticCurveTo(-3, 10, -14, 5);
    c.lineTo(-17, 13); c.lineTo(-22, 13); c.lineTo(-20, 1);
    c.quadraticCurveTo(-27, 1, -25, -5); c.closePath();
  }, "rgba(82,78,54,.12)", ink, 1);
  path(c => { c.moveTo(13, -8); c.lineTo(12, -17); c.lineTo(21, -11); c.lineTo(19, -6); }, "#bfb698", ink, .8);
  ellipse(24, -3, .9, .9, ink);
  path(c => { c.moveTo(-25, -4); c.bezierCurveTo(-37, -12, -32, 2, -28, -3); }, null, ink, 1);
  for (let i = 0; i < 30; i++) {
    const x = -20 + rand() * 34, y = -9 + rand() * 11;
    path(c => { c.moveTo(x, y); c.lineTo(x + 2 + rand() * 3, y - 3); }, null, "rgba(67,64,44,.46)", .4);
  }
  path(c => { c.moveTo(-31, 16); c.quadraticCurveTo(0, 19, 30, 16); }, null, "#888066", .5);
  ctx.restore();
  text("SMOKED", 179, 316, 14, "#333426", "Georgia", "bold");
  spaced("BARREL-AGED RYE", 179, 330, 7.2, .8, "#36372a");
  path(c => { c.moveTo(135, 338); c.lineTo(222, 338); }, null, "#80765a", .5);
  spaced("CRAFTED WITH CHARACTER", 179, 348, 4.6, .7, "#5c5743");
  text("750 mL     •     RYE WHISKEY", 179, 358, 4.7, "#615b46", "Arial");
  rounded(149, 383, 59, 15, 2, "#a48c53", "#d3bd83", .5);
  spaced("VERMONT", 178, 393, 6, 1.6, "#302d20");

  function glass(x, y, w, h, front) {
    const left = x - w / 2, right = x + w / 2;
    const topRy = w * .145, bottom = y + h;
    ctx.save();
    ctx.filter = "blur(5px)";
    ellipse(x + 5, bottom + 5, w * .55, 8, "rgba(0,0,0,.45)");
    ctx.restore();
    const outline = c => {
      c.moveTo(left, y);
      c.bezierCurveTo(left + 1, y + h * .4, left + 4, bottom - 12, left + 8, bottom - 5);
      c.bezierCurveTo(left + 18, bottom + 7, right - 18, bottom + 7, right - 8, bottom - 5);
      c.bezierCurveTo(right - 4, bottom - 12, right - 1, y + h * .4, right, y);
      c.ellipse(x, y, w / 2, topRy, 0, 0, Math.PI, true);
      c.closePath();
    };
    path(outline, gradient(left, 0, right, 0, [[0, "rgba(208,211,191,.21)"], [.06, "rgba(223,226,203,.10)"], [.2, "rgba(71,76,64,.05)"], [.65, "rgba(8,13,12,.20)"], [.91, "rgba(226,230,213,.12)"], [1, "rgba(238,238,210,.35)"]]), "rgba(215,216,191,.35)", .9);
    ctx.save();
    path(outline); ctx.clip();
    const level = y + h * .51;
    path(c => {
      c.moveTo(left + 3, level);
      c.ellipse(x, level, w / 2 - 3, topRy - 2, 0, Math.PI, 0);
      c.lineTo(right - 8, bottom - 10);
      c.quadraticCurveTo(x, bottom + 1, left + 8, bottom - 10);
      c.closePath();
    }, gradient(left, level, right, bottom, [[0, "rgba(195,116,29,.76)"], [.24, "rgba(145,68,12,.84)"], [.55, "rgba(91,40,8,.86)"], [.83, "rgba(188,102,20,.78)"], [1, "rgba(232,170,61,.85)"]]));
    ellipse(x, level, w / 2 - 3, topRy - 2, gradient(left, level - 6, right, level + 8, [[0, "#b57f39"], [.3, "#916025"], [.8, "#5a3416"], [1, "#ad7833"]]), "rgba(239,193,106,.46)", .8);
    for (let i = 0; i < 10; i++) {
      const xx = left + 10 + i * (w - 20) / 9;
      path(c => { c.moveTo(xx, level + 9); c.lineTo(xx + (x - xx) * .09, bottom - 10); }, null, `rgba(255,207,119,${i % 3 === 0 ? .15 : .04})`, 2 + rand() * 3);
    }
    ellipse(x, bottom - 9, w / 2 - 9, 7, "rgba(237,190,101,.15)", "rgba(249,218,151,.35)", 1.2);
    ctx.fillStyle = gradient(left, 0, left + 15, 0, [[0, "rgba(255,255,234,0)"], [.5, "rgba(255,255,232,.46)"], [.65, "rgba(255,255,233,.06)"], [1, "rgba(255,255,233,0)"]]);
    ctx.fillRect(left + 1, y + 6, 15, h - 10);
    path(c => { c.moveTo(right - 5, y + 7); c.quadraticCurveTo(right - 6, bottom - 32, right - 11, bottom - 11); }, null, "rgba(242,245,229,.6)", 1.5);
    path(c => { c.moveTo(left + 11, y + 8); c.lineTo(left + 14, y + h * .38); }, null, "rgba(255,255,235,.4)", 2.3);
    ctx.restore();
    ellipse(x, y, w / 2, topRy, null, "rgba(235,235,214,.65)", 1.4);
    ellipse(x, y + 1, w / 2 - 2.4, topRy - 2.2, null, "rgba(130,143,131,.48)", .8);
    path(c => { c.ellipse(x, y, w / 2 - .3, topRy, 0, Math.PI * 1.05, Math.PI * 1.83); }, null, "rgba(255,250,227,.88)", 1.25);
    path(c => { c.moveTo(left + 9, bottom - 5); c.quadraticCurveTo(x, bottom + 7, right - 9, bottom - 5); }, null, "rgba(223,227,212,.57)", 2.3);
    path(c => { c.moveTo(left + 15, bottom - 1); c.quadraticCurveTo(x, bottom + 5, right - 18, bottom - 1); }, null, "rgba(255,247,220,.58)", 1);
    for (let i = 0; i < 6; i++) {
      ellipse(left + 13 + rand() * (w - 26), bottom - 7 + rand() * 5, .6 + rand(), .5, "rgba(255,245,209,.22)");
    }
  }
  glass(393, 281, 85, 108, false);
  glass(320, 322, 101, 111, true);

  // Fine photographic grain and restrained corner falloff.
  const vignette = ctx.createRadialGradient(256, 250, 145, 256, 250, 365);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,.39)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 26000; i++) {
    const light = rand() > .5;
    ctx.fillStyle = light ? "rgba(255,239,206,.024)" : "rgba(0,0,0,.035)";
    ctx.fillRect(rand() * 512, rand() * 512, .35 + rand() * .45, .35 + rand() * .45);
  }
}