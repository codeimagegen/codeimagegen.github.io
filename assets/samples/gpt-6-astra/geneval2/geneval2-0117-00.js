async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#aaa183;position:relative";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  stage.appendChild(canvas);
  const c = canvas.getContext("2d");
  c.scale(2, 2);
  let seed = 64381;
  const rnd = () => ((seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296);
  const range = (a, b) => a + rnd() * (b - a);
  const path = s => new Path2D(s);
  const grad = (x, y, x2, y2, stops) => {
    const g = c.createLinearGradient(x, y, x2, y2);
    stops.forEach(([p, col]) => g.addColorStop(p, col));
    return g;
  };
  function ellipse(x, y, rx, ry, fill, rot = 0) {
    c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
    c.fillStyle = fill; c.fill();
  }
  function line(s, color, w) {
    c.strokeStyle = color; c.lineWidth = w; c.lineCap = "round";
    c.stroke(path(s));
  }
  function fur(s, box, fill, colors, count, angle = 0, length = 5) {
    const p = typeof s === "string" ? path(s) : s;
    c.fillStyle = fill; c.fill(p);
    c.save(); c.clip(p);
    for (let i = 0; i < count; i++) {
      const x = range(box[0], box[2]), y = range(box[1], box[3]);
      const a = (typeof angle === "function" ? angle(x, y) : angle) + range(-.35, .35);
      const l = range(length * .4, length * 1.5);
      c.strokeStyle = colors[Math.floor(rnd() * colors.length)];
      c.globalAlpha = range(.16, .53);
      c.lineWidth = range(.3, .85);
      c.beginPath(); c.moveTo(x, y);
      c.quadraticCurveTo(x + Math.cos(a + .2) * l * .5, y + Math.sin(a + .2) * l * .5, x + Math.cos(a) * l, y + Math.sin(a) * l);
      c.stroke();
    }
    c.restore();
  }

  // Soft photographic savanna, with warm backlighting.
  c.fillStyle = grad(0, 0, 0, 512, [
    [0, "#c7cebd"], [.32, "#e5dcc0"], [.57, "#a3aa83"], [.8, "#b5a46e"], [1, "#706a43"]
  ]);
  c.fillRect(0, 0, 512, 512);
  let sun = c.createRadialGradient(399, 69, 0, 399, 69, 250);
  sun.addColorStop(0, "rgba(255,250,218,.95)");
  sun.addColorStop(.35, "rgba(255,241,194,.32)");
  sun.addColorStop(1, "rgba(255,240,200,0)");
  c.fillStyle = sun; c.fillRect(0, 0, 512, 400);
  c.save(); c.filter = "blur(12px)";
  for (let i = 0; i < 60; i++) {
    ellipse(range(-30, 550), range(206, 310), range(12, 60), range(12, 44),
      ["#7f8865", "#939b73", "#b2b58d", "#7c8665", "#c4bb90"][i % 5]);
  }
  c.restore();
  c.save(); c.globalAlpha = .22; c.filter = "blur(3px)";
  line("M53 285 Q61 218 57 191 M59 227 L31 207 M58 217 L83 195", "#555b41", 6);
  ellipse(55, 192, 62, 15, "#6d7758");
  c.restore();
  for (let i = 0; i < 1200; i++) {
    let x = range(0, 512), y = range(290, 512);
    let h = range(2, 15) * ((y - 250) / 200);
    c.globalAlpha = range(.12, .4);
    line(`M${x} ${y} q${range(-5, 5)} ${-h * .6} ${range(-6, 6)} ${-h}`,
      ["#ded09a", "#76764b", "#b9ad73", "#e5d3a4"][i % 4], range(.4, 1.2));
  }
  c.globalAlpha = 1;
  c.save(); c.filter = "blur(11px)";
  ellipse(254, 425, 133, 16, "rgba(42,37,22,.22)");
  ellipse(277, 430, 76, 9, "rgba(37,31,20,.23)");
  c.restore();

  // Lion's far limbs.
  fur("M184 178 C168 186 154 204 144 215 L109 220 Q94 223 95 232 Q100 239 117 236 L160 231 Q169 227 180 211 L210 191 Z",
    [94, 174, 213, 241], grad(130, 180, 155, 236, [[0,"#bd8b48"],[.6,"#9a672e"],[1,"#d0a260"]]),
    ["#e2b773", "#734b25"], 850, 2.6, 5);
  fur("M309 183 C331 189 345 208 360 215 L393 235 Q404 243 418 238 Q425 234 419 229 L390 217 L350 177 Z",
    [309, 177, 425, 245], grad(330, 180, 365, 237, [[0,"#b6843f"],[1,"#795023"]] ),
    ["#dcad64", "#5c3e25"], 900, .75, 5);

  // Long lifted tail.
  line("M169 160 C124 156 94 149 77 124 C65 106 69 87 57 77", "#79542d", 9);
  line("M169 157 C127 155 96 145 81 123 C71 108 73 88 59 77", "#d2a35c", 5.5);
  fur("M61 84 C49 83 43 75 42 65 C44 68 47 68 48 65 L49 54 Q53 62 59 64 Q69 73 61 84 Z",
    [41, 54, 70, 87], "#694425", ["#251e17", "#bc8542", "#947044"], 280, -1.9, 8);

  // Flexible, extended torso.
  const body = "M143 155 C153 130 181 126 210 133 C243 137 273 132 301 138 C327 142 346 157 345 176 C344 193 329 208 306 213 C281 214 260 200 236 198 C212 199 197 208 177 201 C150 194 136 176 143 155 Z";
  fur(body, [137, 126, 350, 218], grad(220, 132, 220, 211,
    [[0,"#f0c784"],[.25,"#c99a51"],[.64,"#c39248"],[1,"#84602e"]]),
    ["#f5d69b", "#a87535", "#cdaa69", "#795227"], 5000, (x,y) => x < 190 ? .9 : .12, 5);
  c.save(); c.clip(path(body));
  let shine = c.createRadialGradient(216, 144, 4, 217, 148, 85);
  shine.addColorStop(0,"rgba(255,223,158,.3)"); shine.addColorStop(1,"rgba(255,220,160,0)");
  c.fillStyle = shine; c.fillRect(130, 125, 220, 100);
  c.restore();

  // Powerful near rear leg, bent backward in mid-leap.
  fur("M170 153 C151 151 143 164 145 180 C149 196 167 204 175 215 Q177 223 165 233 L137 252 Q128 254 120 252 Q111 254 112 262 C114 268 124 268 134 265 L177 249 Q198 238 197 220 L187 185 Z",
    [108, 150, 203, 270], grad(145, 155, 188, 250, [[0,"#d8ac65"],[.45,"#c4944f"],[.75,"#b17f3b"],[1,"#dfb576"]]),
    ["#f5d299", "#90612c", "#b08142"], 2100, (x,y) => y > 225 ? 2.6 : 1.1, 5);
  line("M120 259 l-1 5 M126 259 l-1 5 M132 257 l-1 5", "rgba(85,59,32,.55)", .7);

  // The nearer foreleg reaches down and forward.
  fur("M312 169 C333 170 343 182 349 199 C353 211 365 225 382 237 L414 258 Q426 260 433 268 C437 275 432 280 424 280 C412 280 401 271 393 266 L361 245 Q337 230 329 212 L306 196 Z",
    [305, 168, 439, 285], grad(322, 180, 397, 270, [[0,"#b6813a"],[.38,"#c99b55"],[.73,"#d6ad6b"],[1,"#e2c18b"]]),
    ["#f4d7a3", "#9d713a", "#c19a5e"], 2400, .85, 6);
  line("M419 270 Q424 272 424 278 M425 268 Q431 272 430 277 M412 267 Q417 272 418 276", "#9d7b4e", .8);

  // Mane silhouette and thousands of layered flowing hairs.
  const mx = 330, my = 165;
  c.beginPath();
  for (let i = 0; i <= 180; i++) {
    let a = i / 180 * Math.PI * 2;
    let rr = 1 + .045 * Math.sin(a * 19) + .035 * Math.sin(a * 31);
    let x = mx + Math.cos(a) * 62 * rr, y = my + Math.sin(a) * 70 * rr;
    i ? c.lineTo(x,y) : c.moveTo(x,y);
  }
  c.closePath();
  c.fillStyle = grad(291, 109, 348, 222, [[0,"#b38443"],[.36,"#825126"],[.75,"#67401f"],[1,"#936030"]]);
  c.fill();
  for (let i = 0; i < 6200; i++) {
    let a = range(0, Math.PI * 2), r = Math.sqrt(rnd());
    let x = mx + Math.cos(a) * 59 * r, y = my + Math.sin(a) * 68 * r;
    let len = range(4, 15), aa = a + .35;
    c.strokeStyle = ["#e5ba73", "#c18b43", "#9f6c30", "#5c371c", "#3e2b1d", "#d9a75c"][Math.floor(rnd()*6)];
    c.globalAlpha = range(.22, .7); c.lineWidth = range(.35, 1);
    c.beginPath(); c.moveTo(x, y);
    c.quadraticCurveTo(x + Math.cos(aa)*len*.6, y + Math.sin(aa)*len*.6,
      x + Math.cos(a+.12)*len, y + Math.sin(a+.12)*len);
    c.stroke();
  }
  c.globalAlpha = 1;

  // Ears and lion's alert face in three-quarter profile.
  fur("M334 130 Q323 121 326 110 Q331 101 342 110 L350 127 Z",
    [323,103,351,133], "#c59a5e", ["#f0ce94","#76502d"], 300, 1.2, 3);
  ellipse(336, 117, 6, 8, "#765332", -.35);
  fur("M368 129 Q369 113 378 114 Q388 119 382 132 Z",
    [367,112,388,135], "#c5a06b", ["#ead0a2","#815e39"], 230, 1.8, 3);
  const face = "M344 126 C354 120 368 124 376 135 C384 144 383 157 390 168 L399 179 Q401 188 393 195 C382 206 366 202 355 190 C348 179 342 168 339 150 Q337 136 344 126 Z";
  fur(face, [336,121,402,206], grad(344, 132, 389, 190, [[0,"#dfb877"],[.35,"#c89a56"],[.68,"#bc8b45"],[1,"#dec294"]]),
    ["#fae0aa","#a87537","#d7ad70"], 2100, (x,y) => y < 156 ? 1.1 : .6, 3);
  fur("M346 157 Q349 150 358 152 L365 160 Q355 160 349 164 Z",
    [344,149,366,167], "#d6b27b", ["#edd2a1","#9c743d"], 180, .2, 2);
  line("M348 157 Q354 152 360 157", "#3c3020", 2);
  ellipse(355, 157, 3.4, 2.4, "#b2974d");
  ellipse(356, 157, 1, 2, "#171914");
  ellipse(355, 156, .75, .65, "#fff7d3");
  line("M374 153 Q378 151 381 154", "#4b3521", 1.6);
  ellipse(378, 154, 1.4, 1.2, "#c9aa68");
  line("M364 160 Q363 170 371 178", "rgba(124,83,40,.45)", 1.4);
  ellipse(381, 187, 13, 10, "#d9c39b", .25);
  ellipse(391, 183, 9, 7, "#e4cc9f", -.15);
  c.fillStyle = "#40392d";
  c.fill(path("M384 175 Q390 172 398 178 L395 183 Q390 185 385 180 Z"));
  line("M391 182 L390 188 Q384 194 376 190", "#554732", 1.2);
  line("M389 189 Q394 191 397 187", "#6c5640", .8);
  for (let i = 0; i < 17; i++) {
    ellipse(range(371,389), range(181,192), .55, .55, "rgba(77,62,39,.65)");
  }
  for (let i = 0; i < 8; i++) {
    let y = 183 + i * 1.7;
    line(`M379 ${y} Q${357-i} ${y-5+i} ${346-i*2} ${y-9+i*2}`, "rgba(249,235,199,.7)", .45);
  }

  // Golden retriever below, safely separated from the airborne lion.
  // Raised feathery tail.
  fur("M218 356 C194 356 174 346 163 325 C160 316 157 314 155 317 C152 338 168 363 188 374 L219 379 Z",
    [151,312,222,381], grad(164, 325, 197, 377, [[0,"#f4e2b9"],[.5,"#ceb57e"],[1,"#947543"]]),
    ["#fff0cf","#e5cc96","#a78a57"], 1300, (x,y)=>-.2+(x-180)*.025, 12);

  // Far legs.
  fur("M237 375 L244 405 L240 421 Q242 426 254 424 L260 420 L256 391 L260 372 Z",
    [234,370,263,428], "#b29867", ["#e7d3a9","#8d774e"], 650, 1.5, 6);
  fur("M305 373 L311 401 L316 419 Q327 425 332 419 L326 410 L325 370 Z",
    [302,367,334,426], "#ae9060", ["#e7d0a0","#80673f"], 650, 1.4, 6);

  const dogBody = "M208 352 C227 341 252 344 274 348 C292 349 304 337 317 337 C331 341 334 357 326 373 C315 391 293 393 273 388 C251 390 231 392 215 381 C203 375 201 360 208 352 Z";
  fur(dogBody, [200,337,337,396], grad(255, 342, 258, 391, [[0,"#f5dfad"],[.35,"#dbc18b"],[.7,"#c4a571"],[1,"#977a4e"]]),
    ["#fff0cd","#e5cfa2","#aa8a54","#d6b77c"], 3300, (x,y)=>.2+(y-345)*.016, 8);
  fur("M217 373 Q217 393 220 407 L215 419 Q211 427 225 428 L237 426 Q239 422 232 418 L234 393 L242 378 Z",
    [210,371,243,431], grad(218, 374, 231, 424, [[0,"#bea174"],[.5,"#e4cda1"],[1,"#eedbb6"]]),
    ["#fff0d0","#b59a70","#d4bc90"], 900, 1.65, 6);
  fur("M298 371 Q299 397 298 417 Q291 422 296 428 Q304 432 317 428 Q321 425 314 420 L318 388 L320 367 Z",
    [291,366,322,432], grad(302, 374, 310, 428, [[0,"#c3a576"],[.6,"#e4cda4"],[1,"#f2e2be"]]),
    ["#fff1d4","#b0976b","#e3cca4"], 1000, 1.6, 7);
  line("M219 423 L219 427 M225 423 L225 427 M300 425 L300 429 M307 424 L307 429", "rgba(107,87,57,.5)", .7);

  // Ruff, floppy ear, skull, muzzle.
  fur("M298 351 C300 335 307 324 319 322 L338 339 C338 361 330 380 315 389 L305 384 L299 390 L298 377 L291 378 Z",
    [290,320,341,393], grad(307, 329, 319, 389, [[0,"#f1dbac"],[.55,"#e8cf9b"],[1,"#b4935e"]]),
    ["#fff1cf","#c2a16c","#ead2a2"], 2000, 1.8, 10);
  fur("M312 325 C315 310 328 303 341 309 C353 313 355 326 355 331 L372 338 Q378 345 370 351 L351 356 Q336 363 321 350 Z",
    [309,304,379,364], grad(326, 307, 348, 358, [[0,"#f0d8a8"],[.5,"#d9b77d"],[1,"#e8d1aa"]]),
    ["#fce9bf","#b38d54","#dfc290"], 1700, .5, 4);
  fur("M318 317 C306 318 304 331 307 345 Q310 359 321 360 C330 352 332 339 329 326 Z",
    [303,314,334,363], grad(307, 320, 327, 357, [[0,"#b18a51"],[.45,"#c5a16b"],[1,"#9e7947"]]),
    ["#ebcb93","#98723f","#d4b17a"], 950, 1.4, 7);
  line("M340 327 Q344 324 348 328", "#684c2c", 1.3);
  ellipse(344, 328, 3, 2.7, "#342b20");
  ellipse(345, 327, .9, .8, "#fff6d8");
  ellipse(372, 340, 5, 3.5, "#37382d", .2);
  ellipse(372, 339, 2, .7, "#77756a", .1);
  line("M371 347 Q360 353 350 348", "#71573c", 1.3);
  c.fillStyle = "#ae7664";
  c.fill(path("M359 351 L366 350 Q367 360 362 360 Q357 359 359 351 Z"));
  line("M362 354 L362 357", "#8e5a50", .5);

  // Sunlit dust and magical sparkles surrounding the dog.
  c.save();
  for (let i = 0; i < 105; i++) {
    let x = range(169, 385), y = range(292, 432);
    const r = range(.45, 1.5);
    c.globalAlpha = range(.25, .85);
    ellipse(x, y, r, r, "#fff6c9");
  }
  c.restore();
  function sparkle(x, y, r, strength = 1) {
    c.save(); c.globalCompositeOperation = "screen";
    const glow = c.createRadialGradient(x,y,0,x,y,r*2.4);
    glow.addColorStop(0,`rgba(255,244,177,${.65*strength})`);
    glow.addColorStop(.3,`rgba(255,225,133,${.22*strength})`);
    glow.addColorStop(1,"rgba(255,221,120,0)");
    c.fillStyle = glow; c.fillRect(x-r*2.4,y-r*2.4,r*4.8,r*4.8);
    c.fillStyle = "#fffbe4";
    c.beginPath();
    c.moveTo(x,y-r); c.quadraticCurveTo(x+r*.12,y-r*.12,x+r*.68,y);
    c.quadraticCurveTo(x+r*.12,y+r*.12,x,y+r);
    c.quadraticCurveTo(x-r*.12,y+r*.12,x-r*.68,y);
    c.quadraticCurveTo(x-r*.12,y-r*.12,x,y-r); c.fill();
    line(`M${x-r*.43} ${y-r*.43} L${x+r*.43} ${y+r*.43}`, "rgba(255,249,209,.65)", .6);
    line(`M${x+r*.43} ${y-r*.43} L${x-r*.43} ${y+r*.43}`, "rgba(255,249,209,.65)", .6);
    c.restore();
  }
  [[192,340,8],[234,333,6],[270,353,9],[292,309,7],[337,292,10],
   [368,318,5],[351,378,9],[279,405,7],[200,394,5],[247,375,5],
   [318,364,5],[384,364,6],[177,367,4]].forEach(s=>sparkle(...s));

  // Foreground grass and a subtle lens vignette.
  for (let i = 0; i < 170; i++) {
    let x = range(0,512), y = range(446,530), h = range(7,34);
    c.globalAlpha = range(.18,.5);
    line(`M${x} ${y} Q${x+range(-6,6)} ${y-h*.7} ${x+range(-12,12)} ${y-h}`,
      ["#d7c28b","#76764c","#ac9c66"][i%3], range(.6,1.7));
  }
  c.globalAlpha = 1;
  let vignette = c.createRadialGradient(280,235,150,256,256,360);
  vignette.addColorStop(0,"rgba(41,35,22,0)");
  vignette.addColorStop(1,"rgba(41,35,22,.26)");
  c.fillStyle = vignette; c.fillRect(0,0,512,512);

  // Fine natural grain unifies the painted fur and distant landscape.
  const pixels = c.getImageData(0,0,1024,1024);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const n = (rnd()-.5)*5;
    pixels.data[i] += n; pixels.data[i+1] += n; pixels.data[i+2] += n;
  }
  c.putImageData(pixels,0,0);
}