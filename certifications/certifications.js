import { PROFESSIONAL_CERTIFICATION, CERTIFICATIONS } from "../assets/js/data.js";
import { initMobileDrawer, initMotionEngine, observeNewReveals } from "../assets/js/motion.js";

const qs = (sel, scope = document) => scope.querySelector(sel);
const qsa = (sel, scope = document) => [...scope.querySelectorAll(sel)];

const zoomIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>`;

const certUrl = (fileBase, ext) => `../assets/images/certificates/${encodeURIComponent(fileBase)}.${ext}`;

function renderProfessionalCert() {
  const host = qs("#professional-certification");
  if (!host) return;
  const c = PROFESSIONAL_CERTIFICATION;

  host.innerHTML = `
    <article class="prof-cert-card" data-reveal>
      <div class="prof-cert-card__frame">
        <picture>
          <source srcset="${certUrl(c.fileBase, "webp")}" type="image/webp">
          <img src="${certUrl(c.fileBase, "png")}" alt="${c.name} — Issued by ${c.organization}" loading="eager">
        </picture>
      </div>
      <div>
        <span class="prof-cert-card__badge">${c.tier}</span>
        <h2 class="prof-cert-card__title">${c.name}</h2>
        <p class="prof-cert-card__org">Issuing Organization: ${c.organization}</p>
        <p class="prof-cert-card__desc">${c.summary}</p>
        <div class="prof-cert-card__relevance">
          <strong style="color:var(--accent-gold);display:block;font-family:var(--font-mono);font-size:1.1rem;text-transform:uppercase;margin-bottom:0.35rem;">Enterprise Consulting Application</strong>
          ${c.relevance}
        </div>
        <div style="margin-top:2rem;">
          <button class="btn btn--secondary-dark" type="button" data-zoom-cert data-title="${c.name}" data-org="${c.organization}" data-src="${certUrl(c.fileBase, "png")}">
            ${zoomIcon}
            <span>Inspect Original Certificate</span>
          </button>
        </div>
      </div>
    </article>
  `;
  observeNewReveals(host);
}

function initCertificationsGrid() {
  const filtersWrap = qs("#cert-filters");
  const gridWrap = qs("#certs-grid");
  if (!filtersWrap || !gridWrap) return;

  const filterDefs = [
    { label: "All Credentials", value: "all" },
    { label: "Data & BI", value: "data" },
    { label: "AI & ML", value: "ai" },
    { label: "CS & SQL", value: "cs" },
    { label: "Cloud & Platforms", value: "cloud" }
  ];

  const getCount = (val) => val === "all"
    ? CERTIFICATIONS.length
    : CERTIFICATIONS.filter((c) => c.category === val).length;

  filtersWrap.innerHTML = filterDefs.map((f, idx) => `
    <button class="filter-pill ${idx === 0 ? "is-active" : ""}" type="button" data-filter="${f.value}" aria-pressed="${idx === 0}">
      <span>${f.label}</span>
      <span class="filter-pill__count">${getCount(f.value)}</span>
    </button>
  `).join("");

  const renderGrid = (filterVal = "all") => {
    const items = filterVal === "all"
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.category === filterVal);

    gridWrap.innerHTML = items.map((c) => `
      <article class="cert-card" data-reveal>
        <div class="cert-card__media">
          <picture>
            <source srcset="${certUrl(c.fileBase, "webp")}" type="image/webp">
            <img src="${certUrl(c.fileBase, "png")}" alt="${c.name} certificate by ${c.organization}" loading="lazy">
          </picture>
        </div>
        <div class="cert-card__body">
          <div class="cert-card__meta">
            <span class="cert-card__cat">${c.categoryLabel}</span>
          </div>
          <h3 class="cert-card__title">${c.name}</h3>
          <p class="cert-card__org">${c.organization}</p>
          <p class="cert-card__note">${c.note}</p>
          <button class="cert-zoom-btn" type="button" data-zoom-cert data-title="${c.name}" data-org="${c.organization}" data-src="${certUrl(c.fileBase, "png")}">
            ${zoomIcon}
            <span>Inspect Full View</span>
          </button>
        </div>
      </article>
    `).join("");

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
    renderGrid(btn.dataset.filter);
  });

  renderGrid("all");
}

function initLightbox() {
  const dialog = qs("#cert-lightbox");
  const titleEl = qs("#lightbox-title");
  const orgEl = qs("#lightbox-org");
  const imgEl = qs("#lightbox-img");
  const closeBtn = qs("#lightbox-close");
  if (!dialog || !imgEl) return;

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-zoom-cert]");
    if (!trigger) return;
    titleEl.textContent = trigger.dataset.title || "";
    orgEl.textContent = trigger.dataset.org || "";
    imgEl.src = trigger.dataset.src || "";
    imgEl.alt = `${trigger.dataset.title} — ${trigger.dataset.org}`;
    dialog.showModal();
  });

  closeBtn?.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initMobileDrawer();
  renderProfessionalCert();
  initCertificationsGrid();
  initLightbox();
  initMotionEngine();
});
