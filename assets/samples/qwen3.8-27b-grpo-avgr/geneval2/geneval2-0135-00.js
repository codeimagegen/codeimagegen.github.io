async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.background = "#d9b17a";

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
  const path = (d, fill, stroke = null, sw = 1) => {
    c.beginPath();
    d(c);
    if (fill) c.fillStyle = fill, c.fill();
    if (stroke) c.strokeStyle = stroke, c.lineWidth = sw, c.stroke();
  };
  const ellipse = (x, y, rx, ry, fill, stroke = null, sw = 1) => {
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) c.fillStyle = fill, c.fill();
    if (stroke) c.strokeStyle = stroke, c.lineWidth = sw, c.stroke();
  };
  const line = (x1, y1, x2, y2, color, width) => {
    c.beginPath();
    c.moveTo(x1, y1); c.lineTo(x2, y2);
    c.strokeStyle = color; c.lineWidth = width; c.stroke();
  };

  // warm interior wall
  const wall = c.createLinearGradient(0, 0, 0, 350);
  wall.addColorStop(0, "#f0d1a0");
  wall.addColorStop(1, "#c9905a");
  c.fillStyle = wall;
  c.fillRect(0, 0, W, 350);

  // subtle wall panels
  c.strokeStyle = "rgba(123,70,35,.17)";
  c.lineWidth = 2;
  c.strokeRect(18, 28, 155, 284);
  c.strokeRect(188, 25, 135, 292);
  c.strokeRect(343, 24, 151, 294);
  line(25, 63, 166, 63, "rgba(255,235,190,.35)", 2);
  line(195, 61, 316, 61, "rgba(255,235,190,.35)", 2);
  line(350, 58, 487, 58, "rgba(255,235,190,.35)", 2);

  // floor
  const floor = c.createLinearGradient(0, 320, 0, 512);
  floor.addColorStop(0, "#b97843");
  floor.addColorStop(1, "#744126");
  c.fillStyle = floor;
  c.fillRect(0, 320, W, 192);
  for (let y = 337; y < 512; y += 28) {
    line(0, y, W, y + 7, "rgba(255,190,120,.16)", 2);
  }
  for (let x = -100; x < 650; x += 92) line(x, 320, x + 55, 512, "rgba(62,28,17,.16)", 2);

  // shadows under furniture
  ellipse(80, 443, 91, 18, "rgba(34,18,10,.30)");
  ellipse(254, 452, 87, 19, "rgba(34,18,10,.30)");
  ellipse(426, 443, 92, 18, "rgba(34,18,10,.30)");

  function chair(x, y, s, flip = 1) {
    c.save();
    c.translate(x, y);
    c.scale(flip * s, s);

    // rear legs
    path(q => {
      q.moveTo(-39, 105); q.lineTo(-31, 252); q.lineTo(-17, 252);
      q.lineTo(-10, 104); q.closePath();
    }, "#5a321f", "#3b2118", 2);
    path(q => {
      q.moveTo(32, 103); q.lineTo(40, 252); q.lineTo(54, 252);
      q.lineTo(51, 100); q.closePath();
    }, "#613923", "#3b2118", 2);

    // upholstered back shell
    path(q => {
      q.moveTo(-58, 108); q.lineTo(-52, 8);
      q.quadraticCurveTo(-48, -19, 0, -23);
      q.quadraticCurveTo(48, -19, 52, 8);
      q.lineTo(58, 108); q.closePath();
    }, "#b7743f", "#482719", 4);

    // striped back fabric
    c.save();
    c.beginPath();
    c.moveTo(-50, 8);
    c.quadraticCurveTo(-45, -12, 0, -16);
    c.quadraticCurveTo(45, -12, 50, 8);
    c.lineTo(50, 100); c.lineTo(-50, 100); c.closePath();
    c.clip();
    for (let i = -70; i < 90; i += 23) {
      c.fillStyle = i % 46 === 0 ? "#e6bd77" : "#814622";
      c.fillRect(i, -28, 12, 140);
    }
    c.restore();

    // back rim
    path(q => {
      q.moveTo(-57, 105); q.lineTo(-51, 5);
      q.quadraticCurveTo(-47, -20, 0, -23);
      q.quadraticCurveTo(47, -20, 51, 5);
      q.lineTo(57, 105);
    }, null, "#3b2118", 5);
    line(-45, 92, 45, 92, "rgba(255,220,156,.5)", 2);

    // seat apron
    path(q => {
      q.moveTo(-62, 99); q.quadraticCurveTo(0, 84, 62, 99);
      q.lineTo(53, 147); q.quadraticCurveTo(0, 164, -53, 147);
      q.closePath();
    }, "#a76132", "#402317", 3);
    c.save();
    c.beginPath();
    c.moveTo(-58, 101); c.quadraticCurveTo(0, 90, 58, 101);
    c.lineTo(50, 143); c.quadraticCurveTo(0, 156, -50, 143); c.closePath();
    c.clip();
    for (let i = -80; i < 100; i += 25) {
      c.fillStyle = i % 50 === 0 ? "#e2b66d" : "#854721";
      c.fillRect(i, 86, 13, 75);
    }
    c.restore();

    // arms and wooden highlights
    path(q => {
      q.moveTo(-60, 91); q.lineTo(-70, 122); q.quadraticCurveTo(-69, 133, -56, 135);
      q.lineTo(-43, 134); q.lineTo(-47, 104); q.closePath();
    }, "#75401f", "#3d2116", 3);
    path(q => {
      q.moveTo(60, 91); q.lineTo(70, 122); q.quadraticCurveTo(69, 133, 56, 135);
      q.lineTo(43, 134); q.lineTo(47, 104); q.closePath();
    }, "#75401f", "#3d2116", 3);
    line(-57, 111, -47, 111, "#d3924e", 3);
    line(57, 111, 47, 111, "#d3924e", 3);

    // front legs
    path(q => {
      q.moveTo(-48, 139); q.lineTo(-41, 252); q.lineTo(-26, 252);
      q.lineTo(-20, 143); q.closePath();
    }, "#70401f", "#3b2118", 2);
    path(q => {
      q.moveTo(48, 139); q.lineTo(41, 252); q.lineTo(26, 252);
      q.lineTo(20, 143); q.closePath();
    }, "#70401f", "#3b2118", 2);
    line(-41, 148, -35, 246, "rgba(221,145,74,.45)", 3);
    line(41, 148, 35, 246, "rgba(221,145,74,.45)", 3);

    c.restore();
  }

  chair(78, 176, 0.82, 1);
  chair(256, 172, 0.82, -1);
  chair(432, 176, 0.82, 1);

  // lion ground shadow
  ellipse(256, 408, 107, 25, "rgba(22,12,7,.34)");

  // tail behind body
  path(q => {
    q.moveTo(303, 357); q.bezierCurveTo(365, 363, 373, 326, 348, 314);
    q.bezierCurveTo(334, 307, 337, 292, 351, 286);
  }, null, "#b96c2e", 15);
  path(q => {
    q.moveTo(303, 357); q.bezierCurveTo(365, 363, 373, 326, 348, 314);
    q.bezierCurveTo(334, 307, 337, 292, 351, 286);
  }, null, "#e59b4d", 8);
  ellipse(350, 287, 16, 13, "#6a321c");
  ellipse(352, 285, 9, 8, "#9a4c23");

  // lion body
  const fur = c.createLinearGradient(185, 270, 322, 404);
  fur.addColorStop(0, "#e7a04d");
  fur.addColorStop(.5, "#bd6b2d");
  fur.addColorStop(1, "#77391f");
  ellipse(252, 340, 76, 63, fur, "#663018", 3);

  // hind leg
  path(q => {
    q.moveTo(283, 350); q.bezierCurveTo(308, 355, 315, 381, 304, 408);
    q.lineTo(291, 417); q.lineTo(264, 414); q.lineTo(268, 398);
    q.closePath();
  }, "#a85527", "#602b19", 3);
  ellipse(285, 414, 26, 10, "#d8873d", "#602b19", 2);

  // front legs
  path(q => {
    q.moveTo(218, 342); q.lineTo(211, 411); q.quadraticCurveTo(212, 423, 229, 424);
    q.lineTo(241, 419); q.lineTo(237, 354); q.closePath();
  }, "#d98739", "#632d19", 3);
  path(q => {
    q.moveTo(245, 346); q.lineTo(244, 417); q.quadraticCurveTo(250, 428, 267, 422);
    q.lineTo(270, 414); q.lineTo(264, 350); q.closePath();
  }, "#c46e2f", "#632d19", 3);
  ellipse(224, 419, 20, 8, "#e09a4e", "#632d19", 2);
  ellipse(257, 419, 20, 8, "#d78538", "#632d19", 2);

  // mane silhouette
  const mane = c.createRadialGradient(235, 226, 25, 235, 236, 90);
  mane.addColorStop(0, "#b8672d");
  mane.addColorStop(.6, "#71331d");
  mane.addColorStop(1, "#3d1d17");
  ellipse(238, 238, 68, 76, mane, "#432019", 3);

  // mane tufts
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * Math.PI * 2;
    const x = 238 + Math.cos(a) * 62;
    const y = 237 + Math.sin(a) * 67;
    line(x, y, 238 + Math.cos(a) * 78, 237 + Math.sin(a) * 78, "#552519", 7);
  }

  // lion face
  const face = c.createRadialGradient(230, 226, 10, 238, 245, 52);
  face.addColorStop(0, "#f2b364");
  face.addColorStop(1, "#9e5129");
  path(q => {
    q.moveTo(193, 211); q.quadraticCurveTo(201, 177, 242, 180);
    q.quadraticCurveTo(278, 183, 284, 219);
    q.quadraticCurveTo(282, 270, 243, 286);
    q.quadraticCurveTo(201, 273, 193, 211); q.closePath();
  }, face, "#612b19", 3);

  // ears
  ellipse(198, 190, 19, 23, "#a95329", "#4c2318", 3);
  ellipse(275, 190, 19, 23, "#a95329", "#4c2318", 3);
  ellipse(199, 191, 10, 13, "#e08d57");
  ellipse(274, 191, 10, 13, "#e08d57");

  // brow and eyes
  path(q => { q.moveTo(204, 220); q.quadraticCurveTo(219, 207, 233, 218); }, null, "#632a19", 6);
  path(q => { q.moveTo(252, 218); q.quadraticCurveTo(268, 207, 280, 221); }, null, "#632a19", 6);
  ellipse(220, 221, 8, 6, "#f2d18b");
  ellipse(267, 221, 8, 6, "#f2d18b");
  ellipse(221, 222, 3, 5, "#18100c");
  ellipse(266, 222, 3, 5, "#18100c");
  ellipse(219, 220, 1.5, 1.5, "#fff5ca");
  ellipse(265, 220, 1.5, 1.5, "#fff5ca");

  // muzzle
  ellipse(229, 250, 24, 18, "#e9aa69");
  ellipse(260, 250, 24, 18, "#e9aa69");
  ellipse(244, 242, 12, 8, "#3d2119");
  path(q => {
    q.moveTo(244, 248); q.quadraticCurveTo(245, 258, 235, 261);
    q.moveTo(244, 248); q.quadraticCurveTo(244, 258, 254, 261);
  }, null, "#552417", 2);
  path(q => {
    q.moveTo(235, 263); q.quadraticCurveTo(244, 269, 254, 263);
  }, null, "#6c2d1b", 2);
  // whiskers
  line(225, 252, 186, 244, "#6f3925", 1.3);
  line(225, 258, 184, 259, "#6f3925", 1.3);
  line(265, 252, 304, 244, "#6f3925", 1.3);
  line(265, 258, 306, 259, "#6f3925", 1.3);

  // chest patch and fur strokes
  path(q => {
    q.moveTo(230, 273); q.quadraticCurveTo(244, 289, 260, 273);
    q.lineTo(267, 316); q.quadraticCurveTo(244, 329, 220, 313); q.closePath();
  }, "#efb267");
  for (let i = 0; i < 38; i++) {
    const x = 185 + ((i * 37) % 120);
    const y = 288 + ((i * 19) % 77);
    line(x, y, x + 4, y + 8, "rgba(255,192,105,.38)", 1.5);
  }

  // a few foreground floor glints
  line(12, 478, 101, 472, "rgba(239,167,101,.28)", 2);
  line(371, 478, 497, 487, "rgba(239,167,101,.25)", 2);
}