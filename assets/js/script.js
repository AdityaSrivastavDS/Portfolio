// Component-style rendering for the static portfolio. Keeps deployment simple while making content easy to update.
const portfolio = {
  skillGroups: [
    {
      title: "Solution Consulting & Strategy",
      icon: "fas fa-bullseye",
      summary: "Translating business requirements into structured workflows, functional specifications, and UAT validation.",
      skills: ["Requirements Gathering", "Business Process Mapping", "Functional Documentation", "Stakeholder Communication", "UAT & Delivery Validation"]
    },
    {
      title: "Enterprise Data & Governance",
      icon: "fas fa-server",
      summary: "Managing enterprise master data architectures, ERP integrations, quality rules, and data migrations.",
      skills: ["Master Data Management (MDM)", "SAP Integration", "SAP Ariba", "Data Mapping & Migration", "Data Cleansing & Validation", "Data Governance & DAXE"]
    },
    {
      title: "Analytics & Decision Intelligence",
      icon: "fas fa-chart-bar",
      summary: "Modeling, analyzing, and transforming complex data into decision-ready executive dashboards.",
      skills: ["Advanced SQL", "Power BI Dashboards", "MS Excel & Power Query", "KPI Modeling", "Data Analysis", "Statistical Insights"]
    },
    {
      title: "Machine Learning & AI Engineering",
      icon: "fas fa-brain",
      summary: "Designing, training, and deploying applied machine learning, computer vision, and NLP systems.",
      skills: ["Python", "Computer Vision (CNN)", "OpenCV", "Natural Language Processing (NLP)", "Model Evaluation", "Scikit-Learn"]
    },
    {
      title: "Product Strategy & Cloud Systems",
      icon: "fas fa-cubes",
      summary: "Bridging customer needs and technical execution across cloud infrastructures and modern development stacks.",
      skills: ["Product Strategy", "Workflow Optimization", "Requirements Definition", "Cloud Services (AWS / Azure)", "Git & CI/CD Pipelines"]
    }
  ],
  experience: [
    {
      company: "Prospecta Software",
      role: "Solution Consultant",
      period: "Nov 2025 - Present",
      points: [
        "Lead client requirements gathering across Chemical, Mining, Energy, and Manufacturing sectors, translating business needs into documented functional solutions and workflows.",
        "Drive enterprise master data management using Prospecta MDO, overseeing data cleansing, mapping to SAP fields, data migration, and delta synchronization.",
        "Configure data workflows, business rules, and DAXE transformation logic to enforce master data quality and governance standards.",
        "Support end-to-end delivery by preparing technical documentation, designing test cases, and leading UAT validation."
      ]
    },
    {
      company: "Digipodium",
      role: "Data Science Intern | Industrial Training",
      period: "Feb 2025 - May 2025",
      points: [
        "Built and deployed a real-time driver monitoring system using CNN-based computer vision.",
        "Cleaned and transformed datasets for model training, validation, and insight generation.",
        "Collaborated with ML teammates on hyperparameter tuning and cross-validation."
      ]
    },
    {
      company: "Headstarter AI",
      role: "Software Engineer Fellow",
      period: "Apr 2024 - Sep 2024",
      points: [
        "Built product features and prototypes with measurable improvements in performance and engagement.",
        "Developed a market trends dashboard to help businesses analyze sales data.",
        "Created an AI-powered inventory management prototype for stock tracking workflows."
      ]
    },
    {
      company: "HP",
      role: "Corporate Venture Capital & Business Analytics Intern",
      period: "May 2024 - Jul 2024",
      points: [
        "Researched market trends to identify promising technology ventures for further evaluation.",
        "Created financial models and projections to improve forecasting quality and investment analysis.",
        "Presented insights and recommendations to support senior management decisions."
      ]
    },
    {
      company: "360DigiTMG",
      role: "Data Science Trainee",
      period: "Oct 2023 - Nov 2023",
      link: "https://www.linkedin.com/in/adityasrivastav1/details/experience/edit/forms/2324181248/",
      points: [
        "Completed focused training across data science workflows, analytics foundations, and model-building concepts.",
        "Practiced data preprocessing, exploratory analysis, and applied machine-learning exercises.",
        "Strengthened Python, statistics, and data storytelling foundations for later project work."
      ]
    },
    {
      company: "Morgan Stanley",
      role: "Trainee",
      period: "Nov 2022 - Feb 2023",
      link: "https://www.linkedin.com/in/adityasrivastav1/details/experience/edit/forms/2559122842/",
      points: [
        "Completed early professional training exposure across business, technology, and financial-services workflows.",
        "Built foundational understanding of structured problem solving, documentation, and workplace communication.",
        "Used the experience as an entry point into analytics-led business and technology thinking."
      ]
    }
  ],
  community: [
    {
      company: "Microsoft",
      role: "Student Ambassador | Volunteering",
      period: "Oct 2023 - Feb 2025",
      points: [
        "Led technical sessions across AI, cloud, and data topics for student communities.",
        "Organized hackathons and cloud skill challenges that encouraged real-world problem solving.",
        "Worked with a global ambassador community to share resources, certifications, and industry learning."
      ]
    },
    {
      company: "AWS",
      role: "Community Builder | AI Engineering",
      period: "Mar 2025 - Jan 2026",
      link: "https://www.linkedin.com/in/adityasrivastav1/details/experience/edit/forms/2597823242/",
      points: [
        "Contributed to the AWS AI Engineering community through learning, technical exploration, and ecosystem participation.",
        "Focused on practical AI engineering patterns, cloud-backed experimentation, and community knowledge sharing.",
        "Connected cloud and AI concepts to portfolio projects, workshops, and student enablement."
      ]
    },
    {
      company: "Google Developer Club",
      role: "Project Lead",
      period: "May 2024 - Jun 2025",
      points: [
        "Led project-focused initiatives for student developers, helping turn ideas into practical builds.",
        "Supported collaboration across design, development, data, and presentation workflows.",
        "Helped teams scope project goals, divide ownership, and move from concept to demo."
      ]
    },
    {
      company: "Google Developer Club",
      role: "Data Science Team Lead",
      period: "Feb 2023 - Apr 2024",
      points: [
        "Guided data-science learning and peer collaboration within the developer community.",
        "Supported workshops and practice sessions across Python, analytics, and machine-learning foundations.",
        "Helped students connect theory with small applied projects and portfolio-ready outcomes."
      ]
    }
  ],
  achievements: [
    {
      value: "3,000+",
      title: "Learners Mentored",
      icon: "fas fa-users",
      text: "Mentored students globally across data, cloud, and AI engineering initiatives."
    },
    {
      value: "15",
      title: "Technical Talks",
      icon: "fas fa-chalkboard-teacher",
      text: "Delivered sessions on technology adoption, problem-solving, and practical implementation."
    },
    {
      value: "10",
      title: "Coding Competitions",
      icon: "fas fa-code",
      text: "Organized and facilitated coding challenges to build applied technical confidence."
    },
    {
      value: "5",
      title: "Hackathons",
      icon: "fas fa-laptop-code",
      text: "Orchestrated events focused on turning conceptual ideas into functional prototypes."
    }
  ]
};

