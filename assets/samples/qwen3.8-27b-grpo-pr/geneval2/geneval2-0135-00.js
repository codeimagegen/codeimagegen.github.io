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
  const W = 512, H = 512;

  function ellipse(x, y, rx, ry, fill, stroke, sw = 1) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = sw; c.stroke(); }
  }
  function path(points, fill, stroke, sw = 1) {
    c.beginPath();
    c.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) c.lineTo(points[i][0], points[i][1]);
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = sw; c.stroke(); }
  }
  function line(points, color, width = 1) {
    c.beginPath();
    c.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) c.lineTo(points[i][0], points[i][1]);
    c.strokeStyle = color;
    c.lineWidth = width;
    c.lineCap = "round";
    c.stroke();
  }

  // warm gallery wall
  const wall = c.createLinearGradient(0, 0, 0, 512);
  wall.addColorStop(0, "#eee4d1");
  wall.addColorStop(.63, "#d9c7a8");
  wall.addColorStop(1, "#b69367");
  c.fillStyle = wall;
  c.fillRect(0, 0, W, H);

  // subtle plaster texture
  for (let i = 0; i < 4200; i++) {
    const x = Math.random() * W, y = Math.random() * H;
    c.fillStyle = `rgba(112,83,48,${Math.random() * .026})`;
    c.fillRect(x, y, 1, 1);
  }

  // framed artwork
  c.shadowColor = "rgba(50,32,15,.22)";
  c.shadowBlur = 9;
  c.shadowOffsetY = 5;
  c.fillStyle = "#6e4a2d";
  c.fillRect(34, 42, 146, 116);
  c.shadowColor = "transparent";
  c.fillStyle = "#d5b878";
  c.fillRect(40, 48, 134, 104);
  const art = c.createLinearGradient(40, 48, 174, 152);
  art.addColorStop(0, "#c78756");
  art.addColorStop(1, "#6c8577");
  c.fillStyle = art;
  c.fillRect(47, 55, 120, 90);
  ellipse(116, 101, 44, 36, "#d7a55a");
  line([[52, 134], [84, 102], [106, 124], [130, 82], [163, 136]], "rgba(75,77,53,.7)", 5);
  line([[58, 67], [93, 59], [131, 76], [159, 62]], "rgba(246,215,139,.7)", 3);

  // floor
  const floor = c.createLinearGradient(0, 365, 0, 512);
  floor.addColorStop(0, "#a5835d");
  floor.addColorStop(1, "#654b39");
  c.fillStyle = floor;
  c.fillRect(0, 365, W, 147);
  for (let y = 379; y < 512; y += 18) {
    line([[0, y], [512, y - 10]], "rgba(255,225,170,.12)", 1);
  }

  // shadows
  c.save();
  c.filter = "blur(12px)";
  ellipse(260, 454, 205, 39, "rgba(38,25,15,.34)");
  c.restore();

  function drawChair(x, y, scale, rotation) {
    c.save();
    c.translate(x, y);
    c.rotate(rotation);
    c.scale(scale, scale);

    // rear legs
    c.strokeStyle = "#493525";
    c.lineWidth = 8;
    c.lineCap = "round";
    line([[-37, 53], [-48, 141]], "#493525", 8);
    line([[39, 53], [53, 141]], "#493525", 8);
    line([[-32, 64], [-26, 139]], "#82552d", 4);
    line([[32, 64], [26, 140]], "#82552d", 4);

    // tall back
    const back = c.createLinearGradient(-51, -121, 52, 58);
    back.addColorStop(0, "#d9b35d");
    back.addColorStop(.55, "#b77839");
    back.addColorStop(1, "#74472b");
    c.fillStyle = back;
    c.beginPath();
    c.moveTo(-47, 55);
    c.lineTo(-48, -103);
    c.quadraticCurveTo(0, -125, 47, -101);
    c.lineTo(47, 55);
    c.closePath();
    c.fill();
    c.strokeStyle = "#654026";
    c.lineWidth = 3;
    c.stroke();

    // back stripes
    c.save();
    c.clip();
    for (let sx = -68; sx < 70; sx += 22) {
      c.save();
      c.translate(sx, 0);
      c.rotate(-.18);
      c.fillStyle = "rgba(63,47,35,.72)";
      c.fillRect(0, -135, 8, 210);
      c.restore();
    }
    c.restore();

    // inner cushion
    const cushion = c.createLinearGradient(0, -79, 0, 42);
    cushion.addColorStop(0, "#ead29a");
    cushion.addColorStop(1, "#a66b3e");
    c.fillStyle = cushion;
    c.beginPath();
    c.moveTo(-32, -76);
    c.quadraticCurveTo(0, -91, 32, -75);
    c.lineTo(31, 43);
    c.quadraticCurveTo(0, 56, -31, 42);
    c.closePath();
    c.fill();
    c.strokeStyle = "rgba(91,55,30,.75)";
    c.lineWidth = 2;
    c.stroke();
    line([[-27, -65], [27, -61]], "rgba(255,237,178,.5)", 2);

    // seat
    const seat = c.createLinearGradient(0, 35, 0, 86);
    seat.addColorStop(0, "#d59a4c");
    seat.addColorStop(1, "#754427");
    c.fillStyle = seat;
    c.beginPath();
    c.moveTo(-55, 35);
    c.quadraticCurveTo(0, 18, 55, 35);
    c.lineTo(44, 77);
    c.quadraticCurveTo(0, 94, -44, 76);
    c.closePath();
    c.fill();
    c.strokeStyle = "#573722";
    c.lineWidth = 3;
    c.stroke();
    line([[-42, 45], [41, 45]], "rgba(255,222,139,.6)", 3);

    // arms
    c.strokeStyle = "#694329";
    c.lineWidth = 9;
    line([[-48, 7], [-66, 45], [-43, 59]], "#694329", 9);
    line([[48, 7], [66, 45], [43, 59]], "#694329", 9);
    line([[-64, 44], [-40, 52]], "#b4773c", 5);
    line([[64, 44], [40, 52]], "#b4773c", 5);

    c.restore();
  }

  // three striped chairs
  drawChair(106, 355, .82, -.035);
  drawChair(261, 356, 1.0, 0);
  drawChair(416, 354, .82, .035);

  // lion tail behind body
  c.save();
  c.lineCap = "round";
  c.strokeStyle = "#a85c2e";
  c.lineWidth = 13;
  c.beginPath();
  c.moveTo(287, 340);
  c.bezierCurveTo(355, 363, 360, 412, 398, 397);
  c.bezierCurveTo(422, 388, 407, 365, 420, 355);
  c.stroke();
  c.strokeStyle = "#663a24";
  c.lineWidth = 9;
  c.beginPath();
  c.moveTo(420, 355);
  c.quadraticCurveTo(435, 349, 427, 336);
  c.quadraticCurveTo(420, 329, 410, 337);
  c.stroke();
  c.restore();

  // lion rear haunch/body
  const body = c.createRadialGradient(232, 265, 20, 232, 310, 120);
  body.addColorStop(0, "#d88943");
  body.addColorStop(.7, "#a9572e");
  body.addColorStop(1, "#713b27");
  ellipse(224, 298, 83, 72, body);
  ellipse(170, 302, 43, 66, "#a8582e");

  // hind legs
  const legGrad = c.createLinearGradient(0, 300, 0, 421);
  legGrad.addColorStop(0, "#b96534");
  legGrad.addColorStop(1, "#70402c");
  path([[145, 318], [181, 322], [181, 393], [167, 425], [137, 424], [148, 377]], legGrad);
  path([[266, 318], [300, 317], [309, 393], [298, 425], [267, 425], [278, 363]], legGrad);
  ellipse(153, 420, 29, 12, "#68402c");
  ellipse(288, 420, 29, 12, "#68402c");

  // front legs
  path([[253, 283], [280, 287], [284, 405], [270, 425], [247, 423], [255, 349]], legGrad);
  path([[300, 286], [321, 294], [328, 402], [315, 426], [293, 423], [301, 344]], legGrad);
  ellipse(261, 421, 24, 10, "#603a2a");
  ellipse(309, 423, 24, 10, "#603a2a");

  // mane silhouette
  const mane = c.createRadialGradient(259, 153, 18, 259, 178, 116);
  mane.addColorStop(0, "#c77a3b");
  mane.addColorStop(.58, "#744027");
  mane.addColorStop(1, "#3b2926");
  c.fillStyle = mane;
  c.beginPath();
  c.moveTo(258, 73);
  c.bezierCurveTo(209, 51, 158, 78, 148, 133);
  c.bezierCurveTo(111, 155, 126, 211, 159, 226);
  c.bezierCurveTo(154, 274, 207, 295, 252, 272);
  c.bezierCurveTo(303, 298, 354, 252, 337, 210);
  c.bezierCurveTo(373, 175, 346, 128, 313, 124);
  c.bezierCurveTo(304, 76, 284, 65, 258, 73);
  c.fill();

  // mane locks
  for (let i = 0; i < 42; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 58 + Math.random() * 42;
    const x = 249 + Math.cos(a) * r;
    const y = 173 + Math.sin(a) * r * .98;
    line([[x, y], [x + Math.cos(a) * (10 + Math.random() * 15), y + Math.sin(a) * (10 + Math.random() * 15)]], 
      Math.random() > .45 ? "rgba(213,133,62,.55)" : "rgba(38,28,25,.55)", 2);
  }

  // face and ears
  ellipse(178, 119, 20, 27, "#75402a");
  ellipse(317, 119, 20, 27, "#75402a");
  ellipse(178, 120, 10, 15, "#c77950");
  ellipse(317, 120, 10, 15, "#c77950");
  const face = c.createRadialGradient(243, 153, 8, 248, 173, 88);
  face.addColorStop(0, "#e19a53");
  face.addColorStop(.65, "#b96536");
  face.addColorStop(1, "#78422b");
  c.fillStyle = face;
  c.beginPath();
  c.moveTo(246, 101);
  c.bezierCurveTo(195, 91, 176, 131, 181, 183);
  c.bezierCurveTo(184, 238, 214, 261, 250, 253);
  c.bezierCurveTo(296, 264, 326, 227, 322, 176);
  c.bezierCurveTo(319, 125, 290, 96, 246, 101);
  c.fill();

  // brow and muzzle
  ellipse(211, 151, 12, 9, "#563126");
  ellipse(278, 151, 12, 9, "#563126");
  ellipse(215, 153, 5, 5, "#171715");
  ellipse(278, 153, 5, 5, "#171715");
  ellipse(244, 198, 40, 31, "#e3ae71");
  ellipse(216, 201, 28, 23, "#dba56c");
  ellipse(272, 201, 28, 23, "#dba56c");
  path([[235, 193], [246, 187], [258, 194], [249, 204]], "#38201d");
  line([[247, 202], [247, 216]], "#4b2822", 2);
  c.beginPath();
  c.arc(247, 211, 22, .15, Math.PI - .15);
  c.strokeStyle = "#4b2822";
  c.lineWidth = 2;
  c.stroke();

  // whiskers
  for (let i = 0; i < 4; i++) {
    line([[226, 205 + i * 3], [169 - i * 7, 195 + i * 12]], "rgba(246,219,173,.8)", 1);
    line([[268, 205 + i * 3], [326 + i * 7, 195 + i * 12]], "rgba(246,219,173,.8)", 1);
  }

  // fur highlights
  for (let i = 0; i < 120; i++) {
    const x = 155 + Math.random() * 150;
    const y = 105 + Math.random() * 300;
    if (((x - 225) ** 2 / 900 + (y - 290) ** 2 / 5600) < 1) {
      line([[x, y], [x + (Math.random() - .5) * 7, y + 5]], "rgba(242,168,91,.22)", 1);
    }
  }

  // paws and ground contact
  ellipse(157, 426, 25, 7, "rgba(42,27,20,.24)");
  ellipse(287, 429, 25, 7, "rgba(42,27,20,.24)");

  // foreground warm vignette
  const vignette = c.createRadialGradient(256, 240, 180, 256, 260, 370);
  vignette.addColorStop(.65, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(53,31,17,.27)");
  c.fillStyle = vignette;
  c.fillRect(0, 0, W, H);

  return stage;
}