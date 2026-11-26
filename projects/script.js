const qs = (selector, scope = document) => scope.querySelector(selector);
const qsa = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function initNavigation() {
  const header = qs("#site-header");
  const menuButton = qs("#menu-toggle");
  const nav = qs("#site-nav");
  const scrollTop = qs("#scroll-top");

  const syncScrollState = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 24);
    scrollTop?.classList.toggle("is-visible", window.scrollY > 520);
  };

  menuButton?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  qsa(".site-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      nav?.classList.remove("is-open");
      menuButton?.setAttribute("aria-expanded", "false");
    });
  });

  window.addEventListener("scroll", syncScrollState, { passive: true });
  syncScrollState();
}

function initThemeToggle() {
  const toggle = qs("#theme-toggle");
  const icon = qs("#theme-icon");
  if (!toggle) return;

  const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
  if (currentTheme === "dark" && icon) {
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
  }

  toggle.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (isDark) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("theme", "light");
      if (icon) {
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
      }
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
      if (icon) {
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
      }
    }
  });
}

function initCursor() {
  return;
}

function initReveal() {
  const items = qsa(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  items.forEach((item) => observer.observe(item));
}

async function getProjects() {
  const response = await fetch("./projects.json", { cache: "no-store" });
  if (!response.ok) throw new Error("Unable to load project data");
  return response.json();
}

function projectImage(project) {
  return `../assets/images/projects/${project.image}.png`;
}

function renderLiveLink(href) {
  if (!href) {
    return `<span class="icon-link is-disabled" title="No live URL available" aria-disabled="true"><i class="fas fa-external-link-alt" aria-hidden="true"></i> Live Demo</span>`;
  }
  return `<a class="icon-link icon-link--primary" href="${href}" target="_blank" rel="noopener" data-analytics="project-live"><i class="fas fa-external-link-alt" aria-hidden="true"></i> Live Demo</a>`;
}

function renderCodeLink(href) {
  if (!href) {
    return `<span class="icon-link is-disabled" title="Repository is internal or restricted" aria-disabled="true"><i class="fab fa-github" aria-hidden="true"></i> Source Code</span>`;
  }
  return `<a class="icon-link" href="${href}" target="_blank" rel="noopener" data-analytics="project-code"><i class="fab fa-github" aria-hidden="true"></i> Source Code</a>`;
}

function getHighlightSignal(project) {
  const customSignals = {
    "SAP Ariba Adoption Intelligence & Procurement Transformation": "Enterprise KPI Model",
    "PoseGuard": "80+ Alerts Detected",
    "Amazon Product Reviews Sentiment Analyzer": "Live Production App",
    "Ecommerce Sales Dashboard": "Executive BI Metrics",
    "Mental Health Sentiment Analysis": "Responsible AI Model",
    "Multilingual Chatbot Ticket Booking System": "3D & Multilingual App",
    "Cricket Best 11 Analysis Dashboard": "Data-Driven Selection Model",
    "AI Voice Assistant": "Voice Automation Flow",
    "Ball Tracker": "Real-Time Trajectory Detection",
    "AI Augmented Design Feedback System": "Design Intelligence System",
    "Python Complete Guide": "Comprehensive Curriculum",
    "Data Science Complete Guide": "Curated Technical Guide",
    "Hospital Management System": "Relational DB Architecture",
    "Rubik Cube": "3D Interactive Simulation",
    "Stick Hero Game": "Canvas Game Engine",
    "Java Complete Guide": "Structured Architecture Guide",
    "Neural Net ASM": "Low-Level Machine Learning"
  };

  if (customSignals[project.name]) return customSignals[project.name];

  const source = `${project.impact || ""} ${project.summary || ""}`;
  const match = source.match(/(\d+\+?%?|\d+\+|\d+\s*\+\s*|\d+\/?\d*)/);
  if (match) return `${match[0].replace(/\s+/g, "")} Verified Result`;
  return "Production Ready";
}

function getRoleIcon(role = "") {
  const lower = role.toLowerCase();
  if (lower.includes("dashboard") || lower.includes("bi") || lower.includes("excel")) return "fas fa-chart-pie";
  if (lower.includes("vision") || lower.includes("cv") || lower.includes("tracker")) return "fas fa-eye";
  if (lower.includes("nlp") || lower.includes("sentiment")) return "fas fa-comments";
  if (lower.includes("ml") || lower.includes("ai")) return "fas fa-brain";
  if (lower.includes("prototype") || lower.includes("web") || lower.includes("app") || lower.includes("game")) return "fas fa-laptop-code";
  if (lower.includes("learning") || lower.includes("guide")) return "fas fa-book-open";
  return "fas fa-project-diagram";
}

function normalizedFocus(project) {
  const focus = new Set(project.focus || []);
  if (project.category === "Learning Resources" || project.category === "Learning Resource") focus.add("learning");
  return focus;
}

function getFilterCount(projects, filterValue) {
  if (filterValue === "all") return projects.length;
  return projects.filter((project) => normalizedFocus(project).has(filterValue)).length;
}

function renderFilters(projects) {
  const container = qs("#allProjectFilters");
  if (!container) return;

  const filters = [
    { label: "All Projects", value: "all" },
    { label: "Featured", value: "featured" },
    { label: "Data & BI", value: "data" },
    { label: "ML & AI", value: "ml" },
    { label: "Product Builds", value: "product" },
    { label: "Learning Systems", value: "learning" }
  ];

  container.innerHTML = filters.map((filter, index) => {
    const count = getFilterCount(projects, filter.value);
    return `
      <button class="filter-button ${index === 0 ? "is-active" : ""}" type="button" data-filter="${filter.value}" aria-label="Filter ${filter.label} (${count} projects)">
        <span>${filter.label}</span>
        <span class="filter-count">${count}</span>
      </button>
    `;
  }).join("");

  container.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    qsa(".filter-button", container).forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    renderProjects(projects, button.dataset.filter);
  });
}

