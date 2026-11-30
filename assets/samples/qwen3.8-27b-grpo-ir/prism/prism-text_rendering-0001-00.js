async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#111;";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.width = canvas.style.height = "512px";
  stage.appendChild(canvas);
  const c = canvas.getContext("2d");
  c.scale(2, 2);
  const W = 512, H = 512;

  const rr = (x, y, w, h, r) => {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
  };
  const fillRound = (x, y, w, h, r, fill) => {
    rr(x, y, w, h, r); c.fillStyle = fill; c.fill();
  };
  const strokeRound = (x, y, w, h, r, stroke, width = 1) => {
    rr(x, y, w, h, r); c.strokeStyle = stroke; c.lineWidth = width; c.stroke();
  };

  // warm studio background
  const bg = c.createRadialGradient(260, 185, 20, 260, 245, 390);
  bg.addColorStop(0, "#51463c");
  bg.addColorStop(.42, "#29231f");
  bg.addColorStop(1, "#0d0c0b");
  c.fillStyle = bg;
  c.fillRect(0, 0, W, H);

  // subtle backdrop glow
  const glow = c.createRadialGradient(188, 245, 10, 188, 245, 230);
  glow.addColorStop(0, "rgba(205,151,74,.18)");
  glow.addColorStop(1, "rgba(100,70,40,0)");
  c.fillStyle = glow;
  c.fillRect(0, 0, W, 390);

  // tabletop
  const table = c.createLinearGradient(0, 355, 0, 512);
  table.addColorStop(0, "#35271f");
  table.addColorStop(.2, "#251b17");
  table.addColorStop(1, "#100d0c");
  c.fillStyle = table;
  c.fillRect(0, 350, W, 162);
  c.fillStyle = "rgba(255,220,160,.08)";
  c.fillRect(0, 350, W, 2);

  // shadows
  c.save();
  c.filter = "blur(12px)";
  c.fillStyle = "rgba(0,0,0,.72)";
  c.beginPath(); c.ellipse(185, 438, 126, 22, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(365, 452, 90, 17, 0, 0, Math.PI * 2); c.fill();
  c.restore();

  // Bottle body
  c.save();
  c.beginPath();
  c.moveTo(135, 190);
  c.bezierCurveTo(135, 177, 143, 169, 151, 166);
  c.lineTo(151, 130);
  c.lineTo(207, 130);
  c.lineTo(207, 166);
  c.bezierCurveTo(217, 170, 224, 178, 224, 190);
  c.lineTo(235, 411);
  c.bezierCurveTo(236, 430, 225, 440, 185, 441);
  c.bezierCurveTo(145, 440, 134, 430, 135, 411);
  c.closePath();
  const glass = c.createLinearGradient(135, 0, 235, 0);
  glass.addColorStop(0, "#080909");
  glass.addColorStop(.08, "#1d2420");
  glass.addColorStop(.22, "#0d1210");
  glass.addColorStop(.52, "#29332a");
  glass.addColorStop(.75, "#0a0d0d");
  glass.addColorStop(.94, "#050606");
  glass.addColorStop(1, "#26302a");
  c.fillStyle = glass; c.fill();

  // amber liquid sheen inside
  c.beginPath();
  c.moveTo(145, 260); c.lineTo(219, 260); c.lineTo(227, 409);
  c.bezierCurveTo(225, 428, 210, 433, 184, 433);
  c.bezierCurveTo(158, 433, 145, 426, 143, 409);
  c.closePath();
  const liquid = c.createLinearGradient(145, 260, 222, 260);
  liquid.addColorStop(0, "rgba(86,47,17,.18)");
  liquid.addColorStop(.48, "rgba(137,79,25,.10)");
  liquid.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = liquid; c.fill();

  // bottle rim and cap
  c.fillStyle = "#090b0a";
  c.fillRect(148, 119, 62, 20);
  const cap = c.createLinearGradient(148, 0, 210, 0);
  cap.addColorStop(0, "#171b18"); cap.addColorStop(.25, "#657064");
  cap.addColorStop(.47, "#252b27"); cap.addColorStop(.75, "#090b0a"); cap.addColorStop(1, "#39403a");
  fillRound(148, 106, 62, 27, 4, cap);
  c.strokeStyle = "rgba(220,220,190,.28)";
  c.lineWidth = 1;
  for (let x = 153; x < 208; x += 6) {
    c.beginPath(); c.moveTo(x, 109); c.lineTo(x + 2, 130); c.stroke();
  }
  c.fillStyle = "#141815";
  c.fillRect(155, 132, 48, 8);

  // bottle highlights
  const hi = c.createLinearGradient(146, 0, 171, 0);
  hi.addColorStop(0, "rgba(255,255,255,.18)");
  hi.addColorStop(.5, "rgba(255,255,255,.025)");
  hi.addColorStop(1, "rgba(255,255,255,0)");
  c.fillStyle = hi;
  c.beginPath();
  c.moveTo(145, 185); c.bezierCurveTo(147, 177, 153, 173, 158, 172);
  c.lineTo(158, 410); c.bezierCurveTo(153, 414, 150, 396, 149, 375); c.closePath(); c.fill();
  c.restore();

  // label
  c.save();
  c.shadowColor = "rgba(0,0,0,.7)"; c.shadowBlur = 5; c.shadowOffsetY = 3;
  fillRound(142, 217, 87, 116, 2, "#b69558");
  c.restore();
  const label = c.createLinearGradient(142, 217, 229, 333);
  label.addColorStop(0, "#d1b579"); label.addColorStop(.5, "#a98750"); label.addColorStop(1, "#c3a568");
  fillRound(144, 219, 83, 112, 1, label);
  strokeRound(144, 219, 83, 112, 1, "#654b28", 1);
  c.strokeStyle = "rgba(255,240,180,.5)";
  c.strokeRect(148, 223, 75, 104);

  c.fillStyle = "#25201a";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.font = "bold 11px Georgia, serif";
  c.fillText("WHISTLEPIG", 185, 244);
  c.font = "bold 6.5px Georgia, serif";
  c.fillText("SMOKED", 185, 261);
  c.fillText("BARREL-AGED RYE", 185, 274);
  c.font = "5.5px Arial, sans-serif";
  c.fillText("WHISKY", 185, 289);

  // label small decorative mark
  c.strokeStyle = "#2b251b"; c.lineWidth = 1;
  c.beginPath(); c.moveTo(166, 301); c.lineTo(204, 301); c.stroke();
  c.beginPath(); c.arc(185, 301, 6, 0, Math.PI * 2); c.stroke();
  c.font = "5px Georgia";
  c.fillText("EST. 2007", 185, 318);

  // bottle base reflection
  c.strokeStyle = "rgba(255,255,255,.13)";
  c.lineWidth = 2;
  c.beginPath(); c.ellipse(184, 427, 39, 7, 0, 0, Math.PI); c.stroke();

  function glass(x, y, w, h, tilt = 0) {
    c.save();
    c.translate(x + w / 2, y + h / 2); c.rotate(tilt); c.translate(-w / 2, -h / 2);
    // glass body
    const body = c.createLinearGradient(0, 0, w, 0);
    body.addColorStop(0, "rgba(220,240,230,.10)");
    body.addColorStop(.18, "rgba(255,255,255,.28)");
    body.addColorStop(.48, "rgba(255,255,255,.05)");
    body.addColorStop(.82, "rgba(255,255,255,.20)");
    body.addColorStop(1, "rgba(20,35,34,.12)");
    c.fillStyle = body;
    c.beginPath(); c.moveTo(3, 0); c.lineTo(w - 3, 0); c.lineTo(w - 10, h - 20);
    c.bezierCurveTo(w - 13, h - 12, 13, h - 12, 10, h - 20); c.closePath(); c.fill();

    // whiskey
    const wh = c.createLinearGradient(0, h - 48, 0, h - 13);
    wh.addColorStop(0, "rgba(189,103,28,.22)"); wh.addColorStop(.5, "rgba(125,54,13,.43)"); wh.addColorStop(1, "rgba(74,28,8,.64)");
    c.fillStyle = wh; c.beginPath(); c.moveTo(9, h - 43); c.lineTo(w - 9, h - 43); c.lineTo(w - 10, h - 20);
    c.bezierCurveTo(w - 13, h - 12, 13, h - 12, 10, h - 20); c.closePath(); c.fill();
    // stem
    c.strokeStyle = "rgba(225,240,235,.45)"; c.lineWidth = 2;
    c.beginPath(); c.moveTo(w / 2, h - 18); c.lineTo(w / 2, h + 3); c.stroke();
    c.beginPath(); c.ellipse(w / 2, h + 4, 23, 3.5, 0, 0, Math.PI * 2); c.stroke();
    // bowl outlines
    c.strokeStyle = "rgba(230,245,240,.58)"; c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(3, 0); c.lineTo(10, h - 20); c.bezierCurveTo(12, h - 13, w - 12, h - 13, w - 10, h - 20); c.lineTo(w - 3, 0); c.stroke();
    c.beginPath(); c.ellipse(w / 2, 0, (w - 6) / 2, 5, 0, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = "rgba(255,255,255,.65)"; c.lineWidth = 2;
    c.beginPath(); c.moveTo(8, 8); c.lineTo(14, h - 28); c.stroke();
    c.restore();
  }

  glass(285, 291, 67, 145, -0.035);
  glass(369, 300, 76, 139, 0.025);

  // foreground reflections
  c.fillStyle = "rgba(226,147,60,.10)";
  c.beginPath(); c.ellipse(389, 463, 62, 5, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = "rgba(255,236,190,.08)";
  c.fillRect(0, 472, W, 1);

  // fine grain
  const img = c.getImageData(0, 0, 1024, 1024);
  let seed = 918273;
  for (let i = 0; i < img.data.length; i += 4) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const n = ((seed >>> 24) - 128) * 0.035;
    img.data[i] += n; img.data[i + 1] += n; img.data[i + 2] += n;
  }
  c.putImageData(img, 0, 0);
}