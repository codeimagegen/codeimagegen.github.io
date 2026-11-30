async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#101318;";
  const canvas = document.createElement("canvas");
  const dpr = Math.max(1, Math.min(2, devicePixelRatio || 1));
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const W = 512, H = 512;

  const velvet = ctx.createLinearGradient(0, 0, 512, 512);
  velvet.addColorStop(0, "#111622");
  velvet.addColorStop(.28, "#25202a");
  velvet.addColorStop(.58, "#171b27");
  velvet.addColorStop(1, "#090d15");
  ctx.fillStyle = velvet;
  ctx.fillRect(0, 0, W, H);

  function noiseLayer() {
    const n = document.createElement("canvas");
    n.width = n.height = 180;
    const p = n.getContext("2d");
    const img = p.createImageData(180, 180);
    let s = 231;
    for (let i = 0; i < img.data.length; i += 4) {
      s = (s * 1664525 + 1013904223) >>> 0;
      const v = (s >>> 24) - 128;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = 120;
      img.data[i + 3] = Math.abs(v) * .13;
    }
    p.putImageData(img, 0, 0);
    ctx.save();
    ctx.globalAlpha = .34;
    ctx.globalCompositeOperation = "soft-light";
    ctx.drawImage(n, 0, 0, 512, 512);
    ctx.restore();
  }
  noiseLayer();

  function clothShadow(x, y, w, h) {
    ctx.save();
    ctx.filter = "blur(9px)";
    ctx.fillStyle = "rgba(0,0,0,.62)";
    ctx.beginPath();
    ctx.ellipse(x, y, w, h, -.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function ornatePath(x, y, scale = 1, rotation = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.scale(scale, scale);
    ctx.strokeStyle = "rgba(44,48,58,.98)";
    ctx.lineWidth = .9;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const stem = new Path2D();
    stem.moveTo(-6, 17);
    stem.bezierCurveTo(-2, 23, -10, 28, -3, 34);
    stem.bezierCurveTo(3, 38, -3, 45, 2, 50);
    stem.bezierCurveTo(8, 56, 1, 61, 4, 69);
    ctx.stroke(stem);

    function leaf(px, py, a, sz = 7) {
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.bezierCurveTo(px + Math.cos(a - .55) * sz, py + Math.sin(a - .55) * sz,
        px + Math.cos(a) * sz * 1.45, py + Math.sin(a) * sz * 1.45,
        px + Math.cos(a + .12) * sz * 1.55, py + Math.sin(a + .12) * sz * 1.55);
      ctx.closePath();
      ctx.fillStyle = "rgba(255,255,255,.13)";
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + Math.cos(a) * sz * 1.25, py + Math.sin(a) * sz * 1.25);
      ctx.stroke();
    }

    leaf(-2, 29, -1.05, 8);
    leaf(1, 38, 1.05, 8);
    leaf(2, 52, -1.02, 7);
    leaf(4, 62, 1.12, 7);

    ctx.beginPath();
    ctx.moveTo(-4, 42);
    ctx.bezierCurveTo(-13, 40, -12, 34, -9, 32);
    ctx.bezierCurveTo(-15, 32, -17, 37, -13, 42);
    ctx.moveTo(3, 45);
    ctx.bezierCurveTo(13, 40, 13, 34, 9, 32);
    ctx.bezierCurveTo(16, 33, 16, 39, 10, 44);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-5, 19);
    ctx.bezierCurveTo(-10, 13, -7, 8, -2, 7);
    ctx.bezierCurveTo(-4, 3, 3, 1, 5, 7);
    ctx.bezierCurveTo(10, 5, 12, 11, 7, 14);
    ctx.bezierCurveTo(5, 19, -5, 19, -5, 19);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(1, 9, 2.2, 0, Math.PI * 2);
    ctx.stroke();

    for (const p of [[-3, 25], [1, 31], [3, 55], [-1, 68]]) {
      ctx.beginPath();
      ctx.arc(p[0], p[1], 1.35, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,.24)";
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawSpoon(x, tilt, length, seed) {
    const y = -7;
    clothShadow(x + 5, 118, 18, 298);

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);

    const bowlTop = 7;
    const bowlBottom = 119;
    const bowlW = 39;
    const handleTop = 113;
    const handleBottom = length;

    ctx.save();
    ctx.filter = "blur(5px)";
    ctx.translate(5, 7);
    ctx.fillStyle = "rgba(0,0,0,.47)";
    ctx.beginPath();
    ctx.ellipse(0, 62, 26, 61, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const bowl = new Path2D();
    bowl.moveTo(0, bowlTop);
    bowl.bezierCurveTo(-bowlW, bowlTop + 2, -bowlW + 2, bowlTop + 29, -bowlW * .72, bowlTop + 48);
    bowl.bezierCurveTo(-bowlW * .47, bowlBottom - 3, -12, bowlBottom, 0, bowlBottom);
    bowl.bezierCurveTo(12, bowlBottom, bowlW * .47, bowlBottom - 3, bowlW * .72, bowlTop + 48);
    bowl.bezierCurveTo(bowlW - 2, bowlTop + 29, bowlW, bowlTop + 2, 0, bowlTop);
    bowl.closePath();

    const silver = ctx.createLinearGradient(-bowlW, 0, bowlW, 0);
    silver.addColorStop(0, "#343945");
    silver.addColorStop(.13, "#858c98");
    silver.addColorStop(.29, "#eef1ef");
    silver.addColorStop(.43, "#a7adb7");
    silver.addColorStop(.54, "#fafcf8");
    silver.addColorStop(.68, "#858c98");
    silver.addColorStop(.86, "#e5e7e5");
    silver.addColorStop(1, "#303642");
    ctx.fillStyle = silver;
    ctx.fill(bowl);
    ctx.strokeStyle = "rgba(225,231,230,.92)";
    ctx.lineWidth = 1.15;
    ctx.stroke(bowl);

    ctx.save();
    ctx.clip(bowl);
    const sheen = ctx.createLinearGradient(-22, 15, 25, 112);
    sheen.addColorStop(0, "rgba(255,255,255,.02)");
    sheen.addColorStop(.38, "rgba(255,255,255,.32)");
    sheen.addColorStop(.52, "rgba(255,255,255,.74)");
    sheen.addColorStop(.67, "rgba(255,255,255,.04)");
    sheen.addColorStop(1, "rgba(0,0,0,.23)");
    ctx.fillStyle = sheen;
    ctx.fillRect(-42, 0, 84, 125);
    ctx.strokeStyle = "rgba(58,63,72,.35)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-28, 17);
    ctx.bezierCurveTo(-12, 30, -10, 87, -2, 108);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(27, 20);
    ctx.bezierCurveTo(13, 36, 13, 88, 4, 109);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = "#888e98";
    ctx.beginPath();
    ctx.moveTo(-17, 111);
    ctx.bezierCurveTo(-15, 103, -10, 100, 0, 100);
    ctx.bezierCurveTo(10, 100, 15, 103, 17, 111);
    ctx.lineTo(9, 117);
    ctx.lineTo(-9, 117);
    ctx.closePath();
    ctx.fill();

    const handle = new Path2D();
    handle.moveTo(-8, 111);
    handle.bezierCurveTo(-8, 131, -9, 144, -7, 159);
    handle.bezierCurveTo(-5, 177, -5, 195, -6, length - 24);
    handle.bezierCurveTo(-6, length - 12, -3, length, 0, length);
    handle.bezierCurveTo(3, length, 6, length - 12, 6, length - 24);
    handle.bezierCurveTo(5, 195, 5, 177, 7, 159);
    handle.bezierCurveTo(9, 144, 8, 131, 8, 111);
    handle.closePath();

    const hg = ctx.createLinearGradient(-10, 0, 10, 0);
    hg.addColorStop(0, "#454c59");
    hg.addColorStop(.2, "#cfd5d6");
    hg.addColorStop(.43, "#f7f8f1");
    hg.addColorStop(.58, "#9da4ac");
    hg.addColorStop(.8, "#e9ece8");
    hg.addColorStop(1, "#3e4653");
    ctx.fillStyle = hg;
    ctx.fill(handle);
    ctx.strokeStyle = "rgba(220,224,224,.84)";
    ctx.lineWidth = 1;
    ctx.stroke(handle);

    ornatePath(0, 147, 1.08, (seed % 2 ? -.035 : .035));

    ctx.strokeStyle = "rgba(255,255,255,.63)";
    ctx.lineWidth = .75;
    ctx.beginPath();
    ctx.moveTo(-5, 118);
    ctx.bezierCurveTo(-5, 151, -3, 176, -4, 213);
    ctx.stroke();

    ctx.restore();
  }

  const xs = [66, 149, 231, 314, 396, 477];
  const tilts = [-.025, .012, -.015, .018, -.01, .02];
  xs.forEach((x, i) => drawSpoon(x, tilts[i], 400 - i * 3, i));

  const vignette = ctx.createRadialGradient(256, 235, 150, 256, 256, 390);
  vignette.addColorStop(.55, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,.47)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);

  ctx.save();
  ctx.globalAlpha = .11;
  ctx.strokeStyle = "#e8e6df";
  ctx.lineWidth = .45;
  for (let i = 0; i < 75; i++) {
    const x = (i * 71) % 512;
    const y = (i * 113) % 512;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 15, y + 2);
    ctx.stroke();
  }
  ctx.restore();
}