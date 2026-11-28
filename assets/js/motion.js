/* ==========================================================================
   MOTION CHOREOGRAPHY ENGINE
   Scroll-progress bar, adaptive header polarity, counters, timeline spine & reveals
   ========================================================================== */

import { initAmbientCosmos } from "./cosmos.js";

export function initMobileDrawer() {
  const toggleBtn = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (!toggleBtn || !drawer) return;

  const setOpen = (open) => {
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    toggleBtn.setAttribute("aria-expanded", String(open));
    toggleBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    document.body.style.overflow = open ? "hidden" : "";
  };

  toggleBtn.addEventListener("click", () => {
    setOpen(!drawer.classList.contains("is-open"));
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) {
      setOpen(false);
      toggleBtn.focus();
    }
  });
}

export function initMotionEngine() {
  initAmbientCosmos();
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header = document.getElementById("site-header");
  const progressBar = document.getElementById("scroll-progress-bar");
  const scrollTopBtn = document.getElementById("scroll-top");
  const timelineRailFill = document.getElementById("timeline-rail-fill");
  const experienceSection = document.getElementById("experience");
  const navLinks = [...document.querySelectorAll(".site-nav a[data-nav]")];
  const parallaxTargets = [...document.querySelectorAll("[data-parallax]")];

  /* 1. Reveal Choreography */
  const revealTargets = [...document.querySelectorAll("[data-reveal]")];
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => el.classList.add("is-revealed"));
  } else {
    const revealObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = Number(entry.target.dataset.revealDelay || 0);
        if (delay > 0) {
          window.setTimeout(() => entry.target.classList.add("is-revealed"), delay);
        } else {
          entry.target.classList.add("is-revealed");
        }
        revealObs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    revealTargets.forEach((el) => revealObs.observe(el));
  }

  /* 2. Animated Numerical Counters */
  const counters = [...document.querySelectorAll("[data-counter]")];
  const formatValue = (n) => new Intl.NumberFormat("en-US").format(Math.round(n));

  const animateCounter = (el) => {
    const target = Number(el.dataset.counter || 0);
    const suffix = el.dataset.suffix || "";
    if (prefersReducedMotion) {
      el.textContent = `${formatValue(target)}${suffix}`;
      return;
    }

    const duration = 680;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = `${formatValue(target * eased)}${suffix}`;
      if (p < 1) window.requestAnimationFrame(tick);
      else el.textContent = `${formatValue(target)}${suffix}`;
    };
    window.requestAnimationFrame(tick);
  };

  if (counters.length) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      counters.forEach(animateCounter);
    } else {
      const counterObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target);
          counterObs.unobserve(entry.target);
        });
      }, { threshold: 0.35 });
      counters.forEach((el) => counterObs.observe(el));
    }
  }

  /* 3. Scroll-Linked Progress, Adaptive Header Surface & Timeline Spine */
  const surfaceSections = [...document.querySelectorAll("[data-nav-surface]")];
  const navTrackedSections = [...document.querySelectorAll("section[data-nav-target]")];

  let ticking = false;
  const syncOnScroll = () => {
    ticking = false;
    const y = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    if (progressBar) {
      progressBar.style.transform = `scaleX(${Math.min(1, y / maxScroll)})`;
    }

    if (header) {
      header.classList.toggle("is-scrolled", y > 28);

      // Detect surface polarity right behind header center (y ~ 48px)
      const probeY = 52;
      let detectedTone = "dark";
      for (const sec of surfaceSections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          detectedTone = sec.dataset.navSurface || "dark";
          break;
        }
      }
      header.setAttribute("data-nav-tone", detectedTone);
    }

    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle("is-visible", y > 540);
    }

    // Active nav link highlight
    if (navLinks.length && navTrackedSections.length) {
      const probe = window.innerHeight * 0.35;
      let activeId = "";
      for (const sec of navTrackedSections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probe && rect.bottom >= probe) {
          activeId = sec.dataset.navTarget || sec.id;
          break;
        }
      }
      navLinks.forEach((link) => {
        const target = link.dataset.nav;
        link.classList.toggle("is-active", Boolean(activeId && target === activeId));
      });
    }

    // Experience timeline vertical fill progress
    if (timelineRailFill && experienceSection) {
      const rect = experienceSection.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight * 0.35);
      const p = Math.max(0.12, Math.min(1, (window.innerHeight * 0.55 - rect.top) / total));
      timelineRailFill.style.transform = `scaleY(${p})`;
    }

    // Subtle portrait parallax
    if (!prefersReducedMotion && parallaxTargets.length) {
      parallaxTargets.forEach((el) => {
        const speed = Number(el.dataset.parallax || 0.08);
        const rect = el.getBoundingClientRect();
        const offset = (window.innerHeight * 0.5 - (rect.top + rect.height * 0.5)) * speed;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.06)`;
      });
    }
  };

  const requestSync = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(syncOnScroll);
    }
  };

  window.addEventListener("scroll", requestSync, { passive: true });
  window.addEventListener("resize", requestSync, { passive: true });
  syncOnScroll();

  /* 4. Magnetic Tactile CTA Buttons (Desktop fine pointer only) */
  if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".btn--magnetic").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }
}

export function observeNewReveals(scope = document) {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = [...scope.querySelectorAll("[data-reveal]:not(.is-revealed)")];
  if (!targets.length) return;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-revealed"));
    return;
  }

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-revealed");
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.04, rootMargin: "140px 0px" });

  targets.forEach((el) => obs.observe(el));
}
