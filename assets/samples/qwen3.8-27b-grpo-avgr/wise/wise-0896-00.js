async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#e9edf0";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;

  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#f4f6f7");
  bg.addColorStop(0.63, "#e7ebee");
  bg.addColorStop(1, "#cbd1d5");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const ambient = ctx.createRadialGradient(250, 250, 40, 250, 250, 300);
  ambient.addColorStop(0, "rgba(255,255,255,.78)");
  ambient.addColorStop(1, "rgba(180,190,195,.18)");
  ctx.fillStyle = ambient;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.filter = "blur(12px)";
  ctx.fillStyle = "rgba(45,57,63,.28)";
  ctx.beginPath();
  ctx.ellipse(257, 426, 151, 23, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Beaker body path
  const body = new Path2D();
  body.moveTo(125, 131);
  body.lineTo(125, 145);
  body.bezierCurveTo(125, 157, 133, 164, 143, 170);
  body.lineTo(172, 403);
  body.bezierCurveTo(175, 427, 195, 438, 254, 439);
  body.bezierCurveTo(314, 439, 338, 427, 341, 403);
  body.lineTo(369, 170);
  body.bezierCurveTo(379, 164, 387, 157, 387, 145);
  body.lineTo(387, 131);
  body.closePath();

  // Refracted liquid inside beaker
  ctx.save();
  ctx.clip(body);

  const liquidTop = 221;
  const liquid = ctx.createLinearGradient(0, liquidTop, 0, 438);
  liquid.addColorStop(0, "rgba(218,228,229,.34)");
  liquid.addColorStop(0.18, "rgba(220,229,229,.24)");
  liquid.addColorStop(0.62, "rgba(185,205,207,.17)");
  liquid.addColorStop(1, "rgba(157,180,183,.22)");
  ctx.fillStyle = liquid;
  ctx.fillRect(112, liquidTop, 285, 230);

  // Dense lower saturation haze
  const saturation = ctx.createLinearGradient(0, 285, 0, 430);
  saturation.addColorStop(0, "rgba(226,236,234,0)");
  saturation.addColorStop(1, "rgba(120,153,157,.20)");
  ctx.fillStyle = saturation;
  ctx.fillRect(112, 280, 290, 160);

  // Suspended dissolved salt grains / microscopic cloudiness
  let seed = 918273;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (let i = 0; i < 470; i++) {
    const x = 125 + rand() * 262;
    const y = liquidTop + 10 + rand() * (430 - liquidTop);
    const edge = Math.abs(x - 255) / 130;
    const r = 0.18 + rand() * 0.72;
    const a = 0.055 + rand() * 0.13;
    ctx.fillStyle = `rgba(${170 + Math.floor(rand()*35)},${215 + Math.floor(rand()*28)},${218 + Math.floor(rand()*25)},${a * (1-edge*.45)})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Crystals settling in supersaturated solution
  for (let i = 0; i < 38; i++) {
    const x = 164 + rand() * 181;
    const y = 350 + rand() * 67;
    const size = 1.2 + rand() * 4.2;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((rand() - .5) * .9);
    ctx.globalAlpha = .22 + rand() * .3;
    ctx.fillStyle = "#f7ffff";
    ctx.shadowColor = "rgba(105,142,147,.4)";
    ctx.shadowBlur = 2;
    ctx.beginPath();
    ctx.moveTo(-size, -size * .55);
    ctx.lineTo(size * .2, -size);
    ctx.lineTo(size, -size * .35);
    ctx.lineTo(size * .65, size * .7);
    ctx.lineTo(-size * .55, size);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Surface meniscus and surface reflection
  ctx.strokeStyle = "rgba(255,255,255,.72)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(256, liquidTop, 118, 8, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "rgba(143,176,180,.32)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(256, liquidTop + 2, 117, 7, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Broad vertical glass reflections inside body
  const glassGlow = ctx.createLinearGradient(132, 0, 210, 0);
  glassGlow.addColorStop(0, "rgba(255,255,255,.42)");
  glassGlow.addColorStop(.34, "rgba(255,255,255,.08)");
  glassGlow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glassGlow;
  ctx.fillRect(137, 174, 74, 228);

  const sideReflection = ctx.createLinearGradient(319, 0, 373, 0);
  sideReflection.addColorStop(0, "rgba(255,255,255,0)");
  sideReflection.addColorStop(.7, "rgba(255,255,255,.23)");
  sideReflection.addColorStop(1, "rgba(255,255,255,.03)");
  ctx.fillStyle = sideReflection;
  ctx.fillRect(319, 172, 55, 222);
  ctx.restore();

  // Beaker walls
  ctx.save();
  ctx.strokeStyle = "rgba(83,104,109,.52)";
  ctx.lineWidth = 2.2;
  ctx.stroke(body);

  ctx.strokeStyle = "rgba(255,255,255,.78)";
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.moveTo(126, 145);
  ctx.lineTo(126, 151);
  ctx.bezierCurveTo(126, 160, 135, 166, 144, 171);
  ctx.lineTo(173, 403);
  ctx.bezierCurveTo(176, 423, 195, 433, 254, 435);
  ctx.stroke();

  ctx.strokeStyle = "rgba(126,148,151,.35)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(386, 145);
  ctx.lineTo(386, 151);
  ctx.bezierCurveTo(386, 160, 377, 166, 368, 171);
  ctx.lineTo(339, 403);
  ctx.bezierCurveTo(336, 423, 315, 434, 255, 436);
  ctx.stroke();
  ctx.restore();

  // Lip of the beaker
  ctx.save();
  ctx.shadowColor = "rgba(54,75,80,.25)";
  ctx.shadowBlur = 5;
  ctx.fillStyle = "rgba(224,239,239,.38)";
  ctx.beginPath();
  ctx.ellipse(256, 131, 132, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = "rgba(77,99,104,.62)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(256, 131, 132, 16, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "rgba(255,255,255,.88)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(256, 128.5, 127, 12.5, 0, Math.PI * 1.02, Math.PI * 1.96);
  ctx.stroke();

  ctx.strokeStyle = "rgba(104,130,134,.33)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(256, 134, 126, 12, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Volume marks
  ctx.save();
  ctx.strokeStyle = "rgba(75,98,102,.46)";
  ctx.lineWidth = 1.15;
  ctx.font = "italic 12px Arial";
  ctx.fillStyle = "rgba(72,94,98,.58)";
  for (let i = 0; i < 5; i++) {
    const y = 190 + i * 42;
    const left = i % 2 === 0 ? 153 : 164;
    ctx.beginPath();
    ctx.moveTo(left, y);
    ctx.lineTo(left + 24, y);
    ctx.stroke();
    ctx.fillText(i === 0 ? "500" : i === 1 ? "400" : i === 2 ? "300" : i === 3 ? "200" : "100", left - 31, y + 4);
  }
  ctx.restore();

  // Small sharp specular highlights
  ctx.strokeStyle = "rgba(255,255,255,.64)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(151, 190);
  ctx.lineTo(177, 387);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(364, 187);
  ctx.lineTo(340, 389);
  ctx.stroke();

  await new Promise(resolve => requestAnimationFrame(resolve));
}