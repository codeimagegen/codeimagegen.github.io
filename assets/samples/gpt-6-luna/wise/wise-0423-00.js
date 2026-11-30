async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  canvas.style.cssText = "display:block;width:100%;height:100%;";
  stage.replaceChildren(canvas);

  const ctx = canvas.getContext("2d");
  const W = 512, H = 512;
  let seed = 7391;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Soft summer sky
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#8bc9e4");
  sky.addColorStop(0.52, "#d5e9d1");
  sky.addColorStop(1, "#f8dfa9");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Sunlit haze
  let glow = ctx.createRadialGradient(365, 92, 4, 365, 92, 155);
  glow.addColorStop(0, "rgba(255,247,205,.88)");
  glow.addColorStop(0.35, "rgba(255,239,182,.36)");
  glow.addColorStop(1, "rgba(255,239,182,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(200, 0, 312, 250);

  // Wispy clouds
  function cloud(x, y, s, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "#fffdf1";
    ctx.shadowColor = "rgba(255,255,255,.7)";
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.ellipse(x, y, 31*s, 9*s, 0, 0, Math.PI*2);
    ctx.ellipse(x-18*s, y+1*s, 17*s, 8*s, -.15, 0, Math.PI*2);
    ctx.ellipse(x+12*s, y-6*s, 20*s, 12*s, 0, 0, Math.PI*2);
    ctx.ellipse(x+32*s, y+2*s, 17*s, 7*s, .1, 0, Math.PI*2);
    ctx.fill();
    ctx.restore();
  }
  cloud(82, 73, 1.05, .56);
  cloud(238, 48, .72, .36);
  cloud(462, 126, .88, .34);

  // Distant rolling hills
  ctx.fillStyle = "#9abf91";
  ctx.beginPath();
  ctx.moveTo(0, 229);
  ctx.bezierCurveTo(74, 176, 127, 206, 188, 226);
  ctx.bezierCurveTo(267, 193, 335, 176, 408, 214);
  ctx.bezierCurveTo(459, 184, 490, 196, 512, 208);
  ctx.lineTo(512, 335);
  ctx.lineTo(0, 335);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#789f70";
  ctx.beginPath();
  ctx.moveTo(0, 261);
  ctx.bezierCurveTo(84, 220, 157, 252, 228, 255);
  ctx.bezierCurveTo(315, 244, 385, 209, 512, 250);
  ctx.lineTo(512, 355);
  ctx.lineTo(0, 355);
  ctx.closePath();
  ctx.fill();

  // Far tree line, softened by distance
  for (let i = 0; i < 52; i++) {
    const x = i * 11 + rand() * 8;
    const y = 225 + rand() * 42;
    const r = 12 + rand() * 17;
    ctx.fillStyle = ["#71966e", "#7ca077", "#88a77b", "#638b69"][Math.floor(rand()*4)];
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * (0.72 + rand()*.35), 0, 0, Math.PI*2);
    ctx.fill();
  }

  // Garden floor
  const ground = ctx.createLinearGradient(0, 278, 0, 512);
  ground.addColorStop(0, "#73964c");
  ground.addColorStop(.32, "#587d3e");
  ground.addColorStop(1, "#294c2e");
  ctx.fillStyle = ground;
  ctx.beginPath();
  ctx.moveTo(0, 284);
  ctx.bezierCurveTo(107, 268, 176, 297, 255, 279);
  ctx.bezierCurveTo(356, 258, 414, 287, 512, 271);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  // Blurred flower-color bokeh in the middle distance
  for (let i = 0; i < 95; i++) {
    const x = rand() * W, y = 278 + rand() * 115;
    const r = 2 + rand() * 5;
    ctx.globalAlpha = .12 + rand()*.16;
    ctx.fillStyle = ["#ffe6a2", "#f4a4a0", "#d8b5ed", "#fff5d0", "#ffbf7a"][i % 5];
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI*2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Small leaf-like ground texture
  for (let i = 0; i < 420; i++) {
    const x = rand()*W, y = 297 + rand()*215;
    const len = 3 + rand()*11;
    ctx.strokeStyle = rand() > .5 ? "rgba(177,196,102,.28)" : "rgba(30,67,37,.28)";
    ctx.lineWidth = .6 + rand()*1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (rand()-.5)*8, y-len*.55, x+(rand()-.5)*12, y-len);
    ctx.stroke();
  }

  // Flower stems and leaves, laid in depth order
  const flowers = [
    {x:38, y:356, h:95, color:"#f7cf56", petals:9, size:12},
    {x:103, y:385, h:151, color:"#ef7995", petals:10, size:16},
    {x:177, y:351, h:118, color:"#f6c84e", petals:11, size:14},
    {x:254, y:392, h:184, color:"#ef8ba5", petals:12, size:18},
    {x:337, y:365, h:139, color:"#f1c64d", petals:10, size:15},
    {x:424, y:389, h:164, color:"#d89bdd", petals:11, size:17},
    {x:482, y:344, h:91, color:"#f5a44e", petals:9, size:12},
    {x:72, y:423, h:91, color:"#dca7e8", petals:10, size:13},
    {x:299, y:432, h:105, color:"#f6d65d", petals:10, size:13},
    {x:385, y:420, h:114, color:"#f08ca0", petals:10, size:14}
  ];

  function leaf(x, y, angle, length, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    const g = ctx.createLinearGradient(0, 0, length, 0);
    g.addColorStop(0, color);
    g.addColorStop(1, "#9dbc63");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(length*.48, -length*.32, length, 0);
    ctx.quadraticCurveTo(length*.48, length*.31, 0, 0);
    ctx.fill();
    ctx.strokeStyle = "rgba(231,235,162,.45)";
    ctx.lineWidth = .8;
    ctx.beginPath();
    ctx.moveTo(1, 0);
    ctx.lineTo(length*.88, 0);
    ctx.stroke();
    ctx.restore();
  }

  flowers.forEach((f, i) => {
    const topY = f.y - f.h;
    const bend = (rand()-.5) * 18;
    ctx.strokeStyle = i % 2 ? "#477644" : "#527c43";
    ctx.lineWidth = i > 5 ? 2.5 : 3.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(f.x, f.y);
    ctx.bezierCurveTo(f.x+bend*.3, f.y-f.h*.34, f.x+bend, topY+f.h*.34, f.x, topY+7);
    ctx.stroke();
    leaf(f.x + bend*.45, f.y-f.h*.35, i%2 ? -.12 : Math.PI+.12, 27+rand()*13, "#568747");
    leaf(f.x + bend*.55, f.y-f.h*.58, i%2 ? Math.PI+.08 : -.18, 24+rand()*13, "#6c974d");
    if (i % 3 === 0) leaf(f.x, f.y-f.h*.75, -.55, 19, "#789b4f");
  });

  function drawFlower(f) {
    const cy = f.y - f.h;
    const r = f.size;
    const petalGrad = ctx.createLinearGradient(f.x-r, cy-r, f.x+r, cy+r);
    petalGrad.addColorStop(0, "#fff3c4");
    petalGrad.addColorStop(.22, f.color);
    petalGrad.addColorStop(1, f.color);

    ctx.save();
    ctx.translate(f.x, cy);
    ctx.rotate((rand()-.5)*.3);
    for (let i=0; i<f.petals; i++) {
      const a = i * Math.PI*2 / f.petals;
      ctx.save();
      ctx.rotate(a);
      ctx.fillStyle = petalGrad;
      ctx.beginPath();
      ctx.ellipse(0, -r*.69, r*.35, r*.72, 0, 0, Math.PI*2);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,250,220,.38)";
      ctx.lineWidth = .7;
      ctx.beginPath();
      ctx.moveTo(0, -r*.25);
      ctx.quadraticCurveTo(1, -r*.63, 0, -r*1.2);
      ctx.stroke();
      ctx.restore();
    }
    const center = ctx.createRadialGradient(-2,-2,1,0,0,r*.38);
    center.addColorStop(0, "#fff2a2");
    center.addColorStop(.42, "#e9a92f");
    center.addColorStop(1, "#985a22");
    ctx.fillStyle = center;
    ctx.beginPath();
    ctx.arc(0,0,r*.39,0,Math.PI*2);
    ctx.fill();
    for (let i=0; i<24; i++) {
      const a = rand()*Math.PI*2, d = rand()*r*.31;
      ctx.fillStyle = i%2 ? "rgba(255,234,147,.78)" : "rgba(111,67,28,.5)";
      ctx.beginPath();
      ctx.arc(Math.cos(a)*d, Math.sin(a)*d, .55+rand()*.65, 0, Math.PI*2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Back flowers first, then foreground blooms
  flowers.filter(f=>f.h<130).forEach(drawFlower);
  flowers.filter(f=>f.h>=130).forEach(drawFlower);

  // A few tall grass blades catching the light
  for (let i=0; i<95; i++) {
    const x = rand()*W, y = 458 + rand()*76;
    const h = 10 + rand()*31;
    ctx.strokeStyle = rand()>.55 ? "rgba(173,190,104,.52)" : "rgba(24,60,34,.55)";
    ctx.lineWidth = .7 + rand()*1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x+(rand()-.5)*12, y-h*.55, x+(rand()-.5)*20, y-h);
    ctx.stroke();
  }

  function butterfly(x, y, scale, angle, colors, wingTilt) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);

    // Delicate antennae
    ctx.strokeStyle = "#382c28";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(0,-2);
    ctx.quadraticCurveTo(-4,-12,-10,-15);
    ctx.moveTo(1,-2);
    ctx.quadraticCurveTo(5,-12,10,-15);
    ctx.stroke();

    // Wing shapes
    function wing(side, upper) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.rotate(wingTilt);
      const gradient = ctx.createLinearGradient(0,-8,34,upper?-38:31);
      gradient.addColorStop(0, colors[0]);
      gradient.addColorStop(.55, colors[1]);
      gradient.addColorStop(1, colors[2]);
      ctx.fillStyle = gradient;
      ctx.strokeStyle = colors[3] || "rgba(52,42,48,.8)";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      if (upper) {
        ctx.moveTo(1,-3);
        ctx.bezierCurveTo(9,-20,18,-35,34,-33);
        ctx.bezierCurveTo(43,-31,37,-13,30,-5);
        ctx.bezierCurveTo(23,1,13,3,1,2);
      } else {
        ctx.moveTo(1,1);
        ctx.bezierCurveTo(12,2,23,5,30,13);
        ctx.bezierCurveTo(35,20,32,32,25,31);
        ctx.bezierCurveTo(14,29,7,16,1,4);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Fine wing veins
      ctx.strokeStyle = "rgba(48,42,48,.42)";
      ctx.lineWidth = .65;
      ctx.beginPath();
      ctx.moveTo(3,0);
      if (upper) {
        ctx.quadraticCurveTo(18,-13,34,-32);
        ctx.moveTo(7,1); ctx.quadraticCurveTo(20,-6,36,-18);
        ctx.moveTo(9,2); ctx.quadraticCurveTo(20,-1,30,-5);
      } else {
        ctx.quadraticCurveTo(17,12,26,29);
        ctx.moveTo(5,2); ctx.quadraticCurveTo(17,7,32,17);
        ctx.moveTo(6,3); ctx.quadraticCurveTo(16,15,20,27);
      }
      ctx.stroke();

      // Jewel-like spots
      ctx.fillStyle = "rgba(255,245,218,.87)";
      if (upper) {
        ctx.beginPath(); ctx.ellipse(27,-24,3.2,2.2,-.5,0,Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(34,-13,1.6,0,Math.PI*2); ctx.fill();
      } else {
        ctx.beginPath(); ctx.arc(25,22,2.1,0,Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(17,15,1.25,0,Math.PI*2); ctx.fill();
      }
      ctx.restore();
    }
    wing(-1, true);
    wing(1, true);
    wing(-1, false);
    wing(1, false);

    // Fuzzy body
    const body = ctx.createLinearGradient(-3,0,3,0);
    body.addColorStop(0,"#211e25");
    body.addColorStop(.5,"#4c3935");
    body.addColorStop(1,"#211e25");
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.ellipse(0,1,2.7,9,0,0,Math.PI*2);
    ctx.fill();
    ctx.fillStyle = "#292329";
    ctx.beginPath();
    ctx.arc(0,-7,2.8,0,Math.PI*2);
    ctx.fill();
    ctx.restore();
  }

  // Floating butterflies at different depths
  butterfly(115, 211, .78, -.16, ["#fff4c5","#f2a84b","#d97040","#51312c"], -.06);
  butterfly(252, 164, 1.04, .08, ["#f7d7fb","#bf78d5","#744fae","#382e53"], .08);
  butterfly(385, 229, .83, -.12, ["#fff1b0","#f3a447","#e57937","#49312b"], -.1);
  butterfly(317, 246, .56, .21, ["#e2f5ee","#75c9b4","#398b83","#294d4b"], .12);
  butterfly(184, 275, .48, -.2, ["#fce9c0","#eca65b","#d2794b","#503a33"], -.04);
  butterfly(450, 168, .54, .15, ["#f1e4ff","#b492df","#7660b4","#3f355b"], .05);

  // A faint sunlit vignette for a warm, photographic finish
  const vignette = ctx.createRadialGradient(256, 230, 115, 256, 256, 390);
  vignette.addColorStop(.55, "rgba(255,244,210,0)");
  vignette.addColorStop(1, "rgba(31,50,31,.23)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0,0,W,H);
}