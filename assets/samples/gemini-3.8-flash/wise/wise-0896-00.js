async function render(stage) {
  const width = 512;
  const height = 512;

  stage.style.width = `${width}px`;
  stage.style.height = `${height}px`;
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';
  stage.style.background = '#1a1c23';

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  stage.appendChild(canvas);

  const gl = canvas.getContext('webgl2', { antialias: false, powerPreference: 'high-performance' });
  if (!gl) return;

  const ext = gl.getExtension('EXT_color_buffer_float');

  // Vertex shader
  const vsSource = `#version 300 es
    in vec2 position;
    out vec2 vUv;
    void main() {
      vUv = position * 0.5 + 0.5;
      gl_Position = vec4(position, 0.0, 1.0);
    }
  `;

  // Fragment shader for path/ray tracing the beaker & crystals
  const fsSource = `#version 300 es
    precision highp float;
    out vec4 fragColor;
    in vec2 vUv;

    uniform vec2 uResolution;
    uniform int uSampleCount;
    uniform sampler2D uAccumTex;
    uniform float uSeed;

    #define PI 3.14159265359

    // Random noise generator
    float hash13(vec3 p3) {
      p3 = fract(p3 * 0.1031);
      p3 += dot(p3, p3.zyx + 31.32);
      return fract((p3.x + p3.y) * p3.z);
    }

    vec3 hash33(vec3 p3) {
      p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973));
      p3 += dot(p3, p3.yxz + 33.33);
      return fract((p3.xxy + p3.yxx) * p3.zyx);
    }

    vec2 hash22(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.xx + p3.yz) * p3.zy);
    }

    // Rotations
    mat3 rotY(float a) {
      float c = cos(a), s = sin(a);
      return mat3(c, 0, s, 0, 1, 0, -s, 0, c);
    }
    mat3 rotX(float a) {
      float c = cos(a), s = sin(a);
      return mat3(1, 0, 0, 0, c, -s, 0, s, c);
    }
    mat3 rotZ(float a) {
      float c = cos(a), s = sin(a);
      return mat3(c, -s, 0, s, c, 0, 0, 0, 1);
    }

    // Ray-Cylinder Intersection
    // Cylinder along Y axis between yMin and yMax, radius R
    vec2 rayCylinder(vec3 ro, vec3 rd, float r, float yMin, float yMax, out vec3 n1, out vec3 n2) {
      float a = rd.x * rd.x + rd.z * rd.z;
      float b = 2.0 * (ro.x * rd.x + ro.z * rd.z);
      float c = ro.x * ro.x + ro.z * ro.z - r * r;
      float d = b * b - 4.0 * a * c;
      if (d < 0.0) return vec2(-1.0);
      float sq = sqrt(d);
      float t1 = (-b - sq) / (2.0 * a);
      float t2 = (-b + sq) / (2.0 * a);

      float y1 = ro.y + t1 * rd.y;
      float y2 = ro.y + t2 * rd.y;

      n1 = vec3((ro.x + t1 * rd.x) / r, 0.0, (ro.z + t1 * rd.z) / r);
      n2 = vec3((ro.x + t2 * rd.x) / r, 0.0, (ro.z + t2 * rd.z) / r);

      if (y1 < yMin || y1 > yMax) t1 = -1.0;
      if (y2 < yMin || y2 > yMax) t2 = -1.0;

      return vec2(t1, t2);
    }

    // Ray-Disk Intersection (facing Y)
    float rayDisk(vec3 ro, vec3 rd, float y, float rMin, float rMax, out vec3 normal) {
      if (abs(rd.y) < 1e-6) return -1.0;
      float t = (y - ro.y) / rd.y;
      if (t < 0.0) return -1.0;
      vec3 p = ro + t * rd;
      float r2 = p.x * p.x + p.z * p.z;
      if (r2 >= rMin * rMin && r2 <= rMax * rMax) {
        normal = vec3(0.0, -sign(rd.y), 0.0);
        return t;
      }
      return -1.0;
    }

    // Ray-Oriented Box for cubic NaCl crystals
    float rayBox(vec3 ro, vec3 rd, vec3 boxPos, vec3 boxDim, mat3 boxRot, out vec3 outNorm) {
      vec3 r_ro = boxRot * (ro - boxPos);
      vec3 r_rd = boxRot * rd;

      vec3 m = 1.0 / r_rd;
      vec3 n = m * r_ro;
      vec3 k = abs(m) * boxDim;

      vec3 t1 = -n - k;
      vec3 t2 = -n + k;

      float tN = max(max(t1.x, t1.y), t1.z);
      float tF = min(min(t2.x, t2.y), t2.z);

      if (tN > tF || tF < 0.0) return -1.0;

      float t = tN > 0.0 ? tN : tF;
      vec3 p = r_ro + r_rd * t;
      vec3 s = -sign(r_rd) * step(t1.yzx, t1.xyz) * step(t1.zxy, t1.xyz);
      outNorm = transpose(boxRot) * s;
      return t;
    }

    // Crystal list (realistic cubic halite NaCl crystals piled at bottom)
    struct Crystal {
      vec3 pos;
      vec3 size;
      mat3 rot;
    };

    #define NUM_CRYSTALS 19
    Crystal crystals[NUM_CRYSTALS];

    void initCrystals() {
      // Clustered cubic NaCl at the bottom of the beaker
      crystals[0] = Crystal(vec3(0.02, -0.92, 0.0), vec3(0.19, 0.17, 0.19), rotY(0.2) * rotX(0.02));
      crystals[1] = Crystal(vec3(0.28, -0.96, -0.12), vec3(0.15, 0.14, 0.15), rotY(0.85) * rotZ(0.08));
      crystals[2] = Crystal(vec3(-0.25, -0.94, 0.15), vec3(0.18, 0.16, 0.18), rotY(-0.4) * rotX(-0.05));
      crystals[3] = Crystal(vec3(-0.08, -0.95, -0.32), vec3(0.16, 0.15, 0.16), rotY(1.2));
      crystals[4] = Crystal(vec3(0.18, -0.93, 0.30), vec3(0.17, 0.16, 0.17), rotY(-0.8) * rotZ(-0.06));
      crystals[5] = Crystal(vec3(-0.32, -0.96, -0.20), vec3(0.14, 0.13, 0.14), rotY(0.45));
      crystals[6] = Crystal(vec3(0.35, -0.97, 0.12), vec3(0.13, 0.12, 0.13), rotY(-0.3));

      // Second layer of crystals (stepped cubic halite clusters)
      crystals[7] = Crystal(vec3(0.06, -0.76, 0.05), vec3(0.13, 0.13, 0.13), rotY(0.35) * rotX(0.04));
      crystals[8] = Crystal(vec3(-0.16, -0.79, 0.12), vec3(0.12, 0.11, 0.12), rotY(-0.6));
      crystals[9] = Crystal(vec3(0.15, -0.80, -0.18), vec3(0.11, 0.11, 0.11), rotY(0.95));
      crystals[10] = Crystal(vec3(-0.10, -0.81, -0.22), vec3(0.12, 0.11, 0.12), rotY(0.15) * rotZ(-0.05));
      crystals[11] = Crystal(vec3(0.24, -0.82, 0.18), vec3(0.10, 0.10, 0.10), rotY(-1.1));

      // Third smaller hopper-like / nucleating cubic crystals
      crystals[12] = Crystal(vec3(0.02, -0.63, 0.03), vec3(0.08, 0.08, 0.08), rotY(0.55));
      crystals[13] = Crystal(vec3(-0.28, -0.86, -0.02), vec3(0.10, 0.09, 0.10), rotY(-0.25));
      crystals[14] = Crystal(vec3(0.02, -0.98, 0.42), vec3(0.11, 0.10, 0.11), rotY(0.7));
      crystals[15] = Crystal(vec3(-0.40, -0.98, 0.02), vec3(0.09, 0.08, 0.09), rotY(-0.1));
      crystals[16] = Crystal(vec3(0.42, -0.98, -0.05), vec3(0.08, 0.08, 0.08), rotY(0.4));
      crystals[17] = Crystal(vec3(-0.12, -0.68, 0.08), vec3(0.06, 0.06, 0.06), rotY(1.0));
      crystals[18] = Crystal(vec3(0.14, -0.69, -0.08), vec3(0.07, 0.07, 0.07), rotY(-0.7));
    }

    // Beaker Dimensions
    const float R_OUT = 0.68;
    const float R_IN  = 0.63;
    const float H_BOT = -1.10;
    const float H_TOP = 0.85;
    const float H_LIQ = 0.22; // supersaturated solution level

    // Environment Lighting (Sophisticated Laboratory Studio)
    vec3 getEnvironment(vec3 rd) {
      // Soft gradient studio
      float t = rd.y * 0.5 + 0.5;
      vec3 col = mix(vec3(0.18, 0.20, 0.24), vec3(0.06, 0.07, 0.09), smoothstep(0.0, 1.0, t));

      // Studio softbox light 1 (top right frontal)
      vec3 lDir1 = normalize(vec3(1.2, 2.0, 1.5));
      float diff1 = max(dot(rd, lDir1), 0.0);
      col += vec3(1.0, 0.98, 0.95) * pow(diff1, 28.0) * 1.8;
      col += vec3(0.8, 0.85, 0.92) * pow(diff1, 4.0) * 0.35;

      // Studio softbox light 2 (rim/back left)
      vec3 lDir2 = normalize(vec3(-2.0, 1.2, -1.8));
      float diff2 = max(dot(rd, lDir2), 0.0);
      col += vec3(0.7, 0.85, 1.0) * pow(diff2, 20.0) * 1.6;

      // Fill light from bottom bounce (laboratory bench reflection)
      float benchBounce = max(-rd.y, 0.0);
      col += vec3(0.12, 0.13, 0.15) * benchBounce;

      return col;
    }

    // Texture / Markings on the Beaker (Graduation lines and "250 ml" logo)
    vec4 getBeakerMarking(vec3 p) {
      float y = p.y;
      float theta = atan(p.x, p.z); // frontal view around theta = 0

      // Front quadrant
      if (abs(theta) < 0.55 && y > -0.85 && y < 0.65) {
        // Enamel white mark
        float lineIntensity = 0.0;

        // Major scale divisions: -0.6 to 0.4
        // 50, 100, 150, 200, 250 ml marks
        float stepY = 0.22;
        float yRel = (y - (-0.65));
        float idx = floor(yRel / stepY);
        float localY = yRel - (idx * stepY);

        if (idx >= 0.0 && idx <= 5.0) {
          // Main graduation ticks
          float dY = abs(localY);
          float tickWidth = (mod(idx, 2.0) == 0.0) ? 0.28 : 0.18;
          if (dY < 0.007 && theta > -0.22 && theta < (-0.22 + tickWidth)) {
            lineIntensity = smoothstep(0.007, 0.001, dY);
          }

          // Minor ticks halfway
          float dYMid = abs(localY - stepY * 0.5);
          if (dYMid < 0.005 && theta > -0.22 && theta < (-0.22 + 0.12)) {
            lineIntensity = max(lineIntensity, smoothstep(0.005, 0.001, dYMid));
          }
        }

        // Graduation numbers / label approximation: small crisp white badges
        if (theta > 0.08 && theta < 0.26) {
          // "250ml", "200", "APPROX" mark badge
          float dLabel = abs(y - 0.45);
          if (dLabel < 0.035 && theta > 0.09 && theta < 0.24) {
            float hash = hash13(vec3(floor(p.xy * 120.0), 1.0));
            if (hash > 0.25) lineIntensity = max(lineIntensity, 0.85);
          }
          float dLabel2 = abs(y - 0.23);
          if (dLabel2 < 0.025 && theta > 0.09 && theta < 0.21) {
            float hash = hash13(vec3(floor(p.xy * 120.0), 2.0));
            if (hash > 0.3) lineIntensity = max(lineIntensity, 0.85);
          }
          float dLabel3 = abs(y - 0.01);
          if (dLabel3 < 0.025 && theta > 0.09 && theta < 0.21) {
            float hash = hash13(vec3(floor(p.xy * 120.0), 3.0));
            if (hash > 0.3) lineIntensity = max(lineIntensity, 0.85);
          }
        }

        if (lineIntensity > 0.0) {
          return vec4(vec3(0.96, 0.98, 1.0), lineIntensity * 0.88);
        }
      }
      return vec4(0.0);
    }

    // Scene Intersection
    // Object IDs:
    // 0: None, 1: Table, 2: GlassOuter, 3: GlassInner, 4: LiquidSurface, 5: Crystal
    struct Hit {
      float t;
      vec3 normal;
      int id;
      int extra;
      vec3 localPos;
    };

    Hit intersectScene(vec3 ro, vec3 rd, bool testCrystals, bool testGlass, bool testLiquid) {
      Hit best;
      best.t = 1e9;
      best.id = 0;
      best.extra = -1;

      // 1. Table / Lab surface
      float tableY = H_BOT - 0.015;
      if (rd.y < -1e-5) {
        float t = (tableY - ro.y) / rd.y;
        if (t > 0.001 && t < best.t) {
          best.t = t;
          best.normal = vec3(0.0, 1.0, 0.0);
          best.id = 1;
        }
      }

      // 2. Beaker Glass Outer Cylinder & Bottom
      if (testGlass) {
        vec3 n1, n2;
        vec2 cylOut = rayCylinder(ro, rd, R_OUT, H_BOT, H_TOP, n1, n2);
        if (cylOut.x > 0.001 && cylOut.x < best.t) {
          best.t = cylOut.x;
          best.normal = n1;
          best.id = 2;
        }
        if (cylOut.y > 0.001 && cylOut.y < best.t) {
          best.t = cylOut.y;
          best.normal = n2;
          best.id = 2;
        }

        // Bottom outer cap
        vec3 nDisk;
        float tBot = rayDisk(ro, rd, H_BOT, 0.0, R_OUT, nDisk);
        if (tBot > 0.001 && tBot < best.t) {
          best.t = tBot;
          best.normal = nDisk;
          best.id = 2;
        }

        // Beaker Rim / Lip torus/disk approximation
        vec3 nRim;
        float tRim = rayDisk(ro, rd, H_TOP, R_IN, R_OUT, nRim);
        if (tRim > 0.001 && tRim < best.t) {
          best.t = tRim;
          best.normal = nRim;
          best.id = 2;
        }

        // Inner Glass cylinder & inside base
        vec2 cylIn = rayCylinder(ro, rd, R_IN, H_BOT + 0.04, H_TOP, n1, n2);
        if (cylIn.x > 0.001 && cylIn.x < best.t) {
          best.t = cylIn.x;
          best.normal = -n1;
          best.id = 3;
        }
        if (cylIn.y > 0.001 && cylIn.y < best.t) {
          best.t = cylIn.y;
          best.normal = -n2;
          best.id = 3;
        }

        float tInBot = rayDisk(ro, rd, H_BOT + 0.04, 0.0, R_IN, nDisk);
        if (tInBot > 0.001 && tInBot < best.t) {
          best.t = tInBot;
          best.normal = -nDisk;
          best.id = 3;
        }
      }

      // 3. Liquid Meniscus & Flat top
      if (testLiquid) {
        vec3 nLiq;
        float tLiq = rayDisk(ro, rd, H_LIQ, 0.0, R_IN, nLiq);
        if (tLiq > 0.001 && tLiq < best.t) {
          vec3 hitP = ro + tLiq * rd;
          float r = length(hitP.xz);
          // Meniscus curve upward near edges
          float edgeDist = (R_IN - r);
          vec3 norm = vec3(0.0, 1.0, 0.0);
          if (edgeDist < 0.045) {
            float hCurve = smoothstep(0.045, 0.0, edgeDist);
            norm = normalize(vec3(-hitP.x / r * hCurve * 1.5, 1.0, -hitP.z / r * hCurve * 1.5));
          }
          best.t = tLiq;
          best.normal = norm;
          best.id = 4;
        }
      }

      // 4. Crystals (Halite Cubes)
      if (testCrystals) {
        for (int i = 0; i < NUM_CRYSTALS; i++) {
          vec3 nBox;
          float tB = rayBox(ro, rd, crystals[i].pos, crystals[i].size, crystals[i].rot, nBox);
          if (tB > 0.001 && tB < best.t) {
            best.t = tB;
            best.normal = nBox;
            best.id = 5;
            best.extra = i;
            best.localPos = crystals[i].rot * (ro + tB * rd - crystals[i].pos);
          }
        }
      }

      return best;
    }

    // Trace Ray function
    vec3 traceRay(vec3 ro, vec3 rd, inout vec2 rng) {
      vec3 throughput = vec3(1.0);
      vec3 rad = vec3(0.0);

      for (int bounce = 0; bounce < 5; bounce++) {
        Hit hit = intersectScene(ro, rd, true, true, true);

        if (hit.id == 0) {
          // Reached environment
          rad += throughput * getEnvironment(rd);
          break;
        }

        vec3 hitP = ro + hit.t * rd;

        // 1. Table / Bench
        if (hit.id == 1) {
          // Laboratory bench with dark subtle reflection & texture
          vec2 uv = hitP.xz * 1.8;
          float grid = smoothstep(0.02, 0.0, abs(fract(uv.x) - 0.5)) +
                       smoothstep(0.02, 0.0, abs(fract(uv.y) - 0.5));
          vec3 tableCol = mix(vec3(0.11, 0.12, 0.14), vec3(0.08, 0.09, 0.10), grid * 0.15);

          // Caustics & Shadow under beaker
          float rBeaker = length(hitP.xz);
          if (rBeaker < R_OUT * 1.6) {
            float distRing = abs(rBeaker - (R_OUT * 0.85));
            float caustic = exp(-distRing * distRing * 35.0) * 1.4;
            caustic += exp(-rBeaker * rBeaker * 15.0) * 0.8;
            tableCol += vec3(0.8, 0.9, 1.0) * caustic * 0.65;

            // Ambient occlusion shadow ring
            float shadow = smoothstep(R_OUT * 1.4, R_OUT * 0.6, rBeaker);
            tableCol = mix(tableCol, tableCol * 0.35, shadow * 0.8);
          }

          // Subtle glossy reflection
          float fresnel = 0.04 + 0.96 * pow(1.0 - max(dot(-rd, hit.normal), 0.0), 5.0);
          vec3 reflDir = reflect(rd, hit.normal);
          vec3 reflCol = getEnvironment(reflDir);

          rad += throughput * mix(tableCol, reflCol, fresnel * 0.35);
          break;
        }

        // 2 & 3. Glass Wall (Outer & Inner)
        else if (hit.id == 2 || hit.id == 3) {
          // Check for beaker white enamel markings on outer surface
          if (hit.id == 2) {
            vec4 mark = getBeakerMarking(hitP);
            if (mark.a > 0.0) {
              rad += throughput * mark.rgb * mark.a * 0.9;
              throughput *= (1.0 - mark.a);
            }
          }

          float iorGlass = 1.49; // borosilicate glass
          float n1 = 1.0;
          float n2 = iorGlass;
          vec3 N = hit.normal;
          if (dot(rd, N) > 0.0) {
            // exiting glass
            N = -N;
            n1 = iorGlass;
            n2 = 1.0;
          }

          float eta = n1 / n2;
          float cosI = -dot(N, rd);
          float sinT2 = eta * eta * (1.0 - cosI * cosI);

          float r0 = (n1 - n2) / (n1 + n2);
          r0 = r0 * r0;
          float fresnel = r0 + (1.0 - r0) * pow(1.0 - cosI, 5.0);

          // Specular Glint or Refraction
          if (sinT2 > 1.0 || hash13(vec3(hitP * 25.0 + float(bounce))) < fresnel) {
            // Reflect
            rd = reflect(rd, N);
            ro = hitP + N * 0.001;
            throughput *= vec3(0.98);
          } else {
            // Refract through glass
            rd = refract(rd, N, eta);
            ro = hitP - N * 0.001;
            throughput *= vec3(0.97, 0.98, 0.99); // slight high quality glass tint
          }
        }

        // 4. Liquid Surface (Brine / Supersaturated Water)
        else if (hit.id == 4) {
          float iorLiquid = 1.38; // concentrated brine has higher IOR than pure water
          vec3 N = hit.normal;
          float n1 = 1.0;
          float n2 = iorLiquid;
          if (dot(rd, N) > 0.0) {
            N = -N;
            n1 = iorLiquid;
            n2 = 1.0;
          }

          float eta = n1 / n2;
          float cosI = -dot(N, rd);
          float r0 = (n1 - n2) / (n1 + n2);
          r0 = r0 * r0;
          float fresnel = r0 + (1.0 - r0) * pow(1.0 - cosI, 5.0);

          if (hash13(vec3(hitP * 33.0 + float(bounce))) < fresnel) {
            rd = reflect(rd, N);
            ro = hitP + N * 0.001;
          } else {
            rd = refract(rd, N, eta);
            ro = hitP - N * 0.001;
            // Clear liquid absorption (water with clear dissolved salt)
            throughput *= vec3(0.96, 0.98, 0.99);
          }
        }

        // 5. Halite (NaCl) Salt Crystal
        else if (hit.id == 5) {
          vec3 N = hit.normal;

          // Sodium chloride crystal: Cubic halite structure has IOR ~ 1.54
          // Faces exhibit characteristic cubic step growth (hopper edges)
          vec3 lp = hit.localPos;
          vec3 cSize = crystals[hit.extra].size;
          vec3 faceDist = abs(lp) - cSize;

          // Hopper/step edge striations characteristic of supersaturated salt crystallization
          float steps = sin(max(max(abs(lp.x), abs(lp.y)), abs(lp.z)) * 90.0);
          float microFacet = steps * 0.015;
          N = normalize(N + vec3(microFacet));

          // Crystal internal milky opacity & inclusions (supersaturated nucleation)
          float fresnel = 0.06 + 0.94 * pow(1.0 - max(dot(-rd, N), 0.0), 5.0);

          // Direct light contribution on crystal facets
          vec3 lDir = normalize(vec3(1.2, 2.0, 1.5));
          float diff = max(dot(N, lDir), 0.0);
          float spec = pow(max(dot(reflect(-lDir, N), -rd), 0.0), 32.0);

          // Light glistening off crystal facets
          vec3 crystalBase = vec3(0.94, 0.97, 1.0);
          vec3 crystalInterior = vec3(0.88, 0.92, 0.96);

          rad += throughput * (crystalBase * diff * 0.45 + vec3(spec * 1.1));

          // Transmission with slight milky scattering inside supersaturated crystals
          float scatterChance = 0.35;
          if (hash13(vec3(hitP * 41.0 + float(bounce))) < scatterChance) {
            // Diffuse bounce from internal crystal facets
            vec3 randDir = normalize(N + hash33(vec3(hitP * 12.0)) * 1.5);
            rd = randDir;
            ro = hitP + N * 0.002;
            throughput *= crystalInterior * 0.85;
          } else {
            // Sharp specular refraction/reflection
            if (hash13(vec3(hitP * 19.0 + float(bounce))) < fresnel) {
              rd = reflect(rd, N);
              ro = hitP + N * 0.001;
              throughput *= vec3(0.98);
            } else {
              float eta = 1.38 / 1.54; // brine into halite
              rd = refract(rd, N, eta);
              ro = hitP - N * 0.001;
              throughput *= crystalInterior;
            }
          }
        }
      }

      return rad;
    }

    void main() {
      initCrystals();

      vec2 fragCoord = vUv * uResolution;
      vec2 rng = hash22(fragCoord + vec2(uSeed, uSeed * 1.618));

      // Subpixel antialiasing jitter
      vec2 jitter = rng - 0.5;
      vec2 p = (fragCoord + jitter - 0.5 * uResolution) / uResolution.y;

      // Realistic Camera Setup
      // Eye positioned slightly above looking down at the beaker & crystal bed
      vec3 ro = vec3(0.0, 0.15, 2.85);
      vec3 target = vec3(0.0, -0.42, 0.0);
      vec3 ww = normalize(target - ro);
      vec3 uu = normalize(cross(ww, vec3(0.0, 1.0, 0.0)));
      vec3 vv = cross(uu, ww);

      // Depth of Field (slight tilt-shift / macro laboratory photography aesthetic)
      float fov = 1.45;
      vec3 rd = normalize(p.x * uu + p.y * vv + fov * ww);

      // Thin-lens DoF
      float focalDist = length(target - ro);
      vec3 focalPoint = ro + rd * focalDist;
      vec2 lensUv = (hash22(rng * 9.1) - 0.5) * 0.012;
      vec3 roJittered = ro + uu * lensUv.x + vv * lensUv.y;
      vec3 rdJittered = normalize(focalPoint - roJittered);

      vec3 col = traceRay(roJittered, rdJittered, rng);

      // Vignette & Contrast
      float vignette = smoothstep(1.2, 0.4, length(p));
      col *= vignette;

      // Accumulation blending for crisp progressive photorealism
      vec4 prev = texture(uAccumTex, vUv);
      if (uSampleCount <= 1) {
        fragColor = vec4(col, 1.0);
      } else {
        float alpha = 1.0 / float(uSampleCount);
        fragColor = vec4(mix(prev.rgb, col, alpha), 1.0);
      }
    }
  `;

  // Display shader (tone-mapping & gamma correction)
  const displayFsSource = `#version 300 es
    precision highp float;
    in vec2 vUv;
    out vec4 fragColor;
    uniform sampler2D uTex;

    // ACES film tone mapping
    vec3 ACESFilm(vec3 x) {
      float a = 2.51;
      float b = 0.03;
      float c = 2.43;
      float d = 0.59;
      float e = 0.14;
      return clamp((x*(a*x+b))/(x*(c*x+d)+e), 0.0, 1.0);
    }

    void main() {
      vec3 col = texture(uTex, vUv).rgb;

      // Subtle laboratory contrast & saturation
      col = ACESFilm(col * 1.15);

      // Gamma correction
      col = pow(col, vec3(1.0 / 2.2));

      // Subtle cool photographic lab tint
      col = mix(col, col * vec3(0.97, 0.99, 1.03), 0.18);

      fragColor = vec4(col, 1.0);
    }
  `;

  function createShader(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.error(gl.getShaderInfoLog(s));
      gl.deleteShader(s);
      return null;
    }
    return s;
  }

  const vs = createShader(gl.VERTEX_SHADER, vsSource);
  const fs = createShader(gl.FRAGMENT_SHADER, fsSource);
  const dispFs = createShader(gl.FRAGMENT_SHADER, displayFsSource);

  const progRay = gl.createProgram();
  gl.attachShader(progRay, vs);
  gl.attachShader(progRay, fs);
  gl.linkProgram(progRay);

  const progDisp = gl.createProgram();
  gl.attachShader(progDisp, vs);
  gl.attachShader(progDisp, dispFs);
  gl.linkProgram(progDisp);

  const quadGeo = new Float32Array([
    -1, -1,
     1, -1,
    -1,  1,
    -1,  1,
     1, -1,
     1,  1,
  ]);
  const quadVbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quadVbo);
  gl.bufferData(gl.ARRAY_BUFFER, quadGeo, gl.STATIC_DRAW);

  const vaoRay = gl.createVertexArray();
  gl.bindVertexArray(vaoRay);
  const posLoc = gl.getAttribLocation(progRay, 'position');
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const vaoDisp = gl.createVertexArray();
  gl.bindVertexArray(vaoDisp);
  const posLocDisp = gl.getAttribLocation(progDisp, 'position');
  gl.enableVertexAttribArray(posLocDisp);
  gl.vertexAttribPointer(posLocDisp, 2, gl.FLOAT, false, 0, 0);

  // Ping-pong accumulation framebuffers
  const textures = [gl.createTexture(), gl.createTexture()];
  const fbos = [gl.createFramebuffer(), gl.createFramebuffer()];

  for (let i = 0; i < 2; i++) {
    gl.bindTexture(gl.TEXTURE_2D, textures[i]);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, width, height, 0, gl.RGBA, gl.FLOAT, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    gl.bindFramebuffer(gl.FRAMEBUFFER, fbos[i]);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, textures[i], 0);
  }

  const uRes = gl.getUniformLocation(progRay, 'uResolution');
  const uSamp = gl.getUniformLocation(progRay, 'uSampleCount');
  const uAccum = gl.getUniformLocation(progRay, 'uAccumTex');
  const uSeed = gl.getUniformLocation(progRay, 'uSeed');

  let currentSource = 0;
  const TOTAL_PASSES = 42; // Accumulate samples for super-clean raytraced glass & crystal refractive caustics

  for (let sample = 1; sample <= TOTAL_PASSES; sample++) {
    const currentDest = 1 - currentSource;

    // Render Raytrace sample pass
    gl.useProgram(progRay);
    gl.bindVertexArray(vaoRay);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbos[currentDest]);
    gl.viewport(0, 0, width, height);

    gl.uniform2f(uRes, width, height);
    gl.uniform1i(uSamp, sample);
    gl.uniform1f(uSeed, Math.random() * 1000.0);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, textures[currentSource]);
    gl.uniform1i(uAccum, 0);

    gl.drawArrays(gl.TRIANGLES, 0, 6);

    currentSource = currentDest;

    // Display tone-mapped result to default canvas framebuffer
    gl.useProgram(progDisp);
    gl.bindVertexArray(vaoDisp);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, width, height);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, textures[currentSource]);

    gl.drawArrays(gl.TRIANGLES, 0, 6);

    // Yield to browser periodically for responsive progressive display
    if (sample % 7 === 0) {
      await new Promise(r => requestAnimationFrame(r));
    }
  }
}