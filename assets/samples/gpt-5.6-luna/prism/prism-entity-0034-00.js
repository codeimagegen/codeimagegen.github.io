async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#05070d";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const c = canvas.getContext("2d");
  c.scale(2, 2);
  c.imageSmoothingEnabled = true;

  const W = 512, H = 512;
  const rand = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function path(points, fill, stroke, width = 1) {
    c.beginPath();
    c.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) c.lineTo(points[i][0], points[i][1]);
    c.closePath();
    if (fill) c.fillStyle = fill, c.fill();
    if (stroke) c.strokeStyle = stroke, c.lineWidth = width, c.stroke();
  }

  function ellipse(x, y, rx, ry, fill, stroke, width = 1, rot = 0) {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    c.beginPath();
    c.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    if (fill) c.fillStyle = fill, c.fill();
    if (stroke) c.strokeStyle = stroke, c.lineWidth = width, c.stroke();
    c.restore();
  }

  function line(x1, y1, x2, y2, color, width = 1, alpha = 1) {
    c.save();
    c.globalAlpha = alpha;
    c.strokeStyle = color;
    c.lineWidth = width;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.stroke();
    c.restore();
  }

  function glow(x, y, color, radius, alpha = 1) {
    const g = c.createRadialGradient(x, y, 0, x, y, radius);
    g.addColorStop(0, color.replace(")", `,${alpha})`).replace("rgb", "rgba"));
    g.addColorStop(.25, color.replace(")", `,${alpha * .34})`).replace("rgb", "rgba"));
    g.addColorStop(1, color.replace(")", ",0)").replace("rgb", "rgba"));
    c.fillStyle = g;
    c.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }

  // dark venue
  const bg = c.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0, "#02040a");
  bg.addColorStop(.42, "#101322");
  bg.addColorStop(1, "#05050a");
  c.fillStyle = bg;
  c.fillRect(0, 0, W, H);

  // distant stage architecture
  c.fillStyle = "#090c15";
  c.fillRect(30, 35, 452, 255);
  line(35, 42, 477, 42, "#282d3c", 3);
  line(35, 48, 477, 48, "#05060a", 5);
  for (let x = 45; x < 480; x += 31) {
    line(x, 45, x + 12, 282, "#171b28", 2);
  }
  for (let x = 55; x < 470; x += 50) {
    ellipse(x, 72, 4, 4, "#6b7b98");
  }

  // colored concert lights and beams
  glow(86, 48, "rgb(73,125,255)", 130, .72);
  glow(420, 55, "rgb(255,72,92)", 135, .6);
  glow(261, 20, "rgb(255,196,75)", 95, .45);

  c.save();
  c.globalAlpha = .12;
  path([[78, 52], [118, 52], [238, 350], [157, 350]], "#6191ff");
  path([[418, 54], [450, 54], [358, 355], [289, 355]], "#f95b75");
  path([[252, 32], [276, 32], [310, 350], [245, 350]], "#ffbd56");
  c.restore();

  // haze
  c.save();
  c.filter = "blur(17px)";
  for (let i = 0; i < 12; i++) {
    ellipse(rand(20, 490), rand(150, 350), rand(35, 95), rand(8, 20),
      `rgba(${rand(90,180)},${rand(100,160)},${rand(170,240)},${rand(.025,.08)})`);
  }
  c.restore();

  // drummer platform and kit behind performer
  ellipse(389, 322, 87, 15, "rgba(2,3,7,.8)");
  c.fillStyle = "#141823";
  c.fillRect(334, 298, 108, 36);
  line(334, 334, 442, 334, "#3e4352", 2);

  // drummer body
  path([[372, 235], [405, 231], [419, 282], [405, 303], [365, 294]], "#202738");
  ellipse(389, 218, 17, 20, "#a56d59");
  path([[373, 210], [380, 194], [402, 198], [407, 217], [398, 207], [382, 210]], "#15131a");
  line(378, 244, 357, 275, "#b47b64", 7);
  line(404, 244, 429, 270, "#b47b64", 7);
  line(357, 275, 348, 290, "#bf896f", 4);
  line(429, 270, 438, 286, "#bf896f", 4);

  // drum kit
  ellipse(388, 283, 30, 20, "#263b51", "#8794a4", 2);
  ellipse(388, 283, 22, 14, "#182334", "#4c6680", 2);
  ellipse(352, 274, 16, 13, "#b48d62", "#d3b886", 2);
  ellipse(427, 270, 18, 13, "#b48d62", "#d3b886", 2);
  line(352, 285, 345, 325, "#8d9195", 1);
  line(427, 282, 431, 325, "#8d9195", 1);
  line(355, 269, 344, 249, "#c8ced2", 1);
  line(425, 266, 438, 245, "#c8ced2", 1);
  ellipse(341, 245, 22, 3, "rgba(214,224,227,.65)");
  ellipse(440, 243, 25, 3, "rgba(214,224,227,.65)");

  // main performer shadow
  ellipse(253, 431, 91, 17, "rgba(0,0,0,.75)");

  // legs and boots
  path([[219, 356], [259, 357], [264, 434], [247, 458], [223, 455], [231, 397]], "#171b24");
  path([[263, 355], [299, 357], [318, 436], [307, 458], [284, 456], [278, 399]], "#11151e");
  path([[221, 449], [254, 449], [260, 463], [216, 463]], "#090a0d");
  path([[294, 449], [319, 449], [330, 461], [288, 463]], "#08090c");
  line(238, 369, 244, 439, "#343a49", 2);
  line(277, 365, 302, 436, "#2c313e", 2);

  // torso jacket
  path([[201, 205], [239, 190], [276, 196], [301, 235], [286, 356], [218, 357], [198, 278]], "#3a414c");
  path([[213, 205], [242, 190], [258, 220], [245, 272], [215, 258]], "#59616d");
  path([[258, 220], [276, 196], [293, 229], [280, 269]], "#252c38");
  path([[240, 197], [251, 217], [262, 195], [268, 234], [247, 249]], "#161c26");
  line(224, 266, 283, 266, "#69717d", 1, .4);
  line(216, 299, 287, 299, "#171b25", 2);

  // neck
  path([[237, 180], [264, 177], [268, 204], [251, 220], [236, 202]], "#b97e65");
  ellipse(251, 145, 32, 39, "#bd8067");
  // ears
  ellipse(220, 151, 7, 11, "#aa705d");
  ellipse(281, 151, 7, 11, "#aa705d");

  // hair
  path([[220, 153], [218, 124], [231, 103], [251, 96], [274, 108], [287, 131],
    [280, 157], [270, 141], [260, 124], [243, 130], [229, 145]], "#382d2a");
  path([[222, 130], [224, 111], [244, 96], [268, 105], [278, 124], [263, 115],
    [251, 122], [239, 112], [232, 136]], "#554038");
  line(231, 111, 245, 101, "#806054", 3, .6);
  line(256, 103, 273, 118, "#806054", 3, .5);

  // face modeling
  ellipse(239, 152, 4, 2.6, "#252027");
  ellipse(264, 152, 4, 2.6, "#252027");
  line(235, 144, 245, 142, "#6d453d", 2);
  line(258, 142, 269, 144, "#6d453d", 2);
  line(251, 153, 248, 167, "#8f5b50", 2);
  line(245, 172, 257, 173, "#743e3d", 2);
  ellipse(251, 178, 10, 4, "#633b3b");
  line(228, 160, 222, 168, "#8d594c", 1);
  line(275, 160, 280, 168, "#8d594c", 1);

  // raised left arm with microphone
  path([[214, 213], [198, 216], [170, 176], [184, 168], [225, 237]], "#414852");
  ellipse(178, 170, 9, 8, "#b77a63");
  line(181, 167, 164, 143, "#b57b65", 6);
  line(164, 143, 151, 119, "#a86e5e", 5);
  ellipse(149, 114, 7, 8, "#b97e65");
  line(146, 111, 137, 96, "#252a35", 5);
  ellipse(135, 93, 8, 10, "#11151d", "#87909b", 1);
  line(129, 88, 140, 95, "#b5bec8", 2);

  // right arm across guitar
  path([[276, 217], [296, 226], [323, 268], [310, 281], [273, 251]], "#323945");
  ellipse(315, 274, 9, 7, "#b77c64");

  // guitar neck behind body
  line(310, 282, 376, 339, "#bb8a57", 8);
  line(306, 278, 377, 337, "#4c3222", 2);
  line(314, 275, 382, 332, "#d2ae76", 1);
  for (let i = 0; i < 8; i++) {
    const x = 320 + i * 8;
    const y = 288 + i * 6.8;
    line(x, y - 6, x + 3, y + 6, "#553b2b", 1);
  }
  path([[374, 330], [389, 329], [394, 341], [382, 347]], "#171b20");
  line(379, 332, 389, 339, "#c4a06d", 1);

  // acoustic guitar body
  ellipse(270, 316, 49, 65, "#b56a35", "#4f2b1d", 3, -.12);
  ellipse(268, 316, 39, 55, "#d18a47", null, 0, -.12);
  ellipse(270, 317, 11, 14, "#281912");
  ellipse(270, 317, 5, 7, "#090b0d");
  c.save();
  c.globalAlpha = .28;
  line(243, 285, 300, 345, "#f7c179", 2);
  line(248, 277, 307, 338, "#f7c179", 1);
  c.restore();
  path([[231, 287], [250, 282], [257, 299], [242, 310]], "#d38a48");
  line(240, 292, 273, 317, "#e8c58e", 1);
  line(239, 297, 273, 322, "#e8c58e", 1);
  line(244, 303, 277, 326, "#e8c58e", 1);
  // strumming hand
  ellipse(246, 274, 12, 10, "#b97a62", null, 0, -.3);
  line(243, 271, 250, 281, "#815348", 2);
  line(249, 269, 256, 279, "#815348", 2);

  // stage front
  const floor = c.createLinearGradient(0, 366, 0, 512);
  floor.addColorStop(0, "#10131b");
  floor.addColorStop(1, "#020307");
  c.fillStyle = floor;
  c.fillRect(0, 366, 512, 146);
  line(0, 368, 512, 368, "#4b5160", 2);
  for (let i = 0; i < 22; i++) {
    const x = rand(0, 512);
    const y = rand(377, 505);
    line(x, y, x + rand(-14, 14), y + rand(2, 12), "#202633", rand(.4, 1.5), .7);
  }

  // audience silhouettes
  c.fillStyle = "#05060a";
  for (let i = 0; i < 35; i++) {
    const x = i * 15 + rand(-7, 7);
    const h = rand(25, 75);
    ellipse(x, 493 - h, rand(8, 15), rand(10, 16), "#07080d");
    path([[x - 18, 512], [x - 13, 493 - h + 10], [x + 13, 493 - h + 10], [x + 22, 512]], "#07080d");
  }
  for (let i = 0; i < 18; i++) {
    const x = rand(0, 512), y = rand(418, 490);
    ellipse(x, y, 1.6, 1.6, i % 3 ? "#9da8c4" : "#f4bd67");
  }

  // foreground spotlight
  c.save();
  c.globalCompositeOperation = "screen";
  const spot = c.createRadialGradient(250, 268, 8, 250, 268, 205);
  spot.addColorStop(0, "rgba(255,230,173,.11)");
  spot.addColorStop(1, "rgba(255,210,110,0)");
  c.fillStyle = spot;
  c.fillRect(45, 105, 410, 350);
  c.restore();

  // subtle film grain
  const img = c.getImageData(0, 0, 1024, 1024);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (Math.random() - .5) * 7;
    img.data[i] = clamp(img.data[i] + n, 0, 255);
    img.data[i + 1] = clamp(img.data[i + 1] + n, 0, 255);
    img.data[i + 2] = clamp(img.data[i + 2] + n, 0, 255);
  }
  c.putImageData(img, 0, 0);
}