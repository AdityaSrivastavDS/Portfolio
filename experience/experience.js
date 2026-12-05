import { EXPERIENCES, COMMUNITY_ROLES, PROSPECTA_LIFECYCLE } from "../assets/js/data.js";
import { initMobileDrawer, initMotionEngine, observeNewReveals } from "../assets/js/motion.js";

const qs = (sel, scope = document) => scope.querySelector(sel);
const qsa = (sel, scope = document) => [...scope.querySelectorAll(sel)];

const extIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`;

document.addEventListener("DOMContentLoaded", () => {
  initMobileDrawer();
  initMotionEngine();

  const lifecycleSteps = qs("#lifecycle-steps");
  const lifecycleDetail = qs("#lifecycle-detail");
  if (lifecycleSteps && lifecycleDetail) {
    const renderStage = (idx) => {
      const stage = PROSPECTA_LIFECYCLE[idx];
      qsa(".lifecycle-step", lifecycleSteps).forEach((b, i) => b.classList.toggle("is-active", i === idx));
      lifecycleDetail.innerHTML = `
        <p><strong style="color:var(--accent-gold);font-family:var(--font-mono);margin-right:0.8rem;">PHASE ${stage.step} · ${stage.phase.toUpperCase()}</strong> ${stage.summary}</p>
        <div class="lifecycle-artifacts">${stage.artifacts.map((a) => `<span class="artifact-pill">${a}</span>`).join("")}</div>
      `;
    };
    lifecycleSteps.innerHTML = PROSPECTA_LIFECYCLE.map((s, idx) => `
      <button class="lifecycle-step ${idx === 0 ? "is-active" : ""}" type="button" data-stage="${idx}">
        <span class="lifecycle-step__num">${s.step}</span>
        <span class="lifecycle-step__name">${s.phase}</span>
      </button>
    `).join("");
    lifecycleSteps.addEventListener("click", (e) => {
      const btn = e.target.closest(".lifecycle-step");
      if (btn) renderStage(Number(btn.dataset.stage));
    });
    renderStage(0);
  }

  const timelineWrap = qs("#full-experience-timeline");
  const filterBtns = qsa("[data-track-filter]");

  const renderTimeline = (mode = "all") => {
    if (!timelineWrap) return;
    const rows = [];

    if (mode === "all" || mode === "work") {
      EXPERIENCES.forEach((exp, idx) => {
        rows.push(`
          <article id="${exp.id}" class="exp-card ${idx < 2 ? "exp-card--featured" : ""}" data-reveal>
            <div class="exp-card__head">
              <div>
                <div class="exp-card__company">
                  <span>${exp.company}</span>
                  <span class="exp-card__badge">${exp.badge}</span>
                </div>
                <h2 class="exp-card__role">${exp.role}</h2>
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
              <div class="tag-row">${exp.tags.map((t) => `<span class="tag-pill">${t}</span>`).join("")}</div>
              ${exp.profileUrl ? `<a class="case-link" href="${exp.profileUrl}" target="_blank" rel="noopener">View public work history ${extIcon}</a>` : ""}
            </div>
          </article>
        `);
      });
    }

    if (mode === "all" || mode === "community") {
      COMMUNITY_ROLES.forEach((c) => {
        rows.push(`
          <article id="${c.id}" class="exp-card" data-reveal>
            <div class="exp-card__head">
              <div>
                <div class="exp-card__company">
                  <span>${c.organization}</span>
                  <span class="exp-card__badge">Leadership</span>
                </div>
                <h2 class="exp-card__role">${c.role}</h2>
              </div>
              <div class="exp-card__meta">
                ${c.period}
                <span>${c.highlight}</span>
              </div>
            </div>
            <p class="exp-card__summary">${c.summary}</p>
            <ul class="exp-card__points">
              ${c.points.map((pt) => `<li>${pt}</li>`).join("")}
            </ul>
            ${c.link ? `<div class="exp-card__footer"><span></span><a class="case-link" href="${c.link}" target="_blank" rel="noopener">${c.linkLabel} ${extIcon}</a></div>` : ""}
          </article>
        `);
      });
    }

    timelineWrap.innerHTML = `
      <div class="timeline-rail" aria-hidden="true">
        <div class="timeline-rail__fill" id="timeline-rail-fill"></div>
      </div>
      ${rows.join("")}
    `;
    observeNewReveals(timelineWrap);
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderTimeline(btn.dataset.trackFilter);
    });
  });

  renderTimeline("all");
  document.getElementById(location.hash.slice(1))?.scrollIntoView();
});
