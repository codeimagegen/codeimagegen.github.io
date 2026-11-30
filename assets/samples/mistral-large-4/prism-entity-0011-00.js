async function render(stage) {
  stage.style.cssText += ';position:relative;width:512px;height:512px;overflow:hidden;background:#fff7fa;';
  const cv = document.createElement('canvas');
  cv.width = 512; cv.height = 512;
  cv.style.width = '512px'; cv.style.height = '512px'; cv.style.display = 'block';
  stage.appendChild(cv);
  const ctx = cv.getContext('2d');
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';

  let seed = 987654321;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

  let bg = ctx.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0, '#fffbfd'); bg.addColorStop(.55, '#fdeef3'); bg.addColorStop(1, '#f5dbe4');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, 512, 512);
  let glow = ctx.createRadialGradient(256, 185, 30, 256, 220, 340);
  glow.addColorStop(0, 'rgba(255,255,255,.95)'); glow.addColorStop(.45, 'rgba(255,236,243,.38)'); glow.addColorStop(1, 'rgba(255,236,243,0)');
  ctx.fillStyle = glow; ctx.fillRect(0, 0, 512, 512);

  const earL = new Path2D();
  earL.moveTo(224, 151);
  earL.bezierCurveTo(196, 96, 154, 42, 112, 27);
  earL.bezierCurveTo(82, 17, 59, 43, 82, 83);
  earL.bezierCurveTo(105, 123, 160, 161, 205, 177);
  earL.bezierCurveTo(226, 184, 236, 166, 224, 151);
  earL.closePath();

  const earR = new Path2D();
  earR.moveTo(288, 151);
  earR.bezierCurveTo(316, 96, 358, 42, 400, 27);
  earR.bezierCurveTo(430, 17, 453, 43, 430, 83);
  earR.bezierCurveTo(407, 123, 352, 161, 307, 177);
  earR.bezierCurveTo(286, 184, 276, 166, 288, 151);
  earR.closePath();

  const inL = new Path2D();
  inL.moveTo(213, 149);
  inL.bezierCurveTo(190, 104, 158, 60, 126, 43);
  inL.bezierCurveTo(105, 32, 91, 49, 108, 82);
  inL.bezierCurveTo(126, 116, 164, 148, 202, 163);
  inL.bezierCurveTo(214, 168, 222, 158, 213, 149);
  inL.closePath();

  const inR = new Path2D();
  inR.moveTo(299, 149);
  inR.bezierCurveTo(322, 104, 354, 60, 386, 43);
  inR.bezierCurveTo(407, 32, 421, 49, 404, 82);
  inR.bezierCurveTo(386, 116, 348, 148, 310, 163);
  inR.bezierCurveTo(298, 168, 290, 158, 299, 149);
  inR.closePath();

  const head = new Path2D(); head.ellipse(256, 207, 100, 94, 0, 0, Math.PI * 2);
  const body = new Path2D(); body.ellipse(256, 372, 108, 106, 0, 0, Math.PI * 2);
  const belly = new Path2D(); belly.ellipse(256, 392, 66, 82, 0, 0, Math.PI * 2);
  const armL = new Path2D(); armL.ellipse(177, 352, 35, 60, .48, 0, Math.PI * 2);
  const armR = new Path2D(); armR.ellipse(335, 352, 35, 60, -.48, 0, Math.PI * 2);
  const footL = new Path2D(); footL.ellipse(205, 452, 45, 30, -.12, 0, Math.PI * 2);
  const footR = new Path2D(); footR.ellipse(307, 452, 45, 30, .12, 0, Math.PI * 2);

  const all = new Path2D();
  [earL, earR, body, armL, armR, head, footL, footR].forEach(p => all.addPath(p));

  const sh = ctx.createRadialGradient(256, 462, 8, 256, 462, 165);
  sh.addColorStop(0, 'rgba(91,45,66,.36)'); sh.addColorStop(.65, 'rgba(91,45,66,.16)'); sh.addColorStop(1, 'rgba(91,45,66,0)');
  ctx.fillStyle = sh; ctx.beginPath(); ctx.ellipse(256, 462, 160, 31, 0, 0, Math.PI * 2); ctx.fill();

  ctx.save();
  ctx.shadowColor = 'rgba(219,124,154,.48)'; ctx.shadowBlur = 22;
  ctx.fillStyle = '#e88aa8'; ctx.fill(all);
  ctx.restore();

  function fillShape(p, cx, cy, r, stops) {
    const g = ctx.createRadialGradient(cx - r * .38, cy - r * .42, r * .12, cx, cy, r * 1.18);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    ctx.fillStyle = g; ctx.fill(p);
  }

  const furStops = [[0, '#ffdbe6'], [.42, '#f8b5c9'], [.78, '#ec94ae'], [1, '#dd7f9e']];
  const innerStops = [[0, '#fff0f5'], [.55, '#fbd4e0'], [1, '#f2aec3']];

  fillShape(earL, 176, 104, 178, furStops);
  fillShape(earR, 336, 104, 178, furStops);
  fillShape(inL, 160, 98, 132, innerStops);
  fillShape(inR, 352, 98, 132, innerStops);
  fillShape(body, 256, 372, 150, furStops);
  fillShape(belly, 256, 392, 112, [[0, '#fff2f7'], [.6, '#fbd9e3'], [1, '#f2bccf']]);
  fillShape(armL, 177, 352, 82, furStops);
  fillShape(armR, 335, 352, 82, furStops);
  fillShape(footL, 205, 452, 62, [[0, '#ffd7e3'], [.55, '#f6aec4'], [1, '#e48ba7']]);
  fillShape(footR, 307, 452, 62, [[0, '#ffd7e3'], [.55, '#f6aec4'], [1, '#e48ba7']]);
  fillShape(head, 256, 207, 138, [[0, '#ffdce7'], [.45, '#f8b6ca'], [.8, '#ec94ae'], [1, '#dc7d9d']]);

  ctx.save();
  ctx.clip(all);
  const cols = ['#fff0f5', '#f9c6d4', '#eb9db6', '#d97b9b', '#f6b7ca', '#e78aa8'];
  for (let i = 0; i < 2700; i++) {
    const x = rnd() * 512, y = rnd() * 512, a = rnd() * Math.PI * 2, l = 2 + rnd() * 6.5;
    ctx.strokeStyle = cols[(rnd() * cols.length) | 0];
    ctx.globalAlpha = .045 + rnd() * .105;
    ctx.lineWidth = .5 + rnd() * .95;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); ctx.stroke();
  }
  for (let i = 0; i < 1300; i++) {
    ctx.fillStyle = rnd() > .5 ? 'rgba(255,255,255,.5)' : 'rgba(190,95,125,.35)';
    ctx.globalAlpha = .025 + rnd() * .04;
    ctx.fillRect(rnd() * 512, rnd() * 512, 1, 1);
  }
  ctx.restore();
  ctx.globalAlpha = 1;

  ctx.save();
  ctx.strokeStyle = 'rgba(190,95,125,.24)'; ctx.lineWidth = 1.2; ctx.setLineDash([5, 6]);
  ctx.stroke(head); ctx.stroke(body); ctx.stroke(footL); ctx.stroke(footR);
  ctx.setLineDash([]);
  ctx.globalAlpha = .16; ctx.lineWidth = 2; ctx.strokeStyle = '#c96f8d';
  ctx.stroke(earL); ctx.stroke(earR);
  ctx.restore();

  const muzzle = ctx.createRadialGradient(256, 238, 8, 256, 247, 52);
  muzzle.addColorStop(0, '#fff6f9'); muzzle.addColorStop(.65, '#fdeaf0'); muzzle.addColorStop(1, '#f4c3d2');
  ctx.fillStyle = muzzle; ctx.beginPath(); ctx.ellipse(256, 247, 48, 36, 0, 0, Math.PI * 2); ctx.fill();

  function blush(cx, cy, rx, ry) {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(rx / ry, 1);
    const g = ctx.createRadialGradient(0, 0, 1, 0, 0, ry);
    g.addColorStop(0, 'rgba(242,126,160,.58)'); g.addColorStop(.65, 'rgba(242,126,160,.22)'); g.addColorStop(1, 'rgba(242,126,160,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, ry, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  blush(203, 240, 27, 15); blush(309, 240, 27, 15);

  function eye(x, y) {
    const g = ctx.createRadialGradient(x - 2, y - 3, 1, x, y, 10);
    g.addColorStop(0, '#5a4046'); g.addColorStop(.55, '#34262b'); g.addColorStop(1, '#1f1518');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, 7.2, 9.2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.beginPath(); ctx.arc(x - 2.2, y - 3.4, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.beginPath(); ctx.arc(x + 2.4, y + 3.2, 1.1, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(120,60,80,.28)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(x, y - 1, 9.5, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  }
  eye(221, 198); eye(291, 198);

  ctx.fillStyle = '#a95f76';
  ctx.beginPath(); ctx.moveTo(246, 226); ctx.quadraticCurveTo(256, 219, 266, 226); ctx.quadraticCurveTo(263, 238, 256, 243); ctx.quadraticCurveTo(249, 238, 246, 226); ctx.fill();
  ctx.strokeStyle = '#a95f76'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(256, 243); ctx.lineTo(256, 253); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(256, 253); ctx.quadraticCurveTo(244, 266, 231, 257); ctx.moveTo(256, 253); ctx.quadraticCurveTo(268, 266, 281, 257); ctx.stroke();

  ctx.strokeStyle = 'rgba(169,95,118,.55)'; ctx.lineWidth = 1.6; ctx.setLineDash([3, 4]);
  ctx.beginPath(); ctx.moveTo(188, 455); ctx.quadraticCurveTo(205, 438, 222, 455); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(290, 455); ctx.quadraticCurveTo(307, 438, 324, 455); ctx.stroke();
  ctx.setLineDash([]);

  const hi = ctx.createRadialGradient(206, 150, 8, 230, 220, 190);
  hi.addColorStop(0, 'rgba(255,255,255,.55)'); hi.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = hi; ctx.beginPath(); ctx.ellipse(225, 185, 70, 80, -.25, 0, Math.PI * 2); ctx.fill();

  const v = ctx.createRadialGradient(256, 256, 175, 256, 256, 365);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(112,61,84,.16)');
  ctx.fillStyle = v; ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = rnd() > .5 ? 'rgba(255,255,255,.55)' : 'rgba(120,70,90,.28)';
    ctx.globalAlpha = .018 + rnd() * .025;
    ctx.fillRect(rnd() * 512, rnd() * 512, 1, 1);
  }
  ctx.globalAlpha = 1;

  await new Promise(r => requestAnimationFrame(r));
}