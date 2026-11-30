async function render(stage) {
  stage.innerHTML = "";

  const canvas = document.createElement("canvas");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  canvas.setAttribute("aria-label", "A transparent glass beaker containing clear supersaturated sodium chloride solution and salt crystals");
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 824713;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const linear = (x0, y0, x1, y1, stops) => {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    for (const [p, c] of stops) g.addColorStop(p, c);
    return g;
  };

  const radial = (x0, y0, r0, x1, y1, r1, stops) => {
    const g = ctx.createRadialGradient(x0, y0, r0, x1, y1, r1);
    for (const [p, c] of stops) g.addColorStop(p, c);
    return g;
  };

  function bodyPath() {
    ctx.beginPath();
    ctx.moveTo(120, 87);
    ctx.bezierCurveTo(123, 166, 129, 295, 136, 405);
    ctx.bezierCurveTo(138, 429, 151, 440, 174, 443);
    ctx.lineTo(343, 443);
    ctx.bezierCurveTo(368, 441, 382, 430, 384, 405);
    ctx.bezierCurveTo(391, 294, 395, 165, 398, 87);
    ctx.closePath();
  }

  function innerPath() {
    ctx.beginPath();
    ctx.moveTo(128, 94);
    ctx.bezierCurveTo(131, 177, 136, 298, 143, 404);
    ctx.bezierCurveTo(145, 423, 155, 432, 176, 435);
    ctx.lineTo(341, 435);
    ctx.bezierCurveTo(362, 433, 374, 423, 376, 404);
    ctx.bezierCurveTo(383, 297, 387, 176, 390, 94);
    ctx.closePath();
  }

  function rimPath() {
    ctx.beginPath();
    ctx.moveTo(103, 74);
    ctx.bezierCurveTo(111, 74, 119, 79, 129, 80);
    ctx.bezierCurveTo(176, 65, 347, 65, 391, 77);
    ctx.bezierCurveTo(404, 80, 404, 87, 393, 92);
    ctx.bezierCurveTo(348, 106, 171, 106, 127, 92);
    ctx.bezierCurveTo(117, 89, 111, 84, 103, 82);
    ctx.bezierCurveTo(97, 80, 97, 76, 103, 74);
    ctx.closePath();
  }

  // Soft laboratory background.
  ctx.fillStyle = linear(0, 0, 0, 512, [
    [0, "#edf2f3"],
    [0.52, "#dce5e7"],
    [1, "#bac8cc"]
  ]);
  ctx.fillRect(0, 0, 512, 512);

  ctx.fillStyle = radial(145, 82, 5, 175, 115, 340, [
    [0, "rgba(255,255,255,0.92)"],
    [0.48, "rgba(255,255,255,0.30)"],
    [1, "rgba(255,255,255,0)"]
  ]);
  ctx.fillRect(0, 0, 512, 430);

  // Defocused background details.
  ctx.save();
  ctx.filter = "blur(13px)";
  ctx.fillStyle = "rgba(116,143,151,0.08)";
  ctx.fillRect(30, 85, 18, 285);
  ctx.fillRect(458, 52, 11, 330);
  ctx.fillStyle = "rgba(255,255,255,0.30)";
  ctx.fillRect(52, 42, 64, 260);
  ctx.restore();

  // Bench surface.
  ctx.fillStyle = linear(0, 397, 0, 512, [
    [0, "#c7d2d4"],
    [0.08, "#d8e0e1"],
    [0.55, "#b8c6c9"],
    [1, "#aabcc0"]
  ]);
  ctx.fillRect(0, 397, 512, 115);
  ctx.fillStyle = "rgba(255,255,255,0.45)";
  ctx.fillRect(0, 397, 512, 1);

  // Fine photographic grain in the backdrop.
  ctx.save();
  for (let i = 0; i < 1700; i++) {
    const v = rand() > 0.5 ? 255 : 70;
    ctx.fillStyle = `rgba(${v},${v},${v},${0.012 + rand() * 0.015})`;
    ctx.fillRect(rand() * 512, rand() * 512, 1, 1);
  }
  ctx.restore();

  // Cast shadows and transmitted light.
  ctx.save();
  ctx.filter = "blur(14px)";
  ctx.fillStyle = "rgba(35,55,61,0.25)";
  ctx.beginPath();
  ctx.ellipse(272, 449, 151, 18, -0.02, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(46,68,73,0.12)";
  ctx.beginPath();
  ctx.moveTo(347, 421);
  ctx.lineTo(477, 456);
  ctx.lineTo(454, 470);
  ctx.lineTo(296, 440);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.filter = "blur(7px)";
  ctx.fillStyle = "rgba(219,251,250,0.55)";
  ctx.beginPath();
  ctx.ellipse(245, 445, 98, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Rear wall of the glass.
  bodyPath();
  ctx.fillStyle = linear(116, 0, 402, 0, [
    [0, "rgba(255,255,255,0.42)"],
    [0.045, "rgba(185,211,218,0.12)"],
    [0.18, "rgba(255,255,255,0.025)"],
    [0.55, "rgba(255,255,255,0.055)"],
    [0.86, "rgba(157,188,197,0.06)"],
    [0.97, "rgba(255,255,255,0.30)"],
    [1, "rgba(121,151,160,0.20)"]
  ]);
  ctx.fill();

  // Darker interior visible through the open mouth.
  rimPath();
  ctx.fillStyle = linear(0, 68, 0, 103, [
    [0, "rgba(103,132,141,0.21)"],
    [0.46, "rgba(224,239,241,0.18)"],
    [1, "rgba(255,255,255,0.37)"]
  ]);
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(260, 83, 126, 12, 0, Math.PI, Math.PI * 2);
  ctx.strokeStyle = "rgba(88,119,128,0.25)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Everything in the solution is clipped by the inner glass.
  ctx.save();
  innerPath();
  ctx.clip();

  // Clear saline with faint cool refraction.
  ctx.fillStyle = linear(0, 171, 0, 438, [
    [0, "rgba(211,239,242,0.40)"],
    [0.12, "rgba(196,229,234,0.19)"],
    [0.58, "rgba(177,216,224,0.16)"],
    [0.83, "rgba(164,207,214,0.25)"],
    [1, "rgba(124,174,184,0.32)"]
  ]);
  ctx.fillRect(121, 176, 278, 267);

  ctx.fillStyle = radial(181, 201, 4, 192, 244, 205, [
    [0, "rgba(255,255,255,0.26)"],
    [0.5, "rgba(236,252,252,0.07)"],
    [1, "rgba(255,255,255,0)"]
  ]);
  ctx.fillRect(126, 176, 267, 255);

  // Vertical refracted light ribbons.
  ctx.save();
  ctx.filter = "blur(6px)";
  ctx.fillStyle = "rgba(255,255,255,0.13)";
  ctx.fillRect(151, 184, 20, 222);
  ctx.fillStyle = "rgba(110,172,186,0.055)";
  ctx.fillRect(332, 184, 28, 231);
  ctx.fillStyle = "rgba(255,255,255,0.075)";
  ctx.fillRect(279, 183, 10, 230);
  ctx.restore();

  // Liquid surface and meniscus.
  ctx.fillStyle = linear(0, 162, 0, 193, [
    [0, "rgba(255,255,255,0.34)"],
    [0.48, "rgba(188,224,230,0.20)"],
    [1, "rgba(124,181,193,0.17)"]
  ]);
  ctx.beginPath();
  ctx.ellipse(259, 177, 130, 15, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(259, 177, 129, 14, 0, 0.03, Math.PI - 0.03);
  ctx.strokeStyle = "rgba(103,155,167,0.29)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(259, 178, 128, 14, 0, 0.08, Math.PI - 0.08);
  ctx.strokeStyle = "rgba(255,255,255,0.60)";
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Slight concentration haze immediately above the crystals.
  ctx.fillStyle = radial(259, 399, 5, 259, 392, 126, [
    [0, "rgba(244,253,251,0.30)"],
    [0.55, "rgba(236,249,248,0.11)"],
    [1, "rgba(255,255,255,0)"]
  ]);
  ctx.fillRect(133, 328, 251, 111);

  // Shadow beneath the crystalline deposit.
  ctx.save();
  ctx.filter = "blur(5px)";
  ctx.fillStyle = "rgba(52,91,99,0.24)";
  ctx.beginPath();
  ctx.ellipse(260, 424, 116, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Irregular bed of precipitated sodium chloride.
  ctx.beginPath();
  ctx.moveTo(137, 410);
  ctx.bezierCurveTo(151, 399, 163, 402, 176, 394);
  ctx.bezierCurveTo(189, 385, 200, 394, 211, 386);
  ctx.bezierCurveTo(224, 377, 235, 389, 246, 382);
  ctx.bezierCurveTo(261, 374, 273, 388, 286, 382);
  ctx.bezierCurveTo(302, 379, 312, 391, 326, 387);
  ctx.bezierCurveTo(342, 386, 352, 397, 366, 397);
  ctx.bezierCurveTo(376, 401, 381, 411, 382, 429);
  ctx.lineTo(139, 435);
  ctx.closePath();
  ctx.fillStyle = linear(0, 378, 0, 438, [
    [0, "rgba(251,255,253,0.94)"],
    [0.35, "rgba(231,244,242,0.96)"],
    [0.72, "rgba(195,217,217,0.98)"],
    [1, "rgba(147,181,186,0.95)"]
  ]);
  ctx.fill();

  function crystal(x, y, s, angle, opacity) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalAlpha = opacity;

    const d = s * (0.24 + rand() * 0.16);
    const h = s * (0.58 + rand() * 0.28);

    // Front face.
    ctx.beginPath();
    ctx.moveTo(-s * 0.5, 0);
    ctx.lineTo(s * 0.5, -0.5);
    ctx.lineTo(s * 0.5, h);
    ctx.lineTo(-s * 0.5, h + 0.5);
    ctx.closePath();
    ctx.fillStyle = linear(-s / 2, 0, s / 2, h, [
      [0, "rgba(255,255,255,0.98)"],
      [0.55, "rgba(231,242,240,0.95)"],
      [1, "rgba(179,205,207,0.95)"]
    ]);
    ctx.fill();

    // Top face.
    ctx.beginPath();
    ctx.moveTo(-s * 0.5, 0);
    ctx.lineTo(-s * 0.5 + d, -d);
    ctx.lineTo(s * 0.5 + d, -d - 0.5);
    ctx.lineTo(s * 0.5, -0.5);
    ctx.closePath();
    ctx.fillStyle = "rgba(255,255,255,0.96)";
    ctx.fill();

    // Right face.
    ctx.beginPath();
    ctx.moveTo(s * 0.5, -0.5);
    ctx.lineTo(s * 0.5 + d, -d - 0.5);
    ctx.lineTo(s * 0.5 + d, h - d);
    ctx.lineTo(s * 0.5, h);
    ctx.closePath();
    ctx.fillStyle = "rgba(167,196,201,0.82)";
    ctx.fill();

    ctx.strokeStyle = "rgba(255,255,255,0.72)";
    ctx.lineWidth = 0.55;
    ctx.beginPath();
    ctx.moveTo(-s * 0.5, 0);
    ctx.lineTo(s * 0.5, -0.5);
    ctx.lineTo(s * 0.5 + d, -d - 0.5);
    ctx.moveTo(-s * 0.5, 0);
    ctx.lineTo(-s * 0.5 + d, -d);
    ctx.lineTo(s * 0.5 + d, -d - 0.5);
    ctx.stroke();
    ctx.restore();
  }

  // Rear grains.
  for (let i = 0; i < 85; i++) {
    const x = 146 + rand() * 226;
    const y = 387 + rand() * 24;
    crystal(x, y, 2.2 + rand() * 4.8, (rand() - 0.5) * 0.38, 0.52 + rand() * 0.35);
  }

  // Prominent cubic crystals.
  const featured = [
    [178, 394, 10, -0.12], [202, 387, 13, 0.08],
    [227, 385, 15, -0.05], [252, 382, 12, 0.10],
    [278, 387, 16, -0.09], [306, 389, 12, 0.12],
    [335, 397, 11, -0.08], [156, 404, 8, 0.06],
    [242, 399, 11, 0.03], [292, 402, 10, -0.13]
  ];
  for (const c of featured) crystal(c[0], c[1], c[2], c[3], 0.92);

  // Front layer, with smaller grains filling the gaps.
  const front = [];
  for (let i = 0; i < 155; i++) {
    front.push({
      x: 141 + rand() * 237,
      y: 401 + rand() * 32,
      s: 2.4 + rand() * 7.2,
      a: (rand() - 0.5) * 0.42,
      o: 0.65 + rand() * 0.34
    });
  }
  front.sort((a, b) => a.y - b.y);
  for (const c of front) crystal(c.x, c.y, c.s, c.a, c.o);

  // Minute sparkling nuclei suspended near the bottom.
  for (let i = 0; i < 40; i++) {
    const x = 151 + rand() * 215;
    const y = 331 + rand() * 62;
    const s = 0.6 + rand() * 1.7;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rand() * Math.PI);
    ctx.fillStyle = `rgba(249,255,255,${0.22 + rand() * 0.42})`;
    ctx.fillRect(-s / 2, -s / 2, s, s);
    ctx.restore();
  }

  // Caustic light just above the salt bed.
  ctx.save();
  ctx.filter = "blur(1.5px)";
  ctx.strokeStyle = "rgba(255,255,255,0.32)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(151, 381);
  ctx.bezierCurveTo(194, 374, 218, 379, 248, 374);
  ctx.bezierCurveTo(290, 367, 325, 379, 366, 375);
  ctx.stroke();
  ctx.restore();

  ctx.restore();

  // Front surface of the glass.
  bodyPath();
  ctx.fillStyle = linear(116, 0, 402, 0, [
    [0, "rgba(255,255,255,0.39)"],
    [0.035, "rgba(255,255,255,0.18)"],
    [0.09, "rgba(120,157,168,0.055)"],
    [0.19, "rgba(255,255,255,0.055)"],
    [0.43, "rgba(255,255,255,0.015)"],
    [0.72, "rgba(255,255,255,0.045)"],
    [0.91, "rgba(116,153,163,0.045)"],
    [0.975, "rgba(255,255,255,0.23)"],
    [1, "rgba(255,255,255,0.43)"]
  ]);
  ctx.fill();

  // Soft side shading.
  ctx.save();
  bodyPath();
  ctx.clip();
  ctx.fillStyle = linear(120, 0, 164, 0, [
    [0, "rgba(69,108,120,0.12)"],
    [0.45, "rgba(255,255,255,0.07)"],
    [1, "rgba(255,255,255,0)"]
  ]);
  ctx.fillRect(118, 86, 55, 357);
  ctx.fillStyle = linear(350, 0, 399, 0, [
    [0, "rgba(255,255,255,0)"],
    [0.65, "rgba(91,132,143,0.045)"],
    [1, "rgba(59,98,110,0.15)"]
  ]);
  ctx.fillRect(346, 86, 55, 357);
  ctx.restore();

  // Glass walls.
  ctx.strokeStyle = "rgba(74,108,119,0.38)";
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(120, 88);
  ctx.bezierCurveTo(123, 176, 129, 302, 136, 405);
  ctx.bezierCurveTo(138, 429, 151, 440, 174, 443);
  ctx.lineTo(343, 443);
  ctx.bezierCurveTo(368, 441, 382, 430, 384, 405);
  ctx.bezierCurveTo(391, 294, 395, 165, 398, 88);
  ctx.stroke();

  ctx.strokeStyle = "rgba(255,255,255,0.80)";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(123, 94);
  ctx.bezierCurveTo(127, 183, 132, 300, 139, 401);
  ctx.moveTo(395, 95);
  ctx.bezierCurveTo(391, 184, 387, 300, 381, 401);
  ctx.stroke();

  // Long window reflections.
  ctx.save();
  ctx.filter = "blur(2.4px)";
  ctx.strokeStyle = linear(0, 105, 0, 399, [
    [0, "rgba(255,255,255,0.76)"],
    [0.35, "rgba(255,255,255,0.34)"],
    [0.8, "rgba(255,255,255,0.16)"],
    [1, "rgba(255,255,255,0)"]
  ]);
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(139, 111);
  ctx.bezierCurveTo(143, 190, 143, 304, 151, 379);
  ctx.stroke();
  ctx.restore();

  ctx.strokeStyle = "rgba(255,255,255,0.82)";
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.moveTo(132, 107);
  ctx.bezierCurveTo(136, 195, 138, 299, 145, 359);
  ctx.stroke();

  ctx.save();
  ctx.filter = "blur(1.5px)";
  ctx.strokeStyle = "rgba(255,255,255,0.35)";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(374, 119);
  ctx.bezierCurveTo(372, 210, 370, 303, 365, 365);
  ctx.stroke();
  ctx.restore();

  // Thick, transparent base.
  ctx.beginPath();
  ctx.ellipse(259, 419, 117, 17, 0, 0.05, Math.PI - 0.05);
  ctx.strokeStyle = "rgba(255,255,255,0.34)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(142, 415);
  ctx.bezierCurveTo(147, 432, 159, 436, 179, 438);
  ctx.lineTo(339, 438);
  ctx.bezierCurveTo(359, 436, 373, 430, 378, 414);
  ctx.strokeStyle = "rgba(224,247,248,0.67)";
  ctx.lineWidth = 5;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(158, 439);
  ctx.bezierCurveTo(206, 447, 313, 448, 360, 438);
  ctx.strokeStyle = "rgba(80,119,128,0.27)";
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(174, 439);
  ctx.bezierCurveTo(219, 443, 307, 443, 344, 438);
  ctx.strokeStyle = "rgba(255,255,255,0.73)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Fired white enamel graduations.
  ctx.save();
  ctx.font = "12px Arial, sans-serif";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";

  function enamelText(text, x, y, font) {
    ctx.font = font;
    ctx.fillStyle = "rgba(53,81,89,0.20)";
    ctx.fillText(text, x + 0.7, y + 0.8);
    ctx.fillStyle = "rgba(249,255,255,0.79)";
    ctx.fillText(text, x, y);
  }

  enamelText("400 mL", 354, 137, "bold 14px Arial, sans-serif");
  enamelText("BORO 3.3", 354, 153, "8px Arial, sans-serif");

  const marks = [
    [195, "300"], [238, "250"], [281, "200"],
    [324, "150"], [367, "100"], [407, "50"]
  ];

  for (let i = 0; i < marks.length; i++) {
    const [y, label] = marks[i];
    ctx.strokeStyle = "rgba(52,82,90,0.18)";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(333.7, y + 0.8);
    ctx.lineTo(356.7, y + 0.8);
    ctx.stroke();

    ctx.strokeStyle = "rgba(250,255,255,0.78)";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(333, y);
    ctx.lineTo(356, y);
    ctx.stroke();

    enamelText(label, 326, y, "11px Arial, sans-serif");

    if (i < marks.length - 1) {
      const nextY = marks[i + 1][0];
      for (let j = 1; j < 5; j++) {
        const my = y + (nextY - y) * j / 5;
        const len = j === 2 || j === 4 ? 12 : 8;
        ctx.strokeStyle = "rgba(250,255,255,0.62)";
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(356 - len, my);
        ctx.lineTo(356, my);
        ctx.stroke();
      }
    }
  }
  ctx.restore();

  // Crisp rolled rim and pouring spout.
  rimPath();
  ctx.fillStyle = linear(0, 69, 0, 103, [
    [0, "rgba(255,255,255,0.26)"],
    [0.5, "rgba(255,255,255,0.055)"],
    [1, "rgba(235,251,252,0.24)"]
  ]);
  ctx.fill();
  ctx.strokeStyle = "rgba(85,119,128,0.40)";
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(104, 75);
  ctx.bezierCurveTo(113, 75, 120, 81, 130, 81);
  ctx.bezierCurveTo(180, 67, 346, 67, 391, 78);
  ctx.bezierCurveTo(397, 79, 400, 81, 400, 83);
  ctx.strokeStyle = "rgba(255,255,255,0.91)";
  ctx.lineWidth = 2.8;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(105, 81);
  ctx.bezierCurveTo(114, 83, 119, 89, 129, 91);
  ctx.bezierCurveTo(176, 104, 347, 104, 392, 91);
  ctx.strokeStyle = "rgba(255,255,255,0.69)";
  ctx.lineWidth = 2.2;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(130, 84);
  ctx.bezierCurveTo(184, 73, 340, 72, 388, 82);
  ctx.strokeStyle = "rgba(95,132,141,0.22)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Small specular flashes on glass and crystals.
  ctx.save();
  ctx.fillStyle = "rgba(255,255,255,0.88)";
  ctx.beginPath();
  ctx.ellipse(129, 87, 4.5, 1.4, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(145, 407, 3.8, 1.1, 0.7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.fillRect(224, 378, 4, 1);
  ctx.fillRect(226, 376, 1, 5);
  ctx.fillRect(277, 378, 3.5, 0.9);
  ctx.fillRect(278.3, 376.5, 0.9, 4);
  ctx.restore();

  // Gentle photographic vignette.
  ctx.fillStyle = radial(256, 245, 180, 256, 245, 390, [
    [0, "rgba(27,50,58,0)"],
    [0.75, "rgba(27,50,58,0.015)"],
    [1, "rgba(27,50,58,0.13)"]
  ]);
  ctx.fillRect(0, 0, 512, 512);
}