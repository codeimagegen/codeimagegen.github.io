async function render(stage) {
  const canvas = document.createElement("canvas");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = canvas.height = 512 * dpr;
  canvas.style.width = canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  const W = 512, H = 512;
  const rand = (() => {
    let s = 938471;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  })();

  function path(points, close = true) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    if (close) ctx.closePath();
  }

  function bezier(d) {
    const p = new Path2D();
    for (const q of d) {
      if (q.length === 2) p.moveTo(q[0], q[1]);
      else if (q.length === 4) p.quadraticCurveTo(q[0], q[1], q[2], q[3]);
      else if (q.length === 6) p.bezierCurveTo(...q);
    }
    return p;
  }

  // Sky
  let sky = ctx.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, "#6388a0");
  sky.addColorStop(.31, "#a6b9c1");
  sky.addColorStop(.58, "#d4c5b2");
  sky.addColorStop(1, "#807166");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Distant haze
  for (let i = 0; i < 30; i++) {
    let y = 150 + rand() * 115, h = 15 + rand() * 38, w = 70 + rand() * 140;
    let g = ctx.createLinearGradient(0, y - h, 0, y + 20);
    g.addColorStop(0, "rgba(239,227,208,.08)");
    g.addColorStop(1, "rgba(73,85,88,.14)");
    ctx.fillStyle = g;
    ctx.fillRect(0, y - h, w, h);
  }

  // Distant trees
  for (let i = 0; i < 68; i++) {
    let x = i * 9 + rand() * 8, y = 285 + rand() * 28;
    let r = 10 + rand() * 22;
    ctx.fillStyle = `rgba(${45 + rand()*30|0},${58 + rand()*25|0},${52 + rand()*20|0},${.32 + rand()*.24})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Monument shadow
  ctx.save();
  ctx.filter = "blur(12px)";
  ctx.fillStyle = "rgba(28,23,18,.48)";
  ctx.beginPath();
  ctx.ellipse(263, 447, 180, 28, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Pedestal silhouette
  path([[72,458],[82,365],[117,340],[395,340],[432,366],[443,458]]);
  ctx.fillStyle = "#51473b";
  ctx.fill();

  let pedestal = ctx.createLinearGradient(65, 0, 448, 0);
  pedestal.addColorStop(0, "#242823");
  pedestal.addColorStop(.08, "#695b48");
  pedestal.addColorStop(.25, "#947d62");
  pedestal.addColorStop(.48, "#5c5041");
  pedestal.addColorStop(.72, "#a88968");
  pedestal.addColorStop(1, "#2c2b26");
  ctx.fillStyle = pedestal;
  ctx.fill();

  ctx.fillStyle = "#1c1c19";
  ctx.fillRect(58, 456, 399, 10);
  ctx.fillStyle = "#7b6248";
  ctx.fillRect(62, 444, 391, 7);

  ctx.strokeStyle = "rgba(230,187,117,.25)";
  ctx.lineWidth = 2;
  for (let y = 370; y < 449; y += 14) {
    ctx.beginPath();
    ctx.moveTo(79 + (y-350)*.34, y);
    ctx.lineTo(431 - (y-350)*.35, y);
    ctx.stroke();
  }

  // pedestal lettering
  ctx.save();
  ctx.fillStyle = "#211e19";
  ctx.font = "bold 10px Georgia";
  ctx.textAlign = "center";
  ctx.fillText("DEDICATED TO THE MEMORY", 258, 422);
  ctx.font = "bold 11px Georgia";
  ctx.fillText("OF THOSE WHO FIGHT", 258, 434);
  ctx.restore();

  // Statue pedestal plinth
  path([[92,382],[420,382],[431,398],[91,398]]);
  ctx.fillStyle = "#9e8667";
  ctx.fill();
  ctx.strokeStyle = "#322b25";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = "#d5bb8d";
  ctx.fillRect(100, 386, 310, 4);

  // Cape back
  const capeBack = bezier([
    [225,232], [211,250], [203,279], [206,324],
    [189,367], [164,406], [171,415], [221,402],
    [257,394], [280,369], [278,320],
    [294,267], [286,240], [255,220]
  ]);
  ctx.fillStyle = "#4c2415";
  ctx.fill(capeBack);
  ctx.strokeStyle = "#3a1b12";
  ctx.lineWidth = 3;
  ctx.stroke(capeBack);

  // Cape copper shading
  let cape = ctx.createLinearGradient(172, 270, 292, 385);
  cape.addColorStop(0, "#bd6330");
  cape.addColorStop(.25, "#7a2b19");
  cape.addColorStop(.52, "#b45829");
  cape.addColorStop(.74, "#682315");
  cape.addColorStop(1, "#3d1b14");
  ctx.fillStyle = cape;
  ctx.fill(capeBack);
  ctx.strokeStyle = "#d07b39";
  ctx.lineWidth = 1.2;
  ctx.stroke(capeBack);

  ctx.strokeStyle = "rgba(239,145,68,.42)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(221, 250); ctx.quadraticCurveTo(194, 306, 188, 370); ctx.quadraticCurveTo(182, 397, 177, 410);
  ctx.moveTo(248, 247); ctx.quadraticCurveTo(230, 307, 245, 369); ctx.quadraticCurveTo(251, 389, 255, 402);
  ctx.stroke();

  // Back arm extended
  const rearArm = bezier([
    [220,273], [193,282], [175,304], [161,332],
    [154,350], [162,354], [175,346], [188,327],
    [204,308], [228,305], [239,293]
  ]);
  let armGrad = ctx.createLinearGradient(150, 280, 234, 346);
  armGrad.addColorStop(0, "#4b1b12");
  armGrad.addColorStop(.45, "#a74923");
  armGrad.addColorStop(.73, "#d37a36");
  armGrad.addColorStop(1, "#5c2115");
  ctx.fillStyle = armGrad;
  ctx.fill(rearArm);
  ctx.strokeStyle = "#4a1d14";
  ctx.lineWidth = 3;
  ctx.stroke(rearArm);

  // Forearm / hand reaching
  const forwardArm = bezier([
    [219,264], [244,267], [262,283], [281,303],
    [305,328], [338,345], [359,347], [368,355],
    [359,363], [340,359], [318,350], [296,334],
    [275,315], [249,297], [225,284]
  ]);
  ctx.fillStyle = armGrad;
  ctx.fill(forwardArm);
  ctx.strokeStyle = "#4a1d14";
  ctx.lineWidth = 3;
  ctx.stroke(forwardArm);

  // Hand and raised index finger
  let hand = bezier([
    [357,347], [374,351], [380,356], [374,362],
    [360,361], [351,356]
  ]);
  ctx.fillStyle = "#bb602b";
  ctx.fill(hand);
  ctx.strokeStyle = "#4a1d14";
  ctx.lineWidth = 2.4;
  ctx.stroke(hand);
  const index = bezier([
    [372,354], [379,341], [383,315], [385,301],
    [390,296], [394,301], [392,315], [392,339],
    [391,354]
  ]);
  ctx.fillStyle = "#d47b38";
  ctx.fill(index);
  ctx.strokeStyle = "#502016";
  ctx.lineWidth = 2.5;
  ctx.stroke(index);

  // Other arm downward
  const lowerArm = bezier([
    [282,267], [304,278], [322,305], [335,339],
    [341,371], [331,377], [318,365], [305,334],
    [286,307], [268,291]
  ]);
  ctx.fillStyle = "#773019";
  ctx.fill(lowerArm);
  ctx.strokeStyle = "#431b13";
  ctx.lineWidth = 3;
  ctx.stroke(lowerArm);

  // Neck
  path([[241,232],[276,231],[281,259],[258,274],[240,257]]);
  let neck = ctx.createLinearGradient(239,0,282,0);
  neck.addColorStop(0, "#5b2416");
  neck.addColorStop(.45, "#d07736");
  neck.addColorStop(1, "#6e2918");
  ctx.fillStyle = neck;
  ctx.fill();
  ctx.strokeStyle = "#451b13";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Head profile / three-quarter
  const head = bezier([
    [232,173], [244,150], [266,137], [294,143],
    [311,157], [314,177], [307,193], [296,204],
    [280,211], [258,211], [241,202], [229,193],
    [222,186], [223,181]
  ]);
  let faceGrad = ctx.createLinearGradient(230, 145, 313, 207);
  faceGrad.addColorStop(0, "#7d2e18");
  faceGrad.addColorStop(.26, "#d67838");
  faceGrad.addColorStop(.52, "#bb5d29");
  faceGrad.addColorStop(.72, "#742718");
  faceGrad.addColorStop(1, "#3b1b15");
  ctx.fillStyle = faceGrad;
  ctx.fill(head);
  ctx.strokeStyle = "#3d1813";
  ctx.lineWidth = 3;
  ctx.stroke(head);

  // Hair
  ctx.fillStyle = "#391a14";
  ctx.beginPath();
  ctx.moveTo(232, 178);
  ctx.quadraticCurveTo(230, 147, 255, 135);
  ctx.quadraticCurveTo(281, 127, 300, 145);
  ctx.lineTo(299, 160);
  ctx.quadraticCurveTo(278, 151, 256, 158);
  ctx.quadraticCurveTo(245, 170, 245, 185);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#2b1511";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Hair glints
  ctx.strokeStyle = "rgba(225,124,55,.72)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 11; i++) {
    const y = 143 + i * 3.3;
    ctx.beginPath();
    ctx.moveTo(244 + i * 1.2, y);
    ctx.quadraticCurveTo(258, y - 7, 278, y + 3);
    ctx.stroke();
  }

  // Facial detail, eye, nose, cheek
  ctx.fillStyle = "#301712";
  ctx.beginPath(); ctx.ellipse(282, 169, 4.5, 2.2, -.15, 0, Math.PI*2); ctx.fill();
  ctx.strokeStyle = "#4c2117";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(287, 173); ctx.lineTo(298, 182); ctx.lineTo(294, 187);
  ctx.moveTo(257, 178); ctx.quadraticCurveTo(267, 190, 279, 193);
  ctx.moveTo(271, 193); ctx.quadraticCurveTo(280, 199, 290, 197);
  ctx.stroke();

  ctx.fillStyle = "rgba(255,166,84,.42)";
  ctx.beginPath();
  ctx.ellipse(270, 182, 8, 4, -.3, 0, Math.PI*2);
  ctx.fill();

  // Cape shoulder rim
  ctx.strokeStyle = "#d17836";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(230, 234);
  ctx.quadraticCurveTo(226, 268, 215, 290);
  ctx.quadraticCurveTo(232, 282, 255, 282);
  ctx.stroke();

  // Metal patina speckles clipped approximately to torso
  ctx.save();
  path([[230,225],[250,238],[257,283],[249,334],[266,397],[227,392],[215,343],[221,282],[211,262]]);
  ctx.clip();
  for (let i = 0; i < 240; i++) {
    const x = 208 + rand() * 70, y = 225 + rand() * 179;
    const r = rand() * 1.8 + .25;
    const a = .05 + rand() * .19;
    ctx.fillStyle = rand() > .45 ? `rgba(246,158,70,${a})` : `rgba(52,22,14,${a})`;
    ctx.fillRect(x, y, r, r * (1 + rand()));
  }
  ctx.restore();

  // Bright edge highlights
  ctx.strokeStyle = "rgba(247,156,68,.62)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(241,153); ctx.quadraticCurveTo(225,184,230,202);
  ctx.moveTo(215,247); ctx.quadraticCurveTo(203,293,201,315);
  ctx.moveTo(385,303); ctx.quadraticCurveTo(398,334,365,349);
  ctx.stroke();

  // Base rim foreground
  ctx.fillStyle = "rgba(31,24,20,.7)";
  ctx.fillRect(81, 455, 345, 6);
  ctx.fillStyle = "rgba(214,168,100,.45)";
  ctx.fillRect(85, 451, 337, 3);

  // Film grain
  for (let i = 0; i < 8500; i++) {
    const x = rand() * W, y = rand() * H;
    ctx.fillStyle = rand() > .5 ? "rgba(255,245,220,.025)" : "rgba(17,17,16,.025)";
    ctx.fillRect(x, y, 1, 1);
  }
}