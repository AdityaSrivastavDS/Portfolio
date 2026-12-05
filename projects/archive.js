import { initMobileDrawer, initMotionEngine, observeNewReveals } from "../assets/js/motion.js";

const qs = (sel, scope = document) => scope.querySelector(sel);
const qsa = (sel, scope = document) => [...scope.querySelectorAll(sel)];

const ICONS = {
  external: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.13-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.68 1.25 3.34.96.1-.74.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.4-5.26 5.68.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`,
  chevron: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`
};

function normalizedFocus(project) {
  const focus = new Set(project.focus || []);
  if (project.category === "Learning Resources" || project.category === "Learning Resource") focus.add("learning");
  return focus;
}

function getContribution(project) {
  return project.contribution || `Architected and delivered core ${project.role || project.category} workflow end-to-end.`;
}

async function initArchive() {
  initMobileDrawer();
  initMotionEngine();

  const filtersWrap = qs("#archive-filters");
  const gridWrap = qs("#archive-grid");
  const searchInput = qs("#archive-search-input");
  if (!filtersWrap || !gridWrap) return;

  let projects = [];
  try {
    const res = await fetch("./projects.json", { cache: "no-store" });
    if (!res.ok) throw new Error("Unable to load project data");
    projects = await res.json();
  } catch (err) {
    gridWrap.innerHTML = `<div class="archive-empty"><p>Unable to load case studies right now.</p></div>`;
    return;
  }

  let activeFilter = "all";
  let query = "";

  const filterDefs = [
    { label: "All Projects", value: "all" },
    { label: "Featured", value: "featured" },
    { label: "Enterprise & BI", value: "data" },
    { label: "AI & ML", value: "ml" },
    { label: "Product Builds", value: "product" },
    { label: "Learning Systems", value: "learning" }
  ];

  const getCount = (val) => val === "all"
    ? projects.length
    : projects.filter((p) => normalizedFocus(p).has(val)).length;

  filtersWrap.innerHTML = filterDefs.map((f, idx) => `
    <button class="filter-pill ${idx === 0 ? "is-active" : ""}" type="button" data-filter="${f.value}" aria-pressed="${idx === 0}">
      <span>${f.label}</span>
      <span class="filter-pill__count">${getCount(f.value)}</span>
    </button>
  `).join("");

  const render = () => {
    const q = query.trim().toLowerCase();
    const filtered = projects.filter((p) => {
      const matchFocus = activeFilter === "all" || normalizedFocus(p).has(activeFilter);
      if (!matchFocus) return false;
      if (!q) return true;
      const hay = `${p.name} ${p.category} ${p.role} ${p.summary} ${(p.stack || []).join(" ")}`.toLowerCase();
      return hay.includes(q);
    });

    if (!filtered.length) {
      gridWrap.innerHTML = `<div class="archive-empty"><p>No case studies match "${query}". Try clearing the search or choosing another filter.</p></div>`;
      return;
    }

    gridWrap.innerHTML = filtered.map((project, idx) => {
      const spanClass = idx === 0 && filtered.length % 2 === 1 ? "case-exhibit--flagship" : "case-exhibit--half";
      const imgWebp = `../assets/images/projects/${project.image}.webp`;
      const imgPng = `../assets/images/projects/${project.image}.png`;

      return `
        <article id="${project.id}" class="case-exhibit ${spanClass}" data-reveal>
          <div class="case-exhibit__media">
            <span class="case-exhibit__type-badge">${project.role || project.category}</span>
            <picture>
              <source srcset="${imgWebp}" type="image/webp">
              <img src="${imgPng}" alt="${project.name} preview" loading="${idx < 2 ? "eager" : "lazy"}" onerror="this.onerror=null;this.src='./st.png';">
            </picture>
          </div>
          <div class="case-exhibit__body">
            <div>
              <div class="case-exhibit__header">
                <span class="case-exhibit__domain">${String(idx + 1).padStart(2, "0")} · ${project.category}</span>
                <span class="case-exhibit__signal">${project.role || "Case Study"}</span>
              </div>
              <h2 class="case-exhibit__title">${project.name}</h2>
              <p class="case-exhibit__summary">${project.summary || project.desc}</p>
            </div>

            <div class="case-breakdown">
              <div class="case-breakdown__row">
                <strong>Problem</strong>
                <p>${project.problem}</p>
              </div>
              <div class="case-breakdown__row">
                <strong>My Contribution</strong>
                <p>${getContribution(project)}</p>
              </div>
              <div class="case-breakdown__row case-breakdown__extra" hidden>
                <strong>Approach &amp; Method</strong>
                <p>${project.approach}</p>
              </div>
              <div class="case-breakdown__row">
                <strong>Result &amp; Demonstrated Capabilities</strong>
                <p>${project.impact}</p>
              </div>
            </div>

            <button class="case-details-toggle" type="button" aria-expanded="false">
              <span>Inspect Approach &amp; Method</span>${ICONS.chevron}
            </button>

            <footer class="case-exhibit__footer">
              <div class="tag-row">
                ${(project.stack || []).map((t) => `<span class="tag-pill">${t}</span>`).join("")}
              </div>
              <div class="case-links">
                ${project.links?.study ? `<a class="case-link case-link--live" href="./${project.links.study}">Read the case study →</a>` : ""}
                ${project.links?.evaluation ? `<a class="case-link" href="${project.links.evaluation}">Validation notebook ↗</a>` : ""}
                ${project.links?.view ? `<a class="case-link case-link--live" href="${project.links.view}" target="_blank" rel="noopener">Live Demo ${ICONS.external}</a>` : ""}
                ${project.links?.code ? `<a class="case-link" href="${project.links.workbook || project.links.code}" target="_blank" rel="noopener">${ICONS.github} ${project.links.workbook ? "Explore the workbook" : "Source Code"}</a>` : ""}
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
    activeFilter = btn.dataset.filter;
    qsa(".filter-pill", filtersWrap).forEach((b) => {
      b.classList.toggle("is-active", b === btn);
      b.setAttribute("aria-pressed", String(b === btn));
    });
    render();
  });

  searchInput?.addEventListener("input", (e) => {
    query = e.target.value;
    render();
  });

  gridWrap.addEventListener("click", (e) => {
    const btn = e.target.closest(".case-details-toggle");
    if (!btn) return;
    const card = btn.closest(".case-exhibit");
    const extra = qs(".case-breakdown__extra", card);
    if (!extra) return;
    const expanded = btn.getAttribute("aria-expanded") === "true";
    extra.hidden = expanded;
    btn.setAttribute("aria-expanded", String(!expanded));
    qs("span", btn).textContent = expanded ? "Inspect Approach & Method" : "Hide Approach";
  });

  render();
  document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

document.addEventListener("DOMContentLoaded", initArchive);
