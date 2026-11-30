async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#d9a35f";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const W = 1024, H = 1024;
  const S = 2;

  let seed = 92831;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const range = (a, b) => a + (b - a) * rnd();
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function ellipse(x, y, rx, ry, fill, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function polygon(points, fill, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function line(points, stroke, width, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.stroke();
    ctx.restore();
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 620);
  sky.addColorStop(0, "#87b5c6");
  sky.addColorStop(0.45, "#c8d1c4");
  sky.addColorStop(0.78, "#e6c28c");
  sky.addColorStop(1, "#e2a966");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 670);

  // Soft autumn haze
  ellipse(185, 280, 330, 90, "#f5d6a2", 0.18);
  ellipse(740, 350, 390, 120, "#f8d59b", 0.14);
  ellipse(850, 150, 260, 75, "#fff0c9", 0.1);

  // Sun
  const sun = ctx.createRadialGradient(795, 195, 5, 795, 195, 130);
  sun.addColorStop(0, "rgba(255,246,191,.98)");
  sun.addColorStop(.2, "rgba(255,229,151,.7)");
  sun.addColorStop(1, "rgba(255,220,140,0)");
  ctx.fillStyle = sun;
  ctx.fillRect(650, 50, 300, 300);
  ellipse(795, 195, 28, 28, "#fff1bd", .9);

  // distant trees
  function distantTree(x, y, s, color) {
    ctx.fillStyle = "#60473b";
    ctx.fillRect(x - 8 * s, y - 98 * s, 16 * s, 145 * s);
    const blobs = [
      [-55, -78, 65], [-20, -118, 70], [24, -110, 76],
      [57, -68, 58], [0, -45, 90]
    ];
    blobs.forEach(([dx, dy, r], i) => {
      ellipse(x + dx * s, y + dy * s, r * s, r * .78 * s, color, .72);
    });
  }
  for (let i = 0; i < 24; i++) {
    const x = i * 52 + range(-25, 25);
    const y = 438 + range(-35, 32);
    distantTree(x, y, range(.52, .9), ["#8e7658", "#a66d4c", "#b6834f"][i % 3]);
  }

  // barn in middle distance
  polygon([[425, 386], [587, 337], [710, 390], [710, 520], [425, 520]], "#8c5039");
  polygon([[404, 390], [549, 313], [734, 386], [704, 414], [550, 354], [429, 418]], "#563d35");
  polygon([[461, 408], [566, 375], [672, 409], [672, 506], [461, 506]], "#a85d42");
  line([[430, 507], [710, 507]], "#60413a", 7, .8);
  polygon([[526, 430], [580, 411], [634, 430], [634, 505], [526, 505]], "#473c39");
  line([[576, 417], [576, 504]], "#ba8060", 4, .7);
  line([[528, 458], [632, 458]], "#bd7a59", 4, .5);
  for (let i = 0; i < 5; i++) ellipse(452 + i * 49, 420 + range(-4, 4), 5, 4, "#edbd76", .8);

  // rolling field
  polygon([[0, 445], [210, 400], [440, 443], [675, 390], [1024, 448], [1024, 1024], [0, 1024]], "#b8793d");
  polygon([[0, 520], [210, 458], [475, 505], [710, 455], [1024, 518], [1024, 1024], [0, 1024]], "#d18a40");
  polygon([[0, 635], [245, 545], [497, 603], [730, 536], [1024, 605], [1024, 1024], [0, 1024]], "#c47635");

  // furrows and field texture
  for (let i = 0; i < 95; i++) {
    const y = range(470, 1010);
    const left = range(-80, 260);
    const len = range(120, 470);
    line([[left, y], [left + len, y + range(-35, 30)]], i % 3 ? "#9d5d32" : "#e0a052", range(2, 7), .18);
  }
  for (let i = 0; i < 800; i++) {
    const x = range(0, W), y = range(460, H);
    const c = rnd() < .55 ? "#7e5732" : "#e0a157";
    line([[x, y], [x + range(-5, 5), y - range(3, 15)]], c, range(1, 3), .32);
  }

  // vines
  for (let i = 0; i < 105; i++) {
    const x = range(20, 1000), y = range(565, 970);
    const dx = range(25, 90), dy = range(7, 32);
    line([[x - dx, y + dy], [x, y], [x + dx * .7, y - dy * .35]], "#52663a", range(2, 5), .62);
    if (rnd() < .7) {
      ctx.save();
      ctx.translate(x + dx * .45, y - dy * .12);
      ctx.rotate(range(-.9, .9));
      polygon([[0, 0], [range(9, 17), -range(5, 13)], [range(15, 24), range(1, 8)]], "#66804a", .7);
      ctx.restore();
    }
  }

  // pumpkin drawing
  function pumpkin(x, y, r, angle = 0, hue = 0) {
    const colors = hue ? ["#d36d24", "#ef8f2b", "#b65320", "#f5a339"] : ["#d7661d", "#ef8625", "#ad461b", "#f49a32"];
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    const shadow = ctx.createRadialGradient(0, r * .72, 1, 0, r * .72, r * 1.25);
    shadow.addColorStop(0, "rgba(48,28,18,.42)");
    shadow.addColorStop(1, "rgba(48,28,18,0)");
    ellipse(0, r * .7, r * 1.18, r * .35, shadow);

    const lobes = [-.68, -.34, 0, .34, .68];
    lobes.forEach((lx, i) => {
      const g = ctx.createRadialGradient(-r * .22, -r * .35, 1, 0, 0, r * 1.1);
      g.addColorStop(0, colors[Math.min(i, 3)]);
      g.addColorStop(.52, colors[i % 2 ? 1 : 0]);
      g.addColorStop(1, colors[2]);
      ellipse(lx * r * .62, 0, r * .48, r * .72, g);
    });
    ctx.globalCompositeOperation = "multiply";
    for (let i = -1; i <= 1; i++) {
      line([[i * r * .31, -r * .55], [i * r * .38, r * .5]], "#8d3f19", r * .035, .4);
    }
    ctx.globalCompositeOperation = "source-over";
    ellipse(-r * .3, -r * .34, r * .17, r * .28, "#ffd18b", .24);
    ctx.strokeStyle = "#5e3b21";
    ctx.lineWidth = Math.max(4, r * .07);
    ctx.beginPath();
    ctx.moveTo(0, -r * .66);
    ctx.quadraticCurveTo(r * .08, -r * 1.02, r * .3, -r * 1.08);
    ctx.stroke();
    polygon([[r * .08, -r * .94], [r * .52, -r * 1.1], [r * .23, -r * .75]], "#5f6934");
    ctx.restore();
  }

  // distant pumpkins
  for (let i = 0; i < 18; i++) {
    pumpkin(range(35, 985), range(475, 610), range(13, 27), range(-.25, .25), 1);
  }

  // foreground large pumpkins
  pumpkin(145, 800, 104, -.08);
  pumpkin(330, 850, 145, .12);
  pumpkin(760, 835, 156, -.08);
  pumpkin(937, 706, 85, .2, 1);
  pumpkin(548, 690, 74, -.14, 1);

  // small pumpkins and gourds
  pumpkin(83, 682, 42, .1);
  pumpkin(216, 650, 34, -.2);
  pumpkin(435, 770, 44, .12, 1);
  pumpkin(645, 900, 53, -.1);
  pumpkin(997, 915, 62, .25);
  pumpkin(595, 455, 18, 0);

  // foreground leaves and vines
  for (let i = 0; i < 145; i++) {
    const x = range(-20, W + 20), y = range(760, 1030);
    const size = range(8, 25);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(range(-1.2, 1.2));
    const col = rnd() < .45 ? "#6c4829" : (rnd() < .5 ? "#b85c29" : "#d38b39");
    polygon([[0, 0], [size * .45, -size], [size * 1.1, -size * .18], [size * .48, size * .72]], col, .85);
    line([[0, 0], [size * .55, -size * .35]], "#513f29", 1.5, .65);
    ctx.restore();
  }

  // foreground grasses
  for (let i = 0; i < 240; i++) {
    const x = range(0, W), y = range(860, 1030);
    line([[x, y], [x + range(-18, 18), y - range(20, 95)]], rnd() < .6 ? "#4b5a30" : "#81522b", range(1, 4), .65);
  }

  // subtle vignette and warm light
  const vignette = ctx.createRadialGradient(510, 510, 280, 510, 510, 700);
  vignette.addColorStop(.65, "rgba(50,28,15,0)");
  vignette.addColorStop(1, "rgba(45,24,15,.32)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "rgba(255,194,104,.055)";
  ctx.fillRect(0, 0, W, H);
}