async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);
  const c = canvas.getContext("2d");
  c.scale(2, 2);

  const W = 512, H = 512;

  const sky = c.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#a9d9ef");
  sky.addColorStop(0.55, "#d8edf0");
  sky.addColorStop(1, "#f3d6ad");
  c.fillStyle = sky;
  c.fillRect(0, 0, W, H);

  function cloud(x, y, s) {
    c.save();
    c.globalAlpha = 0.7;
    c.fillStyle = "#fff";
    c.beginPath();
    c.ellipse(x, y + 7 * s, 31 * s, 11 * s, 0, 0, Math.PI * 2);
    c.ellipse(x - 18 * s, y + 8 * s, 18 * s, 10 * s, 0, 0, Math.PI * 2);
    c.ellipse(x + 17 * s, y + 7 * s, 20 * s, 12 * s, 0, 0, Math.PI * 2);
    c.ellipse(x - 3 * s, y - 2 * s, 24 * s, 17 * s, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  cloud(83, 67, 0.8);
  cloud(404, 55, 0.65);
  cloud(273, 116, 0.45);

  const ground = c.createLinearGradient(0, 235, 0, 512);
  ground.addColorStop(0, "#95c777");
  ground.addColorStop(1, "#47774d");
  c.fillStyle = ground;
  c.fillRect(0, 220, W, 292);

  c.fillStyle = "rgba(255,255,255,.12)";
  c.beginPath();
  c.ellipse(108, 275, 142, 52, -0.15, 0, Math.PI * 2);
  c.fill();

  function grass(x, y, scale = 1) {
    c.strokeStyle = "#376b43";
    c.lineWidth = 1;
    for (let i = 0; i < 4; i++) {
      c.beginPath();
      c.moveTo(x + i * 3, y);
      c.quadraticCurveTo(x - 3 + i * 5, y - 8 * scale, x + i * 4 - 1, y - 14 * scale);
      c.stroke();
    }
  }
  for (let i = 0; i < 70; i++) grass((i * 83) % 512, 285 + ((i * 47) % 210), 0.65 + (i % 4) / 5);

  function shadow(x, y, rx, ry) {
    c.save();
    c.fillStyle = "rgba(31,53,33,.24)";
    c.filter = "blur(3px)";
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  function bear(x, y, s, fur, scarf) {
    shadow(x, y + 47 * s, 25 * s, 7 * s);
    c.save();
    c.translate(x, y);
    c.scale(s, s);

    const body = c.createRadialGradient(-8, -8, 2, 5, 20, 35);
    body.addColorStop(0, "#b8794e");
    body.addColorStop(0.7, fur);
    body.addColorStop(1, "#704329");

    c.fillStyle = body;
    c.beginPath();
    c.ellipse(0, 24, 22, 27, 0, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = fur;
    c.beginPath();
    c.ellipse(-17, 27, 8, 18, -0.35, 0, Math.PI * 2);
    c.ellipse(17, 27, 8, 18, 0.35, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = "#e6b07e";
    c.beginPath();
    c.ellipse(0, 29, 13, 16, 0, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = fur;
    c.beginPath();
    c.arc(-11, -7, 10, 0, Math.PI * 2);
    c.arc(11, -7, 10, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = "#c9895d";
    c.beginPath();
    c.arc(-11, -7, 5, 0, Math.PI * 2);
    c.arc(11, -7, 5, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = body;
    c.beginPath();
    c.arc(0, 3, 21, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = "#171515";
    c.beginPath();
    c.arc(-7, 0, 2.3, 0, Math.PI * 2);
    c.arc(7, 0, 2.3, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = "#493027";
    c.beginPath();
    c.ellipse(0, 8, 5.5, 4, 0, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = "#493027";
    c.lineWidth = 1.3;
    c.beginPath();
    c.arc(0, 9, 7, 0.15, Math.PI - 0.15);
    c.stroke();

    if (scarf) {
      c.fillStyle = scarf;
      c.fillRect(-20, 17, 40, 7);
      c.beginPath();
      c.moveTo(12, 22);
      c.lineTo(25, 39);
      c.lineTo(13, 35);
      c.closePath();
      c.fill();
      c.strokeStyle = "rgba(255,255,255,.25)";
      c.lineWidth = 1;
      c.strokeRect(-17, 18, 34, 4);
    }

    c.fillStyle = "#75472f";
    c.beginPath();
    c.ellipse(-10, 50, 10, 5, 0, 0, Math.PI * 2);
    c.ellipse(10, 50, 10, 5, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  const bears = [
    [45, 285, 0.92, "#875231", "#d74f66"],
    [98, 278, 0.88, "#9b613c", "#e5a52f"],
    [153, 287, 0.98, "#754329", "#4b9d9a"],
    [207, 277, 0.86, "#aa7047", "#c94f58"],
    [70, 355, 0.93, "#704025", "#5a83c2"],
    [132, 361, 1.00, "#98603d", "#d27b39"],
    [198, 350, 0.91, "#82502f", "#8c62b4"]
  ];
  bears.forEach(b => bear(...b));

  function car(x, y, s, color, accent) {
    shadow(x + 3, y + 31 * s, 34 * s, 7 * s);
    c.save();
    c.translate(x, y);
    c.scale(s, s);

    const body = c.createLinearGradient(0, -18, 0, 25);
    body.addColorStop(0, "#ffb1c7");
    body.addColorStop(0.45, color);
    body.addColorStop(1, "#9e315d");

    c.fillStyle = body;
    c.beginPath();
    c.moveTo(-38, 11);
    c.quadraticCurveTo(-35, -4, -21, -7);
    c.lineTo(-11, -23);
    c.quadraticCurveTo(-7, -29, 8, -28);
    c.lineTo(25, -8);
    c.quadraticCurveTo(36, -6, 40, 6);
    c.lineTo(39, 19);
    c.lineTo(-38, 19);
    c.closePath();
    c.fill();

    c.fillStyle = "#702444";
    c.beginPath();
    c.moveTo(-10, -22);
    c.lineTo(5, -23);
    c.lineTo(18, -8);
    c.lineTo(-18, -8);
    c.closePath();
    c.fill();

    const glass = c.createLinearGradient(0, -22, 0, -9);
    glass.addColorStop(0, "#bde5ed");
    glass.addColorStop(1, "#467286");
    c.fillStyle = glass;
    c.beginPath();
    c.moveTo(-8, -21);
    c.lineTo(3, -21);
    c.lineTo(12, -10);
    c.lineTo(-12, -10);
    c.closePath();
    c.fill();

    c.fillStyle = "#d5f2f0";
    c.beginPath();
    c.moveTo(5, -21);
    c.lineTo(8, -20);
    c.lineTo(18, -10);
    c.lineTo(13, -10);
    c.closePath();
    c.fill();

    c.fillStyle = "#fef1a6";
    c.beginPath();
    c.ellipse(-32, 5, 4, 3, 0, 0, Math.PI * 2);
    c.ellipse(33, 5, 4, 3, 0, 0, Math.PI * 2);
    c.fill();

    function wheel(wx) {
      c.fillStyle = "#25252a";
      c.beginPath();
      c.arc(wx, 19, 9, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#bcc4c5";
      c.beginPath();
      c.arc(wx, 19, 4.5, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#686d70";
      c.beginPath();
      c.arc(wx, 19, 2, 0, Math.PI * 2);
      c.fill();
    }
    wheel(-23);
    wheel(23);

    c.strokeStyle = accent;
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-30, 12);
    c.lineTo(30, 12);
    c.stroke();

    c.fillStyle = "rgba(255,255,255,.5)";
    c.beginPath();
    c.ellipse(-18, -1, 10, 2, -0.2, 0, Math.PI * 2);
    c.fill();

    c.restore();
  }

  car(314, 292, 0.88, "#ed7398", "#ffd0db");
  car(413, 290, 0.88, "#e85c87", "#ffc4d3");
  car(314, 385, 0.88, "#f18aad", "#ffe0e7");
  car(413, 383, 0.88, "#d94f7c", "#f9b4c7");

  c.fillStyle = "rgba(255,255,255,.65)";
  c.font = "bold 13px sans-serif";
  c.textAlign = "center";
  c.fillText("seven bears", 130, 475);
  c.fillText("four pink cars", 365, 475);
}