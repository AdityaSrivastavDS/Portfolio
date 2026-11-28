/* ==========================================================================
   AMBIENT COSMOS — Offscreen-Cached Deep-Space Nebulae, Galaxies & Starfields
   Autonomous, offscreen-suspended via IntersectionObserver, zero cursor links
   ========================================================================== */

export function initAmbientCosmos() {
  const sections = [
    ...document.querySelectorAll(
      "section.surface-obsidian:not(#home), section.surface-charcoal, main.error-hero"
    )
  ];
  if (!sections.length) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const instances = [];

  // Authentic stellar blackbody temperatures harmonized with brand palette
  const starPalette = [
    "248, 245, 238", // Ivory F-type
    "196, 224, 255", // Cool Blue-White B/A
    "235, 206, 134", // Champagne Gold G-type
    "134, 224, 217", // Soft Aqua OB cluster
    "168, 146, 255", // Celestial Violet
    "255, 162, 130"  // Warm Amber K/M
  ];

  const prng = (seed) => {
    const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453123;
    return x - Math.floor(x);
  };

  sections.forEach((section, secIdx) => {
    const canvas = document.createElement("canvas");
    canvas.className = "cosmos-bg";
    canvas.setAttribute("aria-hidden", "true");
    section.prepend(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const backdropCanvas = document.createElement("canvas");
    const bCtx = backdropCanvas.getContext("2d");

    let width = 1;
    let height = 1;
    let dpr = 1;
    let isVisible = false;
    let rafId = null;

    // 115 foreground multi-depth scintillating stars
    const starCount = 115;
    const stars = Array.from({ length: starCount }, (_, i) => {
      const s = (secIdx + 1) * 149 + i * 31;
      const depth = i % 3;
      const mag = Math.pow(prng(s + 3), 2.4);
      return {
        nx: prng(s + 1),
        ny: prng(s + 2),
        r: depth === 2 ? 1.0 + mag * 1.25 : 0.55 + mag * 0.85,
        rgb: starPalette[Math.floor(prng(s + 4) * starPalette.length)],
        baseAlpha: depth === 2 ? 0.45 + mag * 0.45 : 0.24 + mag * 0.34,
        twinkleSpeed: 0.45 + prng(s + 5) * 1.45,
        twinklePhase: prng(s + 6) * Math.PI * 2,
        driftX: (depth + 1) * (secIdx % 2 === 0 ? -0.95 : 0.95) * (0.4 + prng(s + 7) * 0.6),
        driftY: -(depth + 1) * (0.55 + prng(s + 8) * 0.55),
        halo: depth === 2 || mag > 0.45,
        diffraction: depth === 2 && i % 16 === 0
      };
    });

    const constellations = [
      [4, 15, 27, 41],
      [52, 66, 78, 91]
    ];

    // Subtle astronomical landmark per section (distant ringed world / crescent exoplanet)
    const moonSeed = prng((secIdx + 1) * 71);
    const hasRinged = section.classList.contains("error-hero") || secIdx % 2 === 1;
    const moonAnchor = {
      nx: secIdx % 2 === 0 ? 0.88 + moonSeed * 0.04 : 0.09 + moonSeed * 0.05,
      ny: section.classList.contains("error-hero") ? 0.24 : 0.16 + prng((secIdx + 1) * 93) * 0.08,
      rad: section.classList.contains("error-hero") ? 17 : 12 + Math.round(moonSeed * 5),
      tint: secIdx % 2 === 0 ? "150, 114, 255" : "230, 199, 123",
      hasRinged
    };

    const buildBackdrop = () => {
      if (!bCtx || width < 2 || height < 2) return;
      backdropCanvas.width = Math.floor(width * dpr);
      backdropCanvas.height = Math.floor(height * dpr);
      bCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bCtx.clearRect(0, 0, width, height);

      // Luminous Milky Way cirrus clouds sweeping organically across the deep-space section
      const flip = secIdx % 2 === 0 ? 1 : -1;
      const cloudCount = 9;
      for (let c = 0; c < cloudCount; c++) {
        const t = c / (cloudCount - 1);
        const cx = width * (flip > 0 ? 0.08 + t * 0.84 : 0.92 - t * 0.84);
        const cy = height * (0.14 + t * 0.72 + (prng(secIdx * 31 + c) - 0.5) * 0.22);
        const r = Math.max(width, height) * (0.24 + prng(c + secIdx * 7) * 0.18);

        const g = bCtx.createRadialGradient(cx, cy, r * 0.04, cx, cy, r);
        if (c % 3 === 0) {
          g.addColorStop(0, "rgba(150, 114, 255, 0.115)");
          g.addColorStop(0.45, "rgba(78, 66, 156, 0.055)");
        } else if (c % 3 === 1) {
          g.addColorStop(0, "rgba(117, 221, 213, 0.09)");
          g.addColorStop(0.45, "rgba(38, 76, 98, 0.04)");
        } else {
          g.addColorStop(0, "rgba(230, 199, 123, 0.075)");
          g.addColorStop(0.48, "rgba(195, 110, 82, 0.032)");
        }
        g.addColorStop(1, "rgba(12, 13, 18, 0)");
        bCtx.fillStyle = g;
        bCtx.fillRect(0, 0, width, height);
      }

      // Organic dark cosmic dust rifts carving natural structure through the nebula band
      for (let d = 0; d < 5; d++) {
        const dx = width * (0.16 + prng(secIdx * 53 + d) * 0.68);
        const dy = height * (0.18 + prng(secIdx * 67 + d) * 0.64);
        const dr = Math.max(width, height) * (0.12 + prng(d + 9) * 0.10);
        const dg = bCtx.createRadialGradient(dx, dy, dr * 0.05, dx, dy, dr);
        dg.addColorStop(0, "rgba(9, 10, 15, 0.65)");
        dg.addColorStop(1, "rgba(9, 10, 15, 0)");
        bCtx.fillStyle = dg;
        bCtx.fillRect(0, 0, width, height);
      }

      // Subtle distant inclined Andromeda-like micro-galaxy glow tucked safely in deep background
      if (width >= 720) {
        const gx = width * (secIdx % 2 === 0 ? 0.14 : 0.85);
        const gy = height * 0.72;
        bCtx.save();
        bCtx.translate(gx, gy);
        bCtx.rotate(secIdx % 2 === 0 ? -0.45 : 0.42);
        bCtx.scale(1.0, 0.42);
        const gDisk = bCtx.createRadialGradient(0, 0, 2, 0, 0, 74);
        gDisk.addColorStop(0, "rgba(255, 248, 228, 0.34)");
        gDisk.addColorStop(0.22, "rgba(230, 199, 123, 0.18)");
        gDisk.addColorStop(0.55, "rgba(150, 114, 255, 0.10)");
        gDisk.addColorStop(1, "rgba(12, 13, 18, 0)");
        bCtx.fillStyle = gDisk;
        bCtx.beginPath();
        bCtx.arc(0, 0, 74, 0, Math.PI * 2);
        bCtx.fill();
        bCtx.restore();
      }

      // 420 crisp resolved background stars cached statically (realistic stellar magnitudes)
      const dustStars = 420;
      for (let i = 0; i < dustStars; i++) {
        const s = (secIdx + 5) * 409 + i * 19;
        const sx = prng(s + 1) * width;
        const sy = prng(s + 2) * height;
        const mag = Math.pow(prng(s + 3), 2.5);
        const sr = 0.4 + mag * 0.85;
        const alpha = 0.18 + mag * 0.52;
        const rgb = starPalette[Math.floor(prng(s + 5) * starPalette.length)];
        if (mag > 0.55) {
          const mg = bCtx.createRadialGradient(sx, sy, 0, sx, sy, sr * 3.0);
          mg.addColorStop(0, `rgba(255, 253, 248, ${(alpha * 1.1).toFixed(3)})`);
          mg.addColorStop(0.45, `rgba(${rgb}, ${(alpha * 0.42).toFixed(3)})`);
          mg.addColorStop(1, `rgba(${rgb}, 0)`);
          bCtx.fillStyle = mg;
          bCtx.beginPath();
          bCtx.arc(sx, sy, sr * 3.0, 0, Math.PI * 2);
          bCtx.fill();
        } else {
          bCtx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
          bCtx.beginPath();
          bCtx.arc(sx, sy, sr, 0, Math.PI * 2);
          bCtx.fill();
        }
      }
    };

    const resize = () => {
      const rect = section.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const bw = Math.floor(width * dpr);
      const bh = Math.floor(height * dpr);
      if (canvas.width !== bw || canvas.height !== bh) {
        canvas.width = bw;
        canvas.height = bh;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        buildBackdrop();
      }
    };

    const drawPlanetBody = (mx, my, mr, tint, ringed) => {
      const mHalo = ctx.createRadialGradient(mx, my, mr * 0.3, mx, my, mr * 2.9);
      mHalo.addColorStop(0, `rgba(${tint}, 0.18)`);
      mHalo.addColorStop(1, "rgba(12, 13, 18, 0)");
      ctx.fillStyle = mHalo;
      ctx.beginPath();
      ctx.arc(mx, my, mr * 2.9, 0, Math.PI * 2);
      ctx.fill();

      if (ringed) {
        ctx.save();
        ctx.translate(mx, my);
        ctx.rotate(-0.34);
        ctx.beginPath();
        ctx.ellipse(0, 0, mr * 2.25, mr * 0.62, 0, Math.PI, Math.PI * 2);
        ctx.strokeStyle = `rgba(${tint}, 0.32)`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.restore();
      }

      const mBody = ctx.createRadialGradient(mx - mr * 0.42, my - mr * 0.42, mr * 0.08, mx, my, mr);
      mBody.addColorStop(0, "rgba(255, 250, 240, 0.56)");
      mBody.addColorStop(0.45, `rgba(${tint}, 0.42)`);
      mBody.addColorStop(0.8, "rgba(14, 15, 22, 0.72)");
      mBody.addColorStop(1, "rgba(8, 9, 14, 0.94)");
      ctx.fillStyle = mBody;
      ctx.beginPath();
      ctx.arc(mx, my, mr, 0, Math.PI * 2);
      ctx.fill();

      if (ringed) {
        ctx.save();
        ctx.translate(mx, my);
        ctx.rotate(-0.34);
        ctx.beginPath();
        ctx.ellipse(0, 0, mr * 2.25, mr * 0.62, 0, 0, Math.PI);
        ctx.strokeStyle = `rgba(${tint}, 0.52)`;
        ctx.lineWidth = 1.7;
        ctx.stroke();
        ctx.restore();
      }
    };

    const draw = (now) => {
      const t = prefersReducedMotion ? 2.4 : now * 0.001;
      ctx.clearRect(0, 0, width, height);

      if (backdropCanvas.width > 0) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.drawImage(backdropCanvas, 0, 0);
        ctx.restore();
      }

      if (width >= 640) {
        drawPlanetBody(
          width * moonAnchor.nx,
          height * moonAnchor.ny,
          moonAnchor.rad,
          moonAnchor.tint,
          moonAnchor.hasRinged
        );
      }

      const coords = stars.map((s) => {
        const x = (((s.nx * width + t * s.driftX) % width) + width) % width;
        const y = (((s.ny * height + t * s.driftY) % height) + height) % height;
        const pulse = 0.56 + 0.44 * Math.sin(t * s.twinkleSpeed + s.twinklePhase);
        return { x, y, alpha: s.baseAlpha * pulse, s };
      });

      // Delicate astrometric constellation lines fading softly near stars
      ctx.lineWidth = 0.65;
      constellations.forEach((chain, ci) => {
        const cPulse = 0.042 + 0.025 * Math.sin(t * 0.4 + ci * 1.9);
        for (let i = 0; i < chain.length - 1; i++) {
          const a = coords[chain[i] % coords.length];
          const b = coords[chain[i + 1] % coords.length];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 18 || dist > width * 0.48) continue;
          const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
          grad.addColorStop(0, "rgba(245, 243, 237, 0)");
          grad.addColorStop(0.28, `rgba(245, 243, 237, ${cPulse.toFixed(3)})`);
          grad.addColorStop(0.72, `rgba(245, 243, 237, ${cPulse.toFixed(3)})`);
          grad.addColorStop(1, "rgba(245, 243, 237, 0)");
          ctx.strokeStyle = grad;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      });

      coords.forEach(({ x, y, alpha, s }) => {
        if (s.halo) {
          const glow = ctx.createRadialGradient(x, y, 0, x, y, s.r * 3.5);
          glow.addColorStop(0, `rgba(255, 253, 248, ${Math.min(1, alpha * 1.3).toFixed(3)})`);
          glow.addColorStop(0.4, `rgba(${s.rgb}, ${(alpha * 0.52).toFixed(3)})`);
          glow.addColorStop(1, `rgba(${s.rgb}, 0)`);
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(x, y, s.r * 3.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(${s.rgb}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }

        if (s.diffraction) {
          const arm = s.r * 5.2;
          const hg = ctx.createLinearGradient(x - arm, y, x + arm, y);
          hg.addColorStop(0, `rgba(${s.rgb}, 0)`);
          hg.addColorStop(0.5, `rgba(${s.rgb}, ${(alpha * 0.65).toFixed(3)})`);
          hg.addColorStop(1, `rgba(${s.rgb}, 0)`);
          ctx.strokeStyle = hg;
          ctx.lineWidth = 0.7;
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
      });

      if (!prefersReducedMotion) {
        const cycle = 8.8;
        const localT = (t + secIdx * 3.4) % cycle;
        if (localT < 1.05) {
          const p = localT / 1.05;
          const ease = 1 - Math.pow(1 - p, 2);
          const dir = secIdx % 2 === 0 ? -1 : 1;
          const startX = dir < 0 ? width * 0.76 : width * 0.22;
          const sx = startX + dir * width * 0.30 * ease;
          const sy = height * (0.08 + 0.22 * ease);
          const fade = Math.sin(p * Math.PI);
          const tailLen = 92 * fade;
          const tx = sx - dir * tailLen * 0.84;
          const ty = sy - tailLen * 0.54;

          const grad = ctx.createLinearGradient(sx, sy, tx, ty);
          grad.addColorStop(0, `rgba(255, 252, 245, ${(0.88 * fade).toFixed(3)})`);
          grad.addColorStop(0.35, `rgba(230, 199, 123, ${(0.45 * fade).toFixed(3)})`);
          grad.addColorStop(1, "rgba(117, 221, 213, 0)");

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(tx, ty);
          ctx.stroke();
        }
      }
    };

    const loop = (now) => {
      if (!isVisible || document.hidden) {
        rafId = null;
        return;
      }
      draw(now);
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const start = () => {
      resize();
      if (prefersReducedMotion) {
        draw(2400);
        return;
      }
      if (!rafId && isVisible && !document.hidden) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (prefersReducedMotion || isVisible) draw(performance.now());
    });
    ro.observe(section);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible) start();
        else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { threshold: 0.02 }
    );
    io.observe(section);

    instances.push({ ro, io, getRaf: () => rafId, start, isVis: () => isVisible });
  });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      instances.forEach((inst) => {
        if (inst.isVis()) inst.start();
      });
    }
  });

  window.addEventListener("pagehide", () => {
    instances.forEach((inst) => {
      if (inst.getRaf()) window.cancelAnimationFrame(inst.getRaf());
      inst.ro.disconnect();
      inst.io.disconnect();
    });
  });
}
