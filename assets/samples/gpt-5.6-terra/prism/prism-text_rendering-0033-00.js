async function render(stage) {
  stage.innerHTML = "";
  stage.style.margin = "0";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.background = "#f8f8f7";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  const W = 512, H = 512;
  const rr = (x, y, w, h, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };
  const ellipse = (x, y, rx, ry) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  };
  const fillText = (text, x, y, size, color, weight = "400", align = "left") => {
    ctx.fillStyle = color;
    ctx.font = `${weight} ${size}px Arial, Helvetica, sans-serif`;
    ctx.textAlign = align;
    ctx.textBaseline = "alphabetic";
    ctx.fillText(text, x, y);
  };

  ctx.fillStyle = "#f9f9f8";
  ctx.fillRect(0, 0, W, H);

  const floor = ctx.createLinearGradient(0, 410, 0, 512);
  floor.addColorStop(0, "#fbfbfa");
  floor.addColorStop(1, "#f0f0ee");
  ctx.fillStyle = floor;
  ctx.fillRect(0, 388, W, 124);

  ctx.save();
  ctx.filter = "blur(12px)";
  ellipse(264, 467, 189, 17);
  ctx.fillStyle = "rgba(0,0,0,.18)";
  ctx.fill();
  ellipse(154, 471, 93, 14);
  ctx.fillStyle = "rgba(0,0,0,.28)";
  ctx.fill();
  ctx.restore();

  // Packaging box side edge
  const sideGrad = ctx.createLinearGradient(445, 0, 468, 0);
  sideGrad.addColorStop(0, "#161616");
  sideGrad.addColorStop(1, "#050505");
  ctx.fillStyle = sideGrad;
  ctx.beginPath();
  ctx.moveTo(440, 42);
  ctx.lineTo(460, 50);
  ctx.lineTo(460, 457);
  ctx.lineTo(441, 468);
  ctx.closePath();
  ctx.fill();

  // Box front
  const boxGrad = ctx.createLinearGradient(265, 42, 450, 470);
  boxGrad.addColorStop(0, "#242424");
  boxGrad.addColorStop(.34, "#0e0e0e");
  boxGrad.addColorStop(.74, "#171717");
  boxGrad.addColorStop(1, "#080808");
  ctx.fillStyle = boxGrad;
  rr(263, 42, 181, 425, 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(255,255,255,.16)";
  ctx.lineWidth = .8;
  ctx.strokeRect(264, 43, 179, 423);
  ctx.fillStyle = "rgba(255,255,255,.05)";
  ctx.fillRect(267, 46, 2, 417);

  // subtle box sheen
  const sheen = ctx.createLinearGradient(278, 46, 362, 440);
  sheen.addColorStop(0, "rgba(255,255,255,.065)");
  sheen.addColorStop(.33, "rgba(255,255,255,0)");
  sheen.addColorStop(1, "rgba(255,255,255,.015)");
  ctx.fillStyle = sheen;
  rr(266, 45, 176, 419, 1);
  ctx.fill();

  // Bear outline printed on package
  ctx.save();
  ctx.strokeStyle = "rgba(255,255,255,.74)";
  ctx.lineWidth = 1.25;

  ellipse(303, 105, 17, 17); ctx.stroke();
  ellipse(404, 105, 17, 17); ctx.stroke();

  rr(300, 108, 107, 103, 43);
  ctx.stroke();

  ellipse(353.5, 163, 26, 19);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(319, 205);
  ctx.lineTo(388, 205);
  ctx.lineTo(403, 253);
  ctx.lineTo(396, 329);
  ctx.lineTo(310, 329);
  ctx.lineTo(304, 253);
  ctx.closePath();
  ctx.stroke();

  rr(290, 221, 25, 91, 12);
  ctx.stroke();
  rr(393, 221, 25, 91, 12);
  ctx.stroke();

  rr(313, 320, 33, 105, 13);
  ctx.stroke();
  rr(362, 320, 33, 105, 13);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(353, 109);
  ctx.lineTo(353, 204);
  ctx.moveTo(305, 253);
  ctx.lineTo(400, 253);
  ctx.moveTo(354, 329);
  ctx.lineTo(354, 421);
  ctx.stroke();

  ellipse(344, 155, 3, 4); ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fill();
  ellipse(364, 155, 3, 4); ctx.fill();
  ctx.restore();

  fillText("MEDICOM TOY", 278, 67, 6, "rgba(255,255,255,.8)", "700");
  fillText("BE@RBRICK™", 353, 279, 15, "#f2f2f1", "700", "center");
  fillText("15th Anniversary", 353, 293, 7.2, "rgba(255,255,255,.9)", "400", "center");
  ctx.fillStyle = "rgba(255,255,255,.5)";
  ctx.fillRect(280, 307, 145, .7);
  fillText("Puckele Odes Buicking • Mealibs", 353, 443, 6.1, "rgba(255,255,255,.84)", "400", "center");
  fillText("Cimenes de Baimares • Choff Morissy", 353, 453, 5.55, "rgba(255,255,255,.69)", "400", "center");
  fillText("© MEDICOM TOY CORPORATION", 275, 460, 4.5, "rgba(255,255,255,.42)", "400");

  // Figurine shadow behind
  ctx.save();
  ctx.filter = "blur(3px)";
  ellipse(154, 451, 86, 9);
  ctx.fillStyle = "rgba(0,0,0,.34)";
  ctx.fill();
  ctx.restore();

  // rear arm shadows
  const black = "#060606";
  const armGrad = ctx.createLinearGradient(83, 219, 127, 323);
  armGrad.addColorStop(0, "#222");
  armGrad.addColorStop(.42, "#070707");
  armGrad.addColorStop(1, "#000");
  rr(72, 218, 46, 106, 21);
  ctx.fillStyle = armGrad;
  ctx.fill();

  const armRight = ctx.createLinearGradient(195, 220, 242, 321);
  armRight.addColorStop(0, "#1b1b1b");
  armRight.addColorStop(.5, "#050505");
  armRight.addColorStop(1, "#101010");
  rr(195, 218, 45, 106, 21);
  ctx.fillStyle = armRight;
  ctx.fill();

  // torso
  const body = ctx.createLinearGradient(103, 211, 216, 396);
  body.addColorStop(0, "#222");
  body.addColorStop(.2, "#111");
  body.addColorStop(.55, "#030303");
  body.addColorStop(.78, "#101010");
  body.addColorStop(1, "#020202");
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.moveTo(111, 203);
  ctx.lineTo(199, 203);
  ctx.quadraticCurveTo(209, 205, 212, 223);
  ctx.lineTo(211, 337);
  ctx.quadraticCurveTo(209, 350, 197, 354);
  ctx.lineTo(116, 354);
  ctx.quadraticCurveTo(102, 349, 101, 337);
  ctx.lineTo(101, 224);
  ctx.quadraticCurveTo(103, 208, 111, 203);
  ctx.closePath();
  ctx.fill();

  // torso highlight
  const bodyGlow = ctx.createRadialGradient(125, 230, 4, 130, 254, 103);
  bodyGlow.addColorStop(0, "rgba(255,255,255,.16)");
  bodyGlow.addColorStop(.18, "rgba(255,255,255,.045)");
  bodyGlow.addColorStop(.55, "rgba(255,255,255,0)");
  ctx.fillStyle = bodyGlow;
  ctx.fill();

  // legs
  const legL = ctx.createLinearGradient(112, 345, 151, 460);
  legL.addColorStop(0, "#151515");
  legL.addColorStop(.48, "#020202");
  legL.addColorStop(1, "#141414");
  ctx.fillStyle = legL;
  rr(107, 337, 46, 122, 17);
  ctx.fill();

  const legR = ctx.createLinearGradient(161, 345, 205, 460);
  legR.addColorStop(0, "#111");
  legR.addColorStop(.48, "#010101");
  legR.addColorStop(1, "#121212");
  ctx.fillStyle = legR;
  rr(158, 337, 47, 122, 17);
  ctx.fill();

  // feet
  const footGrad = ctx.createLinearGradient(109, 442, 201, 468);
  footGrad.addColorStop(0, "#151515");
  footGrad.addColorStop(.5, "#010101");
  footGrad.addColorStop(1, "#111");
  ctx.fillStyle = footGrad;
  rr(101, 435, 58, 29, 13);
  ctx.fill();
  rr(153, 435, 60, 29, 13);
  ctx.fill();

  // neck
  ctx.fillStyle = "#080808";
  rr(121, 190, 69, 32, 13);
  ctx.fill();

  // ears
  const earGrad = ctx.createRadialGradient(105, 91, 4, 109, 99, 38);
  earGrad.addColorStop(0, "#343434");
  earGrad.addColorStop(.26, "#151515");
  earGrad.addColorStop(1, "#020202");
  ctx.fillStyle = earGrad;
  ellipse(105, 98, 31, 32); ctx.fill();

  const earR = ctx.createRadialGradient(202, 91, 3, 203, 99, 37);
  earR.addColorStop(0, "#272727");
  earR.addColorStop(.3, "#111");
  earR.addColorStop(1, "#010101");
  ctx.fillStyle = earR;
  ellipse(202, 98, 31, 32); ctx.fill();

  // head
  const headGrad = ctx.createRadialGradient(126, 118, 7, 159, 145, 93);
  headGrad.addColorStop(0, "#303030");
  headGrad.addColorStop(.16, "#1c1c1c");
  headGrad.addColorStop(.43, "#0b0b0b");
  headGrad.addColorStop(.8, "#020202");
  headGrad.addColorStop(1, "#111");
  ctx.fillStyle = headGrad;
  rr(89, 94, 129, 119, 48);
  ctx.fill();

  // glossy head reflections
  const reflection = ctx.createRadialGradient(124, 110, 2, 128, 114, 47);
  reflection.addColorStop(0, "rgba(255,255,255,.34)");
  reflection.addColorStop(.12, "rgba(255,255,255,.12)");
  reflection.addColorStop(.48, "rgba(255,255,255,.018)");
  reflection.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = reflection;
  rr(91, 96, 126, 112, 46);
  ctx.fill();

  // eye indent/highlights
  ellipse(126, 146, 5.1, 6.2);
  ctx.fillStyle = "#010101"; ctx.fill();
  ellipse(126, 144.3, 1.25, 1.5);
  ctx.fillStyle = "rgba(255,255,255,.48)"; ctx.fill();
  ellipse(181, 146, 5.1, 6.2);
  ctx.fillStyle = "#010101"; ctx.fill();
  ellipse(180, 144.3, 1.25, 1.5);
  ctx.fillStyle = "rgba(255,255,255,.42)"; ctx.fill();

  // muzzle
  const muzzle = ctx.createRadialGradient(152, 169, 2, 154, 170, 30);
  muzzle.addColorStop(0, "#272727");
  muzzle.addColorStop(.34, "#111");
  muzzle.addColorStop(1, "#020202");
  ctx.fillStyle = muzzle;
  ellipse(153.5, 171, 28, 21);
  ctx.fill();

  ellipse(153.5, 165, 8.5, 6);
  ctx.fillStyle = "#000"; ctx.fill();
  ellipse(151, 163, 2, 1.2);
  ctx.fillStyle = "rgba(255,255,255,.4)"; ctx.fill();

  ctx.strokeStyle = "rgba(255,255,255,.12)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(153.5, 171);
  ctx.lineTo(153.5, 181);
  ctx.quadraticCurveTo(153.5, 185, 147, 185);
  ctx.moveTo(153.5, 181);
  ctx.quadraticCurveTo(153.5, 185, 160, 185);
  ctx.stroke();

  // chest print
  ctx.save();
  ctx.fillStyle = "rgba(225,225,225,.92)";
  ctx.font = "700 10px Arial, Helvetica, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("BE@RBRICK™", 156, 267);
  ctx.font = "400 5.9px Arial, Helvetica, sans-serif";
  ctx.fillStyle = "rgba(225,225,225,.88)";
  ctx.fillText("15th Anniversary", 156, 278);
  ctx.font = "400 4.3px Arial, Helvetica, sans-serif";
  ctx.fillStyle = "rgba(220,220,220,.72)";
  ctx.fillText("Puckele Odes Buicking • Mealibs", 156, 289);
  ctx.fillText("Cimenes de Baimares • Choff Morissy", 156, 296);
  ctx.restore();

  // toy edge definition
  ctx.strokeStyle = "rgba(255,255,255,.10)";
  ctx.lineWidth = .75;
  ctx.beginPath();
  ctx.moveTo(96, 121);
  ctx.quadraticCurveTo(92, 158, 100, 183);
  ctx.stroke();

  ctx.fillStyle = "rgba(255,255,255,.12)";
  ellipse(118, 231, 4, 14);
  ctx.fill();
  ellipse(122, 384, 3, 21);
  ctx.fill();

  // fine floor contact
  ctx.fillStyle = "rgba(0,0,0,.16)";
  ctx.fillRect(116, 461, 85, 1);
}