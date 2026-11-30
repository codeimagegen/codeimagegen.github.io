async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#a8c7d2;";
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const rnd = (() => {
    let s = 918273;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  })();

  function grad(x0, y0, x1, y1, stops) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(([p, c]) => g.addColorStop(p, c));
    return g;
  }
  function poly(points, fill, stroke) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.stroke(); }
  }
  function ellipse(x, y, rx, ry, fill, stroke, lw = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.stroke(); }
  }

  // Sky
  ctx.fillStyle = grad(0, 0, 0, 285, [
    [0, "#8fb9cb"], [.42, "#c6dce0"], [.72, "#e4e6dc"], [1, "#d7d7c5"]
  ]);
  ctx.fillRect(0, 0, W, H);

  // soft cloud banks
  function cloud(x, y, s, a = .45) {
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = "#f7f8f3";
    ellipse(x, y, 43*s, 10*s, "#f7f8f3");
    ellipse(x-28*s, y+2*s, 24*s, 9*s, "#f7f8f3");
    ellipse(x-9*s, y-7*s, 25*s, 15*s, "#f7f8f3");
    ellipse(x+16*s, y-4*s, 31*s, 16*s, "#f7f8f3");
    ctx.restore();
  }
  cloud(83, 61, 1.15, .44);
  cloud(296, 48, .95, .34);
  cloud(424, 104, 1.3, .32);
  cloud(183, 123, .7, .24);

  // distant mountain range
  poly([[0,222],[38,183],[72,201],[109,145],[144,196],[188,126],[230,196],[270,156],[311,206],[353,143],[395,197],[442,151],[512,205],[512,284],[0,284]],
    grad(0,145,0,282, [[0,"#829da1"],[1,"#77908a"]]));
  poly([[38,183],[53,195],[72,201],[109,145],[96,186],[84,177],[69,207],[53,198]], "#e5e7df");
  poly([[144,196],[188,126],[176,177],[161,166],[151,204],[204,193],[228,196]], "#e1e5df");
  poly([[270,156],[311,206],[291,177],[277,185],[259,211],[318,216],[353,143],[342,188],[328,182]], "#e2e6df");
  poly([[395,197],[442,151],[430,182],[414,178],[400,205],[452,195],[512,205]], "#d9e1db");

  // lake
  ctx.fillStyle = grad(0, 230, 0, 346, [[0, "#9fbdbd"], [.5, "#8eafaf"], [1, "#718f90"]]);
  ctx.fillRect(0, 228, W, 118);
  for (let i = 0; i < 75; i++) {
    const y = 240 + rnd()*100, x = rnd()*512, len = 7 + rnd()*35;
    ctx.strokeStyle = `rgba(225,235,226,${.08+rnd()*.18})`;
    ctx.lineWidth = .5 + rnd()*1.2;
    ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+len,y+rnd()*1.3); ctx.stroke();
  }

  // far forest shoreline
  ctx.fillStyle = "#425f59";
  ctx.beginPath();
  ctx.moveTo(0,267);
  for (let x=0; x<=512; x+=5) {
    const y = 258 + Math.sin(x*.09)*5 + rnd()*8;
    ctx.lineTo(x,y);
  }
  ctx.lineTo(512,295); ctx.lineTo(0,295); ctx.fill();

  // valley forest
  function pine(x, y, h, w, color, alpha=1) {
    ctx.save(); ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x,y-h); ctx.lineTo(x-w*.48,y-h*.48); ctx.lineTo(x-w*.22,y-h*.48);
    ctx.lineTo(x-w*.72,y-h*.13); ctx.lineTo(x-w*.34,y-h*.13);
    ctx.lineTo(x-w*.9,y); ctx.lineTo(x+w*.9,y); ctx.lineTo(x+w*.34,y-h*.13);
    ctx.lineTo(x+w*.72,y-h*.13); ctx.lineTo(x+w*.22,y-h*.48); ctx.lineTo(x+w*.48,y-h*.48);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  for (let i=0;i<105;i++) {
    const x = i*5.3 + rnd()*7, y = 294 + rnd()*38, h = 25+rnd()*57;
    pine(x,y,h,10+rnd()*16, ["#315c52","#3e6959","#527363","#294e49"][i%4], .78+rnd()*.22);
  }

  // deck background railing
  ctx.fillStyle = "#65452e";
  ctx.fillRect(0, 301, 512, 10);
  ctx.fillStyle = "#8c6340";
  ctx.fillRect(0, 303, 512, 4);
  for (let x=14;x<512;x+=39) {
    ctx.fillStyle = "#68462f";
    ctx.fillRect(x, 254, 6, 52);
    ctx.fillStyle = "#9a704b";
    ctx.fillRect(x+1, 254, 2, 50);
  }
  ctx.fillStyle = "#704c31";
  ctx.fillRect(0, 250, 512, 7);
  ctx.fillStyle = "#a07850";
  ctx.fillRect(0, 250, 512, 2);

  // deck floor perspective
  poly([[0,311],[512,311],[512,512],[0,512]], grad(0,310,0,512,[[0,"#875e3b"],[1,"#4e301f"]]));
  const vanish = {x:270,y:300};
  for (let i=0;i<16;i++) {
    const xb = i*38-40;
    ctx.strokeStyle = i%2 ? "rgba(39,22,13,.36)" : "rgba(178,123,72,.25)";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(vanish.x,vanish.y); ctx.lineTo(xb,512); ctx.stroke();
  }
  for (let y=330;y<512;y+=24) {
    ctx.strokeStyle = "rgba(35,20,13,.36)";
    ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(512,y+3); ctx.stroke();
    ctx.strokeStyle = "rgba(193,133,77,.18)";
    ctx.beginPath(); ctx.moveTo(0,y+2); ctx.lineTo(512,y+5); ctx.stroke();
  }

  // deck side posts
  function post(x, top, bottom, width=10) {
    ctx.fillStyle = "#4e321f";
    ctx.fillRect(x-width/2,top,width,bottom-top);
    ctx.fillStyle = "#8c603c";
    ctx.fillRect(x-width/2+2,top,3,bottom-top);
    ctx.fillStyle = "#b17d4e";
    ctx.fillRect(x-width/2-3,top-5,width+6,7);
    ctx.fillStyle = "#5b3b26";
    ctx.fillRect(x-width/2-5,bottom,width+10,8);
  }
  post(23,205,335,11);
  post(491,205,337,11);

  // hot tub shadow
  ellipse(259,459,166,40,"rgba(20,15,10,.42)");

  // tub outer body
  const tubPath = new Path2D();
  tubPath.moveTo(91,350);
  tubPath.bezierCurveTo(95,329,120,315,151,307);
  tubPath.bezierCurveTo(205,293,311,293,370,309);
  tubPath.bezierCurveTo(405,319,425,337,426,356);
  tubPath.lineTo(415,435);
  tubPath.bezierCurveTo(410,468,374,487,256,489);
  tubPath.bezierCurveTo(143,488,104,469,98,438);
  tubPath.closePath();
  ctx.fillStyle = grad(0,320,0,490,[[0,"#69655f"],[.18,"#343735"],[.55,"#262925"],[1,"#171a19"]]);
  ctx.fill(tubPath);
  ctx.strokeStyle = "#171917"; ctx.lineWidth = 3; ctx.stroke(tubPath);

  // upper shell rim
  ellipse(258,350,169,55,"#202321","#111311",3);
  ellipse(258,347,164,49,"#87857b","#53554f",2);
  ellipse(258,349,149,39,"#1b1f1d","#b0aca0",2);

  // water
  const water = new Path2D();
  water.moveTo(111,350);
  water.bezierCurveTo(133,326,185,317,256,317);
  water.bezierCurveTo(333,317,385,329,405,350);
  water.bezierCurveTo(387,373,328,383,256,383);
  water.bezierCurveTo(182,383,128,373,111,350);
  water.closePath();
  ctx.fillStyle = grad(120,325,390,378,[[0,"#285e66"],[.4,"#467f7d"],[.7,"#2b6268"],[1,"#163f49"]]);
  ctx.fill(water);
  ctx.save(); ctx.clip(water);
  for(let i=0;i<70;i++){
    const x=115+rnd()*285,y=330+rnd()*47;
    ctx.strokeStyle=`rgba(190,229,215,${.08+rnd()*.22})`;
    ctx.lineWidth=.7+rnd()*1.4;
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+8+rnd()*22,y-rnd()*2);ctx.stroke();
  }
  for(let i=0;i<17;i++){
    const x=125+rnd()*270,y=333+rnd()*39;
    ellipse(x,y,1.5+rnd()*2,.8,"rgba(218,242,226,.42)");
  }
  ctx.restore();

  // rim front lip
  ctx.beginPath();
  ctx.moveTo(89,349);
  ctx.bezierCurveTo(108,374,174,391,257,392);
  ctx.bezierCurveTo(341,392,406,374,427,350);
  ctx.lineTo(426,365);
  ctx.bezierCurveTo(405,391,339,408,257,408);
  ctx.bezierCurveTo(174,408,107,390,91,365);
  ctx.closePath();
  ctx.fillStyle = grad(0,348,0,411,[[0,"#9b988a"],[.2,"#65665f"],[.55,"#363936"],[1,"#242724"]]);
  ctx.fill();
  ctx.strokeStyle="#181a18";ctx.lineWidth=2;ctx.stroke();

  // control panel
  poly([[363,337],[405,330],[416,353],[373,363]],"#171a19","#9b9b8d",1);
  ctx.fillStyle="#567b73";ctx.fillRect(379,342,20,8);
  ellipse(403,347,3,3,"#d6c57d");
  ctx.fillStyle="#81827b";ctx.font="5px Arial";ctx.fillText("ARCTIC SPAS",369,357);

  // jets
  [[145,350,8],[176,367,7],[216,376,7],[334,369,7],[370,351,8],[135,344,5],[295,335,6]].forEach(([x,y,r])=>{
    ellipse(x,y,r,r*.46,"#101917","#9ca9a1",1);
    ellipse(x,y-1,r*.42,r*.18,"#506560");
  });

  // wooden control/step edge
  ctx.fillStyle="#765039";
  ctx.fillRect(116,421,80,13);
  ctx.fillStyle="#a4774b";
  ctx.fillRect(116,421,80,3);
  ctx.strokeStyle="rgba(35,20,12,.5)";ctx.strokeRect(116,421,80,13);

  // foreground atmospheric grain / subtle highlights
  ctx.fillStyle = "rgba(255,240,205,.035)";
  for(let i=0;i<1800;i++) {
    const x=rnd()*512,y=rnd()*512;
    ctx.fillRect(x,y,.5,.5);
  }

  // gentle vignette
  const v=ctx.createRadialGradient(256,270,170,256,270,390);
  v.addColorStop(0,"rgba(0,0,0,0)");
  v.addColorStop(1,"rgba(12,19,17,.28)");
  ctx.fillStyle=v;ctx.fillRect(0,0,512,512);
}