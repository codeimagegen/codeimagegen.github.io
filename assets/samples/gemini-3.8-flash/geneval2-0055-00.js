async function render(stage) {
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.backgroundColor = '#000';

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  stage.appendChild(canvas);

  const gl = canvas.getContext('webgl', { antialias: true, powerPreference: 'high-performance' });
  if (!gl) return;

  const vsSource = `
    attribute vec2 a_pos;
    void main() {
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const fsSource = `
    precision highp float;
    uniform vec2 u_resolution;
    uniform float u_time;
    uniform vec2 u_mouse;

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    vec3 hash33(vec3 p) {
      p = fract(p * vec3(443.897, 441.423, 437.195));
      p += dot(p, p.yxz + 19.19);
      return fract((p.xxy + p.yxx) * p.zyx);
    }

    float smin(float a, float b, float k) {
      float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
      return mix(b, a, h) - k * h * (1.0 - h);
    }

    float sdCapsule(vec3 p, vec3 a, vec3 b, float r) {
      vec3 pa = p - a, ba = b - a;
      float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
      return length(pa - ba * h) - r;
    }

    float sdConeSeg(vec3 p, vec3 a, vec3 b, float r1, float r2) {
      vec3 ba = b - a;
      float l2 = dot(ba, ba);
      vec3 pa = p - a;
      float t = clamp(dot(pa, ba) / l2, 0.0, 1.0);
      return length(pa - ba * t) - mix(r1, r2, t);
    }

    float sdEllipsoid(vec3 p, vec3 r) {
      float k0 = length(p / r);
      float k1 = length(p / (r * r));
      return k0 * (k0 - 1.0) / k1;
    }

    vec2 voronoi(vec3 p) {
      vec3 i = floor(p);
      vec3 f = fract(p);
      float d1 = 8.0;
      float d2 = 8.0;
      for(int z = -1; z <= 1; z++) {
        for(int y = -1; y <= 1; y++) {
          for(int x = -1; x <= 1; x++) {
            vec3 g = vec3(float(x), float(y), float(z));
            vec3 o = hash33(i + g);
            vec3 delta = g + o - f;
            float d = length(delta);
            if (d < d1) {
              d2 = d1;
              d1 = d;
            } else if (d < d2) {
              d2 = d;
            }
          }
        }
      }
      return vec2(d1, d2);
    }

    vec2 mapMushroom(vec3 p) {
      vec3 mp = p - vec3(-1.15, 0.0, 0.1);
      float py = mp.y;
      float sy = clamp((py + 1.1) / 2.0, 0.0, 1.0);
      float rStalk = 0.44 + 0.32 * pow(1.0 - sy, 2.5) + 0.28 * pow(sy, 3.2);

      float angle = atan(mp.z, mp.x);
      float erosion = 0.035 * sin(angle * 6.0 + mp.y * 3.5) + 0.015 * sin(mp.y * 20.0);
      float dStalk = length(mp.xz) - (rStalk + erosion);
      dStalk = max(dStalk, mp.y - 0.95);
      dStalk = max(dStalk, -1.15 - mp.y);

      vec3 cp = mp - vec3(0.0, 0.92, 0.0);
      float dCapOuter = sdEllipsoid(cp, vec3(1.42, 0.62, 1.42));
      float dCapInner = sdEllipsoid(cp + vec3(0.0, 0.25, 0.0), vec3(1.28, 0.48, 1.28));
      float dCap = max(dCapOuter, -dCapInner);

      float dM = smin(dStalk, dCap, 0.09);
      float rockNoise = 0.025 * sin(p.y * 16.0 + p.x * 2.0) + 0.015 * sin(p.x * 12.0 + p.z * 12.0);
      dM += rockNoise;

      float pebble1 = length(p - vec3(-0.35, -1.06, 0.6)) - 0.12;
      float pebble2 = length(p - vec3(-1.85, -1.07, 0.8)) - 0.14;
      float pebble3 = length(p - vec3(-0.85, -1.08, -0.6)) - 0.10;
      dM = min(dM, min(pebble1, min(pebble2, pebble3)));

      return vec2(dM, 2.0);
    }

    vec2 mapGiraffe(vec3 p) {
      vec3 shoulder = vec3(0.38, 0.82, -0.05);
      vec3 rump = vec3(1.38, 0.56, 0.02);
      float body = sdConeSeg(p, shoulder, rump, 0.40, 0.32);
      float chest = length(p - vec3(0.34, 0.76, -0.05)) - 0.43;
      body = smin(body, chest, 0.12);

      vec3 neckBase = vec3(0.34, 0.92, -0.05);
      vec3 neckTop = vec3(0.04, 2.38, -0.08);
      float neck = sdConeSeg(p, neckBase, neckTop, 0.23, 0.115);

      vec3 maneA = neckBase + vec3(0.08, 0.04, 0.0);
      vec3 maneB = neckTop + vec3(0.06, 0.02, 0.0);
      float mane = sdConeSeg(p, maneA, maneB, 0.05, 0.03);
      neck = min(neck, mane);

      vec3 jaw = vec3(0.01, 2.35, -0.08);
      vec3 muzzle = vec3(-0.29, 2.22, -0.08);
      float head = sdConeSeg(p, jaw, muzzle, 0.13, 0.075);
      float brow = length(p - vec3(-0.03, 2.42, -0.08)) - 0.11;
      head = smin(head, brow, 0.06);
      float muzzleTip = length(p - vec3(-0.31, 2.20, -0.08)) - 0.07;
      head = smin(head, muzzleTip, 0.05);

      float gir = smin(body, neck, 0.18);
      gir = smin(gir, head, 0.09);

      vec3 h1a = vec3(-0.02, 2.48, -0.02);
      vec3 h1b = vec3(-0.03, 2.66, 0.01);
      float horn1 = sdCapsule(p, h1a, h1b, 0.028);
      float tuft1 = length(p - h1b) - 0.042;
      horn1 = min(horn1, tuft1);

      vec3 h2a = vec3(-0.02, 2.48, -0.14);
      vec3 h2b = vec3(-0.03, 2.66, -0.17);
      float horn2 = sdCapsule(p, h2a, h2b, 0.028);
      float tuft2 = length(p - h2b) - 0.042;
      horn2 = min(horn2, tuft2);
      gir = min(gir, min(horn1, horn2));

      vec3 ear1 = p - vec3(0.08, 2.43, 0.07);
      float dEar1 = sdEllipsoid(ear1, vec3(0.04, 0.09, 0.03));
      vec3 ear2 = p - vec3(0.08, 2.43, -0.23);
      float dEar2 = sdEllipsoid(ear2, vec3(0.04, 0.09, 0.03));
      gir = min(gir, min(dEar1, dEar2));

      float fl1 = sdConeSeg(p, vec3(0.38, 0.65, 0.14), vec3(0.38, -0.15, 0.14), 0.11, 0.075);
      float flK = length(p - vec3(0.38, -0.15, 0.14)) - 0.085;
      float fl2 = sdConeSeg(p, vec3(0.38, -0.15, 0.14), vec3(0.38, -1.08, 0.14), 0.075, 0.065);
      float fLegL = min(min(fl1, flK), fl2);

      float fr1 = sdConeSeg(p, vec3(0.38, 0.65, -0.22), vec3(0.34, -0.15, -0.22), 0.11, 0.075);
      float frK = length(p - vec3(0.34, -0.15, -0.22)) - 0.085;
      float fr2 = sdConeSeg(p, vec3(0.34, -0.15, -0.22), vec3(0.32, -1.08, -0.22), 0.075, 0.065);
      float fLegR = min(min(fr1, frK), fr2);

      float bl1 = sdConeSeg(p, vec3(1.36, 0.50, 0.16), vec3(1.46, -0.05, 0.16), 0.13, 0.08);
      float blH = length(p - vec3(1.46, -0.05, 0.16)) - 0.085;
      float bl2 = sdConeSeg(p, vec3(1.46, -0.05, 0.16), vec3(1.38, -1.08, 0.16), 0.075, 0.065);
      float bLegL = min(min(bl1, blH), bl2);

      float br1 = sdConeSeg(p, vec3(1.36, 0.50, -0.16), vec3(1.48, -0.05, -0.18), 0.13, 0.08);
      float brH = length(p - vec3(1.48, -0.05, -0.18)) - 0.085;
      float br2 = sdConeSeg(p, vec3(1.48, -0.05, -0.18), vec3(1.44, -1.08, -0.18), 0.075, 0.065);
      float bLegR = min(min(br1, brH), br2);

      float legs = min(min(fLegL, fLegR), min(bLegL, bLegR));
      gir = smin(gir, legs, 0.07);

      float tail = sdConeSeg(p, vec3(1.42, 0.48, 0.0), vec3(1.54, -0.25, 0.0), 0.032, 0.018);
      float tuftTail = length(p - vec3(1.55, -0.32, 0.0)) - 0.055;
      tail = min(tail, tuftTail);
      gir = min(gir, tail);

      float mat = 3.0;
      float isMuzzle = length(p - vec3(-0.29, 2.22, -0.08));
      float isHoof = max(0.0, -1.0 - p.y);
      if (isMuzzle < 0.13 || isHoof > 0.0 || length(p - h1b) < 0.05 || length(p - h2b) < 0.05) {
        mat = 3.5;
      }

      return vec2(gir, mat);
    }

    vec2 map(vec3 p) {
      float groundH = -1.12 + 0.03 * sin(p.x * 0.8 + p.z * 0.5);
      float mound = 0.15 * exp(-1.2 * length(p.xz - vec2(-1.15, 0.1)));
      groundH += mound;
      vec2 res = vec2(p.y - groundH, 1.0);

      vec2 m = mapMushroom(p);
      if (m.x < res.x) res = m;

      vec2 gir = mapGiraffe(p);
      if (gir.x < res.x) res = gir;

      return res;
    }

    vec3 calcNormal(vec3 p) {
      const vec2 e = vec2(0.002, -0.002);
      return normalize(
        e.xyy * map(p + e.xyy).x +
        e.yyx * map(p + e.yyx).x +
        e.yxy * map(p + e.yxy).x +
        e.xxx * map(p + e.xxx).x
      );
    }

    float calcAO(vec3 p, vec3 n) {
      float occ = 0.0;
      float sca = 1.0;
      for (int i = 0; i < 4; i++) {
        float h = 0.04 + 0.11 * float(i);
        float d = map(p + h * n).x;
        occ += (h - d) * sca;
        sca *= 0.75;
      }
      return clamp(1.0 - 1.6 * occ, 0.0, 1.0);
    }

    float calcShadow(vec3 ro, vec3 rd, float mint, float maxt) {
      float res = 1.0;
      float t = mint;
      for (int i = 0; i < 28; i++) {
        float h = map(ro + rd * t).x;
        res = min(res, 14.0 * h / t);
        t += clamp(h, 0.035, 0.22);
        if (res < 0.02 || t > maxt) break;
      }
      return clamp(res, 0.0, 1.0);
    }

    vec3 getSky(vec3 rd) {
      vec3 sunPos = normalize(vec3(-0.95, 0.52, -2.2));
      float sunDot = max(dot(rd, sunPos), 0.0);
      float y = rd.y;

      vec3 skyZenith = vec3(0.24, 0.38, 0.62);
      vec3 skyMid = vec3(0.86, 0.52, 0.28);
      vec3 skyHorizon = vec3(0.98, 0.74, 0.44);

      vec3 sky = mix(skyHorizon, skyMid, clamp(y * 3.5, 0.0, 1.0));
      sky = mix(sky, skyZenith, clamp((y - 0.18) * 1.6, 0.0, 1.0));

      float sunGlow = pow(sunDot, 5.0) * 0.7 + pow(sunDot, 64.0) * 1.8;
      sky += vec3(1.0, 0.88, 0.65) * sunGlow;

      if (rd.y > -0.02 && rd.y < 0.07) {
        float treeNoise = sin(rd.x * 40.0) * cos(rd.x * 85.0);
        float ridge = 0.018 + 0.012 * smoothstep(0.3, 0.85, treeNoise);
        if (rd.y < ridge) {
          vec3 mountainCol = vec3(0.46, 0.30, 0.35);
          sky = mix(mountainCol, sky, smoothstep(ridge - 0.007, ridge + 0.007, rd.y));
        }
      }

      vec2 treeUV = vec2((rd.x - 0.44) * 12.0, (rd.y - 0.012) * 16.0);
      if (treeUV.y > 0.0 && treeUV.y < 1.0 && abs(treeUV.x) < 1.2) {
        float canopy1 = length((treeUV - vec2(0.0, 0.75)) / vec2(0.85, 0.18));
        float canopy2 = length((treeUV - vec2(-0.4, 0.65)) / vec2(0.45, 0.14));
        float canopy3 = length((treeUV - vec2(0.45, 0.68)) / vec2(0.4, 0.14));
        float trunk = abs(treeUV.x + sin(treeUV.y * 3.0) * 0.1) - mix(0.06, 0.02, treeUV.y / 0.7);
        if (canopy1 < 1.0 || canopy2 < 1.0 || canopy3 < 1.0 || (trunk < 0.0 && treeUV.y < 0.75)) {
          sky = mix(sky, vec3(0.28, 0.16, 0.20), 0.88);
        }
      }

      vec2 b1 = vec2(rd.x + 0.12, rd.y - 0.24) * 45.0;
      vec2 b2 = vec2(rd.x + 0.18, rd.y - 0.27) * 55.0;
      vec2 b3 = vec2(rd.x + 0.08, rd.y - 0.29) * 40.0;
      bool isBird = (abs(b1.y - abs(b1.x) * 0.45) < 0.16 && abs(b1.x) < 0.75) ||
                    (abs(b2.y - abs(b2.x) * 0.45) < 0.16 && abs(b2.x) < 0.75) ||
                    (abs(b3.y - abs(b3.x) * 0.45) < 0.16 && abs(b3.x) < 0.75);
      if (isBird) {
        sky = mix(sky, vec3(0.22, 0.14, 0.16), 0.82);
      }

      return sky;
    }

    vec3 aces(vec3 x) {
      const float a = 2.51;
      const float b = 0.03;
      const float c = 2.43;
      const float d = 0.59;
      const float e = 0.14;
      return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
    }

    void main() {
      vec2 uv = gl_FragCoord.xy / u_resolution.xy;
      vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / u_resolution.y;

      vec2 m = u_mouse;
      float yaw = (m.x - 0.5) * 0.4;
      float pitch = -(m.y - 0.5) * 0.25;

      vec3 camPos = vec3(0.1 + sin(yaw) * 4.3, 0.75 + pitch, cos(yaw) * 4.3);
      vec3 camTarget = vec3(-0.15, 0.65, 0.0);

      vec3 ww = normalize(camTarget - camPos);
      vec3 uu = normalize(cross(ww, vec3(0.0, 1.0, 0.0)));
      vec3 vv = cross(uu, ww);
      vec3 rd = normalize(p.x * uu + p.y * vv + 1.85 * ww);

      float t = 0.5;
      float d = 0.0;
      float mat = 0.0;
      bool hit = false;

      for (int i = 0; i < 95; i++) {
        vec3 pos = camPos + rd * t;
        vec2 res = map(pos);
        d = res.x;
        mat = res.y;
        if (abs(d) < 0.002) {
          hit = true;
          break;
        }
        t += d * 0.76;
        if (t > 11.0) break;
      }

      vec3 col = getSky(rd);

      if (hit) {
        vec3 pos = camPos + rd * t;
        vec3 nor = calcNormal(pos);

        vec3 sunDir = normalize(vec3(-0.95, 0.52, -2.2));
        vec3 sunCol = vec3(1.0, 0.88, 0.68) * 1.6;
        vec3 skyCol = vec3(0.42, 0.52, 0.75) * 0.45;
        vec3 groundCol = vec3(0.58, 0.40, 0.22) * 0.35;

        float occ = calcAO(pos, nor);
        float sha = calcShadow(pos + nor * 0.015, sunDir, 0.02, 5.0);
        float diff = max(dot(nor, sunDir), 0.0);

        vec3 alb = vec3(1.0);

        if (mat < 1.5) {
          float grassNoise = sin(pos.x * 12.0) * cos(pos.z * 12.0);
          alb = mix(vec3(0.72, 0.52, 0.30), vec3(0.85, 0.68, 0.38), smoothstep(-0.5, 0.5, grassNoise));
          alb *= 0.8 + 0.4 * hash12(floor(pos.xz * 18.0));
        } else if (mat < 2.5) {
          float strata = sin(pos.y * 14.0 + sin(pos.x * 4.0 + pos.z * 4.0) * 0.9);
          vec3 r1 = vec3(0.72, 0.54, 0.40);
          vec3 r2 = vec3(0.52, 0.45, 0.42);
          vec3 r3 = vec3(0.84, 0.66, 0.50);
          alb = mix(r1, r2, smoothstep(-0.4, 0.4, strata));
          alb = mix(alb, r3, 0.5 + 0.5 * sin(pos.y * 4.5));
          if (pos.y > 0.82 && nor.y > 0.3) {
            float moss = sin(pos.x * 14.0) * cos(pos.z * 14.0);
            if (moss > 0.05) alb = mix(alb, vec3(0.44, 0.48, 0.24), 0.7);
          }
        } else {
          vec2 v = voronoi(pos * 5.8);
          float border = v.y - v.x;
          vec3 cream = vec3(0.92, 0.86, 0.72);
          vec3 patch = mix(vec3(0.38, 0.16, 0.04), vec3(0.62, 0.32, 0.09), smoothstep(0.12, 0.38, border));

          float hair = sin(pos.y * 110.0 + pos.x * 55.0) * 0.035;
          patch += hair;
          cream += hair * 0.5;

          float patchMask = smoothstep(0.09, 0.15, border);
          alb = mix(cream, patch, patchMask);

          if (pos.y < 0.55 && abs(pos.z) < 0.14) {
            alb = mix(alb, cream * 0.95, 0.45);
          }

          if (mat > 3.2) {
            if (pos.y < -0.96) alb = vec3(0.14, 0.11, 0.09);
            else if (pos.y > 2.5) alb = vec3(0.12, 0.08, 0.06);
            else alb = vec3(0.26, 0.20, 0.18);
          }

          float eyeDist = min(length(pos - vec3(-0.08, 2.38, 0.03)), length(pos - vec3(-0.08, 2.38, -0.19)));
          if (eyeDist < 0.032) {
            alb = vec3(0.03, 0.02, 0.02);
          }
        }

        vec3 lin = vec3(0.0);
        lin += diff * sunCol * sha;
        lin += skyCol * max(nor.y * 0.5 + 0.5, 0.0) * occ;
        lin += groundCol * max(-nor.y * 0.5 + 0.5, 0.0) * occ;

        float rim = pow(1.0 - max(dot(-rd, nor), 0.0), 3.5);
        float rimSun = max(dot(rd, -sunDir), 0.0);
        vec3 rimCol = vec3(1.0, 0.85, 0.55) * rim * (diff * 0.4 + pow(rimSun, 2.2) * 1.6);
        lin += rimCol;

        vec3 halfVec = normalize(sunDir - rd);
        float spec = pow(max(dot(nor, halfVec), 0.0), 22.0) * sha;
        float specIntensity = (mat > 2.8) ? 0.22 : 0.08;

        col = alb * lin + spec * sunCol * specIntensity;

        float fog = 1.0 - exp(-0.06 * t);
        col = mix(col, getSky(rd), fog);
      }

      col = aces(col * 1.15);
      col = pow(col, vec3(1.0 / 2.2));

      col *= 0.65 + 0.35 * pow(16.0 * uv.x * uv.y * (1.0 - uv.x) * (1.0 - uv.y), 0.25);

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  function createShader(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  }

  const prog = gl.createProgram();
  gl.attachShader(prog, createShader(gl.VERTEX_SHADER, vsSource));
  gl.attachShader(prog, createShader(gl.FRAGMENT_SHADER, fsSource));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const quad = new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW);

  const aPos = gl.getAttribLocation(prog, 'a_pos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, 'u_resolution');
  const uTime = gl.getUniformLocation(prog, 'u_time');
  const uMouse = gl.getUniformLocation(prog, 'u_mouse');

  gl.uniform2f(uRes, 512.0, 512.0);

  let mouseX = 0.5, mouseY = 0.45;
  let targetMX = 0.5, targetMY = 0.45;

  stage.addEventListener('mousemove', (e) => {
    const rect = stage.getBoundingClientRect();
    targetMX = (e.clientX - rect.left) / rect.width;
    targetMY = (e.clientY - rect.top) / rect.height;
  });

  stage.addEventListener('mouseleave', () => {
    targetMX = 0.5;
    targetMY = 0.45;
  });

  let startTime = performance.now();

  function loop() {
    let now = (performance.now() - startTime) * 0.001;
    mouseX += (targetMX - mouseX) * 0.05;
    mouseY += (targetMY - mouseY) * 0.05;

    gl.uniform1f(uTime, now);
    gl.uniform2f(uMouse, mouseX, mouseY);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    requestAnimationFrame(loop);
  }

  loop();
}