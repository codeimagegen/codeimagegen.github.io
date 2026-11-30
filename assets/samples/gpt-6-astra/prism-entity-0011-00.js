async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText += ";position:relative;overflow:hidden;background:#f3eeea;";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  stage.appendChild(canvas);
  const c = canvas.getContext("2d");
  c.scale(2, 2);

  let seed = 972341;
  function random() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const path = s => new Path2D(s);
  function ellipse(x, y, rx, ry, angle = 0) {
    const p = new Path2D();
    p.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
    return p;
  }
  function radial(x, y, r, stops) {
    const g = c.createRadialGradient(x, y, 1, x, y, r);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    return g;
  }

  const bg = c.createLinearGradient(0, 0, 512, 512);
  bg.addColorStop(0, "#f9f6f2");
  bg.addColorStop(0.7, "#eee7e2");
  bg.addColorStop(1, "#e4dbd5");
  c.fillStyle = bg;
  c.fillRect(0, 0, 512, 512);
  c.fillStyle = radial(230, 180, 340, [[0, "#ffffff75"], [1, "#ffffff00"]]);
  c.fillRect(0, 0, 512, 512);

  c.save();
  c.translate(258, 446);
  c.scale(1, 0.2);
  c.fillStyle = radial(0, 0, 160, [[0, "#72544940"], [.45, "#83685a24"], [1, "#83685a00"]]);
  c.fillRect(-170, -170, 340, 340);
  c.restore();

  const mask = document.createElement("canvas");
  mask.width = mask.height = 512;
  const m = mask.getContext("2d", { willReadFrequently: true });

  function plush(p, bounds, options = {}) {
    const [x, y, w, h] = bounds;
    const {
      light = "#edd0cd", mid = "#d8acaf", dark = "#b57f8a",
      count = Math.floor(w * h * .75), flow = 1.4, length = 3.2
    } = options;
    m.clearRect(0, 0, 512, 512);
    m.fillStyle = "white";
    m.fill(p);
    const data = m.getImageData(0, 0, 512, 512).data;
    function inside(px, py) {
      px = Math.floor(px); py = Math.floor(py);
      return px >= 0 && px < 512 && py >= 0 && py < 512 && data[(py * 512 + px) * 4 + 3] > 100;
    }

    c.fillStyle = mid;
    c.fill(p);

    c.save();
    c.clip(p);
    const g = c.createRadialGradient(x + w * .36, y + h * .23, w * .04, x + w * .48, y + h * .37, Math.max(w, h) * .72);
    g.addColorStop(0, light);
    g.addColorStop(.48, mid);
    g.addColorStop(1, dark);
    c.fillStyle = g;
    c.fillRect(x - 5, y - 5, w + 10, h + 10);

    // Thousands of individually curved fibers create the short, soft plush pile.
    for (let i = 0; i < count; i++) {
      const px = x + random() * w;
      const py = y + random() * h;
      if (!inside(px, py)) continue;
      const a = flow + (random() - .5) * 2.6 + Math.sin(px * .09 + py * .045) * .5;
      const len = .7 + random() * length;
      const dx = Math.cos(a) * len, dy = Math.sin(a) * len;
      const bright = random();
      c.strokeStyle = bright < .42
        ? `rgba(255,237,229,${.12 + random() * .32})`
        : bright < .85
          ? `rgba(130,75,88,${.045 + random() * .105})`
          : `rgba(255,246,236,${.24 + random() * .24})`;
      c.lineWidth = .25 + random() * .55;
      c.beginPath();
      c.moveTo(px, py);
      c.quadraticCurveTo(px + dx * .65 + .65, py + dy * .35, px + dx, py + dy);
      c.stroke();
    }
    c.restore();

    // A feathered silhouette, rather than a hard vector outline.
    for (let i = 0; i < count * .6; i++) {
      const px = x + random() * w, py = y + random() * h;
      if (!inside(px, py)) continue;
      const a = random() * Math.PI * 2;
      const len = 1.2 + random() * 3.3;
      const ex = px + Math.cos(a) * len, ey = py + Math.sin(a) * len;
      if (inside(ex, ey)) continue;
      c.lineWidth = .35 + random() * .45;
      c.strokeStyle = random() < .65 ? "rgba(224,183,184,.48)" : "rgba(246,219,212,.6)";
      c.beginPath();
      c.moveTo(px, py);
      c.quadraticCurveTo((px + ex) / 2 + .4, (py + ey) / 2, ex, ey);
      c.stroke();
    }
  }

  // The two floppy ears sit behind the face and drape down to the chest.
  const leftEar = path("M202 117 C190 96 168 98 153 122 C137 149 132 190 132 229 C131 269 138 300 155 307 C171 313 183 298 181 275 C178 246 176 213 181 183 C185 157 202 142 202 117 Z");
  plush(leftEar, [130, 98, 76, 213], { mid:"#d4a4ab", dark:"#a97783", count:16000, flow:1.65 });
  const rightEar = path("M309 115 C326 96 347 105 359 133 C372 167 377 209 379 246 C382 278 376 303 362 309 C347 315 334 302 334 282 C337 249 334 218 328 190 C322 162 307 140 309 115 Z");
  plush(rightEar, [305, 100, 78, 212], { mid:"#d0a0a7", dark:"#a97783", count:16000, flow:1.45 });

  plush(path("M164 143 C150 174 146 218 147 252 C147 278 151 289 158 289 C166 286 166 270 164 248 C161 204 170 171 173 153 C175 142 169 136 164 143 Z"),
    [144, 138, 32, 153], {light:"#e1b6b8", mid:"#cf9ca5", dark:"#b7818f", count:5500, length:1.6});
  plush(path("M344 146 C355 177 365 225 364 260 C364 280 361 290 354 289 C346 287 347 271 347 250 C349 212 338 170 337 153 C336 144 340 140 344 146 Z"),
    [335, 140, 32, 152], {light:"#ddb0b3", mid:"#ca97a2", dark:"#b47e8c", count:5000, length:1.6});

  const body = path("M222 231 C197 250 186 294 188 337 C187 373 198 408 222 421 C242 432 279 431 300 414 C321 395 326 357 319 318 C313 277 299 244 280 233 C264 225 239 224 222 231 Z");
  plush(body, [185, 224, 141, 209], {light:"#ecd0cd", mid:"#d6a8ad", dark:"#ad7986", count:25500, flow:1.55, length:3.6});

  // Delicate shading at the neck and arm seams.
  c.save();
  c.clip(body);
  c.fillStyle = radial(259, 247, 66, [[0, "#8d5a6b39"], [.55, "#a8798717"], [1, "#a8798700"]]);
  c.fillRect(187, 223, 140, 95);
  c.restore();

  const armL = path("M200 253 C181 251 170 274 167 300 C164 325 166 353 177 364 C188 374 204 366 210 350 C217 331 214 300 214 280 C213 265 209 256 200 253 Z");
  plush(armL, [163, 250, 55, 121], {light:"#e7c3c2",mid:"#d7a8ad",dark:"#b17c88",count:8500,flow:1.8});
  const armR = path("M306 255 C324 251 336 273 341 298 C346 322 345 349 336 362 C326 375 311 368 305 351 C298 331 297 303 296 282 C296 268 299 259 306 255 Z");
  plush(armR, [294, 250, 53, 121], {light:"#e4bfc0",mid:"#cfa0a8",dark:"#a9717f",count:8500,flow:1.3});

  // Broad, unjointed plush feet, slightly splayed.
  plush(ellipse(203, 414, 52, 34, -.23), [151, 377, 105, 75],
    {light:"#f0d1ce", mid:"#dcb3b5", dark:"#b4848e", count:9500, flow:2, length:3.4});
  plush(ellipse(307, 414, 52, 34, .23), [255, 377, 105, 75],
    {light:"#ebc9c7", mid:"#d7acb0", dark:"#af7d88", count:9500, flow:1.2, length:3.4});

  // Rounded, very slightly pear-shaped head.
  const head = path("M256 101 C222 99 198 113 184 137 C169 161 171 190 183 213 C195 237 222 252 253 254 C285 256 315 242 329 219 C343 196 343 169 332 145 C319 117 290 101 256 101 Z");
  plush(head, [170, 99, 174, 158], {light:"#f0d1ce",mid:"#ddb2b5",dark:"#b98692",count:30000,flow:1.5,length:3.3});

  // Soft muzzle volume is integrated into the fur, with no separate hard patch.
  c.save();
  c.clip(head);
  c.fillStyle = radial(250, 212, 48, [[0,"#ffe7dd50"], [.6,"#f8dcd52c"], [1,"#f8dcd500"]]);
  c.fillRect(200, 166, 105, 92);
  c.restore();

  function eye(x, y, rx) {
    c.fillStyle = radial(x, y, 11, [[0,"#8b596366"], [.5,"#9c687b25"], [1,"#9c687b00"]]);
    c.fillRect(x-12,y-12,24,24);
    c.save();
    c.translate(x,y);
    c.rotate(-.08);
    c.fillStyle = "#3a2a2c";
    c.beginPath(); c.ellipse(0,0,rx+ .6,5.4,0,0,Math.PI*2); c.fill();
    c.fillStyle = c.createLinearGradient(-3,-5,3,5);
    c.fillStyle.addColorStop(0,"#332829");
    c.fillStyle.addColorStop(.45,"#171517");
    c.fillStyle.addColorStop(1,"#39292c");
    c.beginPath(); c.ellipse(0,0,rx,4.8,0,0,Math.PI*2); c.fill();
    c.fillStyle = "#fff6e7a0";
    c.beginPath(); c.ellipse(-1.3,-2.1,1.1,.9,-.4,0,Math.PI*2); c.fill();
    c.fillStyle = "#ffffff28";
    c.beginPath(); c.arc(1.3,2,.6,0,7); c.fill();
    c.restore();
  }
  eye(222, 181, 4.1);
  eye(289, 181, 4.1);

  c.save();
  c.lineCap = "round";
  c.lineJoin = "round";
  c.strokeStyle = "#936771";
  c.lineWidth = 1.05;
  c.beginPath();
  c.moveTo(255.5, 210);
  c.quadraticCurveTo(255.8, 216, 254.5, 219);
  c.quadraticCurveTo(250.5, 222.4, 246.7, 218.8);
  c.moveTo(254.5, 219);
  c.quadraticCurveTo(259.5, 222.4, 263, 218.5);
  c.stroke();

  const nose = path("M248 202.5 Q255.5 199.6 263 202.6 Q264 204.4 260.4 207.6 L257.5 210.5 Q255.8 212 254 210.5 L249 206.4 Q246.9 204.3 248 202.5 Z");
  c.fillStyle = "#b58089";
  c.fill(nose);
  c.save();
  c.clip(nose);
  for (let i=0;i<28;i++) {
    c.strokeStyle = i%3 ? "#d5a4a590" : "#9f6c7860";
    c.lineWidth=.45;
    c.beginPath();
    c.moveTo(247+i*.63,201);
    c.lineTo(249+i*.53,212);
    c.stroke();
  }
  c.restore();
  c.restore();

  // Subtle photographic grain ties the plush and studio backdrop together.
  const grain = document.createElement("canvas");
  grain.width = grain.height = 1024;
  const gc = grain.getContext("2d");
  const image = gc.createImageData(1024,1024);
  for (let i=0;i<image.data.length;i+=4) {
    const v = random() < .5 ? 255 : 94;
    image.data[i]=v; image.data[i+1]=v; image.data[i+2]=v;
    image.data[i+3]=Math.floor(random()*8);
  }
  gc.putImageData(image,0,0);
  c.drawImage(grain,0,0,512,512);
}