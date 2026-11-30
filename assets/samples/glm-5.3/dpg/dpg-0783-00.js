async function render(stage) {
  const W = 512, H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // ---------- Brick wall ----------
  const brickGrad = ctx.createLinearGradient(0, 0, 0, H);
  brickGrad.addColorStop(0, '#a8674a');
  brickGrad.addColorStop(0.5, '#96543c');
  brickGrad.addColorStop(1, '#7d4531');
  ctx.fillStyle = brickGrad;
  ctx.fillRect(0, 0, W, H);

  // subtle mortar texture backdrop
  ctx.fillStyle = 'rgba(210,195,180,0.25)';
  ctx.fillRect(0, 0, W, H);

  const BW = 64, BH = 26, GAP = 4;
  const tones = ['#a8674a', '#b0714f', '#8f5138', '#9c5c40', '#b57a58', '#8a4c34', '#a35f44', '#c08363'];
  let row = 0;
  for (let y = 0; y < H; y += BH + GAP) {
    const offset = (row % 2) * (BW / 2);
    for (let x = -BW; x < W + BW; x += BW + GAP) {
      const bx = x + offset;
      // per-brick tone variation
      const t = tones[(Math.abs(Math.sin(bx * 12.9898 + y * 78.233) * 43758.5453)) % tones.length | 0];
      ctx.fillStyle = t;
      ctx.fillRect(bx, y, BW, BH);
      // top highlight & bottom shadow for depth
      ctx.fillStyle = 'rgba(255,230,200,0.12)';
      ctx.fillRect(bx, y, BW, 3);
      ctx.fillStyle = 'rgba(40,15,5,0.25)';
      ctx.fillRect(bx, y + BH - 3, BW, 3);
      // speckle
      if ((bx * 7 + y * 13) % 5 === 0) {
        ctx.fillStyle = 'rgba(60,30,15,0.2)';
        ctx.fillRect(bx + ((bx * 3) % 50) + 5, y + ((y * 5) % 16) + 4, 3, 2);
      }
    }
    row++;
  }
  // vignette on wall
  const vg = ctx.createRadialGradient(W / 2, H / 2, 150, W / 2, H / 2, 380);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.35)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);

  // ---------- Arched lattice window (right side) ----------
  const wx = 358, wy = 150, ww = 120, wh = 200;
  ctx.save();
  // arch path
  function winPath() {
    ctx.beginPath();
    ctx.moveTo(wx - ww / 2, wy + wh / 2);
    ctx.lineTo(wx - ww / 2, wy - ww / 2);
    ctx.arc(wx, wy - ww / 2, ww / 2, Math.PI, 0);
    ctx.lineTo(wx + ww / 2, wy + wh / 2);
    ctx.closePath();
  }
  // stone frame
  winPath();
  ctx.fillStyle = '#d9cdb8';
  ctx.fill();
  ctx.save(); winPath(); ctx.clip();
  // glass (dark interior glimpse)
  const glass = ctx.createLinearGradient(wx - 50, wy - 100, wx + 50, wy + 100);
  glass.addColorStop(0, '#1c2630');
  glass.addColorStop(0.5, '#2a3846');
  glass.addColorStop(1, '#141c24');
  ctx.fillStyle = glass;
  ctx.fillRect(wx - ww / 2 - 4, wy - 200, ww + 8, wh + 200);
  // warm interior light
  const warm = ctx.createRadialGradient(wx + 10, wy - 10, 5, wx + 10, wy - 10, 70);
  warm.addColorStop(0, 'rgba(255,190,110,0.30)');
  warm.addColorStop(1, 'rgba(255,190,110,0)');
  ctx.fillStyle = warm;
  ctx.fillRect(wx - ww / 2, wy - ww / 2 - 10, ww, wh + 20);
  // faint furniture silhouette
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.fillRect(wx - 35, wy + 55, 30, 45);   // chair-ish
  ctx.fillRect(wx + 12, wy + 70, 25, 30);
  ctx.restore();

  // lattice (diamond leaded glass)
  ctx.save(); winPath(); ctx.clip();
  ctx.strokeStyle = '#c9bfa8';
  ctx.lineWidth = 3;
  for (let i = -6; i <= 6; i++) {
    ctx.beginPath();
    ctx.moveTo(wx - 80 + i * 22, wy + wh / 2 + 10);
    ctx.lineTo(wx + i * 22, wy - 130);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(wx + 80 + i * 22, wy + wh / 2 + 10);
    ctx.lineTo(wx + i * 22, wy - 130);
    ctx.stroke();
  }
  // horizontal lead lines
  for (let yy = wy - 40; yy < wy + wh / 2; yy += 42) {
    ctx.beginPath(); ctx.moveTo(wx - 70, yy); ctx.lineTo(wx + 70, yy); ctx.stroke();
  }
  ctx.restore();

  // frame outline + arch stones
  winPath();
  ctx.strokeStyle = '#b5a98f';
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(60,50,35,0.5)';
  ctx.lineWidth = 2;
  ctx.stroke();
  // voussoirs around arch
  ctx.strokeStyle = '#c9bda2';
  ctx.lineWidth = 5;
  const cx0 = wx, cy0 = wy - ww / 2;
  for (let a = Math.PI; a <= Math.PI * 2 - 0.05; a += Math.PI / 8) {
    ctx.beginPath();
    ctx.moveTo(cx0 + Math.cos(a) * (ww / 2 + 2), cy0 + Math.sin(a) * (ww / 2 + 2));
    ctx.lineTo(cx0 + Math.cos(a) * (ww / 2 + 14), cy0 + Math.sin(a) * (ww / 2 + 14));
    ctx.stroke();
  }
  // sill
  ctx.fillStyle = '#cfc3aa';
  ctx.fillRect(wx - ww / 2 - 12, wy + wh / 2, ww + 24, 12);
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.fillRect(wx - ww / 2 - 12, wy + wh / 2 + 12, ww + 24, 5);
  ctx.restore();

  // ---------- Clock ----------
  const ccx = 200, ccy = 250, R = 150;
  // mounting shadow
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.beginPath(); ctx.arc(ccx + 6, ccy + 8, R + 6, 0, Math.PI * 2); ctx.fill();

  // outer metal bezel
  const bezel = ctx.createLinearGradient(ccx - R, ccy - R, ccx + R, ccy + R);
  bezel.addColorStop(0, '#f2e2b0'); bezel.addColorStop(0.35, '#c9a24a');
  bezel.addColorStop(0.6, '#8a6a25'); bezel.addColorStop(1, '#e8d48f');
  ctx.fillStyle = bezel;
  ctx.beginPath(); ctx.arc(ccx, ccy, R, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(60,40,10,0.6)'; ctx.lineWidth = 3;
  ctx.stroke();

  // bezel ring highlight
  ctx.strokeStyle = 'rgba(255,255,235,0.7)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(ccx, ccy, R - 3, Math.PI * 0.7, Math.PI * 1.6); ctx.stroke();
  ctx.strokeStyle = 'rgba(80,50,10,0.5)';
  ctx.beginPath(); ctx.arc(ccx, ccy, R - 3, Math.PI * 1.7, Math.PI * 2.6); ctx.stroke();

  // green face
  const faceR = R - 12;
  const face = ctx.createRadialGradient(ccx - 40, ccy - 45, 20, ccx, ccy, faceR);
  face.addColorStop(0, '#2e6b46');
  face.addColorStop(0.55, '#1f5233');
  face.addColorStop(1, '#12341f');
  ctx.fillStyle = face;
  ctx.beginPath(); ctx.arc(ccx, ccy, faceR, 0, Math.PI * 2); ctx.fill();
  // inner gold rim
  ctx.strokeStyle = '#d4b45e'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(ccx, ccy, faceR - 2, 0, Math.PI * 2); ctx.stroke();

  // brushed face texture (subtle radial strokes)
  ctx.save();
  ctx.beginPath(); ctx.arc(ccx, ccy, faceR - 4, 0, Math.PI * 2); ctx.clip();
  for (let i = 0; i < 90; i++) {
    const a = i / 90 * Math.PI * 2;
    ctx.strokeStyle = i % 2 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.05)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(ccx + Math.cos(a) * 18, ccy + Math.sin(a) * 18);
    ctx.lineTo(ccx + Math.cos(a) * faceR, ccy + Math.sin(a) * faceR);
    ctx.stroke();
  }
  ctx.restore();

  // ---------- Roman numerals with gold embellishment ----------
  const numerals = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  numerals.forEach((num, i) => {
    const a = i / 12 * Math.PI * 2 - Math.PI / 2;
    const nr = faceR - 40;
    const nx = ccx + Math.cos(a) * nr;
    const ny = ccy + Math.sin(a) * nr;
    const rot = a + Math.PI / 2; // upright-ish, radially oriented

    ctx.save();
    ctx.translate(nx, ny);
    ctx.rotate(rot);
    // gold embellishment: small diamond above each numeral
    ctx.fillStyle = '#e8cd6f';
    ctx.beginPath();
    ctx.moveTo(0, -22); ctx.lineTo(6, -15); ctx.lineTo(0, -8); ctx.lineTo(-6, -15);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(120,85,20,0.8)'; ctx.lineWidth = 1; ctx.stroke();
    // tiny flanking dots
    ctx.fillStyle = '#d9b95c';
    ctx.beginPath(); ctx.arc(-20, -15, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(20, -15, 2.5, 0, Math.PI * 2); ctx.fill();
    // numeral (elegant serif)
    ctx.font = 'italic 700 26px "Times New Roman", Georgia, serif';
    // gold edge glow
    ctx.shadowColor = 'rgba(240,200,90,0.9)'; ctx.shadowBlur = 6;
    ctx.fillStyle = '#e6cd7d';
    ctx.fillText(num, 0, 2);
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#f3e2ae';
    ctx.fillText(num, 0, 0);
    ctx.restore();

    // minute tick outside numeral ring
    const ta = a;
    ctx.strokeStyle = '#e8cd6f'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(ccx + Math.cos(ta) * (faceR - 10), ccy + Math.sin(ta) * (faceR - 10));
    ctx.lineTo(ccx + Math.cos(ta) * (faceR - 16), ccy + Math.sin(ta) * (faceR - 16));
    ctx.stroke();
  });

  // ---------- Hands ----------
  const now = new Date();
  const hAng = ((now.getHours() % 12) + now.getMinutes() / 60) / 12 * Math.PI * 2 - Math.PI / 2;
  const mAng = (now.getMinutes() + now.getSeconds() / 60) / 60 * Math.PI * 2 - Math.PI / 2;

  function hand(ang, len, w, color) {
    ctx.save();
    ctx.translate(ccx, ccy); ctx.rotate(ang + Math.PI / 2);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(-w, 0); ctx.lineTo(0, -len); ctx.lineTo(w, 0);
    ctx.lineTo(w * 0.6, 22); ctx.lineTo(-w * 0.6, 22);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(70,45,5,0.5)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.restore();
  }
  hand(hAng, faceR - 65, 9, '#f0dfa8');
  hand(mAng, faceR - 35, 6, '#f0dfa8');
  // second hand (dark elegant)
  const sAng = now.getSeconds() / 60 * Math.PI * 2 - Math.PI / 2;
  ctx.save();
  ctx.translate(ccx, ccy); ctx.rotate(sAng + Math.PI / 2);
  ctx.strokeStyle = '#2b1a08'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(0, 24); ctx.lineTo(0, -(faceR - 22)); ctx.stroke();
  ctx.restore();

  // center cap
  ctx.fillStyle = '#e6cd7d';
  ctx.beginPath(); ctx.arc(ccx, ccy, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a6a25';
  ctx.beginPath(); ctx.arc(ccx + 1, ccy + 1, 4, 0, Math.PI * 2); ctx.fill();

  // glass reflection sweep
  ctx.save();
  ctx.beginPath(); ctx.arc(ccx, ccy, faceR - 3, 0, Math.PI * 2); ctx.clip();
  const refl = ctx.createLinearGradient(ccx - R, ccy - R, ccx + R * 0.6, ccy + R * 0.4);
  refl.addColorStop(0, 'rgba(255,255,255,0.16)');
  refl.addColorStop(0.35, 'rgba(255,255,255,0.05)');
  refl.addColorStop(0.5, 'rgba(255,255,255,0)');
  ctx.fillStyle = refl;
  ctx.fillRect(ccx - R, ccy - R, R * 2, R * 2);
  ctx.restore();

  // ---------- Final lighting / grain ----------
  const light = ctx.createRadialGradient(120, 80, 40, 256, 256, 420);
  light.addColorStop(0, 'rgba(255,240,210,0.10)');
  light.addColorStop(1, 'rgba(255,240,210,0)');
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, W, H);
  // grain
  for (let i = 0; i < 1600; i++) {
    ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.05})`;
    ctx.fillRect(Math.random() * W, Math.random() * H, 1, 1);
  }
}