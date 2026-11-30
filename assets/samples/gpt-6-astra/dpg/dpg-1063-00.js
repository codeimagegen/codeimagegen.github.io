async function render(stage) {
  const THREE = await import("https://esm.sh/three@0.170.0");
  const { Reflector } = await import("https://esm.sh/three@0.170.0/examples/jsm/objects/Reflector.js");

  stage.replaceChildren();
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#eeefed;position:relative";
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setSize(512, 512);
  renderer.setPixelRatio(2);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  stage.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#f4f5f2");
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 60);
  camera.position.set(4.5, 3.35, 6.6);
  camera.lookAt(-0.32, 1.23, -0.70);

  const environment = new THREE.Scene();
  environment.background = new THREE.Color("#c7cecf");
  function envPanel(w, h, pos, color, intensity) {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })
    );
    m.material.color.multiplyScalar(intensity);
    m.position.set(...pos);
    m.lookAt(0, 0, 0);
    environment.add(m);
  }
  envPanel(6, 5, [-5, 3, 0], "#ffffff", 4);
  envPanel(4, 6, [2, 2, -6], "#f4f0e8", 1.5);
  envPanel(7, 4, [0, 6, 1], "#ffffff", 2);
  envPanel(1, 5, [4, 1, 4], "#ffffff", 2.5);
  envPanel(6, 3, [0, -3, 0], "#92958e", 0.65);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(environment, 0.12).texture;
  scene.environmentIntensity = 0.5;

  const white = new THREE.MeshStandardMaterial({ color: "#f5f5f1", roughness: 0.77 });
  const porcelain = new THREE.MeshPhysicalMaterial({
    color: "#fcfcfa", roughness: 0.19, metalness: 0,
    clearcoat: 0.35, clearcoatRoughness: 0.18
  });
  const cabinetMat = new THREE.MeshStandardMaterial({ color: "#f6f6f3", roughness: 0.36 });
  const chrome = new THREE.MeshStandardMaterial({ color: "#e3e8e9", metalness: 1, roughness: 0.12 });
  const silver = new THREE.MeshStandardMaterial({ color: "#b4b9b8", metalness: 0.88, roughness: 0.28 });
  const groutMat = new THREE.MeshStandardMaterial({ color: "#c4c6c3", roughness: 0.95 });

  function box(w, h, d, x, y, z, material = white, shadow = true) {
    const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    o.position.set(x, y, z);
    o.castShadow = shadow;
    o.receiveShadow = true;
    scene.add(o);
    return o;
  }
  function tube(points, radius, material = chrome) {
    const path = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(path, 48, radius, 16, false), material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
    return mesh;
  }
  function cylinder(r1, r2, h, x, y, z, material = chrome) {
    const o = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, 48), material);
    o.position.set(x, y, z);
    o.castShadow = true;
    o.receiveShadow = true;
    scene.add(o);
    return o;
  }
  function seeded(seed) {
    return () => {
      seed = (1664525 * seed + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  // Large, quiet porcelain floor tiles, with fine mineral variation.
  const fc = document.createElement("canvas");
  fc.width = fc.height = 1024;
  const fx = fc.getContext("2d");
  const rand = seeded(7521);
  fx.fillStyle = "#d9dbd8";
  fx.fillRect(0, 0, 1024, 1024);
  for (let ty = 0; ty < 4; ty++) {
    for (let tx = 0; tx < 4; tx++) {
      const v = 217 + Math.floor(rand() * 9);
      fx.fillStyle = `rgb(${v},${v + 1},${v - 1})`;
      fx.fillRect(tx * 256 + 1, ty * 256 + 1, 254, 254);
      fx.save();
      fx.beginPath();
      fx.rect(tx * 256 + 2, ty * 256 + 2, 252, 252);
      fx.clip();
      for (let k = 0; k < 19; k++) {
        let x = tx * 256 + rand() * 290 - 15;
        let y = ty * 256 + rand() * 280;
        fx.beginPath();
        fx.moveTo(x, y);
        for (let j = 0; j < 8; j++) {
          x += 22 + rand() * 20;
          y += rand() * 18 - 13;
          fx.lineTo(x, y);
        }
        fx.strokeStyle = `rgba(135,145,143,${0.018 + rand() * 0.036})`;
        fx.lineWidth = 0.4 + rand() * 2;
        fx.stroke();
      }
      fx.restore();
    }
  }
  const pixels = fx.getImageData(0, 0, 1024, 1024);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const n = (rand() - 0.5) * 3;
    pixels.data[i] += n;
    pixels.data[i + 1] += n;
    pixels.data[i + 2] += n;
  }
  fx.putImageData(pixels, 0, 0);
  const floorMap = new THREE.CanvasTexture(fc);
  floorMap.colorSpace = THREE.SRGBColorSpace;
  floorMap.wrapS = floorMap.wrapT = THREE.RepeatWrapping;
  floorMap.repeat.set(3.5, 3.5);
  floorMap.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const floorMaterial = new THREE.MeshStandardMaterial({
    map: floorMap, roughness: 0.64, bumpMap: floorMap, bumpScale: 0.008
  });
  box(12, 0.12, 12, 0, -0.065, 0, floorMaterial);
  box(9, 4.7, 0.16, 0.5, 2.35, -2.62);
  box(9, 0.095, 0.035, 0.5, 0.055, -2.517, cabinetMat);

  // The left wall is built around a real opening.
  const leftX = -2.85;
  const z0 = -1.65, z1 = 0.55, low = 1.10, high = 3.05;
  box(0.16, 4.7, 1.0, leftX, 2.35, -2.15);
  box(0.16, 4.7, 5.0, leftX, 2.35, 3.05);
  box(0.16, low, z1 - z0, leftX, low / 2, (z0 + z1) / 2);
  box(0.16, 4.7 - high, z1 - z0, leftX, (4.7 + high) / 2, (z0 + z1) / 2);
  box(0.035, 0.095, 8, -2.75, 0.055, 1.3, cabinetMat);

  const view = document.createElement("canvas");
  view.width = view.height = 512;
  const vx = view.getContext("2d");
  const sky = vx.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, "#e6eff0");
  sky.addColorStop(0.65, "#f5f6e9");
  sky.addColorStop(1, "#cbd3bd");
  vx.fillStyle = sky;
  vx.fillRect(0, 0, 512, 512);
  const vr = seeded(67);
  for (let i = 0; i < 90; i++) {
    const x = vr() * 600 - 40, y = 290 + vr() * 280, r = 12 + vr() * 48;
    const g = vx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(143,165,128,${0.08 + vr() * 0.13})`);
    g.addColorStop(1, "rgba(143,165,128,0)");
    vx.fillStyle = g;
    vx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  const viewTex = new THREE.CanvasTexture(view);
  viewTex.colorSpace = THREE.SRGBColorSpace;
  const outdoor = new THREE.Mesh(
    new THREE.PlaneGeometry(2.25, 2.02),
    new THREE.MeshBasicMaterial({ map: viewTex, side: THREE.DoubleSide })
  );
  outdoor.rotation.y = Math.PI / 2;
  outdoor.position.set(-3.02, 2.075, -0.55);
  scene.add(outdoor);
  for (const z of [z0, z1])
    box(0.24, 2.08, 0.075, -2.76, 2.075, z, cabinetMat);
  for (const y of [low, high])
    box(0.24, 0.075, 2.27, -2.76, y, -0.55, cabinetMat);
  box(0.12, 1.91, 0.043, -2.78, 2.075, -0.55, cabinetMat);
  box(0.36, 0.055, 2.38, -2.70, 1.065, -0.55, porcelain);

  scene.add(new THREE.HemisphereLight("#edf5ff", "#b4ada0", 1.45));
  const sun = new THREE.DirectionalLight("#fff8e9", 4.0);
  sun.position.set(-6.5, 6.5, 2.7);
  sun.target.position.set(0.5, 0.0, -1.1);
  sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096);
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 0.5, far: 22 });
  sun.shadow.bias = -0.0002;
  sun.shadow.normalBias = 0.018;
  sun.shadow.radius = 3;
  scene.add(sun, sun.target);
  const fill = new THREE.AreaLight;
  const windowLight = new THREE.PointLight("#f4f8ff", 33, 10, 2);
  windowLight.position.set(-2.45, 2.45, -0.25);
  scene.add(windowLight);

  function contactShadow(x, z, w, d, opacity) {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(64, 64, 10, 64, 64, 64);
    g.addColorStop(0, `rgba(35,39,37,${opacity})`);
    g.addColorStop(0.6, `rgba(35,39,37,${opacity * 0.6})`);
    g.addColorStop(1, "rgba(35,39,37,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, d),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, 0.006, z);
    scene.add(mesh);
  }

  function vessel(profile, sx, sz, exponent, position) {
    const curve = new THREE.CatmullRomCurve3(profile.map(p => new THREE.Vector3(p[0], p[1], 0)));
    const rings = 100, segments = 192;
    const positions = [], uv = [], indices = [];
    for (let j = 0; j <= rings; j++) {
      const p = curve.getPoint(j / rings);
      const r = Math.max(0.00005, p.x);
      for (let i = 0; i <= segments; i++) {
        const a = i / segments * Math.PI * 2;
        const c = Math.cos(a), s = Math.sin(a);
        positions.push(
          Math.sign(c) * Math.pow(Math.abs(c), 2 / exponent) * r * sx,
          p.y,
          Math.sign(s) * Math.pow(Math.abs(s), 2 / exponent) * r * sz
        );
        uv.push(i / segments, j / rings);
        if (j < rings && i < segments) {
          const a0 = j * (segments + 1) + i, b = a0 + segments + 1;
          indices.push(a0, b, b + 1, a0, b + 1, a0 + 1);
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, porcelain);
    mesh.position.set(...position);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
    return mesh;
  }

  contactShadow(-0.90, -0.43, 3.2, 1.55, 0.35);
  vessel([
    [0, 0.075], [0.58, 0.075], [0.76, 0.09], [0.84, 0.16],
    [0.92, 0.36], [0.985, 0.64], [1, 0.76], [0.99, 0.805],
    [0.957, 0.822], [0.923, 0.804], [0.912, 0.76],
    [0.87, 0.56], [0.78, 0.32], [0.65, 0.225], [0.40, 0.205], [0, 0.205]
  ], 1.43, 0.675, 2.35, [-0.90, 0, -0.43]);

  cylinder(0.045, 0.045, 0.008, -0.17, 0.217, -0.43, silver);
  cylinder(0.023, 0.023, 0.009, -0.17, 0.223, -0.43, chrome);

  // Freestanding, polished chrome bath filler.
  cylinder(0.11, 0.12, 0.025, -0.28, 0.018, -1.30);
  cylinder(0.036, 0.039, 0.98, -0.28, 0.50, -1.30);
  tube([
    [-0.28, 0.90, -1.30], [-0.28, 1.035, -1.30],
    [-0.28, 1.09, -1.23], [-0.28, 1.09, -1.07],
    [-0.28, 1.09, -0.92], [-0.28, 1.04, -0.88]
  ], 0.034);
  cylinder(0.048, 0.048, 0.09, -0.28, 0.83, -1.30);
  box(0.12, 0.018, 0.033, -0.22, 0.885, -1.30, chrome);
  tube([
    [-0.30, 0.78, -1.31], [-0.46, 0.62, -1.33],
    [-0.48, 0.24, -1.31], [-0.35, 0.16, -1.30],
    [-0.21, 0.36, -1.28], [-0.19, 0.78, -1.27]
  ], 0.009, silver);
  const handShower = cylinder(0.022, 0.018, 0.21, -0.19, 0.84, -1.27);
  handShower.rotation.z = -0.13;

  // Floating white vanity and matching sculpted basin.
  contactShadow(1.37, -1.95, 1.65, 1.02, 0.18);
  box(1.34, 0.50, 0.75, 1.40, 0.755, -2.035, cabinetMat);
  box(1.38, 0.055, 0.79, 1.40, 1.033, -2.025, porcelain);
  const seam = new THREE.MeshStandardMaterial({ color: "#c5c7c4", roughness: 0.7 });
  box(1.26, 0.009, 0.005, 1.40, 0.755, -1.656, seam, false);
  box(1.24, 0.018, 0.023, 1.40, 0.973, -1.646, white);
  vessel([
    [0, 0.005], [0.60, 0.005], [0.86, 0.025], [0.95, 0.07],
    [1, 0.177], [0.99, 0.209], [0.95, 0.224],
    [0.895, 0.207], [0.865, 0.165], [0.73, 0.07],
    [0.5, 0.045], [0, 0.045]
  ], 0.57, 0.30, 3.8, [1.40, 1.064, -1.98]);
  cylinder(0.032, 0.032, 0.006, 1.4, 1.113, -1.98, chrome);
  cylinder(0.052, 0.055, 0.015, 1.4, 1.073, -2.34);
  cylinder(0.028, 0.031, 0.35, 1.4, 1.245, -2.34);
  tube([
    [1.4, 1.365, -2.34], [1.4, 1.435, -2.33],
    [1.4, 1.457, -2.26], [1.4, 1.457, -2.12],
    [1.4, 1.43, -2.10]
  ], 0.025);
  box(0.027, 0.013, 0.11, 1.4, 1.47, -2.345, chrome);

  // Tall, slim framed mirror.
  function roundedRect(w, h, r) {
    const s = new THREE.Shape();
    const x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y);
    s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r);
    s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h);
    s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r);
    s.quadraticCurveTo(x, y, x + r, y);
    return s;
  }
  const mirrorBack = new THREE.Mesh(new THREE.ShapeGeometry(roundedRect(1.16, 1.44, 0.10)), silver);
  mirrorBack.position.set(1.4, 2.145, -2.517);
  scene.add(mirrorBack);
  const mirror = new Reflector(new THREE.ShapeGeometry(roundedRect(1.125, 1.405, 0.085)), {
    color: 0xf1f3f2, textureWidth: 1024, textureHeight: 1024, clipBias: 0.003
  });
  mirror.position.set(1.4, 2.145, -2.505);
  scene.add(mirror);

  // A restrained abstract print, behind glass in a thin pale frame.
  const art = document.createElement("canvas");
  art.width = 384; art.height = 512;
  const ax = art.getContext("2d");
  ax.fillStyle = "#f7f6ef";
  ax.fillRect(0, 0, 384, 512);
  ax.fillStyle = "#dedbd0";
  ax.beginPath();
  ax.ellipse(197, 276, 89, 125, -0.2, 0, Math.PI * 2);
  ax.fill();
  ax.fillStyle = "#eeece3";
  ax.beginPath();
  ax.ellipse(145, 230, 57, 104, 0.3, 0, Math.PI * 2);
  ax.fill();
  ax.strokeStyle = "#787e75";
  ax.lineWidth = 2;
  ax.beginPath();
  ax.moveTo(115, 375);
  ax.bezierCurveTo(255, 328, 118, 180, 240, 132);
  ax.stroke();
  ax.lineWidth = 1.3;
  ax.beginPath();
  ax.moveTo(189, 299);
  ax.bezierCurveTo(230, 278, 249, 259, 253, 227);
  ax.bezierCurveTo(217, 233, 198, 257, 189, 299);
  ax.moveTo(179, 245);
  ax.bezierCurveTo(141, 229, 130, 209, 128, 186);
  ax.bezierCurveTo(164, 191, 177, 217, 179, 245);
  ax.stroke();
  const artTex = new THREE.CanvasTexture(art);
  artTex.colorSpace = THREE.SRGBColorSpace;
  const frameMat = new THREE.MeshStandardMaterial({ color: "#d0c8b8", roughness: 0.72 });
  box(0.70, 0.91, 0.035, -0.75, 2.12, -2.505, frameMat);
  box(0.654, 0.864, 0.012, -0.75, 2.12, -2.481, cabinetMat);
  const print = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.75), new THREE.MeshStandardMaterial({ map: artTex, roughness: 0.9 }));
  print.position.set(-0.75, 2.12, -2.472);
  scene.add(print);

  // Soft cotton hand towel on the vanity's side.
  tube([[2.092, 0.88, -2.20], [2.16, 0.88, -2.20], [2.16, 0.88, -1.75], [2.092, 0.88, -1.75]], 0.012);
  const clothCanvas = document.createElement("canvas");
  clothCanvas.width = clothCanvas.height = 256;
  const cx = clothCanvas.getContext("2d");
  cx.fillStyle = "#ecebe4";
  cx.fillRect(0, 0, 256, 256);
  const cr = seeded(148);
  for (let i = 0; i < 16000; i++) {
    const value = 190 + Math.floor(cr() * 60);
    cx.fillStyle = `rgba(${value},${value},${value - 4},0.27)`;
    cx.fillRect(cr() * 256, cr() * 256, 1, 2);
  }
  const clothTex = new THREE.CanvasTexture(clothCanvas);
  clothTex.colorSpace = THREE.SRGBColorSpace;
  clothTex.wrapS = clothTex.wrapT = THREE.RepeatWrapping;
  clothTex.repeat.set(2, 3);
  const clothMat = new THREE.MeshStandardMaterial({
    map: clothTex, roughness: 1, bumpMap: clothTex, bumpScale: 0.009, side: THREE.DoubleSide
  });
  const towelGeo = new THREE.PlaneGeometry(0.32, 0.46, 32, 36);
  const ta = towelGeo.attributes.position;
  for (let i = 0; i < ta.count; i++) {
    const u = ta.getX(i), v = ta.getY(i);
    ta.setZ(i, Math.sin(u * 63) * 0.009 + Math.sin(v * 9) * 0.009);
  }
  towelGeo.computeVertexNormals();
  const towel = new THREE.Mesh(towelGeo, clothMat);
  towel.rotation.y = Math.PI / 2;
  towel.position.set(2.171, 0.65, -1.96);
  towel.castShadow = true;
  scene.add(towel);

  // A low, off-white woven mat keeps the foreground understated.
  const mat = box(1.12, 0.018, 0.71, 1.22, 0.013, -0.69, clothMat);
  mat.rotation.y = -0.035;
  for (let i = 0; i < 45; i++) {
    const z = -1.02 + i * 0.015;
    const line = box(1.08, 0.002, 0.003, 1.22, 0.023, z,
      new THREE.MeshStandardMaterial({ color: "#d7d8d1", roughness: 1 }), false);
    line.rotation.y = -0.035;
  }

  // One small frosted soap bottle.
  const soap = new THREE.MeshPhysicalMaterial({
    color: "#e2e5dc", roughness: 0.34, transmission: 0.12, thickness: 0.05
  });
  cylinder(0.045, 0.045, 0.14, 1.91, 1.135, -2.28, soap);
  cylinder(0.022, 0.025, 0.025, 1.91, 1.217, -2.28, chrome);
  tube([[1.91, 1.23, -2.28], [1.91, 1.25, -2.28], [1.91, 1.25, -2.23]], 0.009);

  renderer.render(scene, camera);
}