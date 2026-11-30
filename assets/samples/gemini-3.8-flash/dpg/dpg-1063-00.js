async function render(stage) {
  // Container styling
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.overflow = 'hidden';
  stage.style.backgroundColor = '#f4f5f7';

  // Load Three.js if not present
  if (!window.THREE) {
    await new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  const THREE = window.THREE;

  // Scene setup
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf5f6f8);

  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0.6, 2.2, 4.3);
  camera.lookAt(-0.15, 1.15, -0.4);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setSize(512, 512);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  stage.appendChild(renderer.domElement);

  // --- PROCEDURAL TEXTURES ---
  // 1. Subtle Grey Marble Tiles (Floor)
  function createFloorTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');

    // Base subtle grey gradient
    ctx.fillStyle = '#e8eaed';
    ctx.fillRect(0, 0, 1024, 1024);

    // Marble clouds/veining
    for (let i = 0; i < 45; i++) {
      ctx.strokeStyle = `rgba(185, 190, 198, ${0.04 + Math.random() * 0.07})`;
      ctx.lineWidth = 12 + Math.random() * 35;
      ctx.beginPath();
      let x = Math.random() * 1024;
      let y = Math.random() * 1024;
      ctx.moveTo(x, y);
      for (let j = 0; j < 6; j++) {
        x += (Math.random() - 0.45) * 260;
        y += (Math.random() - 0.45) * 260;
        ctx.bezierCurveTo(
          x + Math.random() * 80, y + Math.random() * 80,
          x - Math.random() * 80, y - Math.random() * 80,
          x, y
        );
      }
      ctx.stroke();
    }

    // Tile grid (large subtle tiles)
    const tileSize = 256;
    ctx.strokeStyle = 'rgba(215, 218, 222, 0.85)';
    ctx.lineWidth = 2.5;
    for (let x = 0; x <= 1024; x += tileSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 1024);
      ctx.stroke();
    }
    for (let y = 0; y <= 1024; y += tileSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1024, y);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 3);
    return tex;
  }

  // 2. Wall Plaster Microtexture
  function createPlasterBump() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    const imgData = ctx.createImageData(512, 512);
    for (let i = 0; i < imgData.data.length; i += 4) {
      const val = 240 + Math.random() * 15;
      imgData.data[i] = val;
      imgData.data[i + 1] = val;
      imgData.data[i + 2] = val;
      imgData.data[i + 3] = 255;
    }
    ctx.putImageData(imgData, 0, 0);
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4, 4);
    return tex;
  }

  const floorTex = createFloorTexture();
  const plasterBump = createPlasterBump();

  // Environment & Reflections
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  pmremGenerator.compileEquirectangularShader();
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0xffffff);

  // Soft studio light in envmap for crisp chrome reflections
  const envLight1 = new THREE.DirectionalLight(0xffffff, 1.8);
  envLight1.position.set(-2, 3, 1);
  envScene.add(envLight1);
  const envLight2 = new THREE.DirectionalLight(0xddeeff, 1.2);
  envLight2.position.set(2, 2, 2);
  envScene.add(envLight2);
  const envMap = pmremGenerator.fromScene(envScene).texture;
  scene.environment = envMap;

  // --- MATERIALS ---
  const whiteWallMat = new THREE.MeshStandardMaterial({
    color: 0xfcfdfd,
    roughness: 0.85,
    metalness: 0.02,
    bumpMap: plasterBump,
    bumpScale: 0.002
  });

  const floorMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: floorTex,
    roughness: 0.22,
    metalness: 0.05
  });

  const porcelainMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.12,
    metalness: 0.0,
    clearcoat: 0.65,
    clearcoatRoughness: 0.1
  });

  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xeeeeee,
    roughness: 0.04,
    metalness: 0.98,
    envMapIntensity: 1.2
  });

  const mirrorMat = new THREE.MeshStandardMaterial({
    color: 0xe0e6ed,
    roughness: 0.02,
    metalness: 0.95,
    envMapIntensity: 1.5
  });

  const warmWoodMat = new THREE.MeshStandardMaterial({
    color: 0xd2b48c,
    roughness: 0.65,
    metalness: 0.02
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transmission: 0.9,
    opacity: 1,
    transparent: true,
    roughness: 0.05,
    ior: 1.5
  });

  // --- ROOM GEOMETRY ---
  // Floor
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Back Wall
  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(8, 5), whiteWallMat);
  backWall.position.set(0, 2.5, -2);
  backWall.receiveShadow = true;
  scene.add(backWall);

  // Left Wall (with window cutout)
  const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(8, 5), whiteWallMat);
  leftWall.position.set(-3.2, 2.5, 2);
  leftWall.rotation.y = Math.PI / 2;
  leftWall.receiveShadow = true;
  scene.add(leftWall);

  // Baseboard
  const baseboardGeo = new THREE.BoxGeometry(8, 0.12, 0.03);
  const baseboardMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 });
  const baseboard = new THREE.Mesh(baseboardGeo, baseboardMat);
  baseboard.position.set(0, 0.06, -1.98);
  scene.add(baseboard);

  // Large Window Frame on Left Wall
  const windowFrameGroup = new THREE.Group();
  const windowHoleFrame = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.2, 2.2), chromeMat);
  windowHoleFrame.position.set(-3.16, 2.1, -0.2);
  windowFrameGroup.add(windowHoleFrame);

  // Outer daylight panel behind window
  const sunSkyGeo = new THREE.PlaneGeometry(4, 5);
  const sunSkyMat = new THREE.MeshBasicMaterial({ color: 0xf3f8ff });
  const sunSky = new THREE.Mesh(sunSkyGeo, sunSkyMat);
  sunSky.position.set(-3.3, 2.3, -0.2);
  sunSky.rotation.y = Math.PI / 2;
  scene.add(sunSky);

  // --- FREESTANDING OVAL TUB ---
  const tubGroup = new THREE.Group();

  // Create smooth tub outer & inner body using LatheGeometry
  const points = [];
  // Tub profile: bottom center to outer rim and folding inside
  points.push(new THREE.Vector2(0.0, 0.0));
  points.push(new THREE.Vector2(0.48, 0.0));
  points.push(new THREE.Vector2(0.66, 0.12));
  points.push(new THREE.Vector2(0.82, 0.38));
  points.push(new THREE.Vector2(0.88, 0.65));
  points.push(new THREE.Vector2(0.86, 0.68)); // rim top
  points.push(new THREE.Vector2(0.80, 0.67));
  points.push(new THREE.Vector2(0.74, 0.40));
  points.push(new THREE.Vector2(0.58, 0.14));
  points.push(new THREE.Vector2(0.40, 0.05));
  points.push(new THREE.Vector2(0.0, 0.05));

  const tubLathe = new THREE.LatheGeometry(points, 48);
  // Elongate along Z to create an elegant oval freestanding shape
  tubLathe.scale(0.82, 0.95, 1.48);

  const tubMesh = new THREE.Mesh(tubLathe, porcelainMat);
  tubMesh.castShadow = true;
  tubMesh.receiveShadow = true;
  tubGroup.add(tubMesh);

  // Chrome drain plug
  const drain = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.015, 24), chromeMat);
  drain.position.set(0, 0.06, 0);
  tubGroup.add(drain);

  tubGroup.position.set(-1.05, 0, -0.45);
  tubGroup.rotation.y = 0.22;
  scene.add(tubGroup);

  // --- FREESTANDING TUB FILLER (CHROME) ---
  const tubFillerGroup = new THREE.Group();

  // Base mount
  const fillerBase = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.03, 32), chromeMat);
  fillerBase.position.y = 0.015;
  tubFillerGroup.add(fillerBase);

  // Tall vertical riser pipe
  const pipeCurve = new THREE.CurvePath();
  const riser = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.98, 24), chromeMat);
  riser.position.y = 0.5;
  tubFillerGroup.add(riser);

  // Curved spout
  const spoutCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.98, 0),
    new THREE.Vector3(0, 1.10, 0.02),
    new THREE.Vector3(0.08, 1.15, 0.12),
    new THREE.Vector3(0.18, 1.12, 0.22),
    new THREE.Vector3(0.24, 1.04, 0.26)
  ]);
  const spoutGeo = new THREE.TubeGeometry(spoutCurve, 32, 0.018, 16, false);
  const spout = new THREE.Mesh(spoutGeo, chromeMat);
  tubFillerGroup.add(spout);

  // Lever handle
  const handleMount = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.06, 16), chromeMat);
  handleMount.rotation.z = Math.PI / 2;
  handleMount.position.set(-0.03, 0.96, 0);
  tubFillerGroup.add(handleMount);

  const lever = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.1, 16), chromeMat);
  lever.position.set(-0.06, 1.0, 0);
  tubFillerGroup.add(lever);

  tubFillerGroup.position.set(-1.9, 0, -0.2);
  tubFillerGroup.rotation.y = -0.4;
  tubFillerGroup.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  scene.add(tubFillerGroup);

  // --- FLOATING WHITE SINK & VANITY ---
  const vanityGroup = new THREE.Group();

  // Floating white vanity cabinet
  const cabinetGeo = new THREE.BoxGeometry(1.4, 0.46, 0.62);
  const cabinetMat = new THREE.MeshStandardMaterial({
    color: 0xfcfdfd,
    roughness: 0.25,
    metalness: 0.02
  });
  const cabinet = new THREE.Mesh(cabinetGeo, cabinetMat);
  cabinet.position.set(0, 0.62, 0);
  cabinet.castShadow = true;
  cabinet.receiveShadow = true;
  vanityGroup.add(cabinet);

  // Subtle drawer seam line
  const seamGeo = new THREE.BoxGeometry(1.402, 0.01, 0.622);
  const seamMat = new THREE.MeshBasicMaterial({ color: 0xd8dce0 });
  const seam = new THREE.Mesh(seamGeo, seamMat);
  seam.position.set(0, 0.62, 0);
  vanityGroup.add(seam);

  // Matching Vessel Sink (gentle rounded rectangle / oval bowl)
  const sinkPts = [];
  sinkPts.push(new THREE.Vector2(0, 0));
  sinkPts.push(new THREE.Vector2(0.24, 0));
  sinkPts.push(new THREE.Vector2(0.28, 0.04));
  sinkPts.push(new THREE.Vector2(0.32, 0.15));
  sinkPts.push(new THREE.Vector2(0.31, 0.16));
  sinkPts.push(new THREE.Vector2(0.28, 0.15));
  sinkPts.push(new THREE.Vector2(0.25, 0.04));
  sinkPts.push(new THREE.Vector2(0, 0.03));
  const sinkGeo = new THREE.LatheGeometry(sinkPts, 36);
  sinkGeo.scale(1.0, 1.0, 1.3);
  const sink = new THREE.Mesh(sinkGeo, porcelainMat);
  sink.position.set(0, 0.85, 0.02);
  sink.castShadow = true;
  sink.receiveShadow = true;
  vanityGroup.add(sink);

  // Chrome vanity faucet
  const faucetGroup = new THREE.Group();
  const faucetRiser = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.32, 20), chromeMat);
  faucetRiser.position.y = 0.16;
  faucetGroup.add(faucetRiser);

  const faucetCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.32, 0),
    new THREE.Vector3(0, 0.40, 0.02),
    new THREE.Vector3(0, 0.42, 0.08),
    new THREE.Vector3(0, 0.38, 0.15),
    new THREE.Vector3(0, 0.34, 0.16)
  ]);
  const faucetSpout = new THREE.Mesh(new THREE.TubeGeometry(faucetCurve, 24, 0.014, 16, false), chromeMat);
  faucetGroup.add(faucetSpout);

  const faucetHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.08, 16), chromeMat);
  faucetHandle.position.set(0, 0.36, 0.03);
  faucetHandle.rotation.x = 0.4;
  faucetGroup.add(faucetHandle);

  faucetGroup.position.set(0, 0.85, -0.22);
  faucetGroup.traverse(m => { if (m.isMesh) { m.castShadow = true; } });
  vanityGroup.add(faucetGroup);

  // Position entire vanity on right
  vanityGroup.position.set(1.05, 0, -1.55);
  scene.add(vanityGroup);

  // --- MINIMALIST MIRROR & BACKLIGHT ---
  const mirrorGroup = new THREE.Group();

  // Arched / Capsule contemporary mirror frame
  const mirrorMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.85, 1.35),
    mirrorMat
  );
  mirrorMesh.position.set(0, 0, 0.01);
  mirrorGroup.add(mirrorMesh);

  // Subtle chrome rim
  const frameMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.88, 1.38, 0.015),
    chromeMat
  );
  mirrorGroup.add(frameMesh);

  // Backlight halo glow behind mirror
  const glowGeo = new THREE.PlaneGeometry(1.05, 1.55);
  const glowMat = new THREE.MeshBasicMaterial({
    color: 0xffeed8,
    transparent: true,
    opacity: 0.18
  });
  const glowMesh = new THREE.Mesh(glowGeo, glowMat);
  glowMesh.position.set(0, 0, -0.01);
  mirrorGroup.add(glowMesh);

  mirrorGroup.position.set(1.05, 1.95, -1.97);
  scene.add(mirrorGroup);

  // --- MINIMALIST ACCESSORIES & DECOR ---
  // Small stool / side table near tub (oak / light wood)
  const stoolGroup = new THREE.Group();
  const stoolTop = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.03, 32), warmWoodMat);
  stoolTop.position.y = 0.42;
  stoolTop.castShadow = true;
  stoolGroup.add(stoolTop);

  for (let a = 0; a < 3; a++) {
    const angle = (a * 2 * Math.PI) / 3;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.012, 0.43, 16), warmWoodMat);
    leg.position.set(Math.cos(angle) * 0.12, 0.21, Math.sin(angle) * 0.12);
    leg.rotation.z = Math.cos(angle) * 0.08;
    leg.rotation.x = Math.sin(angle) * 0.08;
    leg.castShadow = true;
    stoolGroup.add(leg);
  }

  // Folded white linen towel on stool
  const towelGeo = new THREE.BoxGeometry(0.16, 0.05, 0.18);
  const towelMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 });
  const towel = new THREE.Mesh(towelGeo, towelMat);
  towel.position.set(0, 0.46, 0);
  towel.castShadow = true;
  stoolGroup.add(towel);

  // Scented candle in glass
  const candleGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.065, 20), glassMat);
  candleGlass.position.set(0.06, 0.47, 0.05);
  stoolGroup.add(candleGlass);

  stoolGroup.position.set(-0.15, 0, 0.35);
  scene.add(stoolGroup);

  // Glass bottle & ceramic diffuser on vanity
  const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.032, 0.12, 24), glassMat);
  bottle.position.set(1.52, 0.91, -1.5);
  bottle.castShadow = true;
  scene.add(bottle);

  // Delicate eucalyptus stem in ceramic vase on vanity
  const vase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.05, 0.14, 24),
    new THREE.MeshStandardMaterial({ color: 0xf0ece6, roughness: 0.5 })
  );
  vase.position.set(0.55, 0.92, -1.6);
  vase.castShadow = true;
  scene.add(vase);

  // Green stem twigs
  const plantMat = new THREE.MeshStandardMaterial({ color: 0x6e8a75, roughness: 0.6 });
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.005, 0.28, 12), plantMat);
  stem.position.set(0.55, 1.05, -1.6);
  stem.rotation.z = -0.15;
  scene.add(stem);

  for (let l = 0; l < 4; l++) {
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 8), plantMat);
    leaf.scale.set(1, 0.25, 1.6);
    leaf.position.set(0.56 + (l % 2 === 0 ? 0.025 : -0.025), 1.02 + l * 0.045, -1.6);
    leaf.rotation.y = l * 0.9;
    scene.add(leaf);
  }

  // --- NATURAL LIGHTING & SUNBEAMS ---
  // 1. Warm Direct Sunlight streaming in from window
  const sunLight = new THREE.DirectionalLight(0xfffbf2, 2.6);
  sunLight.position.set(-4.5, 3.8, 0.8);
  sunLight.target.position.set(0.2, 0.4, -0.6);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 2048;
  sunLight.shadow.mapSize.height = 2048;
  sunLight.shadow.camera.near = 1.0;
  sunLight.shadow.camera.far = 10;
  sunLight.shadow.camera.left = -2.5;
  sunLight.shadow.camera.right = 2.5;
  sunLight.shadow.camera.top = 2.5;
  sunLight.shadow.camera.bottom = -2.5;
  sunLight.shadow.bias = -0.0003;
  sunLight.shadow.radius = 2.2;
  scene.add(sunLight);
  scene.add(sunLight.target);

  // 2. Sky Fill Ambient Light (soft cool daylight reflection)
  const hemiLight = new THREE.HemisphereLight(0xffffff, 0xe2e6eb, 0.85);
  hemiLight.position.set(0, 5, 0);
  scene.add(hemiLight);

  // 3. Subtle Bounce Light from lit floor
  const floorBounce = new THREE.DirectionalLight(0xfff6ea, 0.4);
  floorBounce.position.set(-0.5, 0.2, 0);
  floorBounce.target.position.set(0.5, 2.0, -1.0);
  scene.add(floorBounce);

  // 4. Subtle Volumetric Sunlight Shaft / Dust Beam
  const beamGeo = new THREE.ConeGeometry(2.4, 6.2, 32, 1, true);
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xfffae8,
    transparent: true,
    opacity: 0.045,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const sunBeam = new THREE.Mesh(beamGeo, beamMat);
  sunBeam.position.set(-2.2, 2.1, 0.0);
  sunBeam.rotation.z = 0.95;
  sunBeam.rotation.y = -0.35;
  scene.add(sunBeam);

  // --- RENDER STATIC FRAME WITH SUBTLE IDLE SHIMMER ---
  let frame = 0;
  function animate() {
    if (frame < 2) {
      // Multiple initial passes settle tonemapping & shadow cache
      renderer.render(scene, camera);
      frame++;
      requestAnimationFrame(animate);
    } else {
      renderer.render(scene, camera);
    }
  }

  animate();
}