const projectFilters = [
  { label: "Featured", value: "featured" },
  { label: "Data & BI", value: "data" },
  { label: "ML / AI", value: "ml" },
  { label: "Product Builds", value: "product" }
];

const fallbackProjects = [
  {
    name: "SAP Ariba Adoption Intelligence & Procurement Transformation",
    category: "Analytics",
    role: "Excel Dashboard",
    summary: "Enterprise Excel dashboard for monitoring SAP Ariba adoption, KPI performance, and procurement transformation insights.",
    problem: "Organisations often lack a unified view of SAP Ariba adoption and KPI performance across business units, making it difficult to identify gaps and monitor transformation progress.",
    approach: "Analysed SAP Ariba KPI master data, developed a structured data model, created supporting simulated performance data, and built an interactive Excel dashboard with executive reporting, KPI analysis, solution adoption tracking, and exception management.",
    impact: "Demonstrates how enterprise KPI data can be transformed into actionable business insights through structured analytics, performance monitoring, and consulting-driven recommendations.",
    image: "executive",
    stack: ["Microsoft Excel", "Power Query", "Data Modeling", "KPI Management", "SAP Ariba"],
    focus: ["featured", "data", "product"],
    links: { view: "", code: "https://github.com/AdityaSrivastavDS/SAP-Ariba-Intelligence-Dashboard" }
  },
  {
    name: "PoseGuard",
    category: "Machine Learning",
    role: "ML / Computer Vision",
    summary: "Real-time driver monitoring system for unsafe posture and distraction detection.",
    problem: "Driver distraction is difficult to identify consistently without automated monitoring.",
    approach: "Used Python, OpenCV, and CNN workflows to detect posture and distraction patterns.",
    impact: "Logged 80+ distraction events and created an alert-ready monitoring flow.",
    image: "poseguard",
    stack: ["Python", "OpenCV", "CNN", "TensorFlow"],
    focus: ["featured", "ml", "data"],
    links: { view: "", code: "https://github.com/AdityaSrivastavDS/PoseGuard" }
  }
];

