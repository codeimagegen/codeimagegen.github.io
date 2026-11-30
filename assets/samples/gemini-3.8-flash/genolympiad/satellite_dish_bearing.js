async function render(stage) {
  // Ensure stage styling
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';
  stage.style.backgroundColor = '#1a2230';

  // Load Three.js if not available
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

  // Setup renderer
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setSize(512, 512);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  stage.appendChild(renderer.domElement);

  // Scene & Camera
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xd7e6f4);
  scene.fog = new THREE.FogExp2(0xd1e1f0, 0.015);

  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  // Viewpoint looking slightly down onto the rooftop
  camera.position.set(-3.2, 3.8, 4.4);
  camera.lookAt(-0.1, 1.1, -0.3);

  // Coordinate system for directions:
  // Let South be along +X and +Z diagonally, or let's align axes cleanly:
  // Let's make North = -Z, South = +Z, East = +X, West = -X.
  // In camera view (-3.2, 3.8, 4.4), +Z is towards the camera/foreground (South),
  // -Z is into the distance (North), +X is right (East), -X is left (West).
  // This provides a clear perspective where South is towards the foreground right/front!

  // --- Lighting ---
  const hemiLight = new THREE.HemisphereLight(0xffffff, 0x6e8294, 0.7);
  scene.add(hemiLight);

  // Sun positioned in the southern sky (afternoon sun, slightly SW)
  const sunLight = new THREE.DirectionalLight(0xfffaed, 1.6);
  sunLight.position.set(-2, 7, 5);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 2048;
  sunLight.shadow.mapSize.height = 2048;
  sunLight.shadow.camera.near = 0.5;
  sunLight.shadow.camera.far = 25;
  sunLight.shadow.camera.left = -4;
  sunLight.shadow.camera.right = 4;
  sunLight.shadow.camera.top = 4;
  sunLight.shadow.camera.bottom = -4;
  sunLight.shadow.bias = -0.0005;
  scene.add(sunLight);

  // Subtle fill light
  const fillLight = new THREE.DirectionalLight(0x8cb0d4, 0.4);
  fillLight.position.set(4, 3, -4);
  scene.add(fillLight);

  // --- Sky & Clouds Background ---
  const skyCanvas = document.createElement('canvas');
  skyCanvas.width = 512;
  skyCanvas.height = 512;
  const sCtx = skyCanvas.getContext('2d');
  const skyGrad = sCtx.createLinearGradient(0, 0, 0, 512);
  skyGrad.addColorStop(0, '#538bc4');
  skyGrad.addColorStop(0.5, '#97bde3');
  skyGrad.addColorStop(0.85, '#dbe8f5');
  skyGrad.addColorStop(1, '#eaf2f8');
  sCtx.fillStyle = skyGrad;
  sCtx.fillRect(0, 0, 512, 512);

  // Soft atmospheric clouds
  sCtx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  for (let i = 0; i < 16; i++) {
    const cx = (i * 47) % 512;
    const cy = 100 + (i * 23) % 180;
    const rx = 60 + (i * 11) % 80;
    const ry = 15 + (i * 5) % 25;
    sCtx.beginPath();
    sCtx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    sCtx.fill();
  }

  const skyTexture = new THREE.CanvasTexture(skyCanvas);
  const skyGeo = new THREE.SphereGeometry(60, 32, 16);
  const skyMat = new THREE.MeshBasicMaterial({ map: skyTexture, side: THREE.BackSide, depthWrite: false });
  const skyMesh = new THREE.Mesh(skyGeo, skyMat);
  scene.add(skyMesh);

  // --- Berlin Skyline Silhouettes (distant North/North-East) ---
  const cityGroup = new THREE.Group();
  const bldgMat = new THREE.MeshStandardMaterial({
    color: 0x93a5b8,
    roughness: 0.9,
    metalness: 0.1
  });

  // Distant buildings
  for (let i = -12; i <= 12; i++) {
    const w = 1.0 + Math.sin(i * 3.7) * 0.4;
    const h = 1.2 + Math.cos(i * 2.1) * 0.8;
    const d = 1.5;
    const bGeo = new THREE.BoxGeometry(w, h, d);
    const bMesh = new THREE.Mesh(bGeo, bldgMat);
    bMesh.position.set(i * 1.5 + Math.sin(i) * 0.4, h / 2 - 1.2, -14 - Math.cos(i) * 2);
    cityGroup.add(bMesh);
  }

  // Berliner Fernsehturm (TV Tower) in distance to give distinct Berlin sense
  const towerGroup = new THREE.Group();
  towerGroup.position.set(2.8, -1.0, -15);
  // Base shaft
  const shaftGeo = new THREE.CylinderGeometry(0.12, 0.28, 6.0, 16);
  const shaftMesh = new THREE.Mesh(shaftGeo, bldgMat);
  shaftMesh.position.y = 3.0;
  towerGroup.add(shaftMesh);
  // Sphere
  const sphereGeo = new THREE.SphereGeometry(0.55, 24, 24);
  const sphereMesh = new THREE.Mesh(sphereGeo, new THREE.MeshStandardMaterial({ color: 0xafbcc9, metalness: 0.3, roughness: 0.5 }));
  sphereMesh.position.y = 4.8;
  towerGroup.add(sphereMesh);
  // Antenna spire
  const spireGeo = new THREE.CylinderGeometry(0.015, 0.08, 3.2, 12);
  const spireMesh = new THREE.Mesh(spireGeo, new THREE.MeshStandardMaterial({ color: 0xc42e2e }));
  spireMesh.position.y = 6.8;
  towerGroup.add(spireMesh);
  cityGroup.add(towerGroup);
  scene.add(cityGroup);

  // --- Rooftop Construction ---
  // Roof floor tiles texture
  const floorCanvas = document.createElement('canvas');
  floorCanvas.width = 1024;
  floorCanvas.height = 1024;
  const fCtx = floorCanvas.getContext('2d');
  fCtx.fillStyle = '#6f7378';
  fCtx.fillRect(0, 0, 1024, 1024);

  // Slate / stone tile grid
  const tileSize = 128;
  for (let x = 0; x < 1024; x += tileSize) {
    for (let y = 0; y < 1024; y += tileSize) {
      const shade = 105 + Math.floor((Math.sin(x * 12 + y) + Math.cos(x + y * 7)) * 12);
      fCtx.fillStyle = `rgb(${shade},${shade + 2},${shade + 5})`;
      fCtx.fillRect(x + 2, y + 2, tileSize - 4, tileSize - 4);
      // Subtle stone specks
      fCtx.fillStyle = 'rgba(0,0,0,0.06)';
      for (let k = 0; k < 30; k++) {
        fCtx.fillRect(x + Math.random() * tileSize, y + Math.random() * tileSize, 2, 2);
      }
    }
  }

  const floorTex = new THREE.CanvasTexture(floorCanvas);
  floorTex.wrapS = THREE.RepeatWrapping;
  floorTex.wrapT = THREE.RepeatWrapping;
  floorTex.repeat.set(4, 4);

  const floorGeo = new THREE.BoxGeometry(10, 0.4, 10);
  const floorMat = new THREE.MeshStandardMaterial({
    map: floorTex,
    roughness: 0.85,
    metalness: 0.05
  });
  const floorMesh = new THREE.Mesh(floorGeo, floorMat);
  floorMesh.position.y = -0.2;
  floorMesh.receiveShadow = true;
  scene.add(floorMesh);

  // Parapet Wall (North & East edges)
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x9fa19c, roughness: 0.8 });
  const wallCapMat = new THREE.MeshStandardMaterial({ color: 0x727370, roughness: 0.6 });

  // North Parapet
  const pWallN = new THREE.Mesh(new THREE.BoxGeometry(10, 0.9, 0.4), wallMat);
  pWallN.position.set(0, 0.45, -4.8);
  pWallN.castShadow = true;
  pWallN.receiveShadow = true;
  scene.add(pWallN);

  const capN = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.1, 0.52), wallCapMat);
  capN.position.set(0, 0.95, -4.8);
  capN.castShadow = true;
  scene.add(capN);

  // East Parapet
  const pWallE = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.9, 10), wallMat);
  pWallE.position.set(4.8, 0.45, 0);
  pWallE.castShadow = true;
  pWallE.receiveShadow = true;
  scene.add(pWallE);

  const capE = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.1, 10.2), wallCapMat);
  capE.position.set(4.8, 0.95, 0);
  capE.castShadow = true;
  scene.add(capE);

  // --- COMPASS ROSE (Drawn on ground tile) ---
  // Coordinate Mapping:
  // North = -Z (angle = -Math.PI / 2)
  // South = +Z (angle = +Math.PI / 2)
  // East  = +X (angle = 0)
  // West  = -X (angle = Math.PI)
  const compassCanvas = document.createElement('canvas');
  compassCanvas.width = 1024;
  compassCanvas.height = 1024;
  const cCtx = compassCanvas.getContext('2d');

  cCtx.clearRect(0, 0, 1024, 1024);

  const cx = 512;
  const cy = 512;
  const r = 440;

  // Outer brass ring
  cCtx.beginPath();
  cCtx.arc(cx, cy, r, 0, Math.PI * 2);
  cCtx.fillStyle = '#22252a';
  cCtx.fill();
  cCtx.lineWidth = 14;
  cCtx.strokeStyle = '#c89d3c';
  cCtx.stroke();

  // Inner decorative ring
  cCtx.beginPath();
  cCtx.arc(cx, cy, r - 32, 0, Math.PI * 2);
  cCtx.lineWidth = 4;
  cCtx.strokeStyle = '#e6bf65';
  cCtx.stroke();

  // Compass Star Points
  // 8-point compass rose: N, NE, E, SE, S, SW, W, NW
  // In canvas texture:
  // Top (0, -1) = North (-Z in 3D when rotated flat)
  // Bottom (0, 1) = South (+Z)
  // Right (1, 0) = East (+X)
  // Left (-1, 0) = West (-X)
  const drawCompassStar = () => {
    const mainR = r - 90;
    const subR = mainR * 0.65;
    const innerR = 48;

    // 8 points: indices 0 to 7
    // angles: -PI/2 is North
    for (let i = 0; i < 8; i++) {
      const isCard = i % 2 === 0;
      const angle = -Math.PI / 2 + (i * Math.PI) / 4;
      const pointR = isCard ? mainR : subR;

      const rightAngle = angle + Math.PI / 8;
      const leftAngle = angle - Math.PI / 8;

      // Dark facet
      cCtx.beginPath();
      cCtx.moveTo(cx, cy);
      cCtx.lineTo(cx + Math.cos(angle) * pointR, cy + Math.sin(angle) * pointR);
      cCtx.lineTo(cx + Math.cos(rightAngle) * innerR, cy + Math.sin(rightAngle) * innerR);
      cCtx.closePath();
      cCtx.fillStyle = isCard ? (i === 4 ? '#b83b2e' : '#415569') : '#2f3b48';
      cCtx.fill();

      // Light facet
      cCtx.beginPath();
      cCtx.moveTo(cx, cy);
      cCtx.lineTo(cx + Math.cos(angle) * pointR, cy + Math.sin(angle) * pointR);
      cCtx.lineTo(cx + Math.cos(leftAngle) * innerR, cy + Math.sin(leftAngle) * innerR);
      cCtx.closePath();
      cCtx.fillStyle = isCard ? (i === 4 ? '#e65a4c' : '#c89d3c') : '#8fa1b3';
      cCtx.fill();
    }

    // Center jewel
    cCtx.beginPath();
    cCtx.arc(cx, cy, 26, 0, Math.PI * 2);
    cCtx.fillStyle = '#1b1d22';
    cCtx.fill();
    cCtx.lineWidth = 4;
    cCtx.strokeStyle = '#e6bf65';
    cCtx.stroke();
  };

  drawCompassStar();

  // Compass Labels: N, NE, E, SE, S, SW, W, NW
  const labels = [
    { text: 'N', angle: -Math.PI / 2, size: 52, weight: 'bold', color: '#f3f4f6' },
    { text: 'NE', angle: -Math.PI / 4, size: 36, weight: '600', color: '#e2be6b' },
    { text: 'E', angle: 0, size: 52, weight: 'bold', color: '#f3f4f6' },
    { text: 'SE', angle: Math.PI / 4, size: 36, weight: '600', color: '#e2be6b' },
    { text: 'S', angle: Math.PI / 2, size: 58, weight: 'bold', color: '#ff6252' }, // Red accent for South
    { text: 'SW', angle: (3 * Math.PI) / 4, size: 36, weight: '600', color: '#e2be6b' },
    { text: 'W', angle: Math.PI, size: 52, weight: 'bold', color: '#f3f4f6' },
    { text: 'NW', angle: (-3 * Math.PI) / 4, size: 36, weight: '600', color: '#e2be6b' }
  ];

  labels.forEach(lb => {
    const dist = r - 58;
    const lx = cx + Math.cos(lb.angle) * dist;
    const ly = cy + Math.sin(lb.angle) * dist;

    cCtx.save();
    cCtx.translate(lx, ly);
    cCtx.font = `${lb.weight} ${lb.size}px "Segoe UI", Arial, sans-serif`;
    cCtx.textAlign = 'center';
    cCtx.textBaseline = 'middle';
    cCtx.fillStyle = lb.color;
    cCtx.shadowColor = 'rgba(0,0,0,0.85)';
    cCtx.shadowBlur = 8;
    cCtx.fillText(lb.text, 0, 0);
    cCtx.restore();
  });

  const compassTex = new THREE.CanvasTexture(compassCanvas);
  compassTex.anisotropy = 16;
  const compassGeo = new THREE.PlaneGeometry(2.3, 2.3);
  const compassMat = new THREE.MeshStandardMaterial({
    map: compassTex,
    transparent: true,
    roughness: 0.45,
    metalness: 0.35,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1
  });
  const compassMesh = new THREE.Mesh(compassGeo, compassMat);
  compassMesh.rotation.x = -Math.PI / 2;
  // Position compass rose clearly on the floor in front/to the side of the dish
  compassMesh.position.set(-1.1, 0.005, 1.2);
  compassMesh.receiveShadow = true;
  scene.add(compassMesh);

  // --- SATELLITE DISH (Realistic Offset Parabolic Antenna) ---
  // In Berlin (approx 52.5° N), geostationary orbital arc lies directly South at ~31° elevation.
  // Direction: Pointing towards South (+Z direction) with ~31° elevation angle upwards!
  const dishAssembly = new THREE.Group();
  dishAssembly.position.set(0.6, 0.0, 0.2);

  // Mounting base & pole
  const basePlate = new THREE.Mesh(
    new THREE.BoxGeometry(0.5, 0.05, 0.5),
    new THREE.MeshStandardMaterial({ color: 0x2b3036, roughness: 0.7, metalness: 0.5 })
  );
  basePlate.position.y = 0.025;
  basePlate.castShadow = true;
  basePlate.receiveShadow = true;
  dishAssembly.add(basePlate);

  // Concrete footing block
  const footing = new THREE.Mesh(
    new THREE.BoxGeometry(0.7, 0.12, 0.7),
    new THREE.MeshStandardMaterial({ color: 0x7c8188, roughness: 0.9 })
  );
  footing.position.y = 0.06;
  footing.castShadow = true;
  footing.receiveShadow = true;
  dishAssembly.add(footing);

  // Steel Mounting Mast
  const mastMat = new THREE.MeshStandardMaterial({ color: 0x474c53, metalness: 0.7, roughness: 0.35 });
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.45, 24), mastMat);
  mast.position.y = 0.8;
  mast.castShadow = true;
  dishAssembly.add(mast);

  // Mounting bracket clamp
  const bracket = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.22, 0.2),
    new THREE.MeshStandardMaterial({ color: 0x22262a, metalness: 0.6, roughness: 0.4 })
  );
  bracket.position.set(0, 1.3, 0.05);
  bracket.castShadow = true;
  dishAssembly.add(bracket);

  // Sub-assembly for aimed dish
  // Azimuth: South (+Z). Elevation: ~31° up from horizon towards South.
  const aimedHead = new THREE.Group();
  aimedHead.position.set(0, 1.35, 0.08);

  // Dish dish reflector (concave paraboloid shell)
  // Lathe geometry creates parabolic profile
  const dishPoints = [];
  const dishRadius = 0.62;
  const depth = 0.14;
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    const r = t * dishRadius;
    const z = (r * r) / (2 * 0.75); // parabola shape
    dishPoints.push(new THREE.Vector2(r, -z));
  }
  const dishGeo = new THREE.LatheGeometry(dishPoints, 48);

  // High quality dish coating (light neutral grey powder-coat)
  const dishMat = new THREE.MeshStandardMaterial({
    color: 0xebf0f5,
    roughness: 0.35,
    metalness: 0.2,
    side: THREE.DoubleSide
  });

  const dishReflector = new THREE.Mesh(dishGeo, dishMat);
  dishReflector.castShadow = true;
  dishReflector.receiveShadow = true;

  // Orient the dish:
  // In Berlin, to face geostationary orbit over equator:
  // Aiming vector points South (+Z) with elevation angle ~31° above horizon.
  // When Lathe is made, axis is along Y, opening towards -Y.
  // Rotate so face points toward +Z and tilts up 31°.
  dishReflector.rotation.x = -Math.PI / 2 + (31 * Math.PI) / 180;
  aimedHead.add(dishReflector);

  // Back support ring & collar
  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 0.08, 24),
    new THREE.MeshStandardMaterial({ color: 0x33383f, metalness: 0.6, roughness: 0.4 })
  );
  collar.rotation.x = dishReflector.rotation.x;
  collar.position.set(0, -0.02, -0.05);
  aimedHead.add(collar);

  // Feed Horn (LNB) & Support Arm
  // Arm extends out from bottom rim of dish toward focal point
  const feedGroup = new THREE.Group();
  feedGroup.rotation.x = dishReflector.rotation.x;

  // Single or dual tubular feed support arm
  const armGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.78, 12);
  const armMat = new THREE.MeshStandardMaterial({ color: 0x22262b, metalness: 0.5, roughness: 0.4 });
  const feedArm = new THREE.Mesh(armGeo, armMat);
  feedArm.position.set(0, -0.28, 0.38);
  feedArm.rotation.x = -0.52;
  feedArm.castShadow = true;
  feedGroup.add(feedArm);

  // LNB (Low Noise Block downconverter)
  const lnbBracket = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.12, 0.06),
    new THREE.MeshStandardMaterial({ color: 0x1c2024, roughness: 0.6 })
  );
  lnbBracket.position.set(0, -0.1, 0.66);
  feedGroup.add(lnbBracket);

  const lnbNeck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.03, 0.03, 0.12, 16),
    new THREE.MeshStandardMaterial({ color: 0xe2e7ed, roughness: 0.3 })
  );
  lnbNeck.rotation.x = Math.PI / 2 + 0.45;
  lnbNeck.position.set(0, -0.07, 0.62);
  feedGroup.add(lnbNeck);

  const lnbCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.042, 0.038, 0.03, 16),
    new THREE.MeshStandardMaterial({ color: 0x2a2f35, roughness: 0.4 })
  );
  lnbCap.rotation.x = Math.PI / 2 + 0.45;
  lnbCap.position.set(0, -0.03, 0.57);
  feedGroup.add(lnbCap);

  // Coaxial cable curving down from LNB
  const curvePoints = [
    new THREE.Vector3(0.03, -0.12, 0.68),
    new THREE.Vector3(0.04, -0.32, 0.38),
    new THREE.Vector3(0.02, -0.2, 0.05),
    new THREE.Vector3(0.0, -0.4, -0.05)
  ];
  const cableGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curvePoints), 20, 0.007, 8, false);
  const cableMat = new THREE.MeshStandardMaterial({ color: 0x111112, roughness: 0.8 });
  const cableMesh = new THREE.Mesh(cableGeo, cableMat);
  feedGroup.add(cableMesh);

  aimedHead.add(feedGroup);
  dishAssembly.add(aimedHead);
  scene.add(dishAssembly);

  // --- DIRECTION ARROW INDICATOR ---
  // "add a small arrow showing its aim direction so it matches the compass rose."
  // Direction: Pointing South (+Z), parallel to the South pointer on the Compass Rose.
  const arrowGroup = new THREE.Group();
  arrowGroup.position.set(0.6, 0.13, 0.82); // Positioned right in front of the dish base

  // Sleek directional chevron / arrow plaque
  const arrowLength = 0.55;
  const arrowHeadW = 0.18;
  const arrowShaftW = 0.07;

  const shape = new THREE.Shape();
  // Arrow pointing towards +Z (South)
  // In 2D plane (x, y) which we lay flat:
  shape.moveTo(0, arrowLength * 0.5); // Tip pointing South (+Z)
  shape.lineTo(arrowHeadW * 0.5, arrowLength * 0.12);
  shape.lineTo(arrowShaftW * 0.5, arrowLength * 0.12);
  shape.lineTo(arrowShaftW * 0.5, -arrowLength * 0.5);
  shape.lineTo(-arrowShaftW * 0.5, -arrowLength * 0.5);
  shape.lineTo(-arrowShaftW * 0.5, arrowLength * 0.12);
  shape.lineTo(-arrowHeadW * 0.5, arrowLength * 0.12);
  shape.closePath();

  const arrowGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.025,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.008,
    bevelThickness: 0.008
  });

  const arrowMat = new THREE.MeshStandardMaterial({
    color: 0xdf382b,
    emissive: 0x3d0b07,
    roughness: 0.3,
    metalness: 0.4
  });

  const arrowMesh = new THREE.Mesh(arrowGeo, arrowMat);
  // Lay flat on ground and point toward +Z
  arrowMesh.rotation.x = Math.PI / 2;
  arrowMesh.castShadow = true;
  arrowGroup.add(arrowMesh);

  // Subtle directional beam / guideline projecting South on the ground
  const lineGeo = new THREE.PlaneGeometry(0.04, 1.1);
  const lineMat = new THREE.MeshStandardMaterial({
    color: 0xff5a4a,
    transparent: true,
    opacity: 0.75,
    roughness: 0.4
  });
  const guideLine = new THREE.Mesh(lineGeo, lineMat);
  guideLine.rotation.x = -Math.PI / 2;
  guideLine.position.set(0, -0.005, 0.45);
  arrowGroup.add(guideLine);

  scene.add(arrowGroup);

  // Subtle rooftop details (vent pipe, gravel border)
  const ventMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09, 0.09, 0.65, 16),
    new THREE.MeshStandardMaterial({ color: 0x5a6068, roughness: 0.5 })
  );
  ventMesh.position.set(1.9, 0.32, -1.8);
  ventMesh.castShadow = true;
  scene.add(ventMesh);

  const ventCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.08, 0.08, 16),
    new THREE.MeshStandardMaterial({ color: 0x3f444a, roughness: 0.4 })
  );
  ventCap.position.set(1.9, 0.68, -1.8);
  ventCap.castShadow = true;
  scene.add(ventCap);

  // Single high-quality render frame
  renderer.render(scene, camera);
}