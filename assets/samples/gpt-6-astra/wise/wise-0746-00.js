async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  stage.style.cssText += ";overflow:hidden;background:#dbe5ed";
  stage.appendChild(canvas);
  const c = canvas.getContext("2d");
  c.scale(2, 2);

  let seed = 729361;
  const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) | 0) >>> 0) / 4294967296;
  const range = (a, b) => a + (b - a) * random();
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const path = s => new Path2D(s);
  const test = document.createElement("canvas").getContext("2d");
  const rgb = (r, g, b, a = 1) => `rgba(${r | 0},${g | 0},${b | 0},${a})`;

  function ellipse(x, y, rx, ry, color, rotation = 0) {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
    c.fill();
  }
  function radial(x, y, r, stops) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    return g;
  }
  function fur(p, box, count, flow, color, length = 6) {
    c.save();
    c.clip(p);
    c.lineCap = "round";
    for (let i = 0; i < count; i++) {
      const x = range(box[0], box[2]), y = range(box[1], box[3]);
      if (!test.isPointInPath(p, x, y)) continue;
      const a = flow(x, y) + range(-0.38, 0.38);
      const len = length * range(0.35, 1.8);
      const tone = color(x, y, random());
      c.strokeStyle = tone;
      c.lineWidth = range(0.22, 0.64);
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(
        x + Math.cos(a - 0.08) * len * 0.5,
        y + Math.sin(a - 0.08) * len * 0.5,
        x + Math.cos(a) * len,
        y + Math.sin(a) * len
      );
      c.stroke();
    }
    c.restore();
  }
  function edgeFur(points, count, colors, length = 7) {
    c.lineCap = "round";
    for (let i = 0; i < count; i++) {
      const j = Math.floor(random() * (points.length - 1));
      const t = random();
      const a = points[j], b = points[j + 1];
      const x = a[0] + (b[0] - a[0]) * t;
      const y = a[1] + (b[1] - a[1]) * t;
      const angle = a[2] + (b[2] - a[2]) * t + range(-0.35, 0.35);
      const l = range(2, length);
      c.strokeStyle = colors[Math.floor(random() * colors.length)];
      c.lineWidth = range(0.3, 0.8);
      c.beginPath();
      c.moveTo(x - Math.cos(angle) * 3, y - Math.sin(angle) * 3);
      c.quadraticCurveTo(x, y, x + Math.cos(angle) * l, y + Math.sin(angle) * l);
      c.stroke();
    }
  }

  // Distant, softly defocused snowfield.
  let g = c.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, "#aebfcf");
  g.addColorStop(0.43, "#d2dce4");
  g.addColorStop(0.7, "#e5ebee");
  g.addColorStop(1, "#f0f3f4");
  c.fillStyle = g;
  c.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 65; i++) {
    const x = range(-80, 580), y = range(-50, 370), r = range(30, 130);
    c.fillStyle = radial(x, y, r, [
      [0, random() > 0.5 ? "rgba(248,250,249,.18)" : "rgba(101,130,153,.065)"],
      [1, "rgba(175,195,211,0)"]
    ]);
    c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  c.save();
  c.filter = "blur(13px)";
  c.fillStyle = "#c2d0dc";
  c.beginPath();
  c.moveTo(0, 343);
  c.bezierCurveTo(140, 309, 223, 359, 340, 324);
  c.bezierCurveTo(410, 308, 475, 317, 512, 302);
  c.lineTo(512, 373);
  c.lineTo(0, 395);
  c.fill();
  c.restore();
  c.fillStyle = radial(273, 434, 177, [[0, "rgba(94,117,138,.28)"], [0.55, "rgba(122,144,164,.13)"], [1, "rgba(160,180,197,0)"]]);
  c.save();
  c.translate(0, 244);
  c.scale(1, 0.44);
  c.fillRect(65, 240, 420, 340);
  c.restore();

  // The shaded rear of the dense winter coat.
  const body = path("M171 393 C145 366 151 319 166 287 C182 253 209 236 238 235 C269 232 301 256 314 289 C331 330 324 380 300 414 C272 439 204 433 171 393 Z");
  c.fillStyle = radial(201, 285, 153, [[0, "#f3f2e9"], [0.38, "#e7e9e5"], [0.73, "#bbc8d0"], [1, "#8299aa"]]);
  c.fill(body);
  fur(body, [145, 230, 332, 438], 15500,
    (x, y) => 1.7 + (x - 235) / 125 + (y - 320) / 450,
    (x, y, n) => {
      const light = clamp(1 - Math.hypot((x - 190) * 0.8, y - 270) / 210, 0, 1);
      const v = 171 + light * 66 + n * 29;
      return rgb(v, v + 5, v + 5 + (1 - light) * 7, range(0.35, 0.8));
    }, 9);
  edgeFur([[169, 298, -2.8], [157, 327, -3], [154, 356, 3], [166, 387, 2.4]],
    550, ["#d8e0e2", "#e9ece8", "#d0dadf"], 9);

  // Far foreleg, partly concealed by the chest.
  const farLeg = path("M302 307 C322 307 334 329 332 359 L331 407 C346 417 345 430 329 434 L303 435 C293 432 293 421 300 409 L296 358 Z");
  c.fillStyle = c.createLinearGradient(295, 0, 344, 0);
  c.fillStyle.addColorStop(0, "#acbdc7");
  c.fillStyle.addColorStop(0.5, "#d5dfe2");
  c.fillStyle.addColorStop(1, "#bdccd5");
  c.fill(farLeg);
  fur(farLeg, [292, 305, 346, 436], 3000, () => 1.53,
    (x, y, n) => rgb(191 + n * 46, 204 + n * 36, 211 + n * 30, 0.65), 5);

  // Near foreleg and soft, broad paw.
  const nearLeg = path("M260 306 C282 298 305 316 305 345 C306 369 296 397 296 415 C306 420 311 433 300 440 C285 447 256 443 251 436 C247 429 257 416 260 408 C262 381 249 347 260 306 Z");
  c.fillStyle = radial(272, 352, 91, [[0, "#f1f2eb"], [0.55, "#e0e6e5"], [1, "#b5c6d0"]]);
  c.fill(nearLeg);
  fur(nearLeg, [246, 300, 313, 447], 5300,
    (x, y) => y > 414 ? 1.6 + (x - 278) / 31 : 1.5 + (x - 275) / 170,
    (x, y, n) => {
      let v = 209 + n * 40 - Math.max(0, x - 283) * 0.55;
      return rgb(v, v + 4, v + 2, 0.72);
    }, 6);
  c.strokeStyle = "rgba(107,130,145,.28)";
  c.lineWidth = 0.8;
  for (const x of [273, 285, 296]) {
    c.beginPath();
    c.moveTo(x, 435);
    c.quadraticCurveTo(x - 2, 431, x - 1, 428);
    c.stroke();
  }

  // The large plume wraps around the haunch and rests on the snow.
  const tail = path("M190 348 C173 339 146 347 130 365 C114 383 90 399 81 416 C74 431 92 442 113 446 C154 453 212 448 245 430 C265 420 268 407 257 397 C244 383 213 389 186 404 C173 411 153 417 143 413 C152 398 181 392 192 376 C200 365 199 355 190 348 Z");
  c.fillStyle = radial(151, 389, 121, [[0, "#f5f3e9"], [0.45, "#e8eae5"], [0.8, "#d2dce0"], [1, "#acbeca"]]);
  c.fill(tail);
  fur(tail, [75, 341, 270, 452], 12500,
    (x, y) => y < 400 ? 2.6 - (x - 140) / 120 : 0.22 - (x - 160) / 250,
    (x, y, n) => {
      let v = 202 + n * 47 - Math.max(0, y - 426) * 0.8;
      return rgb(v, v + 5, v + 3, range(0.4, 0.85));
    }, 11);
  edgeFur([[83, 417, 2.8], [92, 436, 2.1], [130, 446, 1.7], [175, 445, 1.2], [220, 436, 0.8]],
    900, ["#e8eceb", "#e0e6e7", "#f1f2ed"], 9);

  // Neck ruff.
  const chest = path("M231 232 C253 219 299 227 323 249 C337 270 329 307 310 337 C296 355 268 355 247 333 C226 313 212 270 231 232 Z");
  c.fillStyle = radial(258, 265, 105, [[0, "#f7f6ed"], [0.5, "#e6ebe7"], [0.82, "#bdcdd5"], [1, "#9eb5c4"]]);
  c.fill(chest);
  fur(chest, [211, 222, 339, 358], 11000,
    (x, y) => 1.57 + (x - 278) / 92,
    (x, y, n) => {
      const v = 212 + n * 40 - Math.max(0, x - 286) * 0.55 - Math.max(0, y - 320) * 0.3;
      return rgb(v, v + 4, v + 2, range(0.45, 0.85));
    }, 9);

  // Small insulated ears, their inner fur cool gray rather than bare skin.
  const earL = path("M230 207 C223 185 224 153 235 143 C244 137 267 165 272 190 L263 210 Z");
  const earR = path("M307 185 C313 163 332 140 342 146 C353 156 354 181 346 205 L320 211 Z");
  for (const [p, x] of [[earL, 240], [earR, 334]]) {
    c.fillStyle = radial(x - 5, 160, 58, [[0, "#f4f1e5"], [0.55, "#e0e4df"], [1, "#a5b7c2"]]);
    c.fill(p);
    fur(p, [219, 137, 359, 215], 3500, (xx, yy) => -1.6 + (xx - x) / 36,
      (xx, yy, n) => rgb(207 + n * 45, 214 + n * 38, 214 + n * 34, 0.8), 5);
  }
  const innerL = path("M238 155 C233 168 237 190 247 195 L258 189 C254 176 246 159 238 155 Z");
  const innerR = path("M338 157 C328 166 321 182 323 194 L340 195 C345 181 344 166 338 157 Z");
  for (const p of [innerL, innerR]) {
    c.fillStyle = "#a7b4b9";
    c.fill(p);
    fur(p, [228, 150, 349, 204], 2300, (x, y) => -1.5,
      (x, y, n) => rgb(158 + n * 80, 170 + n * 72, 174 + n * 66, 0.75), 5);
  }
  edgeFur([[229, 178, -2.8], [229, 155, -2.3], [236, 143, -1.6], [251, 155, -0.7],
           [319, 168, -2.2], [337, 146, -1.6], [349, 165, -0.2]],
    500, ["#eff0e8", "#e2e7e2", "#f8f7ef"], 5);

  // Broad winter face, tapering to the pointed muzzle.
  const head = path("M238 186 C254 175 280 179 295 183 C315 178 338 189 347 208 C355 224 349 244 335 256 C325 269 320 280 307 285 C290 287 275 278 261 267 C240 260 221 246 220 227 C219 209 228 194 238 186 Z");
  c.fillStyle = radial(263, 202, 98, [[0, "#faf8ed"], [0.45, "#f0f0e7"], [0.72, "#d8e0df"], [1, "#a9bdca"]]);
  c.fill(head);
  fur(head, [216, 176, 357, 289], 16000,
    (x, y) => {
      if (y < 220) return -1.6 + (x - 284) / 63;
      return Math.atan2(y - 212, x - 290);
    },
    (x, y, n) => {
      const shadow = Math.max(0, x - 296) * 0.5 + Math.max(0, y - 247) * 0.42;
      const v = 216 + n * 38 - shadow;
      return rgb(v, v + 3, v - 2 + shadow * 0.18, range(0.45, 0.85));
    }, 5);
  edgeFur([[236, 191, -2.4], [224, 213, -2.9], [222, 234, 2.9], [237, 251, 2.5],
           [256, 264, 2.1], [328, 266, 0.9], [345, 246, 0.2], [350, 220, -0.2]],
    1100, ["#eef0e8", "#e1e7e3", "#f5f5eb"], 7);

  function eye(x, y, w, tilt) {
    c.save();
    c.translate(x, y);
    c.rotate(tilt);
    c.fillStyle = radial(0, 0, w * 1.5, [[0, "rgba(92,104,103,.5)"], [0.5, "rgba(137,146,139,.22)"], [1, "rgba(200,208,199,0)"]]);
    c.fillRect(-w * 1.5, -w * 1.5, w * 3, w * 3);
    c.fillStyle = "#262b29";
    c.beginPath();
    c.moveTo(-w, 0);
    c.bezierCurveTo(-w * 0.45, -5.5, w * 0.45, -5.5, w, -0.6);
    c.bezierCurveTo(w * 0.5, 4.7, -w * 0.45, 5, -w, 0);
    c.fill();
    ellipse(0, -0.1, 4.1, 4, "#574c36");
    ellipse(0.6, -0.2, 2.6, 3.5, "#111b1e");
    ellipse(-1.3, -1.8, 1.25, 0.8, "#dde4df");
    ellipse(1.9, 1.4, 0.45, 0.4, "#a8b5ba");
    c.strokeStyle = "#4c5047";
    c.lineWidth = 0.8;
    c.beginPath();
    c.moveTo(-w, 0);
    c.quadraticCurveTo(0, -8, w, -0.6);
    c.stroke();
    c.restore();
  }
  eye(263, 229, 8.2, 0.16);
  eye(323, 224, 7.3, -0.23);

  // Raised bridge and fine short fur around the nose.
  const muzzle = path("M286 230 C294 229 304 235 310 245 C318 250 326 258 322 269 C317 280 301 282 289 274 C279 270 272 260 277 251 Z");
  c.fillStyle = radial(291, 246, 42, [[0, "#f7f6ec"], [0.55, "#e9ece5"], [1, "#bfced3"]]);
  c.fill(muzzle);
  fur(muzzle, [271, 228, 328, 284], 4400,
    (x, y) => Math.atan2(y - 251, x - 303) * 0.7 + 0.35,
    (x, y, n) => rgb(216 + n * 35, 222 + n * 30, 218 + n * 31, 0.7), 3);
  c.strokeStyle = "rgba(74,86,87,.66)";
  c.lineWidth = 1;
  c.beginPath();
  c.moveTo(309, 266);
  c.lineTo(308, 273);
  c.quadraticCurveTo(301, 278, 290, 271);
  c.moveTo(308, 273);
  c.quadraticCurveTo(315, 276, 320, 269);
  c.stroke();

  const nose = path("M298 258 C301 254 315 252 321 257 C324 260 318 267 312 270 C307 272 300 266 298 262 Z");
  c.fillStyle = c.createLinearGradient(0, 254, 0, 271);
  c.fillStyle.addColorStop(0, "#4c585b");
  c.fillStyle.addColorStop(0.45, "#253033");
  c.fillStyle.addColorStop(1, "#121e23");
  c.fill(nose);
  c.save();
  c.clip(nose);
  for (let i = 0; i < 130; i++) {
    ellipse(range(297, 324), range(254, 272), range(0.2, 0.55), range(0.2, 0.45),
      random() < 0.5 ? "rgba(160,176,180,.24)" : "rgba(3,12,17,.3)");
  }
  c.restore();
  ellipse(303, 260.5, 2.8, 1.25, "#111c20", 0.35);
  ellipse(317, 259.5, 2.5, 1.15, "#111b1d", -0.4);
  c.strokeStyle = "rgba(194,205,205,.6)";
  c.lineWidth = 0.75;
  c.beginPath();
  c.moveTo(303, 256.8);
  c.quadraticCurveTo(309, 255.2, 314, 256);
  c.stroke();

  // Sparse whiskers catch the cold diffuse daylight.
  for (let side of [-1, 1]) {
    for (let i = 0; i < 10; i++) {
      const x = side < 0 ? range(281, 296) : range(319, 325);
      const y = range(263, 274);
      ellipse(x, y, 0.45, 0.45, "rgba(100,116,119,.3)");
      c.strokeStyle = i % 3 ? "rgba(244,248,242,.68)" : "rgba(111,132,143,.32)";
      c.lineWidth = range(0.25, 0.5);
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(x + side * 18, y - 4, x + side * range(27, 45), y + range(-9, 9));
      c.stroke();
    }
  }

  // Powder overlaps the contact points and gives the foreground scale.
  for (let i = 0; i < 2100; i++) {
    const x = range(0, 512), y = range(365, 512);
    if (y < 440 && x > 85 && x < 347) continue;
    const r = range(0.2, 1.3) * (0.4 + (y - 365) / 130);
    ellipse(x, y, r * range(1, 2.5), r * 0.4,
      random() < 0.7 ? "rgba(255,255,252,.5)" : "rgba(138,163,182,.18)");
  }
  for (let i = 0; i < 160; i++) {
    const x = range(249, 340), y = range(438, 447);
    ellipse(x, y, range(0.4, 2.5), range(0.3, 1), "rgba(239,245,246,.65)");
  }

  // Subtle photographic grain, with no sharp digital outlines.
  const image = c.getImageData(0, 0, 1024, 1024);
  const data = image.data;
  for (let i = 0; i < data.length; i += 4) {
    const n = (random() - 0.5) * 3.8;
    data[i] = clamp(data[i] + n, 0, 255);
    data[i + 1] = clamp(data[i + 1] + n, 0, 255);
    data[i + 2] = clamp(data[i + 2] + n, 0, 255);
  }
  c.putImageData(image, 0, 0);
}