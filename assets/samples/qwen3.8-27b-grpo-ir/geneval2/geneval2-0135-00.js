async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.background = "#d8c19a";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const c = canvas.getContext("2d");
  c.scale(2, 2);
  c.lineJoin = "round";
  c.lineCap = "round";

  const W = 512, H = 512;
  const path = (d, fill, stroke, sw = 1) => {
    c.beginPath();
    d(c);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = sw; c.stroke(); }
  };
  const ellipse = (x, y, rx, ry, fill, stroke, sw = 1, rot = 0) => {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    c.beginPath();
    c.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = sw; c.stroke(); }
    c.restore();
  };
  const line = (pts, color, width = 1) => {
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
  };

  // Warm plaster wall
  const wall = c.createLinearGradient(0, 0, 0, 420);
  wall.addColorStop(0, "#ead9b5");
  wall.addColorStop(.55, "#ddc59a");
  wall.addColorStop(1, "#c9a778");
  c.fillStyle = wall;
  c.fillRect(0, 0, W, 425);

  // Wall mottling
  for (let i = 0; i < 280; i++) {
    const x = (i * 83) % W, y = (i * 47) % 410;
    c.fillStyle = `rgba(104,76,43,${0.008 + (i % 5) * .002})`;
    c.fillRect(x, y, 1 + (i % 4), 1 + (i % 3));
  }

  // Floor
  const floor = c.createLinearGradient(0, 365, 0, 512);
  floor.addColorStop(0, "#a77a4c");
  floor.addColorStop(1, "#704b31");
  c.fillStyle = floor;
  c.fillRect(0, 365, W, 147);
  for (let y = 386; y < 512; y += 20) {
    line([[0, y], [512, y + 8]], "rgba(220,170,108,.14)", 1);
  }
  line([[0, 365], [512, 365]], "#8e623d", 3);

  // Rug
  ellipse(255, 446, 207, 53, "#866244");
  ellipse(255, 440, 198, 45, "#b28a5d", "#725039", 2);
  for (let i = 0; i < 14; i++) {
    const x = 78 + i * 26;
    line([[x, 425 - Math.abs(i - 7) * 1.5], [x + 16, 456 + Math.abs(i - 7) * 1.3]], "rgba(225,186,126,.2)", 2);
  }

  // Chair shadows
  ellipse(87, 453, 72, 15, "rgba(35,21,13,.27)");
  ellipse(253, 456, 77, 16, "rgba(35,21,13,.29)");
  ellipse(424, 453, 72, 15, "rgba(35,21,13,.27)");

  function stripedChair(x, y, s = 1, tilt = 0) {
    c.save();
    c.translate(x, y);
    c.rotate(tilt);
    c.scale(s, s);

    // Rear frame
    path(q => {
      q.moveTo(-48, -9); q.lineTo(-42, -133); q.quadraticCurveTo(0, -151, 42, -133);
      q.lineTo(48, -9); q.closePath();
    }, "#86502f", "#4d2e21", 2);

    // Upholstered back with clipping
    c.save();
    c.beginPath();
    c.moveTo(-39, -17); c.lineTo(-34, -124);
    c.quadraticCurveTo(0, -139, 34, -124);
    c.lineTo(39, -17); c.closePath();
    c.clip();
    const fabric = c.createLinearGradient(-45, 0, 45, 0);
    fabric.addColorStop(0, "#d9b57b");
    fabric.addColorStop(.5, "#f0d59d");
    fabric.addColorStop(1, "#bc8c55");
    c.fillStyle = fabric;
    c.fillRect(-45, -145, 90, 135);
    for (let xx = -55; xx < 55; xx += 17) {
      c.fillStyle = xx % 34 === 0 ? "#6b382d" : "#4d302b";
      c.fillRect(xx, -145, 8, 145);
      c.fillStyle = "rgba(255,220,157,.2)";
      c.fillRect(xx + 9, -145, 3, 145);
    }
    c.restore();

    // Back border
    path(q => {
      q.moveTo(-39, -17); q.lineTo(-34, -124);
      q.quadraticCurveTo(0, -139, 34, -124);
      q.lineTo(39, -17);
    }, null, "#5a3428", 3);

    // Seat
    path(q => {
      q.moveTo(-46, -18); q.quadraticCurveTo(0, -28, 46, -18);
      q.lineTo(39, 28); q.quadraticCurveTo(0, 39, -39, 28); q.closePath();
    }, "#d5a66a", "#583326", 2);
    c.save();
    c.beginPath();
    c.moveTo(-44, -15); c.quadraticCurveTo(0, -24, 44, -15);
    c.lineTo(37, 22); c.quadraticCurveTo(0, 31, -37, 22); c.closePath();
    c.clip();
    c.fillStyle = "#d9b37b"; c.fillRect(-50, -25, 100, 60);
    for (let xx = -54; xx < 55; xx += 18) {
      c.fillStyle = "#713a2d"; c.fillRect(xx, -25, 8, 62);
      c.fillStyle = "rgba(255,224,159,.24)"; c.fillRect(xx + 9, -25, 3, 62);
    }
    c.restore();

    // Front rails and legs
    line([[-40, 25], [-35, 132]], "#5b3424", 7);
    line([[39, 25], [35, 132]], "#5b3424", 7);
    line([[-30, 128], [-38, 140]], "#44291f", 4);
    line([[30, 128], [38, 140]], "#44291f", 4);
    line([[-42, 32], [40, 32]], "#4f2c22", 3);
    c.restore();
  }

  stripedChair(87, 353, .92, -.018);
  stripedChair(255, 355, 1.0, .012);
  stripedChair(424, 353, .92, .018);

  // Lion body behind head
  ellipse(256, 302, 77, 107, "#b87838", "#623b27", 2);
  ellipse(255, 324, 49, 82, "#d39a51");
  ellipse(223, 360, 18, 50, "#aa6935", null, 1, -.18);
  ellipse(288, 360, 18, 50, "#aa6935", null, 1, .18);
  ellipse(235, 393, 18, 12, "#8e562f");
  ellipse(282, 393, 18, 12, "#8e562f");

  // Mane silhouette and fur
  const mane = "#4b2b25";
  const maneLight = "#73402a";
  ellipse(256, 228, 84, 101, mane, "#35221f", 2);
  ellipse(256, 228, 73, 91, maneLight);
  for (let i = 0; i < 42; i++) {
    const a = i * Math.PI * 2 / 42;
    const r1 = 64 + (i % 4) * 4;
    const r2 = 83 + (i % 5) * 3;
    const x1 = 256 + Math.cos(a) * r1;
    const y1 = 228 + Math.sin(a) * r1 * 1.1;
    const x2 = 256 + Math.cos(a) * r2;
    const y2 = 228 + Math.sin(a) * r2 * 1.1;
    line([[x1, y1], [x2, y2]], i % 3 ? "#6a3b28" : "#8b522d", 3);
  }

  // Ears
  path(q => { q.moveTo(204, 181); q.quadraticCurveTo(183, 157, 181, 129); q.quadraticCurveTo(214, 133, 227, 164); q.closePath(); }, "#8c522c", "#3d2924", 3);
  path(q => { q.moveTo(308, 181); q.quadraticCurveTo(329, 157, 331, 129); q.quadraticCurveTo(298, 133, 285, 164); q.closePath(); }, "#8c522c", "#3d2924", 3);
  path(q => { q.moveTo(193, 151); q.quadraticCurveTo(204, 153, 215, 169); q.quadraticCurveTo(198, 166, 191, 158); q.closePath(); }, "#bd7651");
  path(q => { q.moveTo(319, 151); q.quadraticCurveTo(308, 153, 297, 169); q.quadraticCurveTo(314, 166, 321, 158); q.closePath(); }, "#bd7651");

  // Face
  const face = c.createRadialGradient(240, 206, 8, 256, 240, 72);
  face.addColorStop(0, "#e2ad62");
  face.addColorStop(.72, "#c9823e");
  face.addColorStop(1, "#9d5e31");
  ellipse(256, 229, 61, 76, face, "#5d3627", 2);

  // Brow shadows
  path(q => { q.moveTo(213, 207); q.quadraticCurveTo(230, 190, 249, 207); q.quadraticCurveTo(230, 199, 213, 218); q.closePath(); }, "#70402a");
  path(q => { q.moveTo(263, 207); q.quadraticCurveTo(282, 190, 299, 207); q.quadraticCurveTo(282, 199, 263, 218); q.closePath(); }, "#70402a");

  // Eyes
  ellipse(233, 216, 13, 8, "#e8c57b", "#4b2b24", 2);
  ellipse(279, 216, 13, 8, "#e8c57b", "#4b2b24", 2);
  ellipse(234, 216, 3.2, 7, "#201817");
  ellipse(278, 216, 3.2, 7, "#201817");
  ellipse(236, 213, 1.5, 1.5, "#fff4d2");
  ellipse(280, 213, 1.5, 1.5, "#fff4d2");

  // Muzzle
  ellipse(256, 257, 42, 31, "#e3b676", null);
  ellipse(235, 256, 28, 24, "#edb979", null);
  ellipse(277, 256, 28, 24, "#edb979", null);
  ellipse(256, 246, 14, 10, "#3a2421");
  path(q => { q.moveTo(256, 253); q.quadraticCurveTo(256, 269, 242, 273); }, null, "#4b2922", 2);
  path(q => { q.moveTo(256, 253); q.quadraticCurveTo(256, 269, 270, 273); }, null, "#4b2922", 2);
  path(q => { q.moveTo(242, 273); q.quadraticCurveTo(256, 283, 270, 273); q.quadraticCurveTo(256, 301, 242, 273); q.closePath(); }, "#6f302c", "#442624", 1.5);
  ellipse(246, 284, 13, 5, "#d88979");
  ellipse(266, 284, 13, 5, "#d88979");

  // Facial whiskers
  line([[233, 262], [183, 251]], "rgba(245,220,166,.75)", 1);
  line([[233, 268], [180, 270]], "rgba(245,220,166,.75)", 1);
  line([[279, 262], [329, 251]], "rgba(245,220,166,.75)", 1);
  line([[279, 268], [332, 270]], "rgba(245,220,166,.75)", 1);

  // Foreground paws resting over chair seat
  ellipse(226, 331, 24, 18, "#c98745", "#683d29", 2, -.16);
  ellipse(286, 331, 24, 18, "#c98745", "#683d29", 2, .16);
  for (const [x, y, r] of [[216,333,.15],[227,337,.08],[238,334,-.12],[274,334,-.12],[286,337,.08],[297,332,.16]]) {
    line([[x, y], [x + Math.sin(r) * 8, y + 7]], "#87502e", 1.5);
  }

  // subtle foreground vignette
  const vignette = c.createRadialGradient(256, 245, 150, 256, 256, 350);
  vignette.addColorStop(0, "rgba(255,235,181,0)");
  vignette.addColorStop(1, "rgba(38,22,17,.2)");
  c.fillStyle = vignette;
  c.fillRect(0, 0, W, H);
}