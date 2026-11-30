async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#f7f5f1;";
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.cssText = "display:block;width:512px;height:512px;";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const TAU = Math.PI * 2;

  function rr(x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  }

  function ellipse(x, y, rx, ry, rot = 0) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rot, 0, TAU);
  }

  function poly(points) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
  }

  function lungPath(left = false) {
    const p = left
      ? new Path2D(
          "M26 335 C25 277 52 223 103 189 C138 164 185 143 238 145 C279 146 316 159 347 181 C386 209 421 249 434 302 C446 352 431 402 390 427 C352 450 309 458 264 453 C219 449 185 435 159 413 C122 382 92 348 93 312 C93 293 87 281 77 270 Z"
        )
      : new Path2D(
          "M487 335 C486 277 459 223 408 189 C373 164 326 143 273 145 C232 146 195 159 164 181 C125 209 90 249 77 302 C65 352 80 402 121 427 C159 450 202 458 247 453 C292 449 326 435 352 413 C389 382 419 348 420 312 C420 293 426 281 436 270 Z"
        );
    return p;
  }

  function drawBackground() {
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, "#faf9f6");
    bg.addColorStop(0.65, "#f3f1eb");
    bg.addColorStop(1, "#e9e5dc");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const glow = ctx.createRadialGradient(256, 250, 30, 256, 260, 350);
    glow.addColorStop(0, "rgba(255,255,255,.8)");
    glow.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "rgba(145,137,126,.12)";
    ctx.lineWidth = 1;
    for (let y = 370; y < 512; y += 18) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(140, y - 6, 350, y + 7, 512, y - 3);
      ctx.stroke();
    }
  }

  function drawTrachea() {
    ctx.save();
    ctx.shadowColor = "rgba(28,34,37,.28)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 5;

    const tg = ctx.createLinearGradient(0, 45, 0, 158);
    tg.addColorStop(0, "#d9d5ca");
    tg.addColorStop(.38, "#f5f2e9");
    tg.addColorStop(.62, "#bcb8ad");
    tg.addColorStop(1, "#e4e0d5");

    ctx.beginPath();
    ctx.moveTo(207, 35);
    ctx.bezierCurveTo(211, 52, 210, 64, 208, 79);
    ctx.bezierCurveTo(205, 102, 207, 124, 220, 146);
    ctx.lineTo(301, 146);
    ctx.bezierCurveTo(313, 120, 310, 94, 307, 75);
    ctx.bezierCurveTo(305, 61, 305, 49, 310, 35);
    ctx.closePath();
    ctx.fillStyle = tg;
    ctx.fill();
    ctx.shadowColor = "transparent";

    ctx.strokeStyle = "rgba(89,87,80,.58)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(207, 40);
    ctx.bezierCurveTo(208, 78, 209, 111, 224, 145);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(306, 40);
    ctx.bezierCurveTo(303, 80, 300, 114, 284, 145);
    ctx.stroke();

    for (let i = 0; i < 6; i++) {
      const yy = 61 + i * 14;
      ctx.strokeStyle = `rgba(123,119,110,${.4 - i * .035})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(208 - i * .2, yy);
      ctx.bezierCurveTo(226, yy - 4, 285, yy - 4, 308 - i * .1, yy);
      ctx.stroke();
    }

    ctx.fillStyle = "#d8d3c9";
    ctx.beginPath();
    ctx.moveTo(191, 145);
    ctx.quadraticCurveTo(255, 127, 321, 145);
    ctx.quadraticCurveTo(256, 166, 191, 145);
    ctx.fill();
    ctx.strokeStyle = "rgba(91,86,78,.65)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.restore();
  }

  function drawLung(l, index) {
    ctx.save();
    ctx.shadowColor = "rgba(54,64,68,.28)";
    ctx.shadowBlur = 20;
    ctx.shadowOffsetY = 9;

    const pg = ctx.createLinearGradient(
      l ? 100 : 412, 155,
      l ? 255 : 255, 430
    );
    pg.addColorStop(0, l ? "#f3c4a7" : "#f3c4a7");
    pg.addColorStop(.3, l ? "#efb395" : "#efb395");
    pg.addColorStop(.72, l ? "#d9947c" : "#d9947c");
    pg.addColorStop(1, "#b96f66");

    ctx.fillStyle = pg;
    ctx.fill(lungPath(l));
    ctx.shadowColor = "transparent";

    ctx.save();
    ctx.clip(lungPath(l));

    const lobes = l
      ? [
          ["M26 335 C38 276 78 228 129 192 C160 170 193 160 217 161 C186 216 174 270 181 340 C168 304 152 263 124 225 C96 187 57 190 34 231 C28 244 26 319 26 335 Z"],
          ["M213 160 C257 148 302 162 333 194 C361 223 382 267 383 319 C375 288 356 255 329 222 C302 188 263 178 213 160 Z"]
        ]
      : [
          ["M187 160 C229 148 276 162 306 195 C336 225 358 272 358 323 C345 286 322 249 294 220 C265 188 225 178 187 160 Z"],
          ["M91 192 C122 166 156 160 185 163 C154 219 143 275 150 344 C133 303 116 261 84 226 C77 214 76 201 91 192 Z"]
        ];

    for (const lp of lobes) {
      ctx.fillStyle = "rgba(255,224,204,.42)";
      ctx.fill(new Path2D(lp[0]));
      ctx.strokeStyle = "rgba(177,101,91,.43)";
      ctx.lineWidth = 1.6;
      ctx.stroke(new Path2D(lp[0]));
    }

    ctx.globalAlpha = .25;
    for (let i = 0; i < 42; i++) {
      const x = 75 + ((i * 71) % 360);
      const y = 178 + ((i * 43) % 240);
      ctx.strokeStyle = i % 3 ? "#fff1e4" : "#a95f61";
      ctx.lineWidth = .7;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.bezierCurveTo(x - 18, y + 18, x + 21, y + 28, x - 4, y + 50);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    ctx.strokeStyle = "rgba(129,68,68,.34)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(88, 271);
    ctx.bezierCurveTo(129, 286, 153, 332, 172, 388);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(424, 271);
    ctx.bezierCurveTo(383, 286, 359, 332, 340, 388);
    ctx.stroke();

    ctx.restore();

    ctx.strokeStyle = "rgba(133,72,72,.7)";
    ctx.lineWidth = 2.2;
    ctx.stroke(lungPath(l));

    ctx.restore();
  }

  function drawVeins() {
    ctx.lineCap = "round";
    const vein = ctx.createLinearGradient(0, 100, 0, 400);
    vein.addColorStop(0, "#9da9a4");
    vein.addColorStop(.45, "#d9ded8");
    vein.addColorStop(1, "#7d918e");

    const paths = [
      [[92,303],[79,337],[87,358],[72,382],[87,407],[76,435]],
      [[151,245],[166,266],[155,291],[173,316],[161,347],[178,378]],
      [[320,245],[305,266],[316,291],[298,316],[310,347],[293,378]],
      [[362,303],[375,337],[367,358],[382,382],[367,407],[378,435]]
    ];

    for (const p of paths) {
      ctx.strokeStyle = "rgba(63,95,93,.45)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(...p[0]);
      for (let i = 1; i < p.length; i++) ctx.lineTo(...p[i]);
      ctx.stroke();

      ctx.strokeStyle = vein;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(...p[0]);
      for (let i = 1; i < p.length; i++) ctx.lineTo(...p[i]);
      ctx.stroke();

      ctx.fillStyle = "rgba(52,81,80,.55)";
      ctx.beginPath();
      ctx.ellipse(p[p.length - 1][0], p[p.length - 1][1], 2.2, 4, -.4, 0, TAU);
      ctx.fill();
    }
  }

  function drawBronchi() {
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const bronchus = ctx.createLinearGradient(0, 145, 0, 270);
    bronchus.addColorStop(0, "#9d756e");
    bronchus.addColorStop(.35, "#d4a29a");
    bronchus.addColorStop(.8, "#ad7774");

    const leftBranches = [
      [[257,155],[237,180],[213,204],[180,228],[146,253]],
      [[255,157],[254,193],[251,230],[248,267]],
      [[258,157],[278,180],[302,204],[337,229],[369,254]],
      [[253,183],[230,208],[202,237],[175,278]],
      [[260,184],[282,208],[311,237],[341,278]]
    ];

    const rightBranches = [
      [[254,155],[275,180],[300,204],[335,228],[368,253]],
      [[254,157],[255,193],[258,230],[261,267]],
      [[252,183],[275,208],[303,237],[330,278]],
      [[258,184],[238,208],[210,237],[180,278]]
    ];

    const all = [...leftBranches, ...rightBranches];
    for (const p of all) {
      ctx.strokeStyle = "rgba(95,64,65,.5)";
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(...p[0]);
      for (let i = 1; i < p.length; i++) ctx.lineTo(...p[i]);
      ctx.stroke();

      ctx.strokeStyle = bronchus;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(...p[0]);
      for (let i = 1; i < p.length; i++) ctx.lineTo(...p[i]);
      ctx.stroke();

      ctx.strokeStyle = "rgba(255,220,210,.38)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(p[0][0] - 1, p[0][1]);
      for (let i = 1; i < p.length; i++) ctx.lineTo(p[i][0] - 1, p[i][1]);
      ctx.stroke();
    }
  }

  function drawCapillaries() {
    ctx.lineCap = "round";
    for (let i = 0; i < 85; i++) {
      const side = i % 2;
      const x = side ? 286 + ((i * 37) % 137) : 96 + ((i * 49) % 137);
      const y = 190 + ((i * 61) % 205);
      const len = 10 + (i % 5) * 5;
      ctx.strokeStyle = i % 3 === 0 ? "rgba(224,139,129,.4)" : "rgba(246,166,151,.56)";
      ctx.lineWidth = .65;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.bezierCurveTo(x + 4, y + 8, x - 7, y + 13, x + 2, y + len);
      ctx.stroke();
    }
  }

  function drawDetails() {
    ctx.save();
    ctx.shadowColor = "rgba(35,45,47,.25)";
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 5;

    const heartShape = new Path2D("M235 381 C222 351 224 318 243 296 C258 278 283 276 300 291 C319 307 319 344 305 373 C292 401 269 424 243 419 C231 417 228 398 235 381 Z");
    const hg = ctx.createLinearGradient(225, 285, 310, 416);
    hg.addColorStop(0, "#e78c83");
    hg.addColorStop(.45, "#c96668");
    hg.addColorStop(1, "#873f52");
    ctx.fillStyle = hg;
    ctx.fill(heartShape);
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "rgba(102,45,59,.72)";
    ctx.lineWidth = 2;
    ctx.stroke(heartShape);

    ctx.strokeStyle = "rgba(255,192,177,.62)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(237, 350);
    ctx.bezierCurveTo(255, 336, 281, 339, 303, 357);
    ctx.stroke();

    ctx.restore();

    ctx.save();
    ctx.globalAlpha = .7;
    ctx.strokeStyle = "rgba(255,255,255,.45)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 12; i++) {
      ctx.beginPath();
      ctx.moveTo(105 + i * 20, 458);
      ctx.quadraticCurveTo(175 + i * 17, 449, 246 + i * 16, 463);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawFloatingParticles() {
    ctx.fillStyle = "rgba(255,255,255,.75)";
    for (let i = 0; i < 30; i++) {
      const x = (i * 83) % 512;
      const y = 20 + ((i * 47) % 230);
      const r = .7 + (i % 4) * .45;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, TAU);
      ctx.fill();
    }
  }

  drawBackground();
  drawTrachea();
  drawLung(false, 0);
  drawLung(true, 1);
  drawBronchi();
  drawVeins();
  drawCapillaries();
  drawDetails();
  drawFloatingParticles();

  const title = document.createElement("text");
  title.style.cssText = "font-family:Arial,Helvetica,sans-serif;font-size:23px;font-weight:500;letter-spacing:1.8px;color:#435b5a;fill:#435b5a;text-anchor:middle;";
  title.textContent = "THE LUNGS";
  title.style.cssText += "text-anchor:middle;";
  const sub = document.createElement("text");
  sub.style.cssText = "font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:2.6px;color:#9a8f83;fill:#9a8f83;text-anchor:middle;margin-top:8px;";
  sub.textContent = "THE HUMAN GAS EXCHANGE ORGAN";
  stage.appendChild(title);
  stage.appendChild(sub);

  const info = document.createElement("div");
  info.style.cssText = "position:absolute;right:18px;top:22px;width:158px;color:#687775;font-family:Arial,Helvetica,sans-serif;font-size:10px;line-height:1.65;text-align:right;";
  info.innerHTML = `
    <strong style="display:block;color:#435b5a;margin-bottom:7px;font-size:12px;">HOW IT WORKS</strong>
    Oxygen-rich air enters the
    <span style="color:#658f89;font-weight:700;">bronchi</span>,
    branches into <b>airways</b>,
    and reaches millions of
    <span style="color:#71928b;font-weight:700;">alveoli</span>,
    where gas exchange occurs.
    <br/><br/>
    <span style="color:#b08b82;display:block;margin-top:13px;">A detailed anatomical illustration</span>
  `;
  stage.appendChild(info);
}