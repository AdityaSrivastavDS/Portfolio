/* ==========================================================================
   MAIN PORTFOLIO CONTROLLER
   Orchestrates interactive modules across index.html
   ========================================================================== */

import {
  PROFILE,
  FOUR_PERSPECTIVES,
  PROSPECTA_LIFECYCLE,
  EXPERIENCES,
  ECOSYSTEM_DOMAINS,
  COMMUNITY_ROLES,
  FLAGSHIP_TELEMETRY
} from "./data.js";
import { initHeroIntelligenceCore } from "./hero-core-3d.js";
import { initMotionEngine, initMobileDrawer, observeNewReveals } from "./motion.js";

const qs = (sel, scope = document) => scope.querySelector(sel);
const qsa = (sel, scope = document) => [...scope.querySelectorAll(sel)];

const ICONS = {
  arrowRight: `<svg class="icon-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  external: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.13-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.68 1.25 3.34.96.1-.74.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.4-5.26 5.68.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`,
  chevron: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`
};

// Mobile drawer managed via shared motion.js module

/* ---------------- 2. About: Four Perspectives Convergence ---------------- */
function initAboutConvergence() {
  const tabsWrap = qs("#perspective-tabs");
  const panelWrap = qs("#perspective-panel");
  if (!tabsWrap || !panelWrap) return;

  let activeIndex = 0;

  const renderPanel = (idx) => {
    const p = FOUR_PERSPECTIVES[idx];
    qsa(".perspective-tab", tabsWrap).forEach((tab, i) => {
      const selected = i === idx;
      tab.classList.toggle("is-active", selected);
      tab.setAttribute("aria-selected", String(selected));
    });

    const accents = {
      gold: "#E6C77B",
      aqua: "#75DDD5",
      violet: "#9672FF",
      coral: "#FF805D"
    };

    panelWrap.innerHTML = `
      <div>
        <span class="perspective-panel__eyebrow">${p.index} · ${p.subtitle}</span>
        <h3 class="perspective-panel__title">${p.title}</h3>
        <p class="perspective-panel__statement">${p.statement}</p>
        <ul class="perspective-panel__list">
          ${p.practice.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
      <div class="convergence-diagram" aria-label="Interconnected perspective model">
        <svg viewBox="0 0 280 220" role="img" aria-label="${p.title} connected to ${p.connectsTo.join(" and ")}">
          <defs>
            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="${accents[p.accent]}" stop-opacity="0.45"/>
              <stop offset="100%" stop-color="${accents[p.accent]}" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <circle cx="140" cy="110" r="88" fill="url(#coreGlow)"/>
          <line x1="140" y1="36" x2="225" y2="110" stroke="rgba(245,243,237,0.22)" stroke-width="1.4"/>
          <line x1="225" y1="110" x2="140" y2="184" stroke="rgba(245,243,237,0.22)" stroke-width="1.4"/>
          <line x1="140" y1="184" x2="55" y2="110" stroke="rgba(245,243,237,0.22)" stroke-width="1.4"/>
          <line x1="55" y1="110" x2="140" y2="36" stroke="rgba(245,243,237,0.22)" stroke-width="1.4"/>
          <line x1="140" y1="36" x2="140" y2="184" stroke="rgba(245,243,237,0.12)" stroke-dasharray="3 4"/>
          <line x1="55" y1="110" x2="225" y2="110" stroke="rgba(245,243,237,0.12)" stroke-dasharray="3 4"/>

          <circle cx="140" cy="110" r="22" fill="#171923" stroke="${accents[p.accent]}" stroke-width="2"/>
          <text x="140" y="114" text-anchor="middle" fill="#F5F3ED" font-size="10" font-family="monospace" font-weight="700">CORE</text>

          ${[
            { label: "BUSINESS", x: 140, y: 36, match: "business", col: "#E6C77B" },
            { label: "DATA", x: 225, y: 110, match: "data", col: "#75DDD5" },
            { label: "PRODUCT", x: 140, y: 184, match: "product", col: "#9672FF" },
            { label: "TECH", x: 55, y: 110, match: "technology", col: "#FF805D" }
          ].map((node) => {
            const active = node.match === p.id;
            return `
              <g>
                <circle cx="${node.x}" cy="${node.y}" r="${active ? 16 : 10}" fill="${active ? node.col : "#171923"}" stroke="${node.col}" stroke-width="2"/>
                <text x="${node.x}" y="${node.y + (node.y < 100 ? -20 : node.y > 140 ? 28 : 24)}" text-anchor="middle" fill="${active ? "#F5F3ED" : "#A5A9B8"}" font-size="9.5" font-family="monospace" font-weight="${active ? "700" : "500"}">${node.label}</text>
              </g>
            `;
          }).join("")}
        </svg>
      </div>
    `;
  };

  tabsWrap.innerHTML = FOUR_PERSPECTIVES.map((p, idx) => `
    <button class="perspective-tab ${idx === 0 ? "is-active" : ""}" type="button" role="tab" aria-selected="${idx === 0}" data-idx="${idx}">
      <span class="perspective-tab__num">${p.index}</span>
      <span class="perspective-tab__label">${p.title}</span>
    </button>
  `).join("");

  tabsWrap.addEventListener("click", (e) => {
    const btn = e.target.closest(".perspective-tab");
    if (!btn) return;
    activeIndex = Number(btn.dataset.idx);
    renderPanel(activeIndex);
  });

  renderPanel(0);
}

/* ---------------- 3. Experience: Prospecta Lifecycle & Timeline ---------------- */
function initExperienceSection() {
  const lifecycleSteps = qs("#lifecycle-steps");
  const lifecycleDetail = qs("#lifecycle-detail");
  const timelineWrap = qs("#experience-timeline");

  if (lifecycleSteps && lifecycleDetail) {
    const renderStage = (idx) => {
      const stage = PROSPECTA_LIFECYCLE[idx];
      qsa(".lifecycle-step", lifecycleSteps).forEach((btn, i) => {
        btn.classList.toggle("is-active", i === idx);
        btn.setAttribute("aria-pressed", String(i === idx));
      });
      lifecycleDetail.innerHTML = `
        <p><strong style="color:var(--accent-gold);font-family:var(--font-mono);margin-right:0.8rem;">PHASE ${stage.step} · ${stage.phase.toUpperCase()}</strong> ${stage.summary}</p>
        <div class="lifecycle-artifacts">
          ${stage.artifacts.map((a) => `<span class="artifact-pill">${a}</span>`).join("")}
        </div>
      `;
    };

    lifecycleSteps.innerHTML = PROSPECTA_LIFECYCLE.map((stage, idx) => `
      <button class="lifecycle-step ${idx === 0 ? "is-active" : ""}" type="button" data-stage="${idx}" aria-pressed="${idx === 0}">
        <span class="lifecycle-step__num">${stage.step}</span>
        <span class="lifecycle-step__name">${stage.phase}</span>
      </button>
    `).join("");

    lifecycleSteps.addEventListener("click", (e) => {
      const btn = e.target.closest(".lifecycle-step");
      if (!btn) return;
      renderStage(Number(btn.dataset.stage));
    });

    renderStage(0);
  }

  if (timelineWrap) {
    timelineWrap.innerHTML = `
      <div class="timeline-rail" aria-hidden="true">
        <div class="timeline-rail__fill" id="timeline-rail-fill"></div>
      </div>
      ${EXPERIENCES.map((exp, idx) => `
        <article class="exp-card ${idx < 2 ? "exp-card--featured" : ""}" data-reveal>
          <div class="exp-card__head">
            <div>
              <div class="exp-card__company">
                <span>${exp.company}</span>
                <span class="exp-card__badge">${exp.badge}</span>
              </div>
              <h3 class="exp-card__role">${exp.role}</h3>
            </div>
            <div class="exp-card__meta">
              ${exp.period}
              <span>${exp.location} · ${exp.track}</span>
            </div>
          </div>
          <p class="exp-card__summary">${exp.summary}</p>
          <ul class="exp-card__points">
            ${exp.highlights.map((pt) => `<li>${pt}</li>`).join("")}
          </ul>
          <div class="exp-card__footer">
            <div class="tag-row">
              ${exp.tags.map((t) => `<span class="tag-pill">${t}</span>`).join("")}
            </div>
            ${exp.credentialUrl ? `<a class="case-link" href="${exp.credentialUrl}" target="_blank" rel="noopener">Verified Credential ${ICONS.external}</a>` : ""}
          </div>
        </article>
      `).join("")}
    `;
    observeNewReveals(timelineWrap);
  }
}

/* ---------------- 4. Work: Case Studies Exhibition ---------------- */
function getProjectContribution(project) {
  if (project.contribution) return project.contribution;
  const roleMap = {
    "Excel Dashboard": "Designed the structured Power Query data model, KPI hierarchy, and executive reporting tabs.",
    "ML / Computer Vision": "Engineered the OpenCV & CNN posture-detection pipeline, alert logging, and evaluation workflow.",
    "NLP / Product Analytics": "Built and deployed the Flask web service integrating sentiment classification and opinion charts.",
    "BI Dashboard": "Modeled sales & customer behavior tables and architected interactive Power BI executive views.",
    "NLP / Responsible AI": "Preprocessed sensitive text inputs, engineered NLP features, and validated Scikit-learn classifiers.",
    "AI Product Prototype": "Architected multilingual UX flows, conversational chatbot integration, and Three.js 3D exhibit viewer.",
    "Sports Analytics / BI": "Constructed multi-role player evaluation metrics and DAX comparison views in Power BI."
  };
  return roleMap[project.role] || `End-to-end architecture, implementation, and verification across ${project.category}.`;
}

function getSignalBadge(project) {
  const map = {
    "SAP Ariba Adoption Intelligence & Procurement Transformation": "48 KPIs · 8,640 Simulated Records",
    "PoseGuard": "80+ Safety Events Logged",
    "Amazon Product Reviews Sentiment Analyzer": "Live Production App",
    "Ecommerce Sales Dashboard": "Executive Power BI Model",
    "Mental Health Sentiment Analysis": "Responsible NLP Pipeline",
    "Multilingual Chatbot Ticket Booking System": "Live 3D & AI Web App",
    "Cricket Best 11 Analysis Dashboard": "Multi-Role DAX Scoring"
  };
  return map[project.name] || project.role || project.category;
}

async function initWorkExhibition() {
  const filtersWrap = qs("#work-filters");
  const gridWrap = qs("#work-exhibition");
  if (!filtersWrap || !gridWrap) return;

  let projects = [];
  try {
    const res = await fetch("./projects/projects.json", { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to fetch projects.json");
    projects = await res.json();
  } catch (err) {
    console.warn("Using fallback project summary:", err);
    return;
  }

  const filterDefs = [
    { label: "Featured", value: "featured" },
    { label: "Enterprise & BI", value: "data" },
    { label: "AI & ML", value: "ml" },
    { label: "Product Builds", value: "product" }
  ];

  const getCount = (val) => projects.filter((p) => Array.isArray(p.focus) && p.focus.includes(val)).length;

  filtersWrap.innerHTML = filterDefs.map((f, idx) => `
    <button class="filter-pill ${idx === 0 ? "is-active" : ""}" type="button" data-filter="${f.value}" aria-pressed="${idx === 0}">
      <span>${f.label}</span>
      <span class="filter-pill__count">${getCount(f.value)}</span>
    </button>
  `).join("");

  let activeTelemetryTab = "exec";

  const renderFlagshipTelemetry = () => {
    const tab = FLAGSHIP_TELEMETRY.tabs.find((t) => t.id === activeTelemetryTab) || FLAGSHIP_TELEMETRY.tabs[0];
    return `
      <div class="flagship-telemetry" id="flagship-telemetry">
        <div class="telemetry-tabs">
          <span style="font-family:var(--font-mono);font-size:1.1rem;color:var(--accent-gold);letter-spacing:0.08em;text-transform:uppercase;">Workbook Preview Diagnostics</span>
          <div class="telemetry-tab-group" role="tablist">
            ${FLAGSHIP_TELEMETRY.tabs.map((t) => `
              <button class="telemetry-tab ${t.id === activeTelemetryTab ? "is-active" : ""}" type="button" data-telemetry-tab="${t.id}" role="tab" aria-selected="${t.id === activeTelemetryTab}">${t.label}</button>
            `).join("")}
          </div>
        </div>
        <div class="telemetry-kpis">
          ${tab.kpis.map((k) => `
            <div class="telemetry-kpi">
              <strong>${k.value}</strong>
              <span><b style="color:#F5F3ED;font-weight:600;">${k.label}</b><br>${k.sub}</span>
            </div>
          `).join("")}
        </div>
        <p class="telemetry-note">${FLAGSHIP_TELEMETRY.note} ${tab.insight}</p>
      </div>
    `;
  };

  const renderExhibition = (filterVal = "featured") => {
    const selected = projects.filter((p) => Array.isArray(p.focus) && p.focus.includes(filterVal)).slice(0, 7);

    gridWrap.innerHTML = selected.map((project, idx) => {
      const isFlagship = idx === 0 && project.image === "executive";
      let spanClass = "case-exhibit--half";
      if (isFlagship) spanClass = "case-exhibit--flagship";
      else if (idx === 1 || (idx === 0 && !isFlagship)) spanClass = "case-exhibit--wide";
      else if (idx === 2) spanClass = "case-exhibit--tall";

      const imgWebp = `./assets/images/projects/${project.image}.webp`;
      const imgPng = `./assets/images/projects/${project.image}.png`;
      const contribution = getProjectContribution(project);

      return `
        <article class="case-exhibit ${spanClass}" data-reveal>
          <div class="case-exhibit__media">
            <span class="case-exhibit__type-badge">${project.role || project.category}</span>
            <picture>
              <source srcset="${imgWebp}" type="image/webp">
              <img src="${imgPng}" alt="${project.name} — ${project.category} preview" loading="${idx === 0 ? "eager" : "lazy"}" onerror="this.onerror=null;this.src='./projects/st.png';">
            </picture>
            ${isFlagship ? renderFlagshipTelemetry() : ""}
          </div>
          <div class="case-exhibit__body">
            <div>
              <div class="case-exhibit__header">
                <span class="case-exhibit__domain">${String(idx + 1).padStart(2, "0")} · ${project.category}</span>
                <span class="case-exhibit__signal">${getSignalBadge(project)}</span>
              </div>
              <h3 class="case-exhibit__title">${project.name}</h3>
              <p class="case-exhibit__summary">${project.summary || project.desc}</p>
            </div>

            <div class="case-breakdown">
              <div class="case-breakdown__row">
                <strong>Problem</strong>
                <p>${project.problem}</p>
              </div>
              <div class="case-breakdown__row">
                <strong>My Contribution</strong>
                <p>${contribution}</p>
              </div>
              <div class="case-breakdown__row case-breakdown__extra" ${isFlagship ? "" : "hidden"}>
                <strong>Approach &amp; Method</strong>
                <p>${project.approach}</p>
              </div>
              <div class="case-breakdown__row">
                <strong>Result &amp; Demonstrated Capabilities</strong>
                <p>${project.impact}</p>
              </div>
            </div>

            ${!isFlagship ? `<button class="case-details-toggle" type="button" aria-expanded="false"><span>Inspect Approach &amp; Method</span>${ICONS.chevron}</button>` : ""}

            <footer class="case-exhibit__footer">
              <div class="tag-row">
                ${(project.stack || []).slice(0, 5).map((tag) => `<span class="tag-pill">${tag}</span>`).join("")}
              </div>
              <div class="case-links">
                ${project.links?.view ? `<a class="case-link case-link--live" href="${project.links.view}" target="_blank" rel="noopener">Live Demo ${ICONS.external}</a>` : ""}
                ${project.links?.code ? `<a class="case-link" href="${project.links.code}" target="_blank" rel="noopener">${ICONS.github} Source Code</a>` : ""}
              </div>
            </footer>
          </div>
        </article>
      `;
    }).join("");

    observeNewReveals(gridWrap);
  };

  filtersWrap.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    qsa(".filter-pill", filtersWrap).forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    renderExhibition(btn.dataset.filter);
  });

  gridWrap.addEventListener("click", (e) => {
    const telBtn = e.target.closest("[data-telemetry-tab]");
    if (telBtn) {
      activeTelemetryTab = telBtn.dataset.telemetryTab;
      const host = qs("#flagship-telemetry");
      if (host) host.outerHTML = renderFlagshipTelemetry();
      return;
    }

    const expandBtn = e.target.closest(".case-details-toggle");
    if (expandBtn) {
      const card = expandBtn.closest(".case-exhibit");
      const extra = qs(".case-breakdown__extra", card);
      if (!extra) return;
      const expanded = expandBtn.getAttribute("aria-expanded") === "true";
      extra.hidden = expanded;
      expandBtn.setAttribute("aria-expanded", String(!expanded));
      qs("span", expandBtn).textContent = expanded ? "Inspect Approach & Method" : "Hide Approach";
    }
  });

  renderExhibition("featured");
}

/* ---------------- 5. Expertise: Interactive Intelligence Ecosystem ---------------- */
function initIntelligenceEcosystem() {
  const svgEl = qs("#ecosystem-svg");
  const mobileTabs = qs("#ecosystem-mobile-tabs");
  const inspector = qs("#ecosystem-inspector");
  const matrixWrap = qs("#ecosystem-matrix");
  const stageWrap = qs("#ecosystem-stage");
  const switchBtns = qsa(".view-switch-btn");
  if (!svgEl || !inspector) return;

  const domainById = new Map(ECOSYSTEM_DOMAINS.map((d) => [d.id, d]));
  let selectedId = "product";

  const accentHex = {
    gold: "#E6C77B",
    aqua: "#75DDD5",
    violet: "#9672FF",
    coral: "#FF805D"
  };

  // Deduplicated edges
  const edges = [];
  const edgeKeys = new Set();
  ECOSYSTEM_DOMAINS.forEach((d) => {
    d.connections.forEach((targetId) => {
      const key = [d.id, targetId].sort().join("--");
      if (!edgeKeys.has(key)) {
        edgeKeys.add(key);
        edges.push([d.id, targetId]);
      }
    });
  });

  const renderGraph = () => {
    const active = domainById.get(selectedId);
    const connectedSet = new Set(active?.connections || []);

    const edgeMarkup = edges.map(([aId, bId]) => {
      const a = domainById.get(aId);
      const b = domainById.get(bId);
      const lit = aId === selectedId || bId === selectedId;
      const cls = lit ? "eco-edge is-lit" : "eco-edge is-dimmed";
      return `<line class="${cls}" x1="${a.coords.x}" y1="${a.coords.y}" x2="${b.coords.x}" y2="${b.coords.y}" />`;
    }).join("");

    const nodeMarkup = ECOSYSTEM_DOMAINS.map((d) => {
      const isSelected = d.id === selectedId;
      const isConn = connectedSet.has(d.id);
      const stateCls = isSelected ? "is-selected" : isConn ? "is-connected" : "is-dimmed";
      const boxW = Math.max(138, d.short.length * 9 + 46);
      const x = d.coords.x - boxW / 2;
      const y = d.coords.y - 24;
      return `
        <g class="eco-node ${stateCls}" data-domain="${d.id}" tabindex="0" role="button" aria-pressed="${isSelected}" aria-label="${d.label}: ${d.headline}">
          <rect class="eco-node__bg" x="${x}" y="${y}" width="${boxW}" height="48" rx="24" />
          <circle class="eco-node__dot" cx="${x + 20}" cy="${d.coords.y}" r="${isSelected ? 6 : 4.5}" fill="${accentHex[d.accent]}" />
          <text class="eco-node__text" x="${x + 34}" y="${d.coords.y + 4.5}">${d.short}</text>
        </g>
      `;
    }).join("");

    svgEl.innerHTML = `
      <defs>
        <pattern id="ecoGrid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(245,243,237,0.045)" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="800" height="520" fill="url(#ecoGrid)" rx="16"/>
      <g>${edgeMarkup}</g>
      <g>${nodeMarkup}</g>
    `;
  };

  const renderMobileTabs = () => {
    if (!mobileTabs) return;
    mobileTabs.innerHTML = ECOSYSTEM_DOMAINS.map((d) => `
      <button class="filter-pill ${d.id === selectedId ? "is-active" : ""}" style="color:var(--ink-light-primary);border-color:var(--border-light-strong);${d.id === selectedId ? "background:var(--bg-obsidian);color:var(--ink-dark-primary);" : "background:#fff;"}" type="button" data-domain="${d.id}" aria-pressed="${d.id === selectedId}">
        ${d.short}
      </button>
    `).join("");
  };

  const renderInspector = () => {
    const d = domainById.get(selectedId);
    if (!d) return;
    const neighbors = d.connections.map((id) => domainById.get(id)?.short).filter(Boolean);

    inspector.innerHTML = `
      <div>
        <span class="inspector-kicker">Domain Cluster · Connects with ${neighbors.join(" · ")}</span>
        <h3 class="inspector-title">${d.label}</h3>
        <p class="inspector-headline">${d.headline}</p>
        <p class="inspector-application">${d.application}</p>
      </div>

      <div>
        <span class="inspector-section-label">Core Capabilities &amp; Stack</span>
        <div class="skill-chip-grid">
          ${d.skills.map((s) => `<span class="skill-chip">${s}</span>`).join("")}
        </div>
      </div>

      <div>
        <span class="inspector-section-label">Applied In Verified Work</span>
        <div class="inspector-links">
          ${d.relatedWork.map((w) => `<a class="related-link-tag" href="#work">${w}</a>`).join("")}
        </div>
      </div>
    `;
  };

  const renderMatrix = () => {
    if (!matrixWrap) return;
    matrixWrap.innerHTML = ECOSYSTEM_DOMAINS.map((d) => `
      <article class="matrix-card">
        <div>
          <span class="inspector-kicker">${d.short}</span>
          <h3 class="display-h3" style="margin-top:0.5rem;">${d.label}</h3>
          <p style="margin-top:0.7rem;font-size:1.42rem;color:var(--ink-light-secondary);">${d.application}</p>
        </div>
        <div class="skill-chip-grid">
          ${d.skills.map((s) => `<span class="skill-chip">${s}</span>`).join("")}
        </div>
      </article>
    `).join("");
  };

  const selectDomain = (id) => {
    if (!domainById.has(id)) return;
    selectedId = id;
    renderGraph();
    renderMobileTabs();
    renderInspector();
  };

  svgEl.addEventListener("click", (e) => {
    const node = e.target.closest(".eco-node");
    if (node) selectDomain(node.dataset.domain);
  });

  svgEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const node = e.target.closest(".eco-node");
      if (node) {
        e.preventDefault();
        selectDomain(node.dataset.domain);
      }
    }
  });

  mobileTabs?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-domain]");
    if (btn) selectDomain(btn.dataset.domain);
  });

  switchBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.ecoView;
      switchBtns.forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      if (stageWrap && matrixWrap) {
        stageWrap.hidden = mode !== "map";
        matrixWrap.hidden = mode !== "matrix";
      }
    });
  });

  renderGraph();
  renderMobileTabs();
  renderInspector();
  renderMatrix();
}

/* ---------------- 6. Community Proof ---------------- */
function initCredentialsSection() {
  const communityWrap = qs("#community-stack");
  if (!communityWrap) return;

  communityWrap.innerHTML = COMMUNITY_ROLES.map((item) => `
    <article class="community-card" data-reveal>
      <div class="community-card__top">
        <span class="community-card__org">${item.organization}</span>
        <span class="community-card__period">${item.period}</span>
      </div>
      <h3 class="community-card__role">${item.role}</h3>
      <span class="community-card__highlight">${item.highlight}</span>
      <p class="community-card__summary">${item.summary}</p>
      ${item.link ? `<a class="community-card__link" href="${item.link}" target="_blank" rel="noopener">View LinkedIn Credential ${ICONS.external}</a>` : ""}
    </article>
  `).join("");
  observeNewReveals(communityWrap);
}

/* ---------------- 7. Contact Dock & EmailJS Form ---------------- */
function initContact() {
  const copyBtn = qs("#copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async (e) => {
      e.preventDefault();
      e.stopPropagation();
      try {
        await navigator.clipboard.writeText(PROFILE.email);
        copyBtn.textContent = "Copied!";
      } catch {
        copyBtn.textContent = PROFILE.email;
      }
      window.setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 2200);
    });
  }

  const form = qs("#contact-form");
  const status = qs("#form-status");
  if (!form || !status) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const submitBtn = qs("button[type='submit']", form);
    if (submitBtn) submitBtn.disabled = true;
    status.textContent = "Sending message...";

    if (!window.emailjs) {
      const fd = new FormData(form);
      const subject = encodeURIComponent(`Portfolio Inquiry from ${fd.get("name") || "Visitor"}`);
      const body = encodeURIComponent(
        `Role / Context: ${fd.get("phone") || "Not specified"}\nFrom: ${fd.get("email") || ""}\n\n${fd.get("message") || ""}`
      );
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      status.textContent = "Opening your default email client...";
      if (submitBtn) submitBtn.disabled = false;
      return;
    }

    try {
      window.emailjs.init(PROFILE.emailjs.publicKey);
      await window.emailjs.sendForm(
        PROFILE.emailjs.serviceId,
        PROFILE.emailjs.templateId,
        "#contact-form"
      );
      form.reset();
      status.textContent = "Message delivered successfully. I will respond shortly.";
    } catch (err) {
      console.error("EmailJS error:", err);
      status.textContent = `Delivery failed right now — please reach out directly at ${PROFILE.email}.`;
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

/* ---------------- Boot Sequence ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  initMobileDrawer();
  initHeroIntelligenceCore();
  initAboutConvergence();
  initExperienceSection();
  initWorkExhibition();
  initIntelligenceEcosystem();
  initCredentialsSection();
  initContact();
  initMotionEngine();
});
