async function render(stage) {
  stage.replaceChildren();
  Object.assign(stage.style, {
    position: "relative",
    overflow: "hidden",
    width: "512px",
    height: "512px",
    background: "#8b5e3f"
  });

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.setAttribute("aria-label", "A large green-faced clock and arched lattice window on an old brick building");
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  let seed = 73521;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const pathRoundRect = (x, y, w, h, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  };

  // Warm stucco foundation and wall.
  const sky = ctx.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, "#c7a77f");
  sky.addColorStop(0.43, "#a87b55");
  sky.addColorStop(1, "#785039");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  // Irregular plaster mottling and soft age.
  for (let i = 0; i < 1350; i++) {
    const x = random() * 512;
    const y = random() * 512;
    const r = 0.4 + random() * 3.8;
    const light = random();
    ctx.globalAlpha = 0.018 + random() * 0.045;
    ctx.fillStyle =
      light > 0.5 ? `rgb(235,202,156)` : `rgb(71,39,27)`;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * (0.45 + random()), random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  const wallShade = ctx.createRadialGradient(260, 195, 40, 260, 220, 430);
  wallShade.addColorStop(0, "rgba(255,222,166,.08)");
  wallShade.addColorStop(0.66, "rgba(92,48,28,0)");
  wallShade.addColorStop(1, "rgba(39,21,16,.42)");
  ctx.fillStyle = wallShade;
  ctx.fillRect(0, 0, 512, 512);

  // Mortar seams behind brickwork.
  ctx.save();
  ctx.globalAlpha = 0.58;
  ctx.strokeStyle = "#51372a";
  ctx.lineWidth = 3.2;
  for (let y = -8; y < 520; y += 34) {
    const offset = ((y / 34) | 0) % 2 ? 24 : 0;
    ctx.beginPath();
    ctx.moveTo(0, y + 1.2);
    ctx.lineTo(512, y + 1.2);
    ctx.stroke();
  }
  const seamOffsets = [0, 48, 96, 144, 192, 240, 288, 336, 384, 432, 480];
  for (let row = -1; row < 16; row++) {
    const y = row * 34;
    for (let col = -1; col < 13; col++) {
      const x = seamOffsets[(col + row) & 7] + col * 61 + ((row % 3) * 10);
      ctx.beginPath();
      ctx.moveTo(x - 1.7, y);
      ctx.lineTo(x - 1.7, y + 32);
      ctx.stroke();
    }
  }
  ctx.restore();

  // Individual bricks.
  const brickXs = [0, 48, 96, 144, 192, 240, 288, 336, 384, 432, 480];
  brickXs.forEach((x, row) => {
    for (let col = -1; col < 10; col++) {
      const xx = brickXs[(col + row) & 7] + col * 61 + ((row % 3) * 10);
      const yy = row * 34;
      const ww = 57 + (random() - 0.5) * 5;
      const hh = 30 + (random() - 0.5) * 3;
      const grad = ctx.createLinearGradient(xx, yy, xx + ww, yy + hh);
      const tone = [
        "#8b5636", "#96603b", "#a96f45", "#a46c42",
        "#78482f", "#6d422e", "#b57a4b", "#c28a57"
      ];
      grad.addColorStop(0, tone[(random() * tone.length) | 0]);
      grad.addColorStop(0.52, tone[(random() * tone.length) | 0]);
      grad.addColorStop(1, tone[(random() * tone.length) | 0]);
      ctx.fillStyle = grad;
      ctx.globalAlpha = 0.93;
      ctx.beginPath();
      ctx.moveTo(xx + 2, yy + 2);
      ctx.lineTo(xx + ww - 2, yy + 2);
      ctx.lineTo(xx + ww + 1, yy + hh - 2);
      ctx.lineTo(xx + 1, yy + hh);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(58,32,22,.23)";
      ctx.lineWidth = 0.55;
      ctx.stroke();
      if (random() > 0.73) {
        ctx.strokeStyle = "rgba(246,190,124,.14)";
        ctx.beginPath();
        ctx.moveTo(xx + 6, yy + 5);
        ctx.lineTo(xx + ww * 0.7, yy + 4);
        ctx.stroke();
      }
    }
  });
  ctx.globalAlpha = 1;

  // A narrow, dark window reveal.
  ctx.save();
  ctx.shadowColor = "rgba(42,23,15,.55)";
  ctx.shadowBlur = 12;
  ctx.shadowOffsetX = 5;
  ctx.shadowOffsetY = 5;
  const reveal = ctx.createLinearGradient(316, 0, 385, 0);
  reveal.addColorStop(0, "#422b22");
  reveal.addColorStop(0.5, "#704933");
  reveal.addColorStop(1, "#2f211c");
  ctx.fillStyle = reveal;
  ctx.fillRect(311, 15, 70, 374);
  ctx.restore();

  // Window frame.
  ctx.save();
  ctx.shadowColor = "rgba(24,14,11,.55)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetX = 7;
  ctx.shadowOffsetY = 8;
  const frameGrad = ctx.createLinearGradient(315, 0, 390, 0);
  frameGrad.addColorStop(0, "#35251e");
  frameGrad.addColorStop(0.17, "#805335");
  frameGrad.addColorStop(0.39, "#3a271f");
  frameGrad.addColorStop(0.68, "#9b6b43");
  frameGrad.addColorStop(1, "#291c18");
  ctx.fillStyle = frameGrad;
  pathRoundRect(319, 14, 70, 376, 34);
  ctx.fill();
  ctx.restore();

  // Dark interior visible through the window.
  const interior = ctx.createLinearGradient(327, 15, 385, 388);
  interior.addColorStop(0, "#342923");
  interior.addColorStop(0.55, "#513d32");
  interior.addColorStop(1, "#211a18");
  ctx.fillStyle = interior;
  pathRoundRect(326, 21, 56, 362, 27);
  ctx.fill();

  // Interior glow and vague objects.
  const glow = ctx.createRadialGradient(350, 250, 8, 350, 250, 135);
  glow.addColorStop(0, "rgba(210,166,104,.23)");
  glow.addColorStop(1, "rgba(20,13,11,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(326, 20, 56, 362);

  ctx.save();
  pathRoundRect(326, 21, 56, 362, 27);
  ctx.clip();
  ctx.strokeStyle = "rgba(236,190,128,.22)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.moveTo(332 + i * 8, 340);
    ctx.lineTo(324 + i * 12, 26);
    ctx.stroke();
  }
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(388, 30 + i * 18);
    ctx.lineTo(327, 116 + i * 20);
    ctx.stroke();
  }
  ctx.fillStyle = "rgba(221,171,107,.15)";
  ctx.fillRect(328, 249, 52, 31);
  ctx.fillStyle = "rgba(20,13,10,.35)";
  ctx.fillRect(331, 254, 46, 21);
  ctx.restore();

  // Window glazing panes.
  ctx.save();
  pathRoundRect(326, 21, 56, 362, 27);
  ctx.clip();
  ctx.strokeStyle = "rgba(211,173,124,.7)";
  ctx.lineWidth = 3.2;
  for (let x = 331; x < 386; x += 12) {
    ctx.beginPath();
    ctx.moveTo(x, 20);
    ctx.lineTo(x, 385);
    ctx.stroke();
  }
  for (let y = 34; y < 390; y += 26) {
    ctx.beginPath();
    ctx.moveTo(325, y);
    ctx.lineTo(387, y);
    ctx.stroke();
  }
  ctx.restore();

  // Lattice overlay.
  ctx.save();
  pathRoundRect(326, 21, 56, 362, 27);
  ctx.clip();
  const wood = ctx.createLinearGradient(325, 0, 388, 0);
  wood.addColorStop(0, "rgba(62,38,26,.82)");
  wood.addColorStop(0.45, "rgba(133,89,54,.72)");
  wood.addColorStop(1, "rgba(48,29,22,.85)");
  ctx.strokeStyle = wood;
  ctx.lineCap = "round";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(329, 24);
  ctx.bezierCurveTo(337, 85, 375, 88, 383, 24);
  ctx.moveTo(328, 88);
  ctx.bezierCurveTo(335, 145, 376, 150, 384, 88);
  ctx.moveTo(328, 149);
  ctx.bezierCurveTo(337, 207, 375, 211, 384, 149);
  ctx.moveTo(328, 211);
  ctx.bezierCurveTo(337, 269, 375, 273, 384, 211);
  ctx.moveTo(328, 273);
  ctx.bezierCurveTo(336, 332, 376, 336, 384, 273);
  ctx.stroke();
  ctx.lineWidth = 2.3;
  ctx.beginPath();
  ctx.moveTo(324, 214);
  ctx.quadraticCurveTo(334, 183, 350, 214);
  ctx.quadraticCurveTo(366, 183, 388, 214);
  ctx.stroke();
  ctx.restore();

  // Brickwork frame over the window.
  ctx.fillStyle = "#71462e";
  pathRoundRect(319, 14, 70, 376, 34);
  ctx.fill();
  ctx.strokeStyle = "rgba(238,181,113,.48)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  for (let i = 0; i < 14; i++) {
    const x = 320 + i * 5;
    const y = 15 + i % 2;
    ctx.strokeStyle = i % 2 ? "rgba(35,22,17,.6)" : "rgba(233,181,119,.36)";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y + 361);
    ctx.stroke();
  }

  function clockPath() {
    ctx.beginPath();
    ctx.arc(164, 258, 127, 0, Math.PI * 2);
  }

  // Clock mounting hardware.
  ctx.save();
  ctx.shadowColor = "rgba(31,18,11,.65)";
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 7;
  ctx.fillStyle = "#5e4029";
  ctx.beginPath();
  ctx.arc(164, 258, 139, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Outer metal bezel.
  let metal = ctx.createRadialGradient(138, 220, 40, 164, 258, 143);
  metal.addColorStop(0, "#d8ad61");
  metal.addColorStop(0.25, "#7d542b");
  metal.addColorStop(0.48, "#d6a654");
  metal.addColorStop(0.67, "#644125");
  metal.addColorStop(0.86, "#ad793d");
  metal.addColorStop(1, "#302119");
  ctx.fillStyle = metal;
  clockPath();
  ctx.fill();

  // Bezel highlights and dents.
  ctx.save();
  ctx.strokeStyle = "rgba(255,218,145,.62)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(164, 258, 132, 0.3, 2.95);
  ctx.stroke();
  ctx.strokeStyle = "rgba(45,25,14,.7)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(164, 258, 137, 0.7, 3.1);
  ctx.stroke();
  for (let i = 0; i < 18; i++) {
    const a = random() * Math.PI * 2;
    const r = 123 + random() * 8;
    const x = 164 + Math.cos(a) * r;
    const y = 258 + Math.sin(a) * r;
    ctx.fillStyle = "rgba(255,215,137,.13)";
    ctx.beginPath();
    ctx.arc(x, y, 0.5 + random() * 1.3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Glass.
  const glass = ctx.createRadialGradient(130, 194, 20, 164, 258, 132);
  glass.addColorStop(0, "rgba(238,255,240,.18)");
  glass.addColorStop(0.48, "rgba(221,249,235,.055)");
  glass.addColorStop(1, "rgba(58,72,65,.17)");
  ctx.fillStyle = glass;
  clockPath();
  ctx.fill();

  // Dark green dial.
  const dial = ctx.createRadialGradient(143, 213, 10, 164, 258, 122);
  dial.addColorStop(0, "#769a56");
  dial.addColorStop(0.48, "#4f7641");
  dial.addColorStop(0.82, "#304f2e");
  dial.addColorStop(1, "#1e3521");
  ctx.fillStyle = dial;
  ctx.beginPath();
  ctx.arc(164, 258, 117, 0, Math.PI * 2);
  ctx.fill();

  // Dial patina.
  ctx.save();
  ctx.beginPath();
  ctx.arc(164, 258, 116.5, 0, Math.PI * 2);
  ctx.clip();
  for (let i = 0; i < 210; i++) {
    const x = 46 + random() * 236;
    const y = 139 + random() * 238;
    const r = 0.3 + random() * 2.5;
    ctx.globalAlpha = 0.025 + random() * 0.055;
    ctx.fillStyle = random() > 0.5 ? "#c3b777" : "#102514";
    ctx.beginPath();
    ctx.ellipse(x, y, r * 1.5, r * 0.45, random(), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.restore();

  // Fine enamel ring and minute ticks.
  ctx.strokeStyle = "rgba(211,186,111,.34)";
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(164, 258, 109, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 60; i++) {
    const major = i % 5 === 0;
    const r1 = major ? 99 : 105;
    const r2 = major ? 94 : 109;
    const a = i * Math.PI / 30 - Math.PI / 2;
    ctx.strokeStyle = major ? "rgba(224,201,137,.82)" : "rgba(210,190,130,.42)";
    ctx.lineWidth = major ? 2 : 0.7;
    ctx.beginPath();
    ctx.moveTo(164 + Math.cos(a) * r1, 258 + Math.sin(a) * r1);
    ctx.lineTo(164 + Math.cos(a) * r2, 258 + Math.sin(a) * r2);
    ctx.stroke();
  }

  // Roman numeral helper.
  const roman = [
    ["XII", 0], ["I", Math.PI / 6], ["II", Math.PI / 3], ["III", Math.PI * 0.5],
    ["IV", Math.PI * 0.66], ["V", Math.PI * 0.78], ["VI", Math.PI],
    ["VII", Math.PI * 1.22], ["VIII", Math.PI * 1.34], ["IX", Math.PI * 1.5],
    ["X", Math.PI * 1.66], ["XI", Math.PI * 1.78]
  ];

  roman.forEach(([label, rad], index) => {
    const a = rad - Math.PI / 2;
    const outerR = 91;
    const innerR = 76;
    const x1 = 164 + Math.cos(a) * outerR;
    const y1 = 258 + Math.sin(a) * outerR;
    const x2 = 164 + Math.cos(a) * innerR;
    const y2 = 258 + Math.sin(a) * innerR;
    const serif = "Georgia, 'Times New Roman', serif";
    ctx.save();
    ctx.translate((x1 + x2) / 2, (y1 + y2) / 2);
    ctx.rotate(a + Math.PI / 2);
    ctx.fillStyle = "rgba(39,25,12,.95)";
    ctx.font = "italic 15px " + serif;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("·" + label, 0, 0);
    ctx.fillStyle = "rgba(224,196,122,.94)";
    ctx.fillText(label, 0, 0);
    ctx.globalAlpha = 0.75;
    ctx.strokeStyle = "#bd9650";
    ctx.lineWidth = 0.6;
    ctx.strokeText(label, 0.25, 0.2);
    ctx.restore();

    if ((index + 2) % 5 === 0 || index === 0) {
      const tx = Math.cos(a) * innerR;
      const ty = Math.sin(a) * innerR + 3;
      ctx.save();
      ctx.translate(tx, ty);
      ctx.rotate(a + Math.PI / 2);
      ctx.strokeStyle = "#c8a45b";
      ctx.fillStyle = "#b98a3e";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(0, -4.2);
      ctx.lineTo(4.2, 0);
      ctx.lineTo(-4.2, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  });

  // Small decorative fleurons around IV and VII.
  function flourish(x, y, rot, size) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.strokeStyle = "rgba(215,183,102,.82)";
    ctx.fillStyle = "#c69b4e";
    ctx.lineCap = "round";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-size, 0);
    ctx.quadraticCurveTo(-size * 0.25, -size * 0.52, 0, 0);
    ctx.quadraticCurveTo(size * 0.25, -size * 0.52, size, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, size * 0.52);
    ctx.stroke();
    ctx.restore();
  }
  flourish(164, 321, 0, 7);
  flourish(221, 258, Math.PI / 2, 7);

  // Hour and minute hands.
  function hand(angle, length, width, tail, color, glow) {
    ctx.save();
    ctx.translate(164, 258);
    ctx.rotate(angle);
    ctx.shadowColor = "rgba(18,25,13,.55)";
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 2;
    const hg = ctx.createLinearGradient(0, -tail, 0, length);
    hg.addColorStop(0, "#31432a");
    hg.addColorStop(0.25, "#1f3020");
    hg.addColorStop(0.72, color);
    hg.addColorStop(1, "#a48144");
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.moveTo(-tail, -width);
    ctx.lineTo(tail, width);
    ctx.lineTo(length, width * 0.42);
    ctx.lineTo(length + 2, -width * 0.42);
    ctx.closePath();
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "rgba(237,215,153,.52)";
    ctx.lineWidth = 0.7;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 8, 0, Math.PI * 2);
    ctx.fillStyle = "#b99655";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(1, 1, 3.4, 0, Math.PI * 2);
    ctx.fillStyle = "#342514";
    ctx.fill();
    ctx.restore();
  }

  hand(-Math.PI * 0.42, 70, 7, 18, "#6d7342", "#a77f3d");
  hand(Math.PI * 0.95, 99, 2.7, 9, "#d0b46d", "#c6a85c");

  // Second hand.
  ctx.save();
  ctx.translate(164, 258);
  ctx.rotate(-Math.PI * 0.18);
  ctx.strokeStyle = "#c79f51";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(0, 6);
  ctx.lineTo(0, 88);
  ctx.stroke();
  ctx.fillStyle = "#c9a658";
  ctx.beginPath();
  ctx.arc(0, 88, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Glass glare.
  ctx.save();
  ctx.beginPath();
  ctx.arc(164, 258, 118, 0, Math.PI * 2);
  ctx.clip();
  const glare = ctx.createLinearGradient(77, 150, 239, 322);
  glare.addColorStop(0, "rgba(255,255,244,.15)");
  glare.addColorStop(0.27, "rgba(255,255,244,.035)");
  glare.addColorStop(0.42, "rgba(255,255,255,0)");
  glare.addColorStop(0.67, "rgba(255,255,255,.035)");
  glare.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glare;
  ctx.beginPath();
  ctx.moveTo(54, 215);
  ctx.lineTo(189, 163);
  ctx.lineTo(239, 179);
  ctx.lineTo(108, 291);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Small bolts.
  const bolts = [
    [124, 166], [197, 166], [164, 166],
    [238, 258], [124, 350], [197, 350]
  ];
  bolts.forEach(([x, y]) => {
    const bg = ctx.createRadialGradient(x - 1, y - 1, 0, x, y, 5);
    bg.addColorStop(0, "#edc575");
    bg.addColorStop(0.5, "#9e713b");
    bg.addColorStop(1, "#382517");
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(x, y, 4.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(246,213,143,.48)";
    ctx.lineWidth = 0.6;
    ctx.stroke();
  });

  // Foreground weathering.
  ctx.save();
  ctx.globalAlpha = 0.12;
  ctx.strokeStyle = "#3a251b";
  ctx.lineWidth = 1;
  for (let i = 0; i < 55; i++) {
    const x = random() * 512;
    const y = random() * 512;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 2 + random() * 7, y - 1 + random() * 3);
    ctx.stroke();
  }
  ctx.restore();
}