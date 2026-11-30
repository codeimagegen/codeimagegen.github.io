async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#dfe9ef;";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  canvas.style.cssText = "display:block;width:512px;height:512px;";
  stage.appendChild(canvas);
  const c = canvas.getContext("2d");
  const TAU = Math.PI * 2;
  const W = 512, H = 512;

  function rr(x, y, w, h, r) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
  }
  function poly(points) {
    c.beginPath();
    c.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) c.lineTo(points[i][0], points[i][1]);
    c.closePath();
  }
  function line(x1, y1, x2, y2, width, color, cap = "round") {
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.lineWidth = width;
    c.strokeStyle = color;
    c.lineCap = cap;
    c.stroke();
  }

  // sky
  const sky = c.createLinearGradient(0, 0, 0, 285);
  sky.addColorStop(0, "#75b9df");
  sky.addColorStop(.45, "#b9dcec");
  sky.addColorStop(1, "#e9edf0");
  c.fillStyle = sky;
  c.fillRect(0, 0, W, 300);

  // soft clouds
  c.globalAlpha = .33;
  c.fillStyle = "#fff";
  for (const cl of [[65,74,42],[92,70,27],[365,66,48],[397,73,26],[262,105,32]]) {
    c.beginPath();
    c.ellipse(cl[0], cl[1], cl[2], 13, 0, 0, TAU);
    c.fill();
    c.beginPath();
    c.ellipse(cl[0] + cl[2] * .45, cl[1] + 3, cl[2] * .55, 17, 0, 0, TAU);
    c.fill();
  }
  c.globalAlpha = 1;

  // distant Berlin-like cityscape
  c.fillStyle = "#8e9ca0";
  c.fillRect(0, 245, 512, 37);
  c.fillStyle = "#788b90";
  const buildings = [
    [0,214,35,68],[35,229,22,53],[58,205,31,77],[88,223,28,59],
    [118,192,42,90],[163,231,27,51],[190,214,38,68],[229,199,24,83],
    [255,225,34,57],[289,207,21,75],[311,235,31,47],[342,190,45,92],
    [390,218,25,64],[418,180,36,102],[454,225,29,57],[483,202,29,80]
  ];
  buildings.forEach((b, i) => {
    const g = c.createLinearGradient(b[0], b[1], b[0] + b[2], b[1]);
    g.addColorStop(0, i % 2 ? "#7e8c8f" : "#9aa8aa");
    g.addColorStop(1, "#5f7076");
    c.fillStyle = g;
    c.fillRect(...b);
    if (i === 10) {
      c.fillStyle = "#64747a";
      c.beginPath();
      c.arc(359, 190, 22, Math.PI, 0);
      c.fill();
      line(359, 168, 359, 151, 2, "#566a6d");
      c.fillStyle = "#e0d7b1";
      c.fillRect(337, 205, 44, 7);
    }
    for (let y = b[1] + 12; y < 278; y += 13) {
      for (let x = b[0] + 6; x < b[0] + b[2] - 3; x += 10) {
        if ((x * 3 + y) % 19 < 14) {
          c.fillStyle = "rgba(226,211,147,.5)";
          c.fillRect(x, y, 4, 5);
        }
      }
    }
  });
  c.fillStyle = "rgba(68,79,80,.45)";
  c.fillRect(0, 274, 512, 8);

  // rooftop base
  const roof = c.createLinearGradient(0, 277, 0, 512);
  roof.addColorStop(0, "#596164");
  roof.addColorStop(.55, "#41494d");
  roof.addColorStop(1, "#2e3538");
  c.fillStyle = roof;
  poly([[0,278],[512,278],[512,512],[0,512]]);
  c.fill();

  // roof tile seams
  c.globalAlpha = .24;
  for (let y = 296; y < 512; y += 20) line(0, y, 512, y, 1, "#aeb5b5");
  for (let y = 296; y < 512; y += 40) {
    const offset = ((y - 296) / 20) % 2 ? 36 : 0;
    for (let x = offset; x < 512; x += 72) line(x, y - 20, x, y, 1, "#252c2f");
  }
  c.globalAlpha = 1;

  // roof edge
  c.fillStyle = "#263033";
  c.fillRect(0, 278, 512, 8);
  c.fillStyle = "#899497";
  c.fillRect(0, 278, 512, 3);

  // HVAC unit
  c.shadowColor = "rgba(0,0,0,.3)";
  c.shadowBlur = 10;
  c.shadowOffsetY = 5;
  rr(18, 307, 77, 48, 3);
  c.fillStyle = "#6e7778"; c.fill();
  c.shadowColor = "transparent";
  c.fillStyle = "#394447"; c.fillRect(25, 315, 63, 30);
  c.strokeStyle = "#aeb7b5"; c.lineWidth = 1;
  for (let x = 29; x < 87; x += 8) line(x, 316, x, 344, 1, "#879294");
  line(20, 357, 93, 357, 4, "#252c2e");

  // antenna mast behind dish
  line(135, 376, 165, 210, 6, "#252d2f");
  line(141, 376, 164, 211, 2, "#b0b6b4");
  line(151, 349, 177, 349, 4, "#343d3f");
  line(151, 349, 179, 338, 3, "#20292b");

  // aim arrow, from satellite toward equator/south
  const ax = 181, ay = 218;
  c.save();
  c.shadowColor = "rgba(0,0,0,.3)";
  c.shadowBlur = 4;
  c.lineCap = "round";
  c.strokeStyle = "#e7b83b";
  c.fillStyle = "#e7b83b";
  c.lineWidth = 5;
  c.beginPath();
  c.moveTo(ax, ay - 24);
  c.lineTo(ax, ay + 39);
  c.stroke();
  c.beginPath();
  c.moveTo(ax, ay + 51);
  c.lineTo(ax - 11, ay + 31);
  c.lineTo(ax + 11, ay + 31);
  c.closePath();
  c.fill();
  c.restore();

  // dish support pole and fork
  line(119, 391, 154, 283, 8, "#222a2c");
  line(118, 391, 154, 283, 2, "#b4b9b4");
  line(153, 288, 174, 307, 6, "#222a2c");
  line(154, 288, 137, 306, 5, "#222a2c");

  // dish, facing right/south
  c.save();
  c.shadowColor = "rgba(0,0,0,.55)";
  c.shadowBlur = 10;
  c.shadowOffsetX = 3;
  c.shadowOffsetY = 8;
  c.translate(173, 304);
  c.rotate(-0.08);

  // rear dish shell
  c.beginPath();
  c.moveTo(-30, -42);
  c.bezierCurveTo(9, -56, 46, -30, 56, 1);
  c.bezierCurveTo(46, 32, 10, 55, -30, 42);
  c.bezierCurveTo(-52, 14, -52, -13, -30, -42);
  c.closePath();
  const shell = c.createLinearGradient(-45, -45, 47, 39);
  shell.addColorStop(0, "#e4e8e6");
  shell.addColorStop(.3, "#aeb8b8");
  shell.addColorStop(.68, "#697578");
  shell.addColorStop(1, "#303a3d");
  c.fillStyle = shell;
  c.fill();

  // inner face, open toward south/right
  c.beginPath();
  c.ellipse(23, 0, 38, 48, 0, 0, TAU);
  c.clip();
  const inside = c.createRadialGradient(48, 0, 4, 4, 0, 53);
  inside.addColorStop(0, "#303b3d");
  inside.addColorStop(.48, "#526164");
  inside.addColorStop(1, "#9ba6a5");
  c.fillStyle = inside;
  c.fillRect(-30, -50, 110, 100);
  c.strokeStyle = "rgba(205,215,212,.22)";
  c.lineWidth = 1;
  for (let r = 8; r < 48; r += 8) {
    c.beginPath(); c.ellipse(23, 0, r, r * 1.25, 0, 0, TAU); c.stroke();
  }
  for (let a = 0; a < TAU; a += Math.PI / 5) {
    line(23, 0, 23 + Math.cos(a) * 43, Math.sin(a) * 54, 1, "rgba(224,231,226,.18)");
  }
  c.restore();

  // rim and feed horn
  c.save();
  c.translate(173, 304); c.rotate(-0.08);
  c.beginPath();
  c.moveTo(-30, -42);
  c.bezierCurveTo(9, -56, 46, -30, 56, 1);
  c.bezierCurveTo(46, 32, 10, 55, -30, 42);
  c.strokeStyle = "#d7deda"; c.lineWidth = 4; c.stroke();
  c.beginPath();
  c.ellipse(23, 0, 38, 48, 0, 0, TAU);
  c.strokeStyle = "#414c4e"; c.lineWidth = 2; c.stroke();
  line(26, -1, 55, -1, 3, "#222b2d");
  line(27, -1, 49, -1, 1, "#c5ccca");
  c.fillStyle = "#d8ddd9";
  c.beginPath(); c.arc(48, 0, 4, 0, TAU); c.fill();
  c.restore();

  // compass rose shadow
  c.save();
  c.translate(404, 402);
  c.shadowColor = "rgba(0,0,0,.38)";
  c.shadowBlur = 12;
  c.shadowOffsetY = 5;
  c.fillStyle = "rgba(31,39,42,.94)";
  c.beginPath(); c.arc(0, 0, 78, 0, TAU); c.fill();
  c.restore();

  // compass outer body
  c.translate(404, 398);
  c.beginPath(); c.arc(0, 0, 76, 0, TAU);
  const face = c.createRadialGradient(-15, -20, 5, 0, 0, 78);
  face.addColorStop(0, "#f4eee0");
  face.addColorStop(.72, "#d7c6a6");
  face.addColorStop(1, "#6f6253");
  c.fillStyle = face; c.fill();
  c.lineWidth = 5; c.strokeStyle = "#373e3e"; c.stroke();
  c.beginPath(); c.arc(0, 0, 63, 0, TAU);
  c.lineWidth = 1; c.strokeStyle = "#8d7656"; c.stroke();

  // compass tick marks
  for (let i = 0; i < 72; i++) {
    const a = -Math.PI / 2 + i * TAU / 72;
    const major = i % 6 === 0;
    const r1 = major ? 55 : 59;
    const r2 = 63;
    line(Math.cos(a) * r1, Math.sin(a) * r1, Math.cos(a) * r2, Math.sin(a) * r2,
      major ? 2 : .7, major ? "#443f37" : "#756752");
  }

  // compass rose star
  const pts = [];
  for (let i = 0; i < 16; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 8;
    const r = i % 2 ? 16 : 55;
    pts.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  poly(pts);
  const rose = c.createLinearGradient(0, -52, 0, 53);
  rose.addColorStop(0, "#bd5140");
  rose.addColorStop(.5, "#e7bd63");
  rose.addColorStop(1, "#5c7474");
  c.fillStyle = rose; c.fill();
  c.strokeStyle = "#594b3b"; c.lineWidth = 1; c.stroke();
  c.beginPath(); c.arc(0, 0, 7, 0, TAU);
  c.fillStyle = "#f0e6ca"; c.fill();
  c.strokeStyle = "#604d3a"; c.stroke();

  // compass labels
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.font = "bold 13px Arial";
  const labels = [["N",0,-69],["NE",49,-49],["E",69,0],["SE",49,49],["S",0,69],["SW",-49,49],["W",-69,0],["NW",-49,-49]];
  labels.forEach(([t,x,y]) => {
    c.fillStyle = "#272f30";
    c.fillText(t, x, y);
  });

  // subtle compass glint
  c.globalAlpha = .18;
  c.fillStyle = "#fff";
  c.beginPath(); c.ellipse(-23, -34, 25, 12, -.5, 0, TAU); c.fill();
  c.globalAlpha = 1;
}