const qs = (selector, scope = document) => scope.querySelector(selector);
const qsa = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function initNavigation() {
  const header = qs("#site-header");
  const menuButton = qs("#menu-toggle");
  const nav = qs("#site-nav");
  const scrollTop = qs("#scroll-top");

  const syncScrollState = () => {
    const isScrolled = window.scrollY > 24;
    header?.classList.toggle("is-scrolled", isScrolled);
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

function initActiveSections() {
  const navLinks = qsa(".site-nav a");
  const linkById = new Map(navLinks.map((link) => [link.getAttribute("href")?.replace("#", ""), link]));
  const observedSections = qsa("main section[id]");
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => link.classList.remove("active"));
      linkById.get(entry.target.id)?.classList.add("active");
    });
  }, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });

  observedSections.forEach((section) => observer.observe(section));
}

function initReveal() {
  const items = qsa(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  items.forEach((item) => observer.observe(item));
}

function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  if (!toggleBtn || !themeIcon) return;

  // Set initial theme based on localStorage
  const currentTheme = localStorage.getItem("theme");
  if (currentTheme) {
    document.documentElement.setAttribute("data-theme", currentTheme);
    if (currentTheme === "dark") {
      themeIcon.classList.replace("fa-moon", "fa-sun");
    }
  }

  // Toggle theme on click
  toggleBtn.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (isDark) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("theme", "light");
      themeIcon.classList.replace("fa-sun", "fa-moon");
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
      themeIcon.classList.replace("fa-moon", "fa-sun");
    }
  });
}

function initCursor() {
  return;
}

function initTypedText() {
  const target = qs(".typing-text");
  if (!target || prefersReducedMotion) return;

  const words = ["business analytics", "ML-backed products", "dashboard storytelling", "product discovery", "data quality"];
  let wordIndex = 0;
  let charIndex = words[0].length;
  let deleting = true;

  const tick = () => {
    const current = words[wordIndex];
    target.textContent = current.slice(0, charIndex);

    if (deleting) {
      charIndex -= 1;
      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    } else {
      charIndex += 1;
      if (charIndex === words[wordIndex].length) {
        deleting = true;
        window.setTimeout(tick, 900);
        return;
      }
    }
    window.setTimeout(tick, deleting ? 44 : 72);
  };

  window.setTimeout(tick, 900);
}

function renderSkills() {
  const container = qs("#skillsContainer");
  if (!container) return;

  container.innerHTML = portfolio.skillGroups.map((group) => `
    <article class="capability-card reveal">
      <div class="capability-card__top">
        <span class="capability-card__icon"><i class="${group.icon}" aria-hidden="true"></i></span>
        <div>
          <h3>${group.title}</h3>
          <p>${group.summary}</p>
        </div>
      </div>
      <div class="skill-pills" aria-label="${group.title} skills">
        ${group.skills.map((skill) => `<span class="pill">${skill}</span>`).join("")}
      </div>
    </article>
  `).join("");
}

async function getProjects() {
  try {
    const response = await fetch("./projects/projects.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Project data unavailable");
    return await response.json();
  } catch (error) {
    console.warn(error);
    return fallbackProjects;
  }
}

function projectImage(project) {
  return `./assets/images/projects/${project.image}.png`;
}

function getFilterCount(projects, filterValue) {
  if (filterValue === "all") return projects.length;
  return projects.filter((project) => Array.isArray(project.focus) && project.focus.includes(filterValue)).length;
}