function renderProjects(projects, filter = "all") {
  const container = qs("#allProjectsGrid");
  if (!container) return;

  const selected = filter === "all"
    ? projects
    : projects.filter((project) => normalizedFocus(project).has(filter));

  container.innerHTML = selected.map((project) => `
    <article class="case-card reveal" itemscope itemtype="https://schema.org/CreativeWork">
      <div class="case-card__image">
        <img src="${projectImage(project)}" alt="${project.name} - ${project.category} case study preview by Aditya Srivastav" loading="lazy" onerror="this.onerror=null;this.src='../assets/images/projects/st.png';">
        <div class="case-card__overlay">
          <span class="case-card__deliverable"><i class="${getRoleIcon(project.role)}"></i> ${project.role || project.category}</span>
        </div>
      </div>
      <div class="case-card__body">
        <header class="case-card__header">
          <div class="case-card__tags-top">
            <span class="case-card__category" itemprop="genre">${project.category || "Project"}</span>
            <span class="case-card__role">${project.role || "Case Study"}</span>
          </div>
          <span class="case-card__signal" title="Verified outcome">
            <i class="fas fa-bolt" aria-hidden="true"></i>
            <span>${getHighlightSignal(project)}</span>
          </span>
        </header>

        <div class="case-card__intro">
          <h3 itemprop="name">${project.name}</h3>
          <p class="project-summary" itemprop="abstract">${project.summary || project.desc || ""}</p>
        </div>

        <div class="case-architecture" aria-label="Structured Case Breakdown">
          <div class="case-pillar case-pillar--problem">
            <div class="case-pillar__header">
              <span class="pillar-icon"><i class="fas fa-bullseye" aria-hidden="true"></i></span>
              <strong class="pillar-title">Challenge</strong>
            </div>
            <p class="pillar-text">${project.problem || "Business context and operational bottlenecks defined prior to tool selection."}</p>
          </div>

          <div class="case-pillar case-pillar--approach">
            <div class="case-pillar__header">
              <span class="pillar-icon"><i class="fas fa-layer-group" aria-hidden="true"></i></span>
              <strong class="pillar-title">Approach &amp; Method</strong>
            </div>
            <p class="pillar-text">${project.approach || "Engineered scalable pipeline, data modeling, and workflow architecture."}</p>
          </div>

          <div class="case-pillar case-pillar--impact">
            <div class="case-pillar__header">
              <span class="pillar-icon"><i class="fas fa-chart-line" aria-hidden="true"></i></span>
              <strong class="pillar-title">Measurable Impact</strong>
            </div>
            <p class="pillar-text">${project.impact || "Delivered verified operational improvement and decision readiness."}</p>
          </div>
        </div>

        <footer class="case-card__footer">
          <div class="case-card__stack-wrap">
            <span class="stack-caption">Stack &amp; Tools:</span>
            <div class="project-tags">
              ${(project.stack || []).map((tag) => `<span class="project-tag">${tag}</span>`).join("")}
            </div>
          </div>
          <div class="project-links">
            ${renderLiveLink(project.links?.view)}
            ${renderCodeLink(project.links?.code)}
          </div>
        </footer>
      </div>
    </article>
  `).join("") || `<p class="loading-copy">No projects match this filter yet.</p>`;

  initReveal();
}

document.addEventListener("visibilitychange", () => {
  const favicon = qs("#favicon");
  if (document.visibilityState === "visible") {
    document.title = "Case Studies & Projects Archive | Aditya Srivastav";
    favicon?.setAttribute("href", "../assets/images/favicon.png");
  } else {
    document.title = "Aditya Srivastav | Decision Intelligence Portfolio";
    favicon?.setAttribute("href", "../assets/images/favhand.png");
  }
});

document.addEventListener("DOMContentLoaded", async () => {
  initNavigation();
  initThemeToggle();
  initCursor();
  initReveal();

  try {
    const projects = await getProjects();
    renderFilters(projects);
    renderProjects(projects);
  } catch (error) {
    console.error(error);
    qs("#allProjectsGrid").innerHTML = `<p class="loading-copy">Project data could not load. Please try again later.</p>`;
  }
});
