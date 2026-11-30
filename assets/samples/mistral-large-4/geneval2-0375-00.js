<script>
async function render(stage) {
  stage.style.margin = "0";
  stage.style.padding = "0";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.background = "#87b5d6";

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.display = "block";
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  // ---------- Sky ----------
  const sky = ctx.createLinearGradient(0, 0, 0, 340);
  sky.addColorStop(0, "#7fb2e0");
  sky.addColorStop(0.55, "#a8cdec");
  sky.addColorStop(1, "#d9e8c8");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 340);

  // Sun
  const sun = ctx.createRadialGradient(430, 60, 5, 430, 60, 55);
  sun.addColorStop(0, "rgba(255,246,200,1)");
  sun.addColorStop(0.4, "rgba(255,232,150,0.9)");
  sun.addColorStop(1, "rgba(255,232,150,0)");
  ctx.fillStyle = sun;
  ctx.beginPath();
  ctx.arc(430, 60, 55, 0, Math.PI * 2);
  ctx.fill();

  // Clouds
  function cloud(x, y, s, alpha) {
    ctx.fillStyle = `rgba(255,255,255,${alpha})`;
    ctx.beginPath();
    ctx.ellipse(x, y, 34 * s, 13 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 24 * s, y - 8 * s, 24 * s, 11 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(x - 26 * s, y - 5 * s, 22 * s, 10 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  cloud(110, 60, 1, 0.85);
  cloud(300, 100, 0.7, 0.7);
  cloud(210, 40, 0.55, 0.6);

  // Distant hills
  ctx.fillStyle = "#9db98a";
  ctx.beginPath();
  ctx.moveTo(0, 320);
  ctx.quadraticCurveTo(120, 270, 260, 315);
  ctx.quadraticCurveTo(380, 345, 512, 300);
  ctx.lineTo(512, 360);
  ctx.lineTo(0, 360);
  ctx.closePath();
  ctx.fill();

  // ---------- Ground ----------
  const ground = ctx.createLinearGradient(0, 330, 0, 512);
  ground.addColorStop(0, "#b7a95e");
  ground.addColorStop(0.5, "#c9b968");
  ground.addColorStop(1, "#a8934a");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 330, 512, 182);

  // Dirt path
  ctx.fillStyle = "rgba(160,135,80,0.45)";
  ctx.beginPath();
  ctx.moveTo(0, 470);
  ctx.quadraticCurveTo(180, 430, 320, 460);
  ctx.quadraticCurveTo(430, 480, 512, 455);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  // Grass tufts
  function tuft(x, y, s, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.4 * s;
    ctx.lineCap = "round";
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + i * 3 * s, y - 8 * s, x + i * 5 * s, y - 14 * s);
      ctx.stroke();
    }
  }
  const grassColors = ["#7d8f3f", "#8fa04a", "#6d7f36", "#9aa850"];
  let seed = 7;
  function rand() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  for (let i = 0; i < 90; i++) {
    const x = rand() * 512;
    const y = 345 + rand() * 160;
    const s = 0.5 + rand() * 0.9;
    tuft(x, y, s, grassColors[Math.floor(rand() * grassColors.length)]);
  }

  // ---------- Shadow ----------
  function shadow(x, y, w, h) {
    ctx.fillStyle = "rgba(60,50,20,0.25)";
    ctx.beginPath();
    ctx.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // ---------- Zebra ----------
  // Yellow zebra: golden-yellow body with dark amber-brown stripes.
  function drawZebra(x, y, s, flip, pose) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip ? -s : s, s);
    if (pose === "headUp") ctx.rotate(-0.06);

    const body = "#f2c230";      // yellow
    const bodyShade = "#d9a81e";
    const stripe = "#7a4d12";    // dark stripes
    const dark = "#4a2f0c";

    shadow(0, 66, 62, 9);

    // Far legs
    ctx.strokeStyle = bodyShade;
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-38, 30); ctx.lineTo(-42, 62); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(34, 32); ctx.lineTo(38, 64); ctx.stroke();
    // Hooves
    ctx.strokeStyle = dark;
    ctx.lineWidth = 7.5;
    ctx.beginPath(); ctx.moveTo(-42, 62); ctx.lineTo(-42, 66); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(38, 64); ctx.lineTo(38, 68); ctx.stroke();

    // Tail
    ctx.strokeStyle = body;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-58, 6);
    ctx.quadraticCurveTo(-70, 22, -68, 40);
    ctx.stroke();
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.ellipse(-68, 44, 4.5, 8, 0.15, 0, Math.PI * 2);
    ctx.fill();

    // Body
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.ellipse(0, 8, 56, 27, 0, 0, Math.PI * 2);
    ctx.fill();
    // Belly shade
    ctx.fillStyle = "rgba(180,130,20,0.35)";
    ctx.beginPath();
    ctx.ellipse(2, 22, 46, 12, 0, 0, Math.PI);
    ctx.fill();

    // Neck + head
    const neckUp = pose === "headUp";
    ctx.fillStyle = body;
    ctx.beginPath();
    if (neckUp) {
      ctx.moveTo(38, -2);
      ctx.quadraticCurveTo(58, -22, 62, -44);
      ctx.lineTo(74, -38);
      ctx.quadraticCurveTo(66, -14, 54, 12);
    } else {
      ctx.moveTo(40, 0);
      ctx.quadraticCurveTo(58, -12, 70, -22);
      ctx.lineTo(80, -12);
      ctx.quadraticCurveTo(70, 2, 56, 14);
    }
    ctx.closePath();
    ctx.fill();

    // Head
    ctx.fillStyle = body;
    const hx = neckUp ? 68 : 78, hy = neckUp ? -46 : -20;
    ctx.beginPath();
    ctx.ellipse(hx, hy, 15, 9.5, neckUp ? -0.5 : -0.25, 0, Math.PI * 2);
    ctx.fill();
    // Muzzle
    ctx.fillStyle = bodyShade;
    ctx.beginPath();
    ctx.ellipse(hx + 12, hy + 3, 7, 5.5, neckUp ? -0.4 : -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.ellipse(hx + 17, hy + 5, 2.6, 2, 0, 0, Math.PI * 2);
    ctx.fill();
    // Eye
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.arc(hx + 4, hy - 3, 2.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.8)";
    ctx.beginPath();
    ctx.arc(hx + 4.8, hy - 3.8, 0.8, 0, Math.PI * 2);
    ctx.fill();

    // Ears
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.moveTo(hx - 6, hy - 8);
    ctx.lineTo(hx - 10, hy - 18);
    ctx.lineTo(hx - 2, hy - 11);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(hx + 2, hy - 9);
    ctx.lineTo(hx + 0, hy - 19);
    ctx.lineTo(hx + 7, hy - 10);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = stripe;
    ctx.beginPath();
    ctx.moveTo(hx - 7.5, hy - 10.5);
    ctx.lineTo(hx - 9.5, hy - 16);
    ctx.lineTo(hx - 4, hy - 11.5);
    ctx.closePath();
    ctx.fill();

    // Mane
    ctx.strokeStyle = stripe;
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    if (neckUp) {
      ctx.moveTo(58, -40);
      for (let i = 0; i <= 5; i++) {
        const t = i / 5;
        ctx.lineTo(58 - t * 14, -40 + t * 34);
      }
    } else {
      ctx.moveTo(66, -20);
      for (let i = 0; i <= 5; i++) {
        const t = i / 5;
        ctx.lineTo(66 - t * 12, -20 + t * 28);
      }
    }
    ctx.stroke();

    // Stripes on body
    ctx.strokeStyle = stripe;
    ctx.lineCap = "round";
    const stripes = [
      [-44, -8, 8], [-34, -14, 11], [-22, -17, 12], [-9, -19, 12],
      [4, -19, 12], [17, -17, 12], [30, -13, 10], [42, -6, 8]
    ];
    for (const [sx, sy, len] of stripes) {
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(sx + 3, sy + len * 0.6, sx + 1, sy + len);
      ctx.stroke();
      // short branch stripe
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(sx + 1, sy + len * 0.55);
      ctx.quadraticCurveTo(sx + 7, sy + len * 0.7, sx + 9, sy + len * 0.9);
      ctx.stroke();
    }
    // Stripes on neck
    ctx.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      const t = i / 3;
      const nx = neckUp ? 56 - t * 12 : 64 - t * 10;
      const ny = neckUp ? -16 + t * 30 : -8 + t * 22;
      ctx.beginPath();
      ctx.moveTo(nx, ny);
      ctx.lineTo(nx + 9, ny + 4);
      ctx.stroke();
    }
    // Leg stripes
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = stripe;
    for (const lx of [-40, -36, 36, 40]) {
      ctx.beginPath();
      ctx.moveTo(lx, 38);
      ctx.lineTo(lx + 1, 52);
      ctx.stroke();
    }

    // Near legs
    ctx.strokeStyle = body;
    ctx.lineWidth = 7.5;
    ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-30, 30); ctx.lineTo(-32, 64); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(26, 30); ctx.lineTo(24, 66); ctx.stroke();
    ctx.strokeStyle = dark;
    ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(-32, 64); ctx.lineTo(-32, 68); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(24, 66); ctx.lineTo(24, 70); ctx.stroke();

    ctx.restore();
  }

  // ---------- Dog ----------
  function drawDog(x, y, s, flip) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip ? -s : s, s);

    const fur = "#f5c93e";
    const furShade = "#dda924";
    const dark = "#5b3a10";

    shadow(0, 40, 34, 6);

    // Tail (wagging up)
    ctx.strokeStyle = fur;
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-26, -6);
    ctx.quadraticCurveTo(-38, -18, -34, -30);
    ctx.stroke();
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.arc(-34, -31, 3.4, 0, Math.PI * 2);
    ctx.fill();

    // Far legs
    ctx.strokeStyle = furShade;
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(-18, 14); ctx.lineTo(-20, 38); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(16, 14); ctx.lineTo(18, 38); ctx.stroke();

    // Body
    ctx.fillStyle = fur;
    ctx.beginPath();
    ctx.ellipse(0, 0, 28, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(190,140,20,0.3)";
    ctx.beginPath();
    ctx.ellipse(1, 8, 22, 7, 0, 0, Math.PI);
    ctx.fill();

    // Chest / head
    ctx.fillStyle = fur;
    ctx.beginPath();
    ctx.ellipse(24, -12, 12, 11, -0.2, 0, Math.PI * 2);
    ctx.fill();
    // Snout
    ctx.fillStyle = furShade;
    ctx.beginPath();
    ctx.ellipse(34, -9, 7, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.arc(39, -10, 2.4, 0, Math.PI * 2);
    ctx.fill();
    // Eye
    ctx.beginPath();
    ctx.arc(26, -15, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.8)";
    ctx.beginPath();
    ctx.arc(26.8, -15.8, 0.7, 0, Math.PI * 2);
    ctx.fill();
    // Floppy ears
    ctx.fillStyle = furShade;
    ctx.beginPath();
    ctx.ellipse(18, -20, 5, 10, 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(28, -22, 5, 10, -0.2, 0, Math.PI * 2);
    ctx.fill();
    // Collar
    ctx.strokeStyle = "#c0392b";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(16, -6);
    ctx.quadraticCurveTo(23, -1, 30, -6);
    ctx.stroke();
    ctx.fillStyle = "#e8b400";
    ctx.beginPath();
    ctx.arc(23, 0, 2.6, 0, Math.PI * 2);
    ctx.fill();

    // Near legs
    ctx.strokeStyle = fur;
    ctx.lineWidth = 6.5;
    ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-12, 14); ctx.lineTo(-13, 39); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(10, 14); ctx.lineTo(9, 39); ctx.stroke();
    // Paws
    ctx.fillStyle = furShade;
    ctx.beginPath(); ctx.ellipse(-13, 39, 4.5, 2.6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(9, 39, 4.5, 2.6, 0, 0, Math.PI * 2); ctx.fill();

    // Speckles for a dog-like coat
    ctx.fillStyle = "rgba(150,105,15,0.35)";
    for (const [px, py] of [[-14, -6], [-4, -10], [6, -4], [-8, 4], [4, 6], [14, -2]]) {
      ctx.beginPath();
      ctx.arc(px, py, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  // ---------- Composition: five zebras, two dogs ----------
  // Back row (smaller, higher on the field)
  drawZebra(96, 352, 0.62, false, "walk");
  drawZebra(408, 348, 0.6, true, "headUp");
  drawZebra(258, 366, 0.68, true, "walk");

  // Front row (larger, lower)
  drawZebra(150, 428, 0.95, true, "headUp");
  drawZebra(382, 438, 1.0, false, "walk");

  // Two yellow dogs in the foreground
  drawDog(70, 462, 0.85, false);
  drawDog(452, 470, 0.9, true);

  // Foreground grass in front of the animals
  for (let i = 0; i < 40; i++) {
    const x = rand() * 512;
    const y = 470 + rand() * 40;
    tuft(x, y, 0.7 + rand() * 0.8, grassColors[Math.floor(rand() * grassColors.length)]);
  }

  // Vignette for depth
  const vig = ctx.createRadialGradient(256, 256, 180, 256, 256, 380);
  vig.addColorStop(0, "rgba(0,0,0,0)");
  vig.addColorStop(1, "rgba(40,30,10,0.22)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 512, 512);
}
</script>