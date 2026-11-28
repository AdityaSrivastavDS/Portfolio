/* ==========================================================================
   HERO ASTRONOMICAL ENGINE — Realistic Spiral Galaxy & Planetary Observatory
   WebGL2 Logarithmic Spiral Galaxy with Dark Dust Lanes & Blackbody PSF Stars
   Supersampled 3D Celestial Worlds, Cassini Rings, Lunar Phase & Meteors
   Zero cursor-tracking motion; pure autonomous cosmic choreography & scroll
   ========================================================================== */

export function initHeroIntelligenceCore() {
  const glCanvas = document.getElementById("hero-3d-canvas");
  const orbitCanvas = document.getElementById("hero-orbit-canvas");
  const heroSection = document.getElementById("home");
  const portraitFrame = document.querySelector(".hero__portrait-frame");
  if (!glCanvas || !heroSection) return { setFocusAxis: () => { } };

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const legendButtons = [...document.querySelectorAll(".core-node-btn")];

  let activeAxis = null;
  let isVisible = true;
  let rafId = null;
  let scrollRatio = 0;

  const axisBoost = { business: 0, data: 0, product: 0, tech: 0 };

  const setFocusAxis = (axis) => {
    activeAxis = axis;
    legendButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.axis === axis);
    });
  };

  legendButtons.forEach((btn) => {
    btn.addEventListener("mouseenter", () => setFocusAxis(btn.dataset.axis));
    btn.addEventListener("focus", () => setFocusAxis(btn.dataset.axis));
    btn.addEventListener("mouseleave", () => setFocusAxis(null));
    btn.addEventListener("blur", () => setFocusAxis(null));
    btn.addEventListener("click", () => {
      setFocusAxis(activeAxis === btn.dataset.axis ? null : btn.dataset.axis);
    });
  });

  const updateScroll = () => {
    const rect = heroSection.getBoundingClientRect();
    scrollRatio = Math.max(0, Math.min(1, -rect.top / Math.max(rect.height * 0.9, 1)));
  };
  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  /* ---------------- Dynamic Galactic Focal Center ---------------- */
  const getStageCenter = () => {
    const heroRect = heroSection.getBoundingClientRect();
    if (portraitFrame) {
      const pRect = portraitFrame.getBoundingClientRect();
      return {
        nx: (pRect.left + pRect.width * 0.5 - heroRect.left) / Math.max(heroRect.width, 1),
        ny: (pRect.top + pRect.height * 0.48 - heroRect.top) / Math.max(heroRect.height, 1),
        px: pRect.left + pRect.width * 0.5 - heroRect.left,
        py: pRect.top + pRect.height * 0.48 - heroRect.top,
        radius: Math.max(pRect.width, pRect.height) * 0.58
      };
    }
    return {
      nx: 0.72,
      ny: 0.48,
      px: heroRect.width * 0.72,
      py: heroRect.height * 0.48,
      radius: Math.min(heroRect.width, heroRect.height) * 0.34
    };
  };

  /* ---------------- 1. WebGL2 Deep-Space Galaxy, Dust & Starlight Shader ---------------- */
  const gl = glCanvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
    premultipliedAlpha: true
  });

  let glState = null;

  if (gl) {
    const vsSource = `#version 300 es
      in vec2 aPos;
      out vec2 vUv;
      void main() {
        vUv = aPos * 0.5 + 0.5;
        gl_Position = vec4(aPos, 0.0, 1.0);
      }
    `;

    const fsSource = `#version 300 es
      precision highp float;
      in vec2 vUv;
      uniform float uTime;
      uniform vec2 uRes;
      uniform vec2 uCenter;
      uniform float uScroll;
      uniform vec4 uFocus; // business, data, product, tech
      out vec4 fragColor;

      float hash21(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.43);
        return fract(p.x * p.y);
      }

      vec2 hash22(vec2 p) {
        vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
        p3 += dot(p3, p3.yzx + 33.33);
        return fract((p3.xx + p3.yz) * p3.zy);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        float a = hash21(i);
        float b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0));
        float d = hash21(i + vec2(1.0, 1.0));
        return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
        for (int i = 0; i < 5; i++) {
          v += a * noise(p);
          p = rot * p * 2.06 + vec2(1.7, 9.2);
          a *= 0.5;
        }
        return v;
      }

      // Ridged FBM creates sharp organic molecular dust filaments
      float ridgedFbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
        for (int i = 0; i < 4; i++) {
          float n = 1.0 - abs(noise(p) * 2.0 - 1.0);
          v += a * n * n;
          p = rot * p * 2.15 + vec2(4.3, 2.1);
          a *= 0.5;
        }
        return v;
      }

      // Authentic Planck blackbody-inspired stellar tint from temperature t in [0, 1]
      vec3 starColor(float temp) {
        vec3 hotBlue  = vec3(0.68, 0.86, 1.00); // O/B class
        vec3 aquaStar = vec3(0.62, 0.92, 0.91); // Young hot cluster
        vec3 pureWhite= vec3(0.97, 0.96, 0.94); // A/F class
        vec3 warmGold = vec3(0.96, 0.83, 0.55); // G class
        vec3 amberRed = vec3(1.00, 0.61, 0.44); // K/M class
        if (temp < 0.22) return mix(amberRed, warmGold, temp / 0.22);
        if (temp < 0.58) return mix(warmGold, pureWhite, (temp - 0.22) / 0.36);
        if (temp < 0.84) return mix(pureWhite, hotBlue, (temp - 0.58) / 0.26);
        return mix(hotBlue, aquaStar, (temp - 0.84) / 0.16);
      }

      // Pinpoint PSF starfield layer normalized to viewport pixels (no blurry blobs)
      vec3 starLayerPSF(vec2 metricUv, float scale, float density, float t, float brightBoost) {
        vec2 gv = fract(metricUv * scale) - 0.5;
        vec2 id = floor(metricUv * scale);
        vec2 rnd = hash22(id);
        float present = step(1.0 - density, rnd.x);
        if (present < 0.5) return vec3(0.0);

        // Keep jitter safely inside cell bounds so neighboring cells never clip halos
        vec2 offset = (rnd - 0.5) * 0.62;
        vec2 delta = gv - offset;
        float pxScale = max(uRes.y / scale, 8.0);
        float dPx = length(delta) * pxScale;

        float mag = pow(fract(rnd.x * 47.31 + rnd.y * 13.7), 3.6);
        float coreSigma = mix(0.85, 2.2, mag);
        float core = exp(-(dPx * dPx) / (coreSigma * coreSigma));
        float halo = mix(0.04, 0.26, mag) * exp(-dPx / (coreSigma * 3.1));

        // Rare subtle 4-point Hubble diffraction flare only on brightest stars (kept clean over text)
        float flare = 0.0;
        if (mag > 0.76) {
          float ax = abs(delta.x) * pxScale;
          float ay = abs(delta.y) * pxScale;
          float spikeH = exp(-ay * 2.6) * exp(-ax * 0.24);
          float spikeV = exp(-ax * 2.6) * exp(-ay * 0.24);
          flare = (spikeH + spikeV) * 0.34 * mag;
        }

        // Gentle atmospheric scintillation
        float scint = 0.68 + 0.32 * sin(t * (0.9 + rnd.y * 2.6) + rnd.x * 57.0);
        float lum = (core + halo + flare) * mix(0.26, 1.32, mag) * scint * brightBoost;

        vec3 col = starColor(fract(rnd.y * 19.37));
        // Core whitens slightly under intensity
        vec3 finalCol = mix(col, vec3(1.0, 0.99, 0.97), clamp(core * 0.65, 0.0, 1.0));
        return finalCol * lum;
      }

      void main() {
        float aspect = uRes.x / max(uRes.y, 1.0);
        vec2 uv = vUv;
        vec2 skyUv = uv * vec2(aspect, 1.0);
        vec2 p = (uv - uCenter) * vec2(aspect, 1.0);
        float t = uTime;

        // Protect left hero typography area slightly from heavy nebula/bright flares (keeps stars subtle & crisp)
        float textCalmMask = smoothstep(0.08, 0.76, length((uv - vec2(0.23, 0.50)) * vec2(aspect * 0.78, 1.0)));

        // Subtle sweeping background Milky Way galactic band across the entire canvas
        float bandAngle = 0.46;
        mat2 bandRot = mat2(cos(bandAngle), -sin(bandAngle), sin(bandAngle), cos(bandAngle));
        vec2 bandP = bandRot * (uv - vec2(0.55, 0.45)) * vec2(aspect, 1.0);
        float milkyEnvelope = exp(-bandP.y * bandP.y * 4.2);
        float cirrus = fbm(bandP * 2.6 + vec2(t * 0.004, -t * 0.002));
        float darkRift = ridgedFbm(bandP * 4.8 + vec2(1.4, -t * 0.003));
        float riftExtinction = exp(-smoothstep(0.36, 0.90, darkRift) * 1.55 * milkyEnvelope);

        // Inclined 3D grand-design spiral galaxy anchored around the portrait stage
        float tilt = -0.36;
        float ct = cos(tilt), st = sin(tilt);
        vec2 galP = mat2(ct, -st, st, ct) * p;
        galP.y *= 1.98; // Realistic Andromeda/M31 inclination

        float r = length(galP);
        float theta = atan(galP.y, galP.x);

        // Differential angular velocity (graceful, serene astronomical motion)
        float spin = t * 0.042 + 0.14 / (r + 0.18) * (t * 0.025);
        vec2 warpCoord = galP * 3.4 + vec2(cos(t * 0.03), sin(t * 0.025)) * 0.12;
        float warp = fbm(warpCoord);

        // 2 primary logarithmic arms + flocculent trailing spurs
        float logPhase = theta - spin - 3.95 * log(r + 0.038);
        float armPrimary = pow(max(0.0, cos(logPhase * 2.0 + (warp - 0.5) * 2.15) * 0.5 + 0.5), 2.2);
        float armFeather = pow(max(0.0, cos(logPhase * 4.0 - (warp - 0.5) * 3.4) * 0.5 + 0.5), 3.0);
        float detailTex  = fbm(galP * 9.5 + vec2(armPrimary * 0.6));

        // Realistic dark dust lanes hugging inner concave edges of spiral arms
        float dustWave = pow(max(0.0, cos(logPhase * 2.0 + 0.52 + (warp - 0.5) * 1.9) * 0.5 + 0.5), 2.8);
        float dustFilaments = ridgedFbm(galP * 6.8 - vec2(t * 0.015, 0.0));
        float galDust = dustWave * smoothstep(0.30, 0.86, dustFilaments) * exp(-r * 1.85) * smoothstep(0.03, 0.14, r);
        float galExtinction = exp(-galDust * 2.35);

        // Galactic bulge extending gently past the portrait silhouette so warmth frames it
        float nucleus = exp(-r * r * 42.0);
        float bulge   = exp(-r * 4.4);
        float diskEnv = exp(-r * r * (2.05 - uScroll * 0.42));

        // Temperature-separated palette (warm core, sapphire-violet & trace aqua arms — zero green mud)
        vec3 colCoreWhite = vec3(1.00, 0.97, 0.91);
        vec3 colCoreGold  = vec3(0.902, 0.780, 0.482); // #E6C77B
        vec3 colWarmDust  = vec3(0.92, 0.62, 0.44);    // Warm amber inner spiral
        vec3 colArmViolet = vec3(0.56, 0.50, 0.99);    // Sapphire/Violet reflection
        vec3 colArmAqua   = vec3(0.459, 0.867, 0.835); // #75DDD5 ionized outer cluster
        vec3 colH2Coral   = vec3(1.00, 0.50, 0.41);    // H-II star nursery knot

        float armMask = (armPrimary * 0.82 + armFeather * 0.44) * smoothstep(0.04, 0.22, r);
        float clump   = smoothstep(0.50, 0.84, detailTex);
        float outerMask = smoothstep(0.18, 0.50, r);

        vec3 galaxyRgb = vec3(0.0);
        // Incandescent warm bulge + inner champagne arms visibly framing portrait
        galaxyRgb += colCoreWhite * nucleus * (0.72 + uFocus.x * 0.35);
        galaxyRgb += colCoreGold  * bulge   * (0.56 + uFocus.x * 0.32);
        galaxyRgb += mix(colCoreGold, colWarmDust, 0.55) * armMask * (1.0 - outerMask * 0.82) * 0.44;

        // Cool outer arms + turquoise OB associations + warm H-alpha starburst knots
        galaxyRgb += colArmViolet * armMask * outerMask * (0.48 + uFocus.z * 0.35) * (0.55 + 0.45 * detailTex);
        galaxyRgb += colArmAqua   * armFeather * outerMask * 0.36 * (0.65 + uFocus.y * 0.55);
        galaxyRgb += colH2Coral   * clump * armPrimary * smoothstep(0.14, 0.42, r) * (0.34 + uFocus.w * 0.45);

        // Apply physical dark dust absorption inside the galaxy disk
        galaxyRgb *= galExtinction * diskEnv;

        // Background faint Milky Way reflection cirrus
        vec3 milkyRgb = (colArmViolet * 0.28 + colCoreGold * 0.16 * (1.0 - darkRift))
                      * milkyEnvelope * smoothstep(0.32, 0.78, cirrus) * 0.21 * riftExtinction;

        // Combine nebulae cleanly with typography calm mask
        vec3 nebulaRgb = (galaxyRgb + milkyRgb) * mix(0.24, 1.0, textCalmMask);

        // Multi-scale crisp PSF starfield across full sky (kept calm behind hero text)
        vec3 stars = vec3(0.0);
        float textStarAtten = mix(0.52, 1.0, textCalmMask);
        stars += starLayerPSF(skyUv + vec2(t * 0.0008, -t * 0.0005), 11.0, 0.17, t, 1.05 * textStarAtten);
        stars += starLayerPSF(skyUv + vec2(0.37, 0.71) - vec2(t * 0.0005, 0.0), 23.0, 0.27, t * 0.9, 0.85 * mix(0.65, 1.0, textCalmMask));
        stars += starLayerPSF(skyUv + vec2(0.19, 0.43) + vec2(t * 0.0003, 0.0), 44.0, 0.36, t * 0.7, 0.62);
        stars += starLayerPSF(skyUv + vec2(0.83, 0.17), 78.0, 0.42, t * 0.5, 0.42);
        // Ultra-dense pinpoint cluster stars resolved inside the spiral galaxy arms!
        float clusterBoost = clamp((armMask * diskEnv + bulge * 0.6) * 2.2, 0.0, 1.6);
        stars += starLayerPSF(galP * 0.8 + vec2(0.51, 0.29), 64.0, 0.58, t * 0.6, 0.35 + clusterBoost * 0.75) * diskEnv;

        // Subtle vignette edge feathering
        float edgeMask = smoothstep(0.005, 0.09, uv.x) * smoothstep(0.005, 0.09, 1.0 - uv.x)
                       * smoothstep(0.005, 0.10, uv.y) * smoothstep(0.005, 0.10, 1.0 - uv.y);

        vec3 totalRgb = (nebulaRgb + stars * riftExtinction * galExtinction * mix(0.75, 1.0, textCalmMask)) * edgeMask;
        float nebLuma = max(nebulaRgb.r, max(nebulaRgb.g, nebulaRgb.b));
        float starLuma = max(stars.r, max(stars.g, stars.b));
        float alpha = clamp((nebLuma * 1.35 + starLuma * 0.92) * edgeMask, 0.0, 0.96);

        fragColor = vec4(totalRgb, alpha);
      }
    `;

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, vsSource);
    const fs = compile(gl.FRAGMENT_SHADER, fsSource);
    const prog = gl.createProgram();
    if (vs && fs && prog) {
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        const vao = gl.createVertexArray();
        gl.bindVertexArray(vao);
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        const posLoc = gl.getAttribLocation(prog, "aPos");
        gl.enableVertexAttribArray(posLoc);
        gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
        gl.bindVertexArray(null);

        glState = {
          prog, vs, fs, vao, buf,
          uTime: gl.getUniformLocation(prog, "uTime"),
          uRes: gl.getUniformLocation(prog, "uRes"),
          uCenter: gl.getUniformLocation(prog, "uCenter"),
          uScroll: gl.getUniformLocation(prog, "uScroll"),
          uFocus: gl.getUniformLocation(prog, "uFocus")
        };
      }
    }
  }

  /* ---------------- 2. Supersampled Celestial Worlds, Rings, Constellations & Meteors ---------------- */
  const ctx = orbitCanvas ? orbitCanvas.getContext("2d") : null;

  // Deterministic foreground constellations & hero diffraction stars
  const starPalette = ["248, 245, 238", "214, 232, 255", "235, 206, 134", "134, 224, 217", "255, 166, 132"];
  const skyStars = Array.from({ length: 54 }, (_, i) => {
    const seed = i * 53.71 + 17.9;
    return {
      nx: ((Math.sin(seed * 12.9898) * 43758.5453) % 1 + 1) % 1,
      ny: ((Math.sin(seed * 78.233) * 28411.1234) % 1 + 1) % 1,
      r: 0.65 + (i % 5 === 0 ? 0.85 : (i % 3) * 0.25),
      rgb: starPalette[i % starPalette.length],
      alpha: 0.24 + (i % 5) * 0.12,
      phase: i * 1.13,
      speed: 0.55 + (i % 6) * 0.22,
      diffraction: i % 11 === 0
    };
  });

  const constellationChains = [
    [3, 14, 22, 31],
    [36, 42, 48, 52]
  ];

  // Build supersampled offscreen planet texture sphere (160x160) with clouds, terminator & Rayleigh rim
  const buildPlanetSprite = (body) => {
    const size = 160;
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const g = c.getContext("2d");
    const cx = size / 2;
    const cy = size / 2;
    const rad = size * 0.42;

    g.save();
    g.beginPath();
    g.arc(cx, cy, rad, 0, Math.PI * 2);
    g.clip();

    // Base sunlit to dark limb spherical gradient (sun from upper-left -135 deg)
    const baseGrad = g.createRadialGradient(
      cx - rad * 0.42,
      cy - rad * 0.42,
      rad * 0.08,
      cx + rad * 0.08,
      cy + rad * 0.08,
      rad * 1.18
    );
    baseGrad.addColorStop(0, body.litColor);
    baseGrad.addColorStop(0.45, body.midColor);
    baseGrad.addColorStop(0.84, body.shadowColor);
    baseGrad.addColorStop(1, "rgba(7, 8, 12, 1)");
    g.fillStyle = baseGrad;
    g.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);

    // Subtle organic planetary cloud belts rotated to axial tilt
    g.save();
    g.translate(cx, cy);
    g.rotate(body.bandTilt);
    for (let b = -6; b <= 6; b++) {
      const y = (b / 7) * rad;
      const w = rad * 2.2;
      const h = rad * (0.09 + ((Math.abs(b) * 3) % 4) * 0.03);
      const bandAlpha = 0.06 + (Math.abs(b) % 3) * 0.035;
      g.fillStyle = b % 2 === 0 ? `rgba(255, 252, 245, ${bandAlpha})` : `rgba(8, 10, 18, ${bandAlpha * 1.4})`;
      g.beginPath();
      g.ellipse(0, y, w, h, 0, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();

    // Deep spherical night-side terminator carve from bottom-right
    const nightGrad = g.createLinearGradient(
      cx - rad * 0.72,
      cy - rad * 0.72,
      cx + rad * 0.85,
      cy + rad * 0.85
    );
    nightGrad.addColorStop(0, "rgba(255, 255, 255, 0)");
    nightGrad.addColorStop(0.48, "rgba(8, 9, 14, 0.08)");
    nightGrad.addColorStop(0.74, "rgba(8, 9, 14, 0.76)");
    nightGrad.addColorStop(1, "rgba(5, 6, 10, 0.96)");
    g.fillStyle = nightGrad;
    g.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);

    // Rayleigh atmospheric rim glow strictly hugging sunlit upper-left limb
    g.strokeStyle = body.rimColor;
    g.lineWidth = rad * 0.11;
    g.beginPath();
    g.arc(cx, cy, rad * 0.97, Math.PI * 0.82, Math.PI * 1.72);
    g.stroke();

    g.restore();
    return c;
  };

  const celestialBodies = [
    {
      axis: "business",
      name: "Ringed Golden World",
      rgb: "230, 199, 123",
      litColor: "#FFF5DA",
      midColor: "#D8B362",
      shadowColor: "#3B2E16",
      rimColor: "rgba(255, 246, 214, 0.55)",
      bandTilt: -0.28,
      rMul: 1.03,
      tiltX: 1.15,
      tiltZ: -0.34,
      speed: 0.11,
      phase: 0.42,
      planetRadius: 12.2,
      hasRings: true,
      hasMoon: false
    },
    {
      axis: "product",
      name: "Violet Mooned Giant",
      rgb: "150, 114, 255",
      litColor: "#DFD4FF",
      midColor: "#8A68F0",
      shadowColor: "#211648",
      rimColor: "rgba(202, 186, 255, 0.52)",
      bandTilt: 0.34,
      rMul: 1.20,
      tiltX: 0.85,
      tiltZ: 0.42,
      speed: -0.085,
      phase: 2.38,
      planetRadius: 9.4,
      hasRings: false,
      hasMoon: true
    },
    {
      axis: "data",
      name: "Aqua Ice Giant",
      rgb: "117, 221, 213",
      litColor: "#DDFBF8",
      midColor: "#63C7BF",
      shadowColor: "#11373A",
      rimColor: "rgba(182, 245, 240, 0.52)",
      bandTilt: -0.18,
      rMul: 1.32,
      tiltX: 1.24,
      tiltZ: 0.56,
      speed: 0.068,
      phase: 4.35,
      planetRadius: 8.6,
      hasRings: false,
      hasMoon: false
    },
    {
      axis: "tech",
      name: "Coral Terran World",
      rgb: "255, 128, 93",
      litColor: "#FFE2D6",
      midColor: "#E87050",
      shadowColor: "#401812",
      rimColor: "rgba(255, 198, 174, 0.48)",
      bandTilt: 0.22,
      rMul: 0.88,
      tiltX: 0.74,
      tiltZ: -0.70,
      speed: -0.145,
      phase: 5.50,
      planetRadius: 7.6,
      hasRings: false,
      hasMoon: false
    }
  ];

  celestialBodies.forEach((b) => {
    b.sprite = buildPlanetSprite(b);
  });

  const projectPoint3D = (x, y, z, rx, rz, cx, cy, perspective = 760) => {
    const y1 = y * Math.cos(rx) - z * Math.sin(rx);
    const z1 = y * Math.sin(rx) + z * Math.cos(rx);
    const x2 = x * Math.cos(rz) - y1 * Math.sin(rz);
    const y2 = x * Math.sin(rz) + y1 * Math.cos(rz);
    const scale = perspective / Math.max(220, perspective - z1);
    return { x: cx + x2 * scale, y: cy + y2 * scale, z: z1, scale };
  };

  // Multi-ringed translucent Cassini disc helper (half = "back" | "front")
  const drawSaturnRings = (x, y, rad, body, dim, ringTilt, half) => {
    const startAngle = half === "back" ? Math.PI : 0;
    const endAngle = half === "back" ? Math.PI * 2 : Math.PI;
    const shadowMul = half === "back" ? 0.62 : 1.0;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ringTilt);

    // Outer B-A translucent icy bands with Cassini gap between 1.82 and 1.94
    const rings = [
      { rx: 2.38, ry: 0.68, w: Math.max(1.2, rad * 0.18), alpha: 0.34, color: "230, 199, 123" },
      { rx: 2.12, ry: 0.60, w: Math.max(1.8, rad * 0.24), alpha: 0.56, color: "248, 240, 215" },
      { rx: 1.68, ry: 0.48, w: Math.max(2.0, rad * 0.26), alpha: 0.44, color: "230, 199, 123" },
      { rx: 1.38, ry: 0.39, w: Math.max(0.8, rad * 0.11), alpha: 0.18, color: "190, 175, 145" }
    ];

    rings.forEach((ring) => {
      ctx.beginPath();
      ctx.ellipse(0, 0, rad * ring.rx, rad * ring.ry, 0, startAngle, endAngle);
      ctx.strokeStyle = `rgba(${ring.color}, ${(ring.alpha * dim * shadowMul).toFixed(3)})`;
      ctx.lineWidth = ring.w;
      ctx.stroke();
    });

    ctx.restore();
  };

  const drawShadedPlanet = (x, y, rad, body, dim, boost, ringTilt = -0.34) => {
    // Soft atmospheric corona halo
    const halo = ctx.createRadialGradient(x, y, rad * 0.3, x, y, rad * (2.5 + boost * 0.9));
    halo.addColorStop(0, `rgba(${body.rgb}, ${(0.28 + boost * 0.28) * dim})`);
    halo.addColorStop(0.55, `rgba(${body.rgb}, ${(0.07 + boost * 0.08) * dim})`);
    halo.addColorStop(1, `rgba(${body.rgb}, 0)`);
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(x, y, rad * (2.5 + boost * 0.9), 0, Math.PI * 2);
    ctx.fill();

    if (body.hasRings) {
      drawSaturnRings(x, y, rad, body, dim, ringTilt, "back");
    }

    // Blit 4x supersampled shaded celestial sphere sprite cleanly
    const drawSize = rad * (1 / 0.42);
    ctx.save();
    ctx.globalAlpha = dim;
    ctx.drawImage(body.sprite, x - drawSize / 2, y - drawSize / 2, drawSize, drawSize);
    ctx.restore();

    if (body.hasRings) {
      drawSaturnRings(x, y, rad, body, dim, ringTilt, "front");
    }
  };

  /* ---------------- Sizing ---------------- */
  let viewW = 1;
  let viewH = 1;

  const resize = () => {
    const rect = heroSection.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    viewW = Math.max(1, rect.width);
    viewH = Math.max(1, rect.height);

    const bw = Math.floor(viewW * dpr);
    const bh = Math.floor(viewH * dpr);

    if (glCanvas.width !== bw || glCanvas.height !== bh) {
      glCanvas.width = bw;
      glCanvas.height = bh;
      if (gl) gl.viewport(0, 0, bw, bh);
    }

    if (orbitCanvas && ctx && (orbitCanvas.width !== bw || orbitCanvas.height !== bh)) {
      orbitCanvas.width = bw;
      orbitCanvas.height = bh;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  };

  resize();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(heroSection);

  const startTime = performance.now();

  const renderFrame = (now) => {
    const elapsed = prefersReducedMotion ? 4.5 : (now - startTime) * 0.001;

    ["business", "data", "product", "tech"].forEach((k) => {
      const target = activeAxis === k ? 1 : 0;
      axisBoost[k] += (target - axisBoost[k]) * 0.1;
    });

    const stage = getStageCenter();

    /* Pass 1: WebGL2 Photorealistic Galaxy, Dust Lanes & Pinpoint Starfield */
    if (gl && glState) {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

      gl.useProgram(glState.prog);
      gl.bindVertexArray(glState.vao);
      gl.uniform1f(glState.uTime, elapsed);
      gl.uniform2f(glState.uRes, glCanvas.width, glCanvas.height);
      gl.uniform2f(glState.uCenter, stage.nx, 1.0 - stage.ny);
      gl.uniform1f(glState.uScroll, scrollRatio);
      gl.uniform4f(glState.uFocus, axisBoost.business, axisBoost.data, axisBoost.product, axisBoost.tech);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.bindVertexArray(null);
    }

    /* Pass 2: High-Precision Foreground Stars, Constellations, Meteors & Celestial Worlds */
    if (ctx) {
      ctx.clearRect(0, 0, viewW, viewH);

      const assembleT = prefersReducedMotion ? 1 : Math.min(1, elapsed / 1.2);
      const assembleEase = 1 - Math.pow(1 - assembleT, 3);
      const radiusBase = stage.radius * (0.88 + assembleEase * 0.12 + scrollRatio * 0.24);

      if (!glState) {
        const g = ctx.createRadialGradient(stage.px, stage.py, 20, stage.px, stage.py, radiusBase * 2.1);
        g.addColorStop(0, "rgba(230, 199, 123, 0.22)");
        g.addColorStop(0.42, "rgba(150, 114, 255, 0.14)");
        g.addColorStop(1, "rgba(12, 13, 18, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, viewW, viewH);
      }

      // Hero foreground bright stars with soft gaussian Airy glow & delicate gradient spikes
      const starPositions = skyStars.map((s) => {
        const x = s.nx * viewW;
        const y = s.ny * viewH;
        const twinkle = 0.56 + 0.44 * Math.sin(elapsed * s.speed + s.phase);
        const alpha = s.alpha * twinkle;

        const glow = ctx.createRadialGradient(x, y, 0, x, y, s.r * 3.8);
        glow.addColorStop(0, `rgba(255, 253, 248, ${Math.min(1, alpha * 1.4).toFixed(3)})`);
        glow.addColorStop(0.35, `rgba(${s.rgb}, ${(alpha * 0.55).toFixed(3)})`);
        glow.addColorStop(1, `rgba(${s.rgb}, 0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, y, s.r * 3.8, 0, Math.PI * 2);
        ctx.fill();

        if (s.diffraction) {
          const arm = s.r * 6.8;
          const hg = ctx.createLinearGradient(x - arm, y, x + arm, y);
          hg.addColorStop(0, `rgba(${s.rgb}, 0)`);
          hg.addColorStop(0.5, `rgba(${s.rgb}, ${(alpha * 0.65).toFixed(3)})`);
          hg.addColorStop(1, `rgba(${s.rgb}, 0)`);
          ctx.strokeStyle = hg;
          ctx.lineWidth = 0.75;
          ctx.beginPath();
          ctx.moveTo(x - arm, y);
          ctx.lineTo(x + arm, y);
          ctx.stroke();

          const vg = ctx.createLinearGradient(x, y - arm, x, y + arm);
          vg.addColorStop(0, `rgba(${s.rgb}, 0)`);
          vg.addColorStop(0.5, `rgba(${s.rgb}, ${(alpha * 0.65).toFixed(3)})`);
          vg.addColorStop(1, `rgba(${s.rgb}, 0)`);
          ctx.strokeStyle = vg;
          ctx.beginPath();
          ctx.moveTo(x, y - arm);
          ctx.lineTo(x, y + arm);
          ctx.stroke();
        }
        return { x, y };
      });

      // Delicate astrometric constellation filaments (tapered near star hubs)
      ctx.lineWidth = 0.65;
      constellationChains.forEach((chain, ci) => {
        const pulse = 0.035 + 0.025 * Math.sin(elapsed * 0.45 + ci * 2.1);
        for (let i = 0; i < chain.length - 1; i++) {
          const a = starPositions[chain[i]];
          const b = starPositions[chain[i + 1]];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 18) continue;
          const inset = 6 / dist;
          const lineGrad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
          lineGrad.addColorStop(0, "rgba(245, 243, 237, 0)");
          lineGrad.addColorStop(0.25, `rgba(245, 243, 237, ${pulse.toFixed(3)})`);
          lineGrad.addColorStop(0.75, `rgba(245, 243, 237, ${pulse.toFixed(3)})`);
          lineGrad.addColorStop(1, "rgba(245, 243, 237, 0)");
          ctx.strokeStyle = lineGrad;
          ctx.beginPath();
          ctx.moveTo(a.x + dx * inset, a.y + dy * inset);
          ctx.lineTo(b.x - dx * inset, b.y - dy * inset);
          ctx.stroke();
        }
      });

      // Two natural atmospheric shooting star tracks
      if (!prefersReducedMotion) {
        const meteors = [
          { cycle: 7.4, dur: 1.05, offset: 1.2, sx: 0.66, sy: 0.08, vx: -0.32, vy: 0.22, tint: "230, 199, 123" },
          { cycle: 11.8, dur: 0.92, offset: 5.8, sx: 0.38, sy: 0.11, vx: -0.24, vy: 0.19, tint: "117, 221, 213" }
        ];
        meteors.forEach((m) => {
          const mt = (elapsed + m.offset) % m.cycle;
          if (mt < m.dur) {
            const p = mt / m.dur;
            const ease = 1 - Math.pow(1 - p, 2);
            const mx = viewW * (m.sx + ease * m.vx);
            const my = viewH * (m.sy + ease * m.vy);
            const tailLen = 96 * Math.sin(p * Math.PI);
            const angle = Math.atan2(m.vy * viewH, m.vx * viewW);
            const tx = mx - Math.cos(angle) * tailLen;
            const ty = my - Math.sin(angle) * tailLen;
            const fade = Math.sin(p * Math.PI);

            const mGrad = ctx.createLinearGradient(mx, my, tx, ty);
            mGrad.addColorStop(0, `rgba(255, 253, 248, ${(0.92 * fade).toFixed(3)})`);
            mGrad.addColorStop(0.32, `rgba(${m.tint}, ${(0.48 * fade).toFixed(3)})`);
            mGrad.addColorStop(1, "rgba(150, 114, 255, 0)");

            ctx.strokeStyle = mGrad;
            ctx.lineWidth = 1.65;
            ctx.beginPath();
            ctx.moveTo(mx, my);
            ctx.lineTo(tx, ty);
            ctx.stroke();

            const headGlow = ctx.createRadialGradient(mx, my, 0, mx, my, 6);
            headGlow.addColorStop(0, `rgba(255, 253, 248, ${(0.95 * fade).toFixed(3)})`);
            headGlow.addColorStop(1, "rgba(255, 253, 248, 0)");
            ctx.fillStyle = headGlow;
            ctx.beginPath();
            ctx.arc(mx, my, 6, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      }

      // Compute Keplerian trails & back-to-front Z-sorted planetary positions
      const maxEdgeRoom = Math.max(140, viewW - stage.px - 36);
      const projectedPlanets = celestialBodies.map((body) => {
        const boost = axisBoost[body.axis];
        const dim = activeAxis && activeAxis !== body.axis ? 0.34 : 1;
        const r = Math.min(radiusBase * body.rMul * (1 + boost * 0.04), maxEdgeRoom);
        const rx = body.tiltX + scrollRatio * 0.22;
        const rz = body.tiltZ;

        // Whisper-faint full elliptical hairline
        ctx.beginPath();
        const steps = 84;
        for (let i = 0; i <= steps; i++) {
          const theta = (i / steps) * Math.PI * 2;
          const pt = projectPoint3D(Math.cos(theta) * r, Math.sin(theta) * r, 0, rx, rz, stage.px, stage.py);
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = `rgba(${body.rgb}, ${(0.045 + boost * 0.14) * dim})`;
        ctx.lineWidth = 0.75 + boost * 0.45;
        ctx.stroke();

        // Graceful trailing orbital arc wake behind moving planet
        const angle = body.phase + elapsed * body.speed;
        const dir = body.speed >= 0 ? -1 : 1;
        const trailSpan = 1.15;
        const segs = 22;
        let prevPt = projectPoint3D(Math.cos(angle) * r, Math.sin(angle) * r, 0, rx, rz, stage.px, stage.py);
        const pos = prevPt;

        for (let s = 1; s <= segs; s++) {
          const frac = s / segs;
          const a = angle + dir * frac * trailSpan;
          const pt = projectPoint3D(Math.cos(a) * r, Math.sin(a) * r, 0, rx, rz, stage.px, stage.py);
          ctx.beginPath();
          ctx.moveTo(prevPt.x, prevPt.y);
          ctx.lineTo(pt.x, pt.y);
          ctx.strokeStyle = `rgba(${body.rgb}, ${((1 - frac) * (0.28 + boost * 0.38) * dim).toFixed(3)})`;
          ctx.lineWidth = (1 - frac * 0.65) * (1.2 + boost * 0.65);
          ctx.stroke();
          prevPt = pt;
        }

        return { body, pos, boost, dim };
      });

      projectedPlanets.sort((a, b) => a.pos.z - b.pos.z);

      projectedPlanets.forEach(({ body, pos, boost, dim }) => {
        const rad = body.planetRadius * pos.scale * (1 + boost * 0.18);
        drawShadedPlanet(pos.x, pos.y, rad, body, dim, boost, body.tiltZ * 0.7);

        // Orbiting crater-lit crescent moon around Violet Giant
        if (body.hasMoon) {
          const moonA = elapsed * 0.92;
          const moonR = rad * 2.35;
          const mx = pos.x + Math.cos(moonA) * moonR;
          const my = pos.y + Math.sin(moonA) * moonR * 0.52;
          const mRad = 2.4 * pos.scale;

          const moonGrad = ctx.createRadialGradient(
            mx - mRad * 0.35,
            my - mRad * 0.35,
            mRad * 0.1,
            mx,
            my,
            mRad
          );
          moonGrad.addColorStop(0, `rgba(255, 252, 245, ${0.95 * dim})`);
          moonGrad.addColorStop(0.55, `rgba(195, 190, 215, ${0.88 * dim})`);
          moonGrad.addColorStop(1, `rgba(18, 16, 28, ${0.96 * dim})`);
          ctx.fillStyle = moonGrad;
          ctx.beginPath();
          ctx.arc(mx, my, mRad, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    }
  };

  const loop = (now) => {
    if (!isVisible || document.hidden) {
      rafId = null;
      return;
    }
    renderFrame(now);
    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(loop);
    }
  };

  const startLoop = () => {
    if (prefersReducedMotion) {
      renderFrame(performance.now());
      return;
    }
    if (!rafId && isVisible && !document.hidden) {
      rafId = window.requestAnimationFrame(loop);
    }
  };

  const observer = new IntersectionObserver((entries) => {
    isVisible = entries[0].isIntersecting;
    if (isVisible) startLoop();
    else if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }, { threshold: 0.05 });
  observer.observe(heroSection);

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && isVisible) startLoop();
  });

  startLoop();

  window.addEventListener("pagehide", () => {
    if (rafId) window.cancelAnimationFrame(rafId);
    resizeObserver.disconnect();
    observer.disconnect();
    if (gl && glState) {
      gl.deleteBuffer(glState.buf);
      gl.deleteVertexArray(glState.vao);
      gl.deleteProgram(glState.prog);
      gl.deleteShader(glState.vs);
      gl.deleteShader(glState.fs);
    }
  });

  return { setFocusAxis };
}
