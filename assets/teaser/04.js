async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512, cx = 256, cy = 256;
  let seed = 918273;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const ink = "#171717";
  const soft = "rgba(23,23,23,.72)";
  const faint = "rgba(23,23,23,.36)";

  ctx.fillStyle = "#faf9f4";
  ctx.fillRect(0, 0, W, H);

  function poly(points, fill, stroke = ink, width = 1) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }

  function ring(r, width = 1, alpha = 1) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = alpha === 1 ? ink : soft;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = width;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  function star(points, outer, inner, rotation, fill, stroke = ink, width = 1) {
    const p = [];
    for (let i = 0; i < points * 2; i++) {
      const a = rotation + i * Math.PI / points - Math.PI / 2;
      const r = i % 2 === 0 ? outer : inner;
      p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
    }
    poly(p, fill, stroke, width);
  }

  function ornament(a, radius, scale = 1) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);
    ctx.translate(radius, 0);
    ctx.scale(scale, scale);

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(11, -4, 13, -13, 7, -18);
    ctx.bezierCurveTo(16, -20, 22, -14, 19, -5);
    ctx.bezierCurveTo(17, 2, 9, 6, 0, 0);
    ctx.strokeStyle = soft;
    ctx.lineWidth = .8;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(3, -1);
    ctx.bezierCurveTo(12, -7, 20, -6, 25, -12);
    ctx.bezierCurveTo(20, -4, 14, 1, 3, -1);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(13, -8, 3.3, 0, Math.PI * 2);
    ctx.strokeStyle = faint;
    ctx.lineWidth = .65;
    ctx.stroke();
    ctx.restore();
  }

  // Handmade paper grain
  for (let i = 0; i < 9500; i++) {
    const x = rnd() * W, y = rnd() * H;
    const a = rnd() * 0.055;
    ctx.fillStyle = `rgba(55,50,40,${a})`;
    ctx.fillRect(x, y, rnd() * 1.4 + .15, rnd() * 1.4 + .15);
  }

  // Decorative outer border
  ctx.strokeStyle = faint;
  ctx.lineWidth = .75;
  ctx.strokeRect(28, 28, 456, 456);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(34, 34, 444, 444);
  ctx.strokeStyle = faint;
  ctx.lineWidth = .7;
  ctx.strokeRect(42, 42, 428, 428);

  for (let i = 0; i < 4; i++) {
    const x = i < 2 ? 48 : 458;
    const y = i % 2 ? 48 : 458;
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    ctx.arc(0, 0, 12, 0, Math.PI * 2);
    ctx.strokeStyle = soft;
    ctx.lineWidth = 1;
    ctx.stroke();
    star(8, 9, 3.5, -Math.PI / 2, null, soft, .7);
    ctx.restore();
  }

  // Main compass cartouche
  ring(205, 1.25);
  ring(199, .7, .8);
  ring(192, 1.45);
  ring(185, .7, .75);

  // Outer ornamental scalloped ring
  const outerScallops = [];
  for (let i = 0; i < 96; i++) {
    const a = i * Math.PI * 2 / 96;
    const r = i % 2 ? 198 : 202;
    outerScallops.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  poly(outerScallops, null, soft, .7);

  // Fine radial tick marks
  for (let i = 0; i < 72; i++) {
    const a = i * Math.PI * 2 / 72 - Math.PI / 2;
    const major = i % 6 === 0;
    const r1 = major ? 173 : 178;
    const r2 = major ? 188 : 184;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
    ctx.strokeStyle = major ? ink : soft;
    ctx.lineWidth = major ? 1.2 : .65;
    ctx.stroke();
  }

  // Ornate flourishes at cardinal and intercardinal directions
  for (let i = 0; i < 16; i++) {
    ornament(i * Math.PI * 2 / 16 - Math.PI / 2, 187, i % 4 === 0 ? .88 : .67);
  }

  // Inner decorative circle and hatching
  ring(158, .8);
  ring(151, 1.15);
  for (let i = 0; i < 48; i++) {
    const a = i * Math.PI * 2 / 48;
    const x1 = cx + Math.cos(a) * 151, y1 = cy + Math.sin(a) * 151;
    const x2 = cx + Math.cos(a + .026) * 158, y2 = cy + Math.sin(a + .026) * 158;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = faint;
    ctx.lineWidth = .5;
    ctx.stroke();
  }

  // 32-point compass rose, with layered directional arms
  star(32, 145, 28, 0, "#faf9f4", faint, .65);
  star(16, 148, 31, 0, "#f3f1ea", soft, .7);
  star(8, 146, 45, 0, "#faf9f4", ink, 1.25);

  // Four long cardinal arms
  const cardinals = [
    { rot: -Math.PI / 2, len: 151 },
    { rot: 0, len: 148 },
    { rot: Math.PI / 2, len: 151 },
    { rot: Math.PI, len: 148 }
  ];

  cardinals.forEach((d, idx) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(d.rot);
    const L = d.len;
    poly([[0, 4], [L, 0], [0, -4]], "#faf9f4", ink, 1.25);
    poly([[0, 4], [L, 0], [0, 0]], "#d9d5ca", ink, .65);
    poly([[0, -4], [L, 0], [0, 0]], "#f9f8f2", ink, .65);
    ctx.beginPath();
    ctx.moveTo(12, 0);
    ctx.lineTo(L - 18, 0);
    ctx.strokeStyle = faint;
    ctx.lineWidth = .65;
    ctx.stroke();
    for (let k = 1; k < 7; k++) {
      const xx = 16 + k * 14;
      ctx.beginPath();
      ctx.moveTo(xx, -1.8);
      ctx.lineTo(xx + 5, 0);
      ctx.lineTo(xx, 1.8);
      ctx.strokeStyle = soft;
      ctx.lineWidth = .5;
      ctx.stroke();
    }
    ctx.restore();
  });

  // Intercardinal arms
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + Math.PI / 4;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);
    poly([[0, 7], [121, 0], [0, -7]], "#e7e3d8", ink, .9);
    poly([[0, 7], [121, 0], [0, 0]], "#c9c5b9", ink, .65);
    poly([[0, -7], [121, 0], [0, 0]], "#f7f6ef", ink, .65);
    ctx.beginPath();
    ctx.moveTo(14, 0);
    ctx.lineTo(108, 0);
    ctx.strokeStyle = faint;
    ctx.lineWidth = .6;
    ctx.stroke();
    ctx.restore();
  }

  // Central medallion
  ring(42, 1.2);
  ring(35, .7);
  ring(28, 1.5);
  star(8, 34, 14, 0, "#faf9f4", soft, .7);
  star(12, 34, 16, Math.PI / 12, null, faint, .6);

  // Center jewel and radiating lines
  ctx.beginPath();
  ctx.arc(cx, cy, 14, 0, Math.PI * 2);
  ctx.fillStyle = "#f8f7f1";
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.25;
  ctx.stroke();

  for (let i = 0; i < 36; i++) {
    const a = i * Math.PI * 2 / 36;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 14, cy + Math.sin(a) * 14);
    ctx.lineTo(cx + Math.cos(a) * 22, cy + Math.sin(a) * 22);
    ctx.strokeStyle = i % 3 === 0 ? ink : faint;
    ctx.lineWidth = i % 3 === 0 ? .8 : .45;
    ctx.stroke();
  }

  // Tiny engraved center star
  star(8, 13, 4.5, 0, null, ink, .8);
  ctx.beginPath();
  ctx.arc(cx, cy, 3, 0, Math.PI * 2);
  ctx.fillStyle = ink;
  ctx.fill();

  // Direction lettering
  ctx.fillStyle = ink;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "bold 18px Georgia, serif";
  ctx.fillText("N", cx, cy - 174);
  ctx.fillText("S", cx, cy + 174);
  ctx.font = "14px Georgia, serif";
  ctx.fillText("E", cx + 174, cy);
  ctx.fillText("W", cx - 174, cy);

  // Small compass legend
  ctx.strokeStyle = faint;
  ctx.lineWidth = .65;
  ctx.strokeRect(72, 61, 61, 38);
  ctx.beginPath();
  ctx.moveTo(72, 80);
  ctx.lineTo(133, 80);
  ctx.stroke();
  ctx.font = "7px Georgia, serif";
  ctx.fillStyle = soft;
  ctx.fillText("MAGNETIC", 102, 70);
  ctx.fillText("NORTH", 102, 92);

  ctx.strokeStyle = faint;
  ctx.lineWidth = .55;
  ctx.beginPath();
  ctx.moveTo(381, 86);
  ctx.lineTo(438, 86);
  ctx.stroke();
  ctx.fillStyle = faint;
  ctx.font = "8px Georgia, serif";
  ctx.fillText("SCALE OF MILES", 410, 79);

  // Slight ink imperfections
  ctx.globalAlpha = .12;
  for (let i = 0; i < 240; i++) {
    const a = rnd() * Math.PI * 2;
    const r = 160 + rnd() * 42;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, rnd() * .45, 0, Math.PI * 2);
    ctx.fillStyle = ink;
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}