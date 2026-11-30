async function render(stage) {
  // Ensure stage styling
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';
  stage.style.background = '#0a0a0c';

  // Load Three.js if not already present
  if (typeof THREE === 'undefined') {
    await new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  // Set up Three.js Scene, Camera, Renderer
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0d0e12);

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0.1, 2.3, 6.2);
  camera.lookAt(new THREE.Vector3(0.1, 1.85, 0));

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(512, 512);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  stage.appendChild(renderer.domElement);

  // --- TEXTURE CREATION (Canvas 2D) ---

  // Helper: Draw Bear Outline for Box
  function drawBearOutline(ctx, cx, cy, scale) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Ears
    ctx.beginPath();
    ctx.arc(-28, -62, 14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(28, -62, 14, 0, Math.PI * 2);
    ctx.stroke();

    // Head
    ctx.beginPath();
    ctx.roundRect(-30, -56, 60, 48, 16);
    ctx.stroke();

    // Muzzle hint
    ctx.beginPath();
    ctx.ellipse(0, -22, 12, 8, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Torso
    ctx.beginPath();
    ctx.moveTo(-25, -6);
    ctx.lineTo(25, -6);
    ctx.lineTo(22, 42);
    ctx.lineTo(-22, 42);
    ctx.closePath();
    ctx.stroke();

    // Arms
    ctx.beginPath();
    ctx.roundRect(-42, -2, 14, 38, 6);
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(28, -2, 14, 38, 6);
    ctx.stroke();

    // Legs
    ctx.beginPath();
    ctx.roundRect(-21, 44, 18, 48, 5);
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(3, 44, 18, 48, 5);
    ctx.stroke();

    ctx.restore();
  }

  // 1. Box Front Texture
  const boxCanvas = document.createElement('canvas');
  boxCanvas.width = 1024;
  boxCanvas.height = 2048;
  const bCtx = boxCanvas.getContext('2d');

  // Matte charcoal cardboard surface
  bCtx.fillStyle = '#16171b';
  bCtx.fillRect(0, 0, 1024, 2048);

  // Subtle cardboard micro-texture
  for (let i = 0; i < 40000; i++) {
    const x = Math.random() * 1024;
    const y = Math.random() * 2048;
    const v = Math.random() * 12 + 18;
    bCtx.fillStyle = `rgb(${v},${v},${v + 2})`;
    bCtx.fillRect(x, y, 1.5, 1.5);
  }

  // Draw Box Graphic Outline
  drawBearOutline(bCtx, 512, 600, 3.4);

  // Box Typography
  bCtx.fillStyle = '#ffffff';
  bCtx.textAlign = 'center';

  // "BE@RBRICK™"
  bCtx.font = '900 68px "Helvetica Neue", Arial, sans-serif';
  bCtx.letterSpacing = '6px';
  bCtx.fillText('BE@RBRICK™', 512, 1150);

  // Red accent badge line
  bCtx.fillStyle = '#ff2b43';
  bCtx.fillRect(432, 1180, 160, 4);

  // "15th Anniversary"
  bCtx.fillStyle = '#f0f0f2';
  bCtx.font = '600 38px "Helvetica Neue", Arial, sans-serif';
  bCtx.letterSpacing = '4px';
  bCtx.fillText('15th Anniversary', 512, 1250);

  // Subtle separator line
  bCtx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
  bCtx.lineWidth = 1.5;
  bCtx.beginPath();
  bCtx.moveTo(280, 1310);
  bCtx.lineTo(744, 1310);
  bCtx.stroke();

  // Credits Typography
  bCtx.fillStyle = '#9e1424'; // Red accent
  bCtx.font = '600 24px "Helvetica Neue", Arial, sans-serif';
  bCtx.fillText('SPECIAL EDITION SERIES', 512, 1380);

  bCtx.fillStyle = '#b0b3ba';
  bCtx.font = '500 27px "Helvetica Neue", Arial, sans-serif';
  bCtx.letterSpacing = '1px';
  bCtx.fillText('Puckele Odes Buicking  •  Mealibs', 512, 1440);

  bCtx.fillStyle = '#8f929a';
  bCtx.font = '400 24px "Helvetica Neue", Arial, sans-serif';
  bCtx.fillText('Cimenes de Baimares  •  Choff Morissy', 512, 1490);

  // Minimal footer / certification stamp
  bCtx.strokeStyle = 'rgba(255,255,255,0.2)';
  bCtx.strokeRect(390, 1720, 244, 46);
  bCtx.font = '500 18px monospace';
  bCtx.fillStyle = 'rgba(255,255,255,0.4)';
  bCtx.fillText('MEDICOM TOY CORP.', 512, 1750);

  const boxTexture = new THREE.CanvasTexture(boxCanvas);
  boxTexture.anisotropy = 8;

  // Box Side Texture
  const sideCanvas = document.createElement('canvas');
  sideCanvas.width = 512;
  sideCanvas.height = 2048;
  const sCtx = sideCanvas.getContext('2d');
  sCtx.fillStyle = '#141518';
  sCtx.fillRect(0, 0, 512, 2048);
  sCtx.save();
  sCtx.translate(256, 1024);
  sCtx.rotate(-Math.PI / 2);
  sCtx.fillStyle = 'rgba(255,255,255,0.7)';
  sCtx.font = '900 52px "Helvetica Neue", Arial, sans-serif';
  sCtx.textAlign = 'center';
  sCtx.letterSpacing = '8px';
  sCtx.fillText('BE@RBRICK™', 0, -20);
  sCtx.fillStyle = '#ff2b43';
  sCtx.font = '600 26px "Helvetica Neue", Arial, sans-serif';
  sCtx.fillText('15th Anniversary', 0, 32);
  sCtx.restore();
  const boxSideTexture = new THREE.CanvasTexture(sideCanvas);

  // 2. Bear Chest Graphic Texture
  const chestCanvas = document.createElement('canvas');
  chestCanvas.width = 512;
  chestCanvas.height = 512;
  const cCtx = chestCanvas.getContext('2d');

  // Fill black for vinyl body
  cCtx.fillStyle = '#0a0a0c';
  cCtx.fillRect(0, 0, 512, 512);

  // Crisp graphic print on chest
  cCtx.fillStyle = '#f8f8fa';
  cCtx.textAlign = 'center';
  cCtx.font = '900 38px "Helvetica Neue", Arial, sans-serif';
  cCtx.letterSpacing = '2px';
  cCtx.fillText('BE@RBRICK™', 256, 170);

  cCtx.fillStyle = '#ff2b43';
  cCtx.fillRect(206, 192, 100, 3);

  cCtx.fillStyle = '#e4e4e8';
  cCtx.font = '600 22px "Helvetica Neue", Arial, sans-serif';
  cCtx.letterSpacing = '1.5px';
  cCtx.fillText('15th Anniversary', 256, 230);

  cCtx.fillStyle = '#8b8e96';
  cCtx.font = '500 13px "Helvetica Neue", Arial, sans-serif';
  cCtx.fillText('Puckele Odes Buicking • Mealibs', 256, 275);
  cCtx.fillText('Cimenes de Baimares • Choff Morissy', 256, 298);

  const chestTexture = new THREE.CanvasTexture(chestCanvas);

  // --- MATERIALS ---
  // High-end glossy vinyl / plastic material for Be@rbrick
  const vinylMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x101114,
    roughness: 0.18,
    metalness: 0.08,
    clearcoat: 0.9,
    clearcoatRoughness: 0.12,
    reflectivity: 0.9,
  });

  const chestMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x101114,
    map: chestTexture,
    roughness: 0.2,
    metalness: 0.08,
    clearcoat: 0.85,
    clearcoatRoughness: 0.15,
  });

  // Matte cardboard materials for box
  const boxMaterials = [
    new THREE.MeshStandardMaterial({ map: boxSideTexture, roughness: 0.72 }), // right
    new THREE.MeshStandardMaterial({ map: boxSideTexture, roughness: 0.72 }), // left
    new THREE.MeshStandardMaterial({ color: 0x141518, roughness: 0.8 }),      // top
    new THREE.MeshStandardMaterial({ color: 0x101012, roughness: 0.85 }),     // bottom
    new THREE.MeshStandardMaterial({ map: boxTexture, roughness: 0.65 }),     // front
    new THREE.MeshStandardMaterial({ color: 0x141518, roughness: 0.8 }),      // back
  ];

  // --- BE@RBRICK FIGURE CREATION ---
  const bear = new THREE.Group();

  // Torso
  const torsoGeo = new THREE.BoxGeometry(1.05, 1.35, 0.76, 16, 16, 16);
  // Soften torso vertices into pear shape
  const pos = torsoGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let y = pos.getY(i);
    let x = pos.getX(i);
    let z = pos.getZ(i);
    // Taper top slightly
    const factor = 1 - (y / 1.35) * 0.14;
    pos.setX(i, x * factor);
    // Subtle belly roundness forward
    if (z > 0 && y < 0.2) {
      pos.setZ(i, z + Math.cos((y / 0.7) * Math.PI * 0.5) * 0.08);
    }
  }
  torsoGeo.computeVertexNormals();

  // Multi-material torso so front has graphic
  const torsoMaterials = [
    vinylMaterial, vinylMaterial, vinylMaterial, vinylMaterial,
    chestMaterial, vinylMaterial
  ];
  const torso = new THREE.Mesh(torsoGeo, torsoMaterials);
  torso.position.y = 1.62;
  torso.castShadow = true;
  torso.receiveShadow = true;
  bear.add(torso);

  // Pelvis / Hips
  const pelvisGeo = new THREE.CylinderGeometry(0.44, 0.4, 0.32, 24);
  const pelvis = new THREE.Mesh(pelvisGeo, vinylMaterial);
  pelvis.rotation.y = Math.PI / 4;
  pelvis.position.y = 0.88;
  pelvis.castShadow = true;
  bear.add(pelvis);

  // Head
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 2.72, 0.02);

  // Cranium
  const craniumGeo = new THREE.SphereGeometry(0.56, 32, 32);
  craniumGeo.scale(1.0, 0.94, 0.92);
  const cranium = new THREE.Mesh(craniumGeo, vinylMaterial);
  cranium.castShadow = true;
  headGroup.add(cranium);

  // Muzzle (characteristic protruding snout)
  const snoutGeo = new THREE.SphereGeometry(0.24, 24, 18);
  snoutGeo.scale(1.05, 0.72, 0.95);
  const snout = new THREE.Mesh(snoutGeo, vinylMaterial);
  snout.position.set(0, -0.11, 0.44);
  snout.castShadow = true;
  headGroup.add(snout);

  // Ears (Iconic hollowed circular discs)
  const createEar = (isLeft) => {
    const ear = new THREE.Group();
    const outerGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.1, 32);
    outerGeo.rotateX(Math.PI / 2);
    const outer = new THREE.Mesh(outerGeo, vinylMaterial);
    outer.castShadow = true;
    ear.add(outer);

    const innerGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.11, 24);
    innerGeo.rotateX(Math.PI / 2);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x0a0a0c,
      roughness: 0.4,
    });
    const inner = new THREE.Mesh(innerGeo, innerMat);
    inner.position.z = 0.01;
    ear.add(inner);

    const side = isLeft ? -1 : 1;
    ear.position.set(side * 0.48, 0.42, 0);
    ear.rotation.z = side * -0.38;
    ear.rotation.x = -0.05;
    return ear;
  };

  headGroup.add(createEar(true));
  headGroup.add(createEar(false));
  bear.add(headGroup);

  // Arms and Hands
  const createArm = (isLeft) => {
    const armGroup = new THREE.Group();
    const side = isLeft ? -1 : 1;

    // Shoulder & Upper Arm
    const shoulderGeo = new THREE.SphereGeometry(0.18, 20, 20);
    const shoulder = new THREE.Mesh(shoulderGeo, vinylMaterial);
    shoulder.position.set(0, 0.35, 0);
    armGroup.add(shoulder);

    const limbGeo = new THREE.CylinderGeometry(0.15, 0.17, 0.75, 20);
    const limb = new THREE.Mesh(limbGeo, vinylMaterial);
    limb.position.set(0, 0, 0);
    limb.castShadow = true;
    armGroup.add(limb);

    // C-clamp hand
    const handGroup = new THREE.Group();
    handGroup.position.set(0, -0.48, 0.05);

    const ringGeo = new THREE.TorusGeometry(0.12, 0.05, 16, 24, Math.PI * 1.55);
    ringGeo.rotateZ(side * 0.4);
    ringGeo.rotateY(Math.PI / 2);
    const hand = new THREE.Mesh(ringGeo, vinylMaterial);
    hand.castShadow = true;
    handGroup.add(hand);
    armGroup.add(handGroup);

    armGroup.position.set(side * 0.68, 1.76, 0);
    armGroup.rotation.z = side * -0.12;
    armGroup.rotation.x = 0.1;
    return armGroup;
  };

  bear.add(createArm(true));
  bear.add(createArm(false));

  // Legs and Feet
  const createLeg = (isLeft) => {
    const legGroup = new THREE.Group();
    const side = isLeft ? -1 : 1;

    // Chunky cylinder leg
    const legGeo = new THREE.CylinderGeometry(0.2, 0.21, 0.88, 20);
    const leg = new THREE.Mesh(legGeo, vinylMaterial);
    leg.position.set(0, 0.44, 0);
    leg.castShadow = true;
    leg.receiveShadow = true;
    legGroup.add(leg);

    // Foot
    const footGeo = new THREE.BoxGeometry(0.42, 0.22, 0.58, 8, 8, 8);
    const foot = new THREE.Mesh(footGeo, vinylMaterial);
    foot.position.set(0, 0.1, 0.08);
    foot.castShadow = true;
    legGroup.add(foot);

    legGroup.position.set(side * 0.27, 0, 0);
    return legGroup;
  };

  bear.add(createLeg(true));
  bear.add(createLeg(false));

  // Position Bear in Studio
  bear.scale.set(0.92, 0.92, 0.92);
  bear.position.set(-0.85, 0, 0.5);
  bear.rotation.y = 0.22;
  scene.add(bear);

  // --- PACKAGING BOX CREATION ---
  const boxWidth = 2.2;
  const boxHeight = 4.4;
  const boxDepth = 1.35;
  const boxGeo = new THREE.BoxGeometry(boxWidth, boxHeight, boxDepth);
  const box = new THREE.Mesh(boxGeo, boxMaterials);
  box.position.set(1.05, boxHeight / 2, -0.2);
  box.rotation.y = -0.26;
  box.castShadow = true;
  box.receiveShadow = true;
  scene.add(box);

  // --- STUDIO ENVIRONMENT & FLOOR ---
  // Reflective Floor
  const floorGeo = new THREE.PlaneGeometry(30, 30);
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x0c0d11,
    roughness: 0.35,
    metalness: 0.2,
  });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0;
  floor.receiveShadow = true;
  scene.add(floor);

  // Backdrop wall curve
  const backdropGeo = new THREE.CylinderGeometry(15, 15, 12, 32, 1, true, -Math.PI / 2, Math.PI);
  const backdropMat = new THREE.MeshStandardMaterial({
    color: 0x0a0b0e,
    roughness: 0.9,
    side: THREE.BackSide,
  });
  const backdrop = new THREE.Mesh(backdropGeo, backdropMat);
  backdrop.position.set(0, 5.5, -4);
  scene.add(backdrop);

  // --- STUDIO LIGHTING ---
  // Ambient fill
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
  scene.add(ambientLight);

  // Key Light (Soft, main product illumination)
  const keyLight = new THREE.DirectionalLight(0xfff6ed, 2.2);
  keyLight.position.set(-3.5, 5.5, 4.5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.width = 2048;
  keyLight.shadow.mapSize.height = 2048;
  keyLight.shadow.camera.near = 0.5;
  keyLight.shadow.camera.far = 16;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.camera.left = -3;
  keyLight.shadow.camera.right = 3;
  keyLight.shadow.camera.top = 3.5;
  keyLight.shadow.camera.bottom = -1;
  keyLight.shadow.radius = 2.5;
  scene.add(keyLight);

  // Rim / Edge Light (Crucial for separating black glossy vinyl from dark backdrop)
  const rimLight = new THREE.DirectionalLight(0x7fb3ff, 3.2);
  rimLight.position.set(3.8, 4.2, -2.5);
  scene.add(rimLight);

  // Secondary soft bounce from front-left
  const fillLight = new THREE.DirectionalLight(0xffffff, 0.9);
  fillLight.position.set(1.5, 1.8, 4.0);
  scene.add(fillLight);

  // Top highlight
  const topLight = new THREE.PointLight(0xffffff, 1.2, 8);
  topLight.position.set(-0.8, 4.5, 0.8);
  scene.add(topLight);

  // Vignette overlay element for professional presentation
  const vignette = document.createElement('div');
  vignette.style.position = 'absolute';
  vignette.style.top = '0';
  vignette.style.left = '0';
  vignette.style.width = '100%';
  vignette.style.height = '100%';
  vignette.style.pointerEvents = 'none';
  vignette.style.boxShadow = 'inset 0 0 90px rgba(0, 0, 0, 0.75)';
  stage.appendChild(vignette);

  // Subtle interactive parallax / idle presentation loop
  let mouseX = 0;
  let mouseY = 0;
  stage.addEventListener('mousemove', (e) => {
    const rect = stage.getBoundingClientRect();
    mouseX = ((e.clientX - rect.left) / 512 - 0.5) * 2;
    mouseY = ((e.clientY - rect.top) / 512 - 0.5) * 2;
  });

  let startTime = performance.now();

  function animate() {
    requestAnimationFrame(animate);
    const time = (performance.now() - startTime) * 0.001;

    // Smooth subtle camera drift & mouse interaction
    const targetCamX = 0.1 + mouseX * 0.25 + Math.sin(time * 0.5) * 0.08;
    const targetCamY = 2.3 - mouseY * 0.2 + Math.cos(time * 0.6) * 0.05;
    camera.position.x += (targetCamX - camera.position.x) * 0.05;
    camera.position.y += (targetCamY - camera.position.y) * 0.05;
    camera.lookAt(0.1, 1.85, 0);

    // Subtle breathing rotation on the figure
    bear.rotation.y = 0.22 + Math.sin(time * 0.8) * 0.015;

    renderer.render(scene, camera);
  }

  animate();
}