function renderProjectFilters(projects) {
  const container = qs("#projectFilters");
  if (!container) return;

  const filters = [
    { label: "Featured", value: "featured" },
    { label: "Data & BI", value: "data" },
    { label: "ML & AI", value: "ml" },
    { label: "Product & Systems", value: "product" },
    { label: "All Projects", value: "all" }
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

function renderProjects(projects, filter = "featured") {
  const container = qs("#projectsContainer");
  if (!container) return;

  const selected = filter === "all"
    ? projects
    : projects.filter((project) => Array.isArray(project.focus) && project.focus.includes(filter));

  container.innerHTML = selected.map((project) => `
    <article class="case-card reveal" itemscope itemtype="https://schema.org/CreativeWork">
      <div class="case-card__image">
        <img src="${projectImage(project)}" alt="${project.name} - ${project.category} case study preview by Aditya Srivastav" loading="lazy" onerror="this.onerror=null;this.src='./assets/images/projects/st.png';">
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
  `).join("") || `<p class="loading-copy">No projects found for this filter yet.</p>`;

  initReveal();
}

function renderRoleList(container, items, openFirst = false) {
  if (!container) return;

  container.innerHTML = items.map((item, index) => `
    <details class="experience-item interactive-panel reveal" ${openFirst && index === 0 ? "open" : ""}>
      <summary class="experience-item__summary">
        <span class="panel-index">${String(index + 1).padStart(2, "0")}</span>
        <div>
          <h3>${item.company}</h3>
          <h4>${item.role}</h4>
        </div>
        <span>${item.period}</span>
        <i class="fas fa-plus" aria-hidden="true"></i>
      </summary>
      <ul>
        ${item.points.map((point) => `<li>${point}</li>`).join("")}
      </ul>
      ${item.link ? `<a class="panel-link" href="${item.link}" target="_blank" rel="noopener"><i class="fab fa-linkedin-in" aria-hidden="true"></i> View credential</a>` : ""}
    </details>
  `).join("");
}

function renderExperience() {
  renderRoleList(qs("#experienceTimeline"), portfolio.experience, true);
}

function renderCommunity() {
  renderRoleList(qs("#communityTimeline"), portfolio.community, true);
}

function renderAchievements() {
  const container = qs("#achievementsGrid");
  if (!container) return;

  container.innerHTML = portfolio.achievements.map((achievement) => `
    <article class="proof-item reveal">
      <i class="${achievement.icon}" aria-hidden="true"></i>
      <strong>${achievement.value}</strong>
      <h3>${achievement.title}</h3>
      <p>${achievement.text}</p>
    </article>
  `).join("");
}

function getUniverseSkills() {
  const seen = new Set();
  const flat = [];

  portfolio.skillGroups.forEach((group) => {
    group.skills.forEach((skill) => {
      const key = skill.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      flat.push({ skill, group: group.title });
    });
  });

  return flat.slice(0, 28);
}

function renderSkillsOrbit() {
  const container = qs("#skillsOrbit");
  if (!container) return;

  const nodes = getUniverseSkills();
  container.innerHTML = `
    <div class="skills-orbit__center">SKILLS</div>
    ${nodes.map((node, index) => {
      let ringIndex, nodesInRing, radius, angleOffset = 0;
      if (index < 5) {
        ringIndex = index; nodesInRing = 5; radius = 120;
      } else if (index < 14) {
        ringIndex = index - 5; nodesInRing = 9; radius = 195; angleOffset = 20;
      } else {
        ringIndex = index - 14; nodesInRing = nodes.length - 14; radius = 270; angleOffset = 10;
      }
      const angle = ((360 / nodesInRing) * ringIndex) + angleOffset;
      return `
        <button class="skills-orbit__node" type="button" style="--angle:${angle}deg; --radius:${radius}px" data-skill="${node.skill}" data-group="${node.group}" aria-label="${node.skill}: ${node.group}">
          <span>${node.skill}</span>
        </button>
      `;
    }).join("")}
  `;
}

function initSkillsOrbitInteraction() {
  const orbit = qs("#skillsOrbit");
  const profile = qs("#skillsOrbitProfile");
  if (!orbit || !profile) return;

  const nodes = qsa(".skills-orbit__node", orbit);
  nodes.forEach((node) => {
    const showSkill = () => {
      const skill = node.dataset.skill;
      const group = node.dataset.group;
      profile.innerHTML = `<strong>${skill}</strong><p>${group}. Used as part of the portfolio's consulting, analytics, and product delivery workflow.</p>`;
    };

    node.addEventListener("mouseenter", showSkill);
    node.addEventListener("focus", showSkill);
  });

  if (!prefersReducedMotion) {
    let rotation = 0;
    const tick = () => {
      rotation = (rotation + 0.035) % 360;
      orbit.style.setProperty("--orbit-rotation", `${rotation}deg`);
      window.requestAnimationFrame(tick);
    };
    window.requestAnimationFrame(tick);
  }
}

function initCardFocusStates() {
  const selector = [
    ".thesis-board article",
    ".education-item",
    ".interactive-panel",
    ".case-card",
    ".proof-item",
    ".capability-card",
    ".win-tile"
  ].join(", ");
  const cards = qsa(selector);

  cards.forEach((card) => {
    if (card.dataset.focusReady === "true") return;
    card.dataset.focusReady = "true";

    const setActive = () => {
      const group = card.parentElement;
      if (!group) return;
      qsa(selector, group).forEach((item) => item.classList.remove("is-highlighted"));
      card.classList.add("is-highlighted");
    };

    const clearActive = () => card.classList.remove("is-highlighted");

    card.addEventListener("mouseenter", setActive);
    card.addEventListener("focusin", setActive);
    card.addEventListener("mouseleave", clearActive);
  });
}

function syncHashScroll() {
  if (!window.location.hash) return;
  const target = document.getElementById(window.location.hash.slice(1));
  if (!target) return;
  window.setTimeout(() => target.scrollIntoView({ block: "start" }), 80);
}

function renderWins() {
  const container = qs("#winsGrid");
  if (!container || !portfolio.wins) return;

  container.innerHTML = portfolio.wins.map((item) => `
    <article class="win-tile reveal">
      <h3>${item.title}</h3>
      <strong>${item.subtitle}</strong>
      <p>${item.note}</p>
    </article>
  `).join("");
}

function initContactForm() {
  const form = qs("#contact-form");
  const status = qs("#form-status");
  if (!form) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "Sending...";

    if (!window.emailjs) {
      const formData = new FormData(form);
      const subject = encodeURIComponent(`Portfolio message from ${formData.get("name") || "visitor"}`);
      const body = encodeURIComponent(`${formData.get("message") || ""}\n\nFrom: ${formData.get("email") || ""}`);
      window.location.href = `mailto:adityasrivastav729@gmail.com?subject=${subject}&body=${body}`;
      status.textContent = "Opening your email app...";
      return;
    }

    try {
      window.emailjs.init("user_TTDmetQLYgWCLzHTDgqxm");
      await window.emailjs.sendForm("contact_service", "template_contact", "#contact-form");
      form.reset();
      status.textContent = "Message sent. Thank you for reaching out.";
    } catch (error) {
      console.error(error);
      status.textContent = "Could not send right now. Please email me directly.";
    }
  });
}

