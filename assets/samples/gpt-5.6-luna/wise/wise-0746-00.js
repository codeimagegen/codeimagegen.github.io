async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#dcebf2;";
  const c = document.createElement("canvas");
  c.width = c.height = 1024;
  c.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(c);
  const x = c.getContext("2d");
  x.scale(2, 2);

  const W = 512, H = 512;
  const rand = (() => {
    let s = 918273;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  })();

  function path(d, fill, stroke, sw = 1) {
    const p = new Path2D(d);
    if (fill) { x.fillStyle = fill; x.fill(p); }
    if (stroke) { x.strokeStyle = stroke; x.lineWidth = sw; x.stroke(p); }
    return p;
  }
  function ellipse(cx, cy, rx, ry, fill, rot = 0) {
    x.save();
    x.translate(cx, cy); x.rotate(rot);
    x.beginPath(); x.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    x.fillStyle = fill; x.fill(); x.restore();
  }

  let g = x.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, "#9ebac9");
  g.addColorStop(.45, "#d9e8ed");
  g.addColorStop(1, "#f6fbfc");
  x.fillStyle = g; x.fillRect(0, 0, W, H);

  x.globalAlpha = .18;
  for (let i = 0; i < 18; i++) {
    const px = rand() * 512, py = 70 + rand() * 250;
    x.fillStyle = "#ffffff";
    x.beginPath(); x.arc(px, py, 22 + rand() * 36, 0, 7); x.fill();
  }
  x.globalAlpha = 1;

  function pine(px, py, s) {
    x.save(); x.translate(px, py); x.globalAlpha = .18;
    x.fillStyle = "#517485";
    x.beginPath(); x.moveTo(0, -150*s); x.lineTo(-35*s, -65*s); x.lineTo(-18*s, -65*s);
    x.lineTo(-53*s, 0); x.lineTo(53*s, 0); x.lineTo(18*s, -65*s); x.lineTo(35*s, -65*s); x.closePath(); x.fill();
    x.restore();
  }
  pine(46, 275, 1.05); pine(95, 252, .72); pine(436, 266, 1.12); pine(478, 293, .72);
  pine(378, 242, .62);

  g = x.createLinearGradient(0, 330, 0, 512);
  g.addColorStop(0, "#dbeaf0"); g.addColorStop(1, "#ffffff");
  x.fillStyle = g;
  x.beginPath(); x.moveTo(0, 350); x.bezierCurveTo(120, 320, 170, 371, 280, 348);
  x.bezierCurveTo(380, 328, 444, 353, 512, 331); x.lineTo(512, 512); x.lineTo(0, 512); x.fill();

  x.save();
  x.filter = "blur(8px)";
  x.fillStyle = "rgba(39,73,89,.22)";
  x.beginPath(); x.ellipse(289, 430, 126, 28, 0, 0, 7); x.fill();
  x.restore();

  const tail = path(
    "M302 347 C348 309 407 315 442 350 C469 377 466 416 436 433 C401 453 356 434 330 405 C310 383 292 370 302 347Z",
    "#f3f8f8"
  );
  let tg = x.createLinearGradient(325, 345, 452, 423);
  tg.addColorStop(0, "#b9cbd1"); tg.addColorStop(.48, "#f9fcfc"); tg.addColorStop(1, "#d3e2e5");
  x.fillStyle = tg; x.fill(tail);
  path("M344 348 C382 344 426 356 447 382 C458 396 451 414 436 422 C414 431 385 418 362 401", null, "rgba(131,157,166,.65)", 3);

  const body = path(
    "M263 235 C292 221 331 239 347 274 C359 301 357 350 345 392 C336 422 308 439 277 428 C245 417 224 384 226 338 C227 294 236 253 263 235Z",
    "#edf5f5"
  );
  let bg = x.createLinearGradient(235, 230, 340, 430);
  bg.addColorStop(0, "#ffffff"); bg.addColorStop(.42, "#dce9eb"); bg.addColorStop(1, "#b6cbd0");
  x.fillStyle = bg; x.fill(body);

  path("M247 340 C235 373 240 405 261 429 C275 443 298 443 304 424 C310 403 296 376 284 352Z", "#c4d6da");
  path("M303 351 C329 361 345 391 336 416 C329 435 309 441 294 425 C301 398 295 375 303 351Z", "#d9e6e8");

  const head = path(
    "M183 211 C174 192 174 171 168 137 C167 127 174 124 183 130 L218 153 C232 148 248 149 261 154 L287 132 C294 126 301 130 299 141 L293 193 C309 210 312 236 296 254 C280 271 248 278 217 267 C192 258 174 239 183 211Z",
    "#f8fbfa"
  );
  let hg = x.createLinearGradient(175, 135, 295, 270);
  hg.addColorStop(0, "#ffffff"); hg.addColorStop(.55, "#e5eff0"); hg.addColorStop(1, "#bdcfd3");
  x.fillStyle = hg; x.fill(head);

  path("M170 136 L181 191 L218 154Z", "#91aeb8");
  path("M287 138 L261 155 L290 194Z", "#8daab4");
  path("M176 140 L185 173 L204 155Z", "#d9e7e9");
  path("M286 143 L268 158 L286 179Z", "#d5e5e7");

  path("M181 217 C164 215 149 224 143 237 C157 249 180 250 199 244 C207 241 210 229 201 222Z", "#f5f9f8");
  path("M143 237 C153 233 164 232 177 236 C170 242 158 244 146 241Z", "#c5d6d9");

  ellipse(211, 201, 7, 9, "#314950", -.12);
  ellipse(213, 199, 2.2, 3, "#ffffff");
  ellipse(267, 202, 7, 9, "#314950", .12);
  ellipse(269, 200, 2.2, 3, "#ffffff");

  ellipse(146, 237, 7, 5, "#283b40", -.1);
  path("M141 241 C145 249 153 250 158 243", null, "#70878c", 1.2);

  x.save();
  x.clip(head);
  for (let i = 0; i < 150; i++) {
    const px = 174 + rand() * 125, py = 145 + rand() * 125;
    const len = 3 + rand() * 13, a = -1.2 + rand() * 2.4;
    x.strokeStyle = `rgba(${110 + ~~(rand()*50)},${140 + ~~(rand()*45)},${145 + ~~(rand()*45)},${.12 + rand()*.3})`;
    x.lineWidth = .45 + rand() * 1.1;
    x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a)*len, py + Math.sin(a)*len); x.stroke();
  }
  x.restore();

  x.save();
  x.clip(body);
  for (let i = 0; i < 220; i++) {
    const px = 225 + rand() * 130, py = 235 + rand() * 205;
    const len = 5 + rand() * 19;
    x.strokeStyle = `rgba(${100 + ~~(rand()*65)},${130 + ~~(rand()*55)},${140 + ~~(rand()*55)},${.1 + rand()*.27})`;
    x.lineWidth = .5 + rand() * 1.25;
    x.beginPath(); x.moveTo(px, py); x.lineTo(px + (rand()-.5)*8, py + len); x.stroke();
  }
  x.restore();

  path("M193 263 C205 278 218 285 236 287", null, "rgba(125,151,157,.45)", 2);
  path("M278 270 C295 286 305 305 307 328", null, "rgba(119,146,152,.38)", 2);

  for (let i = 0; i < 75; i++) {
    const px = 115 + rand()*330, py = 350 + rand()*118;
    const r = .4 + rand()*1.5;
    x.fillStyle = `rgba(255,255,255,${.35+rand()*.5})`;
    x.beginPath(); x.arc(px, py, r, 0, 7); x.fill();
  }

  x.globalAlpha = .7;
  for (let i = 0; i < 80; i++) {
    const px = rand()*512, py = rand()*360, l = 2 + rand()*6;
    x.strokeStyle = "#ffffff"; x.lineWidth = .6;
    x.beginPath(); x.moveTo(px,py); x.lineTo(px-1,py+l); x.stroke();
  }
  x.globalAlpha = 1;
}