async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "position:relative;overflow:hidden;width:512px;height:512px;background:#25152d;";
  
  const canvas = document.createElement("canvas");
  const S = 2;
  canvas.width = canvas.height = 512 * S;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(S, S);

  const W = 512, H = 512;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[Math.floor(Math.random() * a.length)];

  function poly(points, fill, stroke, width = 1) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }

  function line(points, color, width = 1) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.stroke();
  }

  // Sky
  ctx.fillStyle = "#e85a83";
  ctx.fillRect(0, 0, W, 270);

  const skyBands = [
    ["#ff8fa0", 0, 58], ["#f46d8c", 58, 108], ["#e94f78", 108, 165],
    ["#ffad83", 165, 198], ["#ffd16b", 198, 218]
  ];
  skyBands.forEach(([c, y1, y2]) => {
    ctx.fillStyle = c;
    ctx.fillRect(0, y1, W, y2 - y1);
  });

  // Fauvist sky strokes
  for (let i = 0; i < 180; i++) {
    const y = rnd(5, 220);
    const x = rnd(-20, 500);
    const len = rnd(12, 65);
    const colors = y < 110 ? ["#ffb0a4", "#d94377", "#ff7891", "#f74d78"] :
      y < 185 ? ["#e8507b", "#ff8a78", "#ffb36a", "#d93e70"] :
      ["#ffd36a", "#ff9a55", "#f46b68"];
    line([[x, y], [x + len, y + rnd(-3, 3)]], pick(colors), rnd(1, 4));
  }

  // Sun glow
  ctx.fillStyle = "#ffe77a";
  ctx.beginPath();
  ctx.arc(388, 145, 38, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fff1a0";
  ctx.beginPath();
  ctx.arc(388, 145, 25, 0, Math.PI * 2);
  ctx.fill();

  // Distant hills
  poly([[0,205],[42,177],[82,194],[126,164],[174,198],[220,177],[267,205],[315,174],[365,197],[414,166],[465,193],[512,178],[512,260],[0,260]], "#b84879");
  poly([[0,218],[60,196],[105,211],[155,190],[205,215],[255,194],[305,216],[365,190],[420,211],[475,187],[512,202],[512,263],[0,263]], "#d9536f");

  // Water base
  ctx.fillStyle = "#0e9eae";
  ctx.fillRect(0, 235, W, 277);
  const waterBands = [
    ["#19b8bd", 235, 267], ["#087fa8", 267, 300], ["#12aab3", 300, 340],
    ["#08729d", 340, 375], ["#13b5b5", 375, 420], ["#076d9a", 420, 512]
  ];
  waterBands.forEach(([c,y1,y2]) => {
    ctx.fillStyle = c;
    ctx.fillRect(0, y1, W, y2-y1);
  });

  // Water brushwork
  for (let i = 0; i < 330; i++) {
    const y = rnd(238, 510);
    const x = rnd(-10, 500);
    const len = rnd(8, 48);
    const palette = y < 310
      ? ["#55d4c6","#33bfc5","#0a6e9d","#75e0c8","#d8d45e","#1588a8"]
      : ["#41c8c3","#0b739e","#22aeb5","#075d91","#72d8c2","#e1c84d"];
    line([[x,y],[x+len,y+rnd(-2,2)]], pick(palette), rnd(1, 5));
  }

  // Far harbor shore
  poly([[0,224],[512,224],[512,286],[0,286]], "#f2c44d");
  line([[0,258],[512,255]], "#d95362", 5);

  // Buildings left cluster
  const buildings = [
    {x:0,y:188,w:42,h:76,c:"#f4d452",roof:"#d94768"},
    {x:38,y:170,w:48,h:94,c:"#ef6b50",roof:"#f5cc49"},
    {x:83,y:195,w:35,h:69,c:"#70c9bd",roof:"#d84768"},
    {x:115,y:163,w:56,h:101,c:"#f5c94c",roof:"#d84b69"},
    {x:168,y:184,w:42,h:80,c:"#ef6551",roof:"#f4d351"},
    {x:207,y:174,w:51,h:90,c:"#72c9b8",roof:"#d84b69"},
    {x:255,y:190,w:40,h:74,c:"#f2d04b",roof:"#dc4d67"},
    {x:292,y:158,w:55,h:106,c:"#ee6750",roof:"#f4d34c"},
    {x:344,y:181,w:43,h:83,c:"#70c7b5",roof:"#dc4767"},
    {x:384,y:169,w:53,h:95,c:"#f4ce49",roof:"#d94a68"},
    {x:434,y:188,w:38,h:76,c:"#ec6650",roof:"#f2d14b"},
    {x:469,y:177,w:43,h:87,c:"#73c8b6",roof:"#d84767"}
  ];
  buildings.forEach((b, idx) => {
    ctx.fillStyle = b.c;
    ctx.fillRect(b.x, b.y, b.w, b.h);
    poly([[b.x-3,b.y],[b.x+b.w+3,b.y],[b.x+b.w-4,b.y-10],[b.x+5,b.y-8]], b.roof);
    for (let wy = b.y + 14; wy < b.y + b.h - 8; wy += 17) {
      for (let wx = b.x + 7; wx < b.x + b.w - 4; wx += 14) {
        ctx.fillStyle = idx % 2 ? "#f8d96a" : "#3b8fa5";
        ctx.fillRect(wx, wy, 7, 9);
        ctx.fillStyle = "#d94d67";
        ctx.fillRect(wx+1, wy+1, 2, 7);
      }
    }
  });

  // Church / tower
  ctx.fillStyle = "#f0d35b";
  ctx.fillRect(452, 116, 30, 110);
  poly([[447,116],[467,82],[487,116]], "#d84767");
  ctx.fillStyle = "#f7df68";
  ctx.fillRect(462, 67, 7, 20);
  line([[465,67],[465,54]], "#d84767", 3);
  line([[458,58],[473,58]], "#d84767", 3);

  // Quay
  poly([[0,263],[512,263],[512,292],[0,286]], "#f0c84b");
  line([[0,278],[512,280]], "#d94d67", 5);
  for (let x = 5; x < 512; x += 18) {
    line([[x,268],[x+3,282]], "#b84b68", 2);
  }

  // Masts and sails
  function boat(x, y, scale, sailColor, accent) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    // hull
    poly([[-38,22],[38,22],[25,34],[-27,34]], "#d94767", "#542d55", 2);
    poly([[-30,22],[30,22],[20,28],[-22,28]], "#f4d34c");
    // mast
    line([[0,21],[0,-91]], "#542d55", 2.5);
    // mainsail
    poly([[2,-87],[3,-7],[38,-7]], sailColor, "#542d55", 1.5);
    // jib
    poly([[-2,-76],[-2,-8],[-35,-8]], accent, "#542d55", 1.5);
    // sail highlights
    line([[7,-78],[7,-17]], "rgba(255,244,150,.65)", 2);
    line([[-9,-65],[-23,-15]], "rgba(255,244,150,.55)", 2);
    ctx.restore();
  }

  boat(105, 310, 1.05, "#f26b35", "#ffd44a");
  boat(255, 292, 0.82, "#ffd44a", "#ee6637");
  boat(382, 322, 1.18, "#ee6637", "#ffd44a");
  boat(462, 281, 0.62, "#ffd44a", "#f05b45");

  // Foreground waves
  for (let i = 0; i < 90; i++) {
    const y = rnd(390, 510);
    const x = rnd(-20, 490);
    const len = rnd(20, 75);
    line([[x,y],[x+len,y+rnd(-3,3)]], pick(["#37c7bf","#0b6896","#52d2bf","#075483","#70d9c4"]), rnd(2, 7));
  }

  // Tiny reflections beneath boats
  [[105,"#f0a33c"],[255,"#e8c94d"],[382,"#ee7142"],[462,"#e5bd45"]].forEach(([x,c]) => {
    for (let i = 0; i < 6; i++) {
      const yy = 350 + i * 11;
      line([[x-rnd(3,14),yy],[x+rnd(4,18),yy]], c, rnd(2,5));
    }
  });

  // Bold foreground accents
  poly([[0,462],[55,445],[108,466],[158,447],[215,470],[270,451],[326,474],[390,454],[450,475],[512,455],[512,512],[0,512]], "#075d8e");
  for (let i = 0; i < 45; i++) {
    const x = rnd(0,512), y = rnd(450,510);
    line([[x,y],[x+rnd(15,55),y+rnd(-3,3)]], pick(["#25b8b0","#43d0bd","#0b739d","#e0c74b"]), rnd(2,5));
  }

  // Frame-like painted edge
  ctx.strokeStyle = "#4b2450";
  ctx.lineWidth = 7;
  ctx.strokeRect(3, 3, 506, 506);
}