function initAnalyticsHooks() {
  window.portfolioTrack = window.portfolioTrack || function portfolioTrack(eventName, detail = {}) {
    window.dispatchEvent(new CustomEvent("portfolio:analytics", { detail: { eventName, ...detail } }));
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: eventName, ...detail });
  };

  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-analytics]");
    if (!target) return;
    window.portfolioTrack("portfolio_interaction", {
      action: target.dataset.analytics,
      label: target.textContent.trim()
    });
  });
}

function initEnhancedInteractions() {
  // Add smooth hover glow effect to cards
  const cards = qsa(".case-card, .capability-card, .proof-item, .experience-item, .education-item");
  
  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty("--mouse-x", x + "px");
      card.style.setProperty("--mouse-y", y + "px");
    });

    card.addEventListener("mouseleave", () => {
      card.style.setProperty("--mouse-x", "50%");
      card.style.setProperty("--mouse-y", "50%");
    });
  });

  // Smooth scroll parallax for hero section
  const heroSection = qs(".hero");
  if (heroSection && !prefersReducedMotion) {
    window.addEventListener("scroll", () => {
      const scrollY = window.scrollY;
      const parallaxElements = qsa(".hero::before, .hero::after", heroSection);
      const intensity = Math.min(scrollY * 0.3, 100);
      heroSection.style.setProperty("--parallax", intensity + "px");
    }, { passive: true });
  }

  // Animate buttons on click
  const buttons = qsa(".btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", function(e) {
      const ripple = document.createElement("span");
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.width = ripple.style.height = size + "px";
      ripple.style.left = x + "px";
      ripple.style.top = y + "px";
      ripple.classList.add("ripple");
      
      this.appendChild(ripple);
      
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Smooth reveal for metric tickers
  const metrics = qsa(".metric-ticker a, .metric-ticker span");
  metrics.forEach((metric, index) => {
    metric.style.setProperty("--index", index);
    metric.style.animation = `slideUp 0.6s ease-out ${index * 0.1}s backwards`;
  });
}

function initScrollAnimations() {
  return;
}

document.addEventListener("visibilitychange", () => {
  const favicon = qs("#favicon");
  if (document.visibilityState === "visible") {
    document.title = "Aditya Srivastav | Solution Consultant, Data Analyst & Decision Intelligence";
    favicon?.setAttribute("href", "assets/images/favicon.png");
  } else {
    document.title = "Aditya Srivastav | Decision Intelligence Portfolio";
    favicon?.setAttribute("href", "assets/images/favhand.png");
  }
});

document.addEventListener("DOMContentLoaded", async () => {
  initNavigation();
  initActiveSections();
  initThemeToggle();
  initCursor();
  initTypedText();
  initAnalyticsHooks();
  initEnhancedInteractions();
  initScrollAnimations();
  renderSkills();
  renderExperience();
  renderCommunity();
  renderAchievements();
  initCardFocusStates();

  const projects = await getProjects();
  renderProjectFilters(projects);
  renderProjects(projects);
  initCardFocusStates();
  syncHashScroll();
  initContactForm();
  initReveal();
});
