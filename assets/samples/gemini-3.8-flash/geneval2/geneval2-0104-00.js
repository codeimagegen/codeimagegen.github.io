async function render(stage) {
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';
  stage.style.background = '#0a0604';

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  stage.appendChild(canvas);

  const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
  if (!gl) return;

  const isWebGL2 = !!gl.texStorage2D;

  const vsSource = isWebGL2 ? `#version 300 es
    in vec2 a_pos;
    void main() {
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  ` : `
    attribute vec2 a_pos;
    void main() {
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const fsSource = (isWebGL2 ? `#version 300 es
    precision highp float;
    out vec4 fragColor;
    uniform vec2 u_res;
    uniform float u_time;
  ` : `
    precision highp float;
    uniform vec2 u_res;
    uniform float u_time;
  `) + `
    #define MAT_NONE 0.0
    #define MAT_TABLE 1.0
    #define MAT_CANDLE 2.0
    #define MAT_WICK 3.0
    #define MAT_GLASS 4.0

    mat2 rot(float a) {
      float c = cos(a), s = sin(a);
      return mat2(c, -s, s, c);
    }

    vec3 flamePos(float t) {
      float flick = sin(t * 8.0) * 0.003 + cos(t * 14.3) * 0.002;
      return vec3(-0.24 + flick * 0.5, -0.11 + flick, 0.05);
    }

    // Glass Trumpet SDF
    float sdTrumpet(vec3 p) {
      vec3 tp = p - vec3(0.06, -0.05, 0.46);
      tp.yz = rot(0.12) * tp.yz;
      tp.xz = rot(-0.48) * tp.xz;
      tp.xy = rot(0.06) * tp.xy;

      // Quick bounding volume to accelerate raymarch
      vec3 d_bb = abs(tp - vec3(-0.1, 0.08, 0.0)) - vec3(1.15, 0.32, 0.3);
      float bb = max(d_bb.x, max(d_bb.y, d_bb.z));
      if (bb > 0.08) return bb;

      float d = 1e5;

      // 1. Bell Flare
      if (tp.x > -0.05 && tp.x < 0.88) {
        float tx = clamp(tp.x / 0.82, 0.0, 1.0);
        float r = 0.032 + 0.27 * pow(tx, 3.8);
        float rad = length(tp.yz - vec2(0.13, 0.0));
        float bell_d = abs(rad - r) - 0.0055;
        bell_d = max(bell_d, tp.x - 0.82);
        bell_d = max(bell_d, -tp.x);
        d = min(d, bell_d);

        // Bell rim bead
        vec3 rimP = tp - vec3(0.82, 0.13, 0.0);
        float rim = length(vec2(length(rimP.yz) - (0.032 + 0.27), rimP.x)) - 0.008;
        d = min(d, rim);
      }

      // 2. Bell Pipe
      vec3 bp = tp - vec3(0.0, 0.13, 0.0);
      float bell_pipe = abs(length(bp.yz) - 0.032) - 0.005;
      bell_pipe = max(bell_pipe, bp.x - 0.01);
      bell_pipe = max(bell_pipe, -bp.x - 0.45);
      d = min(d, bell_pipe);

      // 3. Leadpipe
      vec3 lp = tp - vec3(0.0, 0.0, 0.0);
      float lead_pipe = abs(length(lp.yz) - 0.026) - 0.0045;
      lead_pipe = max(lead_pipe, lp.x - 0.2);
      lead_pipe = max(lead_pipe, -lp.x - 0.85);
      d = min(d, lead_pipe);

      // 4. Tuning Slide U-Turn
      vec3 sp = tp - vec3(0.2, 0.0325, 0.0);
      float bend1 = abs(length(vec2(length(sp.xy) - 0.0325, sp.z)) - 0.026) - 0.0045;
      bend1 = max(bend1, -sp.x);
      d = min(d, bend1);

      // Slide return pipe
      vec3 rp = tp - vec3(0.0, 0.065, 0.0);
      float ret_pipe = abs(length(rp.yz) - 0.026) - 0.0045;
      ret_pipe = max(ret_pipe, rp.x - 0.2);
      ret_pipe = max(ret_pipe, -rp.x - 0.45);
      d = min(d, ret_pipe);

      // Rear U-Bend
      vec3 sp2 = tp - vec3(-0.45, 0.0975, 0.0);
      float bend2 = abs(length(vec2(length(sp2.xy) - 0.0325, sp2.z)) - 0.026) - 0.0045;
      bend2 = max(bend2, sp2.x);
      d = min(d, bend2);

      // 5. Valve Casings, Pistons, Caps
      for (int i = 0; i < 3; i++) {
        float vx = -0.22 + float(i) * 0.10;
        vec3 vp = tp - vec3(vx, 0.065, 0.0);

        float v_cyl = length(vp.xz) - 0.036;
        v_cyl = max(v_cyl, abs(vp.y) - 0.125);
        v_cyl = abs(v_cyl) - 0.0045;
        d = min(d, v_cyl);

        // Finger button
        vec3 bp_btn = tp - vec3(vx, 0.225, 0.0);
        float btn = length(bp_btn.xz) - 0.030;
        btn = max(btn, abs(bp_btn.y) - 0.012);
        d = min(d, btn);

        // Valve stem
        vec3 stm = tp - vec3(vx, 0.175, 0.0);
        float stem_d = length(stm.xz) - 0.011;
        stem_d = max(stem_d, abs(stm.y) - 0.045);
        d = min(d, stem_d);

        // Valve side loop
        vec3 vlp = tp - vec3(vx, 0.065, 0.045);
        float v_loop = abs(length(vec2(length(vlp.yz) - 0.028, vlp.x)) - 0.017) - 0.004;
        v_loop = max(v_loop, -vlp.z);
        d = min(d, v_loop);
      }

      // 6. Mouthpiece
      vec3 mp = tp - vec3(-0.95, 0.0, 0.0);
      float mx = clamp((-tp.x - 0.85) / 0.14, 0.0, 1.0);
      float mr = mix(0.026, 0.052, pow(mx, 2.0));
      float mp_cup = abs(length(tp.yz) - mr) - 0.006;
      mp_cup = max(mp_cup, tp.x + 0.85);
      mp_cup = max(mp_cup, -tp.x - 0.99);
      d = min(d, mp_cup);

      vec3 mrP = tp - vec3(-0.99, 0.0, 0.0);
      float m_rim = length(vec2(length(mrP.yz) - 0.052, mrP.x)) - 0.0065;
      d = min(d, m_rim);

      // Connecting braces
      vec3 br1 = tp - vec3(-0.35, 0.065, 0.0);
      float brace1 = max(length(br1.xz) - 0.007, abs(br1.y) - 0.065);
      d = min(d, brace1);

      vec3 br2 = tp - vec3(0.12, 0.065, 0.0);
      float brace2 = max(length(br2.xz) - 0.007, abs(br2.y) - 0.065);
      d = min(d, brace2);

      return d;
    }

    // Candle Wax SDF
    float sdCandle(vec3 p) {
      vec3 cp = p - vec3(-0.24, -0.44, 0.05);
      float r = 0.125;

      float angle = atan(cp.z, cp.x);
      float drips = 0.012 * sin(angle * 5.0 + 1.2) * smoothstep(0.18, -0.15, cp.y);
      drips += 0.008 * cos(angle * 8.0) * smoothstep(0.24, 0.05, cp.y);
      drips += 0.016 * smoothstep(0.85, 1.0, sin(angle * 3.0 + 2.4)) * smoothstep(0.24, -0.25, cp.y);

      float d_cyl = length(cp.xz) - (r + drips);
      d_cyl = max(d_cyl, cp.y - 0.24);
      d_cyl = max(d_cyl, -cp.y - 0.36);

      // Melt pool top
      vec3 pool_p = cp - vec3(0.0, 0.24, 0.0);
      float pool = length(pool_p - vec3(0.0, 0.04, 0.0)) - 0.115;
      float h = clamp(0.5 - 0.5 * (d_cyl + pool) / 0.025, 0.0, 1.0);
      d_cyl = mix(d_cyl, -pool, h) + 0.025 * h * (1.0 - h);

      return d_cyl;
    }

    float sdWick(vec3 p) {
      vec3 wp = p - vec3(-0.24, -0.20, 0.05);
      wp.x -= 0.018 * smoothstep(0.0, 0.08, wp.y);
      float d = length(wp.xz) - 0.006;
      return max(d, abs(wp.y - 0.04) - 0.04);
    }

    vec2 map(vec3 p) {
      float d = p.y - (-0.8);
      float mat = MAT_TABLE;

      float d_candle = sdCandle(p);
      if (d_candle < d) {
        d = d_candle;
        mat = MAT_CANDLE;
      }

      float d_wick = sdWick(p);
      if (d_wick < d) {
        d = d_wick;
        mat = MAT_WICK;
      }

      float d_glass = sdTrumpet(p);
      if (d_glass < d) {
        d = d_glass;
        mat = MAT_GLASS;
      }

      return vec2(d, mat);
    }

    vec3 calcNormal(vec3 p) {
      vec2 e = vec2(0.002, -0.002);
      return normalize(
        e.xyy * map(p + e.xyy).x +
        e.yyx * map(p + e.yyx).x +
        e.yxy * map(p + e.yxy).x +
        e.xxx * map(p + e.xxx).x
      );
    }

    // Analytic Candle Flame Ray Glow
    vec3 getFlameGlow(vec3 ro, vec3 rd, float maxDist, float t) {
      vec3 flPos = flamePos(t);
      vec3 p0 = flPos + vec3(0.0, -0.04, 0.0);
      vec3 p1 = flPos + vec3(0.0, 0.13, 0.0);

      vec3 ba = p1 - p0;
      vec3 oa = ro - p0;
      float h = clamp(dot(oa - rd * dot(oa, rd), ba) / dot(ba, ba), 0.0, 1.0);
      vec3 pt = p0 + ba * h;

      float t_fl = dot(pt - ro, rd);
      if (t_fl < 0.0 || t_fl > maxDist) return vec3(0.0);

      vec3 closest = ro + rd * t_fl;
      float dist = length(closest - pt);

      float radius = 0.038 * (1.0 - h * 0.85) * sin(h * 3.14159);
      float inner = smoothstep(radius + 0.012, radius * 0.25, dist);
      float mid   = smoothstep(radius * 2.2 + 0.025, radius * 0.5, dist);
      float outer = exp(-dist * 18.0) * smoothstep(-0.1, 0.2, h);

      vec3 blueBase   = vec3(0.12, 0.38, 1.2) * smoothstep(0.26, 0.02, h) * smoothstep(0.045, 0.0, dist) * 2.5;
      vec3 yellowCore = vec3(1.1, 0.98, 0.85) * 8.5 * inner;
      vec3 orangeMid  = vec3(1.0, 0.52, 0.08) * 4.2 * mid;
      vec3 warmHalo   = vec3(1.0, 0.32, 0.02) * 1.8 * outer;

      return blueBase + yellowCore + orangeMid + warmHalo;
    }

    // Background room radiance
    vec3 getBackground(vec3 ro, vec3 rd, float t) {
      vec3 flPos = flamePos(t);
      float flGlow = max(0.0, dot(rd, normalize(flPos - ro)));
      vec3 col = vec3(0.015, 0.008, 0.005) + vec3(0.12, 0.05, 0.01) * pow(flGlow, 5.0);

      // Subtle warm vignette & Dutch still-life drapery wall hint
      float wall = rd.y * 0.5 + 0.5;
      col += vec3(0.02, 0.015, 0.01) * (1.0 - wall);
      return col;
    }

    vec3 shadeSurface(vec3 p, vec3 n, vec3 rd, float mat, float t) {
      vec3 flPos = flamePos(t);
      vec3 lDir = flPos - p;
      float lDist = length(lDir);
      lDir /= lDist;

      float atten = 1.0 / (1.0 + lDist * lDist * 7.5);
      vec3 flameLight = vec3(1.0, 0.62, 0.20) * 4.8 * atten;

      // Secondary cool dim back-rim light
      vec3 backDir = normalize(vec3(0.6, 0.8, -0.6));
      vec3 backLight = vec3(0.15, 0.22, 0.32) * 0.35;

      if (mat == MAT_TABLE) {
        // Dark polished mahogany/walnut wood
        float grain = sin(p.x * 55.0 + sin(p.z * 18.0) * 2.5) * 0.5 + 0.5;
        vec3 woodCol = mix(vec3(0.08, 0.035, 0.015), vec3(0.045, 0.02, 0.008), grain);

        float diff = max(0.0, dot(n, lDir));
        vec3 h = normalize(lDir - rd);
        float spec = pow(max(0.0, dot(n, h)), 28.0) * 0.65;

        // Subtle caustics from the glass trumpet
        float caust = pow(abs(sin(p.x * 24.0 + p.z * 16.0) * cos(p.x * 14.0 - p.z * 26.0)), 3.0);
        caust *= smoothstep(0.7, 0.2, length(p.xz - vec2(0.15, 0.4)));

        vec3 col = woodCol * (vec3(0.02) + diff * flameLight * (1.0 + caust * 1.8));
        col += vec3(1.0, 0.7, 0.3) * spec * atten * 1.5;
        return col;
      }

      if (mat == MAT_CANDLE) {
        // Ivory wax with SSS and translucent melt
        vec3 waxCol = vec3(0.92, 0.88, 0.80);
        float diff = max(0.0, dot(n, lDir));

        // Subsurface scattering: light penetrating through top rim
        float sss = smoothstep(0.18, -0.05, p.y - flPos.y) * exp(-length(p.xz - flPos.xz) * 12.0);
        vec3 sssCol = vec3(1.0, 0.35, 0.06) * sss * 4.5;

        vec3 h = normalize(lDir - rd);
        float spec = pow(max(0.0, dot(n, h)), 45.0) * 0.45;
        float rim = pow(1.0 - max(0.0, dot(n, -rd)), 4.0) * 0.2;

        return (waxCol * (diff * flameLight + backLight) + sssCol) + spec * vec3(1.0, 0.8, 0.5) + rim * vec3(0.4, 0.2, 0.1);
      }

      if (mat == MAT_WICK) {
        // Charred wick tip with warm glowing base
        float glowTip = smoothstep(-0.16, -0.12, p.y);
        vec3 wickCol = mix(vec3(0.02), vec3(1.2, 0.35, 0.05), glowTip);
        return wickCol;
      }

      return vec3(0.0);
    }

    void main() {
      vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;
      float t = u_time;

      // Camera
      vec3 ro = vec3(0.05, -0.02, -1.35);
      vec3 ta = vec3(0.02, -0.16, 0.25);
      vec3 ww = normalize(ta - ro);
      vec3 uu = normalize(cross(ww, vec3(0.0, 1.0, 0.0)));
      vec3 vv = cross(uu, ww);
      vec3 rd = normalize(uv.x * uu + uv.y * vv + 1.65 * ww);

      vec3 color = vec3(0.0);

      // Primary Raymarch
      float dist = 0.0;
      float mat = MAT_NONE;
      vec3 p = ro;
      bool hit = false;

      for (int i = 0; i < 90; i++) {
        p = ro + rd * dist;
        vec2 res = map(p);
        if (res.x < 0.001) {
          hit = true;
          mat = res.y;
          break;
        }
        dist += res.x;
        if (dist > 4.5) break;
      }

      float flameDepth = hit ? dist : 4.5;
      vec3 flameVol = getFlameGlow(ro, rd, flameDepth, t);

      if (!hit) {
        color = getBackground(ro, rd, t) + flameVol;
      } else {
        vec3 n = calcNormal(p);

        if (mat == MAT_GLASS) {
          // Refraction + Internal Reflection + Fresnel + Specular
          vec3 V = -rd;
          float fresnel = 0.04 + 0.96 * pow(1.0 - max(0.0, dot(n, V)), 5.0);

          // Specular highlights from candle flame and back rim
          vec3 flPos = flamePos(t);
          vec3 lDir = normalize(flPos - p);
          vec3 h = normalize(lDir + V);
          float specSharp = pow(max(0.0, dot(n, h)), 140.0) * 12.0;
          float specSoft  = pow(max(0.0, dot(n, h)), 24.0) * 1.2;
          vec3 specFlame  = vec3(1.0, 0.75, 0.35) * (specSharp + specSoft) / (1.0 + length(flPos - p) * 4.0);

          vec3 backH = normalize(normalize(vec3(0.6, 0.8, -0.6)) + V);
          float backSpec = pow(max(0.0, dot(n, backH)), 60.0) * 0.9;

          // Trace refracted ray through the thin glass
          vec3 refrR = refract(rd, n, 1.0 / 1.48);
          vec3 refrG = refract(rd, n, 1.0 / 1.51);
          vec3 refrB = refract(rd, n, 1.0 / 1.54);

          // Refraction step through the trumpet wall into background/candle behind
          vec3 refrCol = vec3(0.0);
          vec3 rDirs[3];
          rDirs[0] = refrR;
          rDirs[1] = refrG;
          rDirs[2] = refrB;

          for (int c = 0; c < 3; c++) {
            vec3 curRd = rDirs[c];
            if (length(curRd) < 0.1) curRd = reflect(rd, n);

            vec3 rRo = p + curRd * 0.015;
            float rDist = 0.0;
            float rMat = MAT_NONE;
            vec3 rP = rRo;
            bool rHit = false;

            for (int j = 0; j < 48; j++) {
              rP = rRo + curRd * rDist;
              vec2 rRes = map(rP);
              // Avoid self-hitting same glass surface
              if (rRes.y != MAT_GLASS && rRes.x < 0.0015) {
                rHit = true;
                rMat = rRes.y;
                break;
              }
              rDist += max(rRes.x, 0.004);
              if (rDist > 3.0) break;
            }

            vec3 subCol = vec3(0.0);
            if (rHit) {
              vec3 rn = calcNormal(rP);
              subCol = shadeSurface(rP, rn, curRd, rMat, t);
            } else {
              subCol = getBackground(rRo, curRd, t);
            }

            subCol += getFlameGlow(rRo, curRd, rDist, t);

            if (c == 0) refrCol.r = subCol.r;
            if (c == 1) refrCol.g = subCol.g;
            if (c == 2) refrCol.b = subCol.b;
          }

          // Subtle crystal glass transmission tint
          refrCol *= vec3(0.96, 0.98, 1.0);

          // Reflected environment & highlights
          vec3 reflRd = reflect(rd, n);
          vec3 reflCol = getBackground(p, reflRd, t) + getFlameGlow(p, reflRd, 2.0, t) * 0.5;

          color = mix(refrCol, reflCol, fresnel) + specFlame + backSpec * vec3(0.7, 0.85, 1.0);
          color += flameVol;
        } else {
          color = shadeSurface(p, n, rd, mat, t) + flameVol;
        }
      }

      // Photographic tone curve, warm bloom & Dutch still-life contrast
      color = max(vec3(0.0), color);
      color = color / (1.0 + color * 0.65);
      color = pow(color, vec3(0.88, 0.92, 0.98));

      // Gentle warm filmic grain and subtle vignette
      float vig = 1.0 - 0.35 * length(uv);
      color *= vig;

      #if __VERSION__ >= 300
        fragColor = vec4(color, 1.0);
      #else
        gl_FragColor = vec4(color, 1.0);
      #endif
    }
  `;

  function createShader(gl, type, source) {
    const s = gl.createShader(type);
    gl.shaderSource(s, source);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      gl.deleteShader(s);
      return null;
    }
    return s;
  }

  const vs = createShader(gl, gl.VERTEX_SHADER, vsSource);
  const fs = createShader(gl, gl.FRAGMENT_SHADER, fsSource);
  if (!vs || !fs) return;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

  gl.useProgram(prog);

  const quadBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
    -1, -1,
     1, -1,
    -1,  1,
    -1,  1,
     1, -1,
     1,  1
  ]), gl.STATIC_DRAW);

  const posLoc = gl.getAttribLocation(prog, 'a_pos');
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const resLoc = gl.getUniformLocation(prog, 'u_res');
  const timeLoc = gl.getUniformLocation(prog, 'u_time');

  gl.uniform2f(resLoc, 512, 512);

  let startTime = performance.now();

  function frame() {
    const elapsed = (performance.now() - startTime) * 0.001;
    gl.uniform1f(timeLoc, elapsed);
    gl.viewport(0, 0, 512, 512);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}