async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  canvas.style.cssText = "display:block;width:100%;height:100%;";
  stage.replaceChildren(canvas);

  const ctx = canvas.getContext("2d");
  const W = 512, H = 512;

  function path(points, close = false) {
    ctx.beginPath();
    points(ctx);
    if (close) ctx.closePath();
  }
  function ellipse(x, y, rx, ry, fill) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  // Deep polar-night sky
  let g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, "#071326");
  g.addColorStop(0.48, "#102341");
  g.addColorStop(0.78, "#172b43");
  g.addColorStop(1, "#263c50");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // Faint atmospheric glow behind the aurora
  let glow = ctx.createRadialGradient(250, 125, 10, 250, 125, 300);
  glow.addColorStop(0, "rgba(62,180,160,.18)");
  glow.addColorStop(0.45, "rgba(37,100,126,.09)");
  glow.addColorStop(1, "rgba(8,18,37,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, 340);

  // Stars
  let seed = 82431;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < 170; i++) {
    const x = rand() * W, y = rand() * 292;
    const r = rand() * 1.15 + 0.22;
    ctx.globalAlpha = 0.25 + rand() * 0.7;
    ctx.fillStyle = rand() > 0.83 ? "#c4f5f0" : "#e4efff";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    if (r > 1.05) {
      ctx.globalAlpha *= 0.35;
      ctx.fillRect(x - 3, y - 0.35, 6, 0.7);
      ctx.fillRect(x - 0.35, y - 3, 0.7, 6);
    }
  }
  ctx.globalAlpha = 1;

  // Aurora curtains, layered for soft luminous depth
  function auroraRibbon(offset, color, width, alpha, blur) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.filter = `blur(${blur}px)`;
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 30;
    path(p => {
      p.moveTo(-40, 62 + offset);
      p.bezierCurveTo(65, 10 + offset, 116, 81 + offset, 195, 44 + offset);
      p.bezierCurveTo(276, 8 + offset, 334, 7 + offset, 557, 60 + offset);
      p.lineTo(557, 60 + offset + width);
      p.bezierCurveTo(345, 74 + offset + width, 277, 48 + offset + width, 193, 88 + offset + width);
      p.bezierCurveTo(102, 130 + offset + width, 52, 83 + offset + width, -40, 123 + offset + width);
      p.closePath();
    }, true);
    ctx.fill();
    ctx.restore();
  }
  auroraRibbon(0, "#36d5a2", 35, 0.18, 14);
  auroraRibbon(8, "#50f0b8", 12, 0.19, 8);
  auroraRibbon(48, "#23aeb2", 48, 0.16, 18);
  auroraRibbon(53, "#79e6bb", 13, 0.16, 8);
  auroraRibbon(14, "#7b61ba", 18, 0.11, 15);

  // Fine, flowing aurora filaments
  ctx.save();
  ctx.lineCap = "round";
  for (let i = 0; i < 9; i++) {
    const y = 61 + i * 7;
    ctx.beginPath();
    ctx.moveTo(-12, y + 18);
    ctx.bezierCurveTo(62, y - 22, 114, y + 43, 204, y + 1);
    ctx.bezierCurveTo(302, y - 41, 386, y - 13, 525, y + 29);
    ctx.strokeStyle = i % 3 === 0 ? "rgba(142,255,210,.20)" : "rgba(91,221,190,.12)";
    ctx.lineWidth = i % 3 === 0 ? 1.3 : 0.8;
    ctx.shadowColor = "#65f0c0";
    ctx.shadowBlur = 9;
    ctx.stroke();
  }
  ctx.restore();

  // Distant, snow-covered mountain silhouettes
  path(p => {
    p.moveTo(0, 300);
    p.lineTo(0, 260); p.lineTo(38, 227); p.lineTo(62, 252);
    p.lineTo(99, 211); p.lineTo(139, 263); p.lineTo(174, 231);
    p.lineTo(217, 275); p.lineTo(263, 227); p.lineTo(309, 268);
    p.lineTo(350, 230); p.lineTo(394, 270); p.lineTo(438, 223);
    p.lineTo(512, 275); p.lineTo(512, 337); p.closePath();
  }, true);
  let mountain = ctx.createLinearGradient(0, 210, 0, 340);
  mountain.addColorStop(0, "#253c56");
  mountain.addColorStop(1, "#152a42");
  ctx.fillStyle = mountain;
  ctx.fill();

  // Snow caps on distant ridges
  ctx.strokeStyle = "rgba(187,220,231,.30)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(37, 228); ctx.lineTo(62, 252); ctx.lineTo(99, 211);
  ctx.lineTo(139, 263); ctx.lineTo(174, 231); ctx.lineTo(217, 275);
  ctx.lineTo(263, 227); ctx.lineTo(309, 268); ctx.lineTo(350, 230);
  ctx.lineTo(394, 270); ctx.lineTo(438, 223); ctx.lineTo(481, 254);
  ctx.stroke();

  // Low snowy horizon and rolling foreground
  path(p => {
    p.moveTo(0, 326);
    p.bezierCurveTo(90, 306, 146, 333, 224, 321);
    p.bezierCurveTo(311, 308, 405, 327, 512, 303);
    p.lineTo(512, 512); p.lineTo(0, 512); p.closePath();
  }, true);
  let snow = ctx.createLinearGradient(0, 304, 0, 512);
  snow.addColorStop(0, "#c5d8e0");
  snow.addColorStop(0.34, "#e5eff0");
  snow.addColorStop(1, "#a9c0cc");
  ctx.fillStyle = snow;
  ctx.fill();

  // Blue shadows and soft drifts
  ctx.save();
  ctx.globalAlpha = 0.38;
  ctx.fillStyle = "#6e91a6";
  path(p => {
    p.moveTo(0, 395); p.bezierCurveTo(82, 373, 131, 397, 204, 383);
    p.bezierCurveTo(279, 369, 346, 393, 512, 356);
    p.lineTo(512, 389); p.bezierCurveTo(385, 421, 273, 403, 204, 416);
    p.bezierCurveTo(123, 429, 56, 405, 0, 431); p.closePath();
  }, true);
  ctx.fill();
  ctx.globalAlpha = 0.28;
  path(p => {
    p.moveTo(0, 469); p.bezierCurveTo(118, 437, 208, 468, 302, 443);
    p.bezierCurveTo(387, 422, 448, 435, 512, 419);
    p.lineTo(512, 512); p.lineTo(0, 512); p.closePath();
  }, true);
  ctx.fill();
  ctx.restore();

  // Igloo cast shadow
  ctx.save();
  ctx.filter = "blur(12px)";
  ellipse(398, 370, 104, 21, "rgba(24,52,70,.34)");
  ctx.restore();

  // Warm light spilling out from the entrance
  ctx.save();
  let spill = ctx.createRadialGradient(430, 350, 3, 430, 350, 116);
  spill.addColorStop(0, "rgba(255,205,128,.48)");
  spill.addColorStop(0.36, "rgba(255,191,115,.21)");
  spill.addColorStop(1, "rgba(255,194,120,0)");
  ctx.fillStyle = spill;
  ctx.fillRect(310, 278, 202, 174);
  ctx.restore();

  // Igloo silhouette and illuminated ice
  const dome = p => {
    p.moveTo(328, 358);
    p.bezierCurveTo(328, 280, 350, 224, 402, 211);
    p.bezierCurveTo(457, 211, 485, 273, 485, 358);
    p.closePath();
  };
  ctx.save();
  ctx.shadowColor = "rgba(91,205,231,.38)";
  ctx.shadowBlur = 22;
  path(dome, true);
  let ice = ctx.createLinearGradient(327, 210, 483, 355);
  ice.addColorStop(0, "#d1f5f3");
  ice.addColorStop(0.27, "#87c8d5");
  ice.addColorStop(0.62, "#78b5c6");
  ice.addColorStop(1, "#d9f4ed");
  ctx.fillStyle = ice;
  ctx.fill();
  ctx.restore();

  // Individual curved ice blocks, clipped to the dome
  ctx.save();
  path(dome, true);
  ctx.clip();
  const courses = [
    { y: 238, x: 367, step: 43, bend: 10 },
    { y: 263, x: 345, step: 48, bend: 12 },
    { y: 290, x: 333, step: 43, bend: 12 },
    { y: 318, x: 328, step: 48, bend: 10 },
    { y: 347, x: 326, step: 44, bend: 7 }
  ];
  for (let row = 0; row < courses.length; row++) {
    const c = courses[row];
    ctx.beginPath();
    ctx.moveTo(316, c.y);
    ctx.bezierCurveTo(355, c.y - c.bend, 444, c.y - c.bend, 496, c.y + 1);
    ctx.strokeStyle = "rgba(31,91,116,.43)";
    ctx.lineWidth = 1.3;
    ctx.stroke();
    const offset = row % 2 ? -19 : 0;
    for (let x = c.x + offset; x < 510; x += c.step) {
      ctx.beginPath();
      ctx.moveTo(x, c.y - 13);
      ctx.lineTo(x - 2, c.y + 12);
      ctx.strokeStyle = "rgba(31,86,111,.36)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + 2, c.y - 12);
      ctx.lineTo(x + 2, c.y - 4);
      ctx.strokeStyle = "rgba(245,255,250,.32)";
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }
  }
  // Soft interior illumination through translucent blocks
  let innerGlow = ctx.createRadialGradient(403, 320, 8, 402, 320, 88);
  innerGlow.addColorStop(0, "rgba(255,222,154,.56)");
  innerGlow.addColorStop(0.55, "rgba(255,205,133,.17)");
  innerGlow.addColorStop(1, "rgba(255,210,150,0)");
  ctx.fillStyle = innerGlow;
  ctx.fillRect(325, 215, 165, 150);
  ctx.restore();

  // Igloo base snow lip
  ctx.beginPath();
  ctx.ellipse(407, 356, 83, 8, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#d4edef";
  ctx.fill();
  ctx.strokeStyle = "rgba(247,255,249,.7)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Dark arched doorway, warm interior beyond
  ctx.save();
  ctx.shadowColor = "rgba(255,190,104,.65)";
  ctx.shadowBlur = 17;
  path(p => {
    p.moveTo(391, 357);
    p.lineTo(391, 337);
    p.bezierCurveTo(391, 316, 402, 302, 420, 302);
    p.bezierCurveTo(438, 302, 450, 316, 450, 337);
    p.lineTo(450, 357);
    p.closePath();
  }, true);
  let doorway = ctx.createLinearGradient(391, 308, 451, 357);
  doorway.addColorStop(0, "#183147");
  doorway.addColorStop(0.52, "#382f38");
  doorway.addColorStop(1, "#f4bd75");
  ctx.fillStyle = doorway;
  ctx.fill();
  ctx.restore();

  // Glowing inner arch
  ctx.beginPath();
  ctx.moveTo(398, 356);
  ctx.lineTo(398, 338);
  ctx.bezierCurveTo(398, 321, 406, 310, 420, 310);
  ctx.bezierCurveTo(434, 310, 443, 321, 443, 338);
  ctx.lineTo(443, 356);
  ctx.closePath();
  let warm = ctx.createLinearGradient(401, 317, 440, 357);
  warm.addColorStop(0, "#493e42");
  warm.addColorStop(0.55, "#b67a4e");
  warm.addColorStop(1, "#ffe1a1");
  ctx.fillStyle = warm;
  ctx.fill();

  // Ice highlights along the entrance and dome
  ctx.strokeStyle = "rgba(237,255,249,.66)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(329, 347);
  ctx.bezierCurveTo(330, 279, 350, 231, 397, 216);
  ctx.stroke();
  ctx.strokeStyle = "rgba(246,255,247,.62)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(391, 353);
  ctx.lineTo(391, 337);
  ctx.bezierCurveTo(391, 316, 402, 302, 420, 302);
  ctx.stroke();

  // A few glints in the snow near the igloo
  ctx.save();
  ctx.shadowColor = "#fff0c4";
  ctx.shadowBlur = 8;
  for (const [x, y] of [[350, 374], [461, 367], [326, 389], [474, 397]]) {
    ctx.fillStyle = "rgba(255,231,181,.8)";
    ctx.beginPath();
    ctx.ellipse(x, y, 2.4, 0.8, -0.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Long, subtle shadow from the solitary figure
  ctx.save();
  ctx.translate(0, 0);
  ctx.filter = "blur(8px)";
  ctx.fillStyle = "rgba(36,61,78,.42)";
  ctx.beginPath();
  ctx.ellipse(217, 454, 57, 10, -0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Figure: back-facing parka silhouette
  ctx.save();
  ctx.translate(0, 0);

  // Legs and boots
  ctx.fillStyle = "#172735";
  path(p => {
    p.moveTo(187, 402); p.lineTo(207, 405); p.lineTo(204, 445);
    p.lineTo(199, 455); p.lineTo(181, 455); p.lineTo(183, 444); p.closePath();
  }, true);
  ctx.fill();
  path(p => {
    p.moveTo(207, 404); p.lineTo(225, 402); p.lineTo(229, 441);
    p.lineTo(235, 451); p.lineTo(229, 457); p.lineTo(210, 454);
    p.lineTo(211, 443); p.closePath();
  }, true);
  ctx.fill();

  // Boots with snowy rim
  ctx.fillStyle = "#101d2a";
  path(p => {
    p.moveTo(182, 447); p.lineTo(201, 447); p.lineTo(203, 456);
    p.lineTo(178, 458); p.bezierCurveTo(176, 453, 178, 449, 182, 447);
  }, true);
  ctx.fill();
  path(p => {
    p.moveTo(211, 447); p.lineTo(229, 445); p.lineTo(238, 454);
    p.lineTo(236, 459); p.lineTo(211, 457); p.closePath();
  }, true);
  ctx.fill();

  // Arms hanging close to the body
  ctx.fillStyle = "#243847";
  path(p => {
    p.moveTo(180, 326);
    p.bezierCurveTo(171, 335, 169, 356, 168, 377);
    p.lineTo(173, 390);
    p.lineTo(183, 385);
    p.lineTo(190, 355);
    p.closePath();
  }, true);
  ctx.fill();
  path(p => {
    p.moveTo(222, 325);
    p.bezierCurveTo(233, 337, 238, 354, 240, 376);
    p.lineTo(235, 390);
    p.lineTo(225, 386);
    p.lineTo(215, 353);
    p.closePath();
  }, true);
  ctx.fill();

  // Mittens
  ctx.fillStyle = "#172936";
  ellipse(171, 388, 6, 8, "#172936");
  ellipse(237, 389, 6, 8, "#172936");

  // Hood and shoulders, with a broad insulated coat
  ctx.fillStyle = "#263d4c";
  path(p => {
    p.moveTo(190, 302);
    p.bezierCurveTo(183, 306, 177, 314, 176, 326);
    p.bezierCurveTo(166, 340, 168, 365, 176, 385);
    p.lineTo(180, 405);
    p.bezierCurveTo(193, 413, 218, 413, 231, 402);
    p.lineTo(231, 385);
    p.bezierCurveTo(239, 364, 236, 339, 227, 326);
    p.bezierCurveTo(226, 313, 219, 305, 211, 302);
    p.closePath();
  }, true);
  let coat = ctx.createLinearGradient(171, 0, 240, 0);
  coat.addColorStop(0, "#203543");
  coat.addColorStop(0.42, "#3c5661");
  coat.addColorStop(0.77, "#304752");
  coat.addColorStop(1, "#192d3b");
  ctx.fillStyle = coat;
  ctx.fill();

  // Hood silhouette, turned slightly toward the illuminated igloo
  ctx.fillStyle = "#182b39";
  ctx.beginPath();
  ctx.ellipse(201, 307, 19, 21, -0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(171,221,219,.48)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(201, 307, 18, -2.6, 0.82);
  ctx.stroke();

  // Coat seams, hem, and backpack-like folds
  ctx.strokeStyle = "rgba(8,22,33,.62)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(200, 326); ctx.lineTo(200, 397);
  ctx.moveTo(177, 385); ctx.quadraticCurveTo(202, 395, 231, 384);
  ctx.moveTo(183, 337); ctx.quadraticCurveTo(199, 348, 219, 337);
  ctx.stroke();

  // Rim light from the igloo on the figure's right edge
  ctx.strokeStyle = "rgba(255,204,139,.65)";
  ctx.lineWidth = 2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(218, 316);
  ctx.quadraticCurveTo(231, 323, 233, 341);
  ctx.lineTo(238, 373);
  ctx.moveTo(226, 395);
  ctx.quadraticCurveTo(222, 405, 211, 407);
  ctx.stroke();

  // Cool aurora edge light on hood and left shoulder
  ctx.strokeStyle = "rgba(125,224,204,.56)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(201, 307, 19, 3.45, 5.45);
  ctx.moveTo(183, 322);
  ctx.quadraticCurveTo(173, 335, 173, 355);
  ctx.stroke();

  // Snow caught on shoulders
  ctx.strokeStyle = "rgba(221,243,241,.6)";
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(178, 329); ctx.quadraticCurveTo(199, 338, 223, 328);
  ctx.stroke();
  ctx.restore();

  // Scattered foreground sparkle and wind-swept snow lines
  ctx.save();
  ctx.lineCap = "round";
  for (let i = 0; i < 56; i++) {
    const x = rand() * W;
    const y = 368 + rand() * 136;
    const len = 2 + rand() * 13;
    ctx.strokeStyle = rand() > 0.48
      ? "rgba(255,255,246,.42)"
      : "rgba(89,125,146,.20)";
    ctx.lineWidth = 0.5 + rand() * 0.8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y - rand() * 1.5);
    ctx.stroke();
  }
  ctx.restore();

  // Gentle vignette to focus attention on the figure and igloo
  const vignette = ctx.createRadialGradient(255, 252, 140, 255, 252, 390);
  vignette.addColorStop(0, "rgba(5,13,28,0)");
  vignette.addColorStop(1, "rgba(5,12,26,.42)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}