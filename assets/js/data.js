/* ==========================================================================
   VERIFIED PORTFOLIO DATA & DOMAIN INTELLIGENCE MODEL
   Every entry in this file is directly verified against repository records.
   ========================================================================== */

export const PROFILE = {
  name: "Aditya Srivastav",
  role: "Solution Consultant",
  tagline: "SaaS · SAP & MDM · Product",
  location: "Noida, India",
  email: "adityasrivastav729@gmail.com",
  linkedin: "https://www.linkedin.com/in/adityasrivastav1/",
  github: "https://github.com/AdityaSrivastavDS",
  resumeUrl: "https://drive.google.com/file/d/1NCRBfCQBfQyThLRbYbnMCAb8PENvMMGH/view?usp=sharing",
  availability: "Open to Solution Consulting, Product & Decision Intelligence collaborations",
  emailjs: {
    publicKey: "user_TTDmetQLYgWCLzHTDgqxm",
    serviceId: "contact_service",
    templateId: "template_contact"
  }
};

export const IMPACT_METRICS = [
  {
    id: "consulting-tenure",
    value: 1,
    suffix: "+ yr",
    label: "Enterprise SaaS Consulting",
    detail: "At Prospecta Software (Nov 2025 – Present), progressing from Associate Consultant to Solution Consultant across global implementations.",
    accent: "gold",
    visual: "progression"
  },
  {
    id: "global-verticals",
    value: 8,
    suffix: "+ verticals",
    label: "Global Enterprise Verticals",
    detail: "Leading discovery, SAP field mapping, MDO workflows, and UAT across Chemical, Mining, Energy, and Manufacturing clients.",
    accent: "aqua",
    visual: "pipeline"
  },
  {
    id: "case-studies",
    value: 80,
    suffix: "+ builds",
    label: "Systems, BI & AI Builds",
    detail: "Including 17 featured case studies, 4 live deployed web products, an 8,640-record simulated SAP Ariba KPI workbook, and an 80+ event computer vision system.",
    accent: "violet",
    visual: "bars"
  },
  {
    id: "community-reach",
    value: 3000,
    suffix: "+",
    label: "Learners Mentored Globally",
    detail: "Through Microsoft Student Ambassador, AWS Community Builder (AI Engineering), and Google Developer Club leadership.",
    accent: "coral",
    visual: "pulse"
  },
  {
    id: "enablement",
    value: 400,
    suffix: "+",
    label: "Talks & Workshops",
    detail: "Delivered 400+ talks and hands-on workshops alongside 5 orchestrated hackathons and 10 coding competitions focused on applied cloud, AI, and data.",
    accent: "gold",
    visual: "nodes"
  }
];

export const FOUR_PERSPECTIVES = [
  {
    id: "business",
    index: "01",
    title: "Business Understanding",
    subtitle: "Root-cause discovery before solution design",
    accent: "gold",
    statement: "Every enterprise engagement starts by unpacking operational bottlenecks, commercial stakes, and stakeholder incentives.",
    practice: [
      "Facilitating discovery sessions with cross-functional business stakeholders across Chemical, Mining, Energy, and Manufacturing.",
      "Translating ambiguous business pain into structured functional requirements, process flows, and sign-off blueprints."
    ],
    connectsTo: ["Data Intelligence", "Product Thinking"]
  },
  {
    id: "data",
    index: "02",
    title: "Data Intelligence",
    subtitle: "Governance, SAP mapping & decision modeling",
    accent: "aqua",
    statement: "Enterprise software fails when underlying master data is fragmented. Clean, governed, traceable data creates trust.",
    practice: [
      "Designing Master Data Management (MDM) architectures on Prospecta MDO with SAP field mapping and delta synchronization.",
      "Writing DAXE transformation logic, validation rules, SQL queries, and executive BI KPI models in Power BI and Excel."
    ],
    connectsTo: ["Business Understanding", "Technology Execution"]
  },
  {
    id: "product",
    index: "03",
    title: "Product Thinking",
    subtitle: "Adoption-first workflows & lifecycle clarity",
    accent: "violet",
    statement: "A technically sound solution still misses the mark if business teams avoid using it. Workflow ergonomics drive adoption.",
    practice: [
      "Structuring approval hierarchies, exception handling, and intuitive UI workflows that match real operational cadence.",
      "Partnering on product and solution refinements informed by user acceptance testing (UAT) and field feedback."
    ],
    connectsTo: ["Business Understanding", "Technology Execution"]
  },
  {
    id: "technology",
    index: "04",
    title: "Technology Execution",
    subtitle: "From applied ML & cloud to enterprise delivery",
    accent: "coral",
    statement: "Hands-on engineering depth enables pragmatic architecture trade-offs and credible collaboration with engineering teams.",
    practice: [
      "Building and deploying full-stack analytics tools, NLP classifiers, and real-time OpenCV/CNN vision pipelines in Python.",
      "Shipping cloud-hosted products, version-controlled pipelines, and rigorous UAT validation from blueprint to production."
    ],
    connectsTo: ["Data Intelligence", "Product Thinking"]
  }
];

export const PROSPECTA_LIFECYCLE = [
  {
    step: "01",
    phase: "Discovery & Scoping",
    summary: "Lead client engagement workshops across Chemical, Mining, Energy, and Manufacturing to surface core business and master-data gaps.",
    artifacts: ["Stakeholder Interviews", "As-Is / To-Be Process Flows", "Requirement Specifications"]
  },
  {
    step: "02",
    phase: "Solution Blueprinting",
    summary: "Translate functional needs into structured solution blueprints, data governance standards, and validation rule matrices.",
    artifacts: ["Functional Blueprints", "SAP Field Mapping", "Approval Workflow Design"]
  },
  {
    step: "03",
    phase: "MDO & DAXE Engineering",
    summary: "Configure datasets and business workflows on Prospecta MDO, authoring DAXE transformation logic for automated quality enforcement.",
    artifacts: ["Prospecta MDO Datasets", "DAXE Rule Logic", "Business Rule Automation"]
  },
  {
    step: "04",
    phase: "Migration & SAP Sync",
    summary: "Oversee enterprise data cleansing, master-record migration preparation, SAP integration mapping, and delta synchronization.",
    artifacts: ["Data Cleansing Rules", "Migration Templates", "SAP Delta Sync"]
  },
  {
    step: "05",
    phase: "UAT & Go-Live Delivery",
    summary: "Author structured test cases, guide User Acceptance Testing (UAT), resolve edge-case defects, and mentor Associate Consultants.",
    artifacts: ["UAT Test Suites", "Defect Triage", "Enablement & Mentoring"]
  }
];

export const EXPERIENCES = [
  {
    id: "prospecta-sc",
    company: "Prospecta Software",
    role: "Solution Consultant",
    track: "Enterprise SaaS & MDM",
    period: "Jun 2026 – Present",
    location: "Noida, India",
    badge: "Promoted",
    accent: "gold",
    summary: "Architecting strategic master-data and enterprise workflow solutions across global Chemical, Mining, Energy, and Manufacturing clients while mentoring junior consultants.",
    highlights: [
      "Promoted to Solution Consultant to design and deliver strategic solutions aligned directly with client business objectives.",
      "Lead client engagement sessions to define complex operational challenges and architect scalable MDO and SAP-integrated solutions.",
      "Drive platform optimization initiatives on Prospecta MDO, elevating system performance and enterprise data quality standards.",
      "Mentor Associate Consultants and junior team members on functional specification rigor, DAXE patterns, and delivery excellence."
    ],
    tags: ["Prospecta MDO", "SAP Integration", "Solution Architecture", "DAXE", "Client Leadership", "UAT"]
  },
  {
    id: "prospecta-ac",
    company: "Prospecta Software",
    role: "Associate Consultant",
    track: "Enterprise Delivery Foundation",
    period: "Nov 2025 – May 2026",
    location: "Noida, India",
    badge: "Foundation",
    accent: "aqua",
    summary: "Translated client business requirements into functional blueprints, configured MDO datasets and DAXE processing logic, and supported full-cycle implementation through UAT.",
    highlights: [
      "Engaged with global enterprise clients across Chemical, Mining, Energy, and Manufacturing to convert business needs into functional and technical requirements.",
      "Prepared structured project documentation including requirement specifications, process flows, solution blueprints, and UAT test cases.",
      "Built and maintained master datasets on Prospecta MDO by configuring business rules, workflows, SAP field mappings, and delta synchronization.",
      "Developed DAXE transformation logic for automated data processing and quality enforcement across the implementation lifecycle."
    ],
    tags: ["Requirements Gathering", "Blueprinting", "Data Migration", "DAXE", "Process Flows", "Test Cases"]
  },
  {
    id: "digipodium",
    company: "Digipodium",
    role: "Data Science Intern · Industrial Training",
    track: "Applied Computer Vision & ML",
    period: "Feb 2025 – May 2025",
    location: "Lucknow, India",
    badge: "Applied AI",
    accent: "coral",
    summary: "Engineered and deployed a real-time CNN computer-vision safety system alongside cross-functional ML preprocessing and hyperparameter validation.",
    highlights: [
      "Built and deployed PoseGuard, a real-time driver monitoring system using Python, OpenCV, and CNNs, logging 80+ distraction events during testing.",
      "Cleaned and transformed multi-source datasets in Python to improve training consistency and model evaluation reliability.",
      "Collaborated with ML teammates on hyperparameter tuning and cross-validation workflows, translating technical results into clear visuals."
    ],
    tags: ["Python", "OpenCV", "CNN", "TensorFlow", "Cross-Validation"]
  },
  {
    id: "hp",
    company: "HP",
    role: "Corporate Venture Capital & Business Analytics Intern",
    track: "Venture Strategy & Financial Modeling",
    period: "May 2024 – Jul 2024",
    location: "Remote / Corporate Analytics",
    badge: "Strategy",
    accent: "violet",
    summary: "Evaluated early-stage technology startups through market trend research, financial forecasting models, and senior executive investment briefings.",
    highlights: [
      "Researched emerging market trends to surface promising technology ventures for corporate venture evaluation.",
      "Built financial models and scenario projections to support quantitative due diligence and forecasting accuracy.",
      "Synthesized findings into executive recommendations presented to senior leadership to inform investment decisions."
    ],
    tags: ["Market Research", "Financial Modeling", "Venture Evaluation", "Executive Decks"]
  },
  {
    id: "headstarter",
    company: "Headstarter AI",
    role: "Software Engineer Fellow",
    track: "AI Product Prototyping",
    period: "Apr 2024 – Sep 2024",
    location: "Remote Fellowship",
    badge: "Product Build",
    accent: "aqua",
    summary: "Shipped rapid product prototypes including a Market Trends BI dashboard and an AI-powered inventory management application.",
    highlights: [
      "Built a Market Trends dashboard empowering businesses to visualize and interpret sales performance patterns.",
      "Created 'Pantry Tracker,' an AI-assisted inventory management system streamlining stock tracking workflows.",
      "Practiced iterative shipping, code reviews, and performance-focused frontend/backend product development."
    ],
    tags: ["Product Prototyping", "Market Analytics", "AI Workflows", "Full-Stack Web"]
  },
  {
    id: "360digitmg",
    company: "360DigiTMG",
    role: "Data Science Trainee",
    track: "Analytics Foundations",
    period: "Oct 2023 – Nov 2023",
    location: "Training Apprenticeship",
    badge: "Training",
    accent: "gold",
    summary: "Completed intensive training across end-to-end data preprocessing, exploratory analysis, predictive modeling, and data storytelling.",
    highlights: [
      "Executed data cleaning, preprocessing, and exploratory data analysis workflows on structured datasets.",
      "Built and evaluated supervised machine-learning classification models and interactive visual summaries."
    ],
    tags: ["Data Preprocessing", "EDA", "Scikit-Learn", "Visualization"],
    credentialUrl: "https://www.linkedin.com/in/adityasrivastav1/details/experience/edit/forms/2324181248/"
  }
];

export const ECOSYSTEM_DOMAINS = [
  {
    id: "consulting",
    label: "Enterprise Consulting",
    short: "Consulting",
    accent: "gold",
    coords: { x: 240, y: 110 },
    connections: ["sap-mdm", "business-analysis", "product"],
    headline: "Leading discovery, blueprinting, and client alignment across global enterprise rollouts.",
    application: "Bridges executive expectations with functional reality across Chemical, Mining, Energy, and Manufacturing implementations at Prospecta Software.",
    skills: ["Requirements Gathering", "Client Workshops", "Solution Blueprinting", "Stakeholder Alignment", "UAT Leadership", "Junior Mentoring"],
    relatedWork: ["SAP Ariba Adoption Intelligence & Procurement Transformation", "Prospecta Software — Solution Consultant"]
  },
  {
    id: "sap-mdm",
    label: "SAP & Master Data Management",
    short: "SAP & MDM",
    accent: "aqua",
    coords: { x: 560, y: 110 },
    connections: ["consulting", "data-analytics", "technical"],
    headline: "Designing governed master data models, SAP field mappings, and automated quality logic.",
    application: "Architects clean, compliant data flows on Prospecta MDO using DAXE rules, delta synchronization, and ERP field alignment.",
    skills: ["Prospecta MDO", "SAP Field Mapping", "SAP Ariba", "Master Data Governance", "DAXE Rule Logic", "Delta Sync & Migration"],
    relatedWork: ["SAP Ariba Adoption Intelligence & Procurement Transformation", "Prospecta Software — Associate & Solution Consultant"]
  },
  {
    id: "business-analysis",
    label: "Business Analysis",
    short: "Business Analysis",
    accent: "gold",
    coords: { x: 140, y: 270 },
    connections: ["consulting", "product", "data-analytics"],
    headline: "Converting complex operational ambiguity into testable functional specs and KPI frameworks.",
    application: "Deconstructs procurement, inventory, and venture evaluation problems into measurable decision criteria and process maps.",
    skills: ["Business Process Mapping", "Functional Specifications", "KPI Modeling", "Gap & Exception Analysis", "Financial Forecasting", "Test Case Design"],
    relatedWork: ["HP — CVC & Business Analytics Intern", "SAP Ariba Adoption Intelligence & Procurement Transformation"]
  },
  {
    id: "product",
    label: "Product Management",
    short: "Product Strategy",
    accent: "violet",
    coords: { x: 400, y: 250 },
    connections: ["consulting", "business-analysis", "data-analytics", "ai-automation", "technical"],
    headline: "Sitting at the center: shaping workflows that balance system elegance with business-user adoption.",
    application: "Connects user pain points, analytics instrumentation, and engineering constraints into intuitive enterprise & web products.",
    skills: ["Product Strategy", "Workflow Ergonomics", "User Acceptance Testing", "Adoption Tracking", "Roadmapping", "Prototype Scoping"],
    relatedWork: ["Multilingual Chatbot Ticket Booking System", "Headstarter AI — Software Engineer Fellow"]
  },
  {
    id: "data-analytics",
    label: "Data & Analytics",
    short: "Data & BI",
    accent: "aqua",
    coords: { x: 660, y: 270 },
    connections: ["sap-mdm", "business-analysis", "product", "ai-automation"],
    headline: "Turning fragmented transactional records into executive-grade decision intelligence.",
    application: "Builds interactive Power BI and Power Query models with exception monitoring, cohort comparisons, and DAX calculations.",
    skills: ["Advanced SQL", "Power BI & DAX", "MS Excel & Power Query", "Data Modeling", "Pandas & NumPy", "Executive Reporting"],
    relatedWork: ["Ecommerce Sales Dashboard", "Cricket Best 11 Analysis Dashboard", "SAP Ariba Adoption Intelligence & Procurement Transformation"]
  },
  {
    id: "ai-automation",
    label: "AI & Automation",
    short: "AI & ML",
    accent: "coral",
    coords: { x: 260, y: 410 },
    connections: ["product", "data-analytics", "technical"],
    headline: "Applying computer vision, NLP, and intelligent automation where deterministic rules stop.",
    application: "Delivers practical CV safety alerts, sentiment classifiers, and conversational AI workflows backed by cross-validated pipelines.",
    skills: ["Python ML Stack", "Computer Vision (OpenCV / CNN)", "NLP & Sentiment Analysis", "TensorFlow & Scikit-Learn", "AWS AI Engineering", "Speech & Chatbot Flows"],
    relatedWork: ["PoseGuard", "Amazon Product Reviews Sentiment Analyzer", "Mental Health Sentiment Analysis"]
  },
  {
    id: "technical",
    label: "Technical Implementation",
    short: "Engineering",
    accent: "coral",
    coords: { x: 540, y: 410 },
    connections: ["sap-mdm", "product", "ai-automation"],
    headline: "Hands-on full-stack, relational database, and cloud delivery from prototype to production.",
    application: "Bridges architectural specs and running software across Python/Flask, JavaScript/WebGL, MySQL/PostgreSQL, AWS, and Git.",
    skills: ["Python & Flask", "JavaScript & Three.js", "MySQL & PostgreSQL", "Java & OOP", "AWS / Azure Cloud", "Git & Deployment"],
    relatedWork: ["Multilingual Chatbot Ticket Booking System", "Hospital Management System", "Rubik Cube"]
  }
];

export const EDUCATION = {
  degree: "Bachelor of Computer Application (BCA)",
  specialization: "Data Science & Artificial Intelligence",
  institution: "Babu Banarasi Das University (BBDU)",
  location: "Lucknow, India",
  period: "2022 – 2025 · Graduated",
  image: "./assets/images/educat/college.webp",
  fallbackImage: "./assets/images/educat/college.jpg",
  coursework: [
    "Data Structures & Algorithms",
    "Relational Database Systems (SQL)",
    "Machine Learning & Neural Networks",
    "Probability & Applied Statistics",
    "Software Engineering & Architecture"
  ]
};

export const COMMUNITY_ROLES = [
  {
    id: "aws",
    organization: "Amazon Web Services (AWS)",
    role: "Community Builder — AI Engineering",
    period: "Mar 2025 – Jan 2026",
    accent: "coral",
    highlight: "Global AI Engineering Cohort",
    summary: "Selected member of the AWS Community Builders program focused on practical AI engineering patterns, cloud experimentation, and knowledge sharing.",
    points: [
      "Explored and shared practical AI engineering architectures across AWS cloud ecosystems.",
      "Connected cloud-backed AI patterns directly into applied builds, workshops, and community mentoring."
    ],
    link: "https://www.linkedin.com/in/adityasrivastav1/details/experience/edit/forms/2597823242/"
  },
  {
    id: "microsoft",
    organization: "Microsoft",
    role: "Microsoft Student Ambassador",
    period: "Oct 2023 – Feb 2025",
    accent: "aqua",
    highlight: "3,000+ Learners Mentored Globally",
    summary: "Led cloud, data, and AI enablement sessions, organized technical hackathons, and collaborated with a global ambassador network.",
    points: [
      "Mentored students across global tech communities on AI, cloud fundamentals, and portfolio execution.",
      "Led collaborative technology builds and organized hackathons, technical talks, and cloud skill challenges."
    ]
  },
  {
    id: "gdsc-lead",
    organization: "Google Developer Club · BBDU",
    role: "Project Lead & Data Science Team Lead",
    period: "Feb 2023 – Jun 2025",
    accent: "violet",
    highlight: "28 Months of Chapter Leadership",
    summary: "Progressed from Data Science Team Lead (Feb 2023 – Apr 2024) to Project Lead (May 2024 – Jun 2025), guiding student teams from theory to working demos.",
    points: [
      "Led cross-disciplinary project teams across design, data, and engineering from problem scoping through demo day.",
      "Guided Python, data analytics, and machine-learning workshops connecting fundamentals to portfolio outcomes."
    ]
  },
  {
    id: "hacktoberfest",
    organization: "Hacktoberfest",
    role: "Open Source Contributor",
    period: "Oct 2022 – Nov 2022",
    accent: "gold",
    highlight: "Verified OSS Contributions",
    summary: "Contributed pull requests across bug fixes, documentation clarity, and feature refinements in collaborative Git workflows.",
    points: [
      "Completed Hacktoberfest contribution milestones through issue triage, code reviews, and GitHub collaboration."
    ]
  }
];

export const FLAGSHIP_TELEMETRY = {
  projectName: "SAP Ariba Adoption Intelligence & Procurement Transformation",
  note: "Simulated demonstration metrics captured directly from the project workbook preview:",
  tabs: [
    {
      id: "exec",
      label: "Executive Summary",
      kpis: [
        { label: "Target Achievement", value: "92.1%", sub: "Scale-normalised KPI attainment" },
        { label: "Adoption Rate", value: "95.8%", sub: "Active vs monitored KPI records" },
        { label: "KPIs Monitored", value: "48", sub: "Across 5 SAP Ariba solutions" },
        { label: "Records Evaluated", value: "8,640", sub: "15 simulated business units" }
      ],
      insight: "Unified executive reporting across Ariba Sourcing (103.1%), Ariba Contracts (93.8%), Ariba Buying (97.8%), SLP (92.4%), and Supplier Risk (51.7%)."
    },
    {
      id: "model",
      label: "Data Model & Architecture",
      kpis: [
        { label: "Modules Covered", value: "5", sub: "Sourcing · Contracts · Buying · SLP · Risk" },
        { label: "Workbooks Views", value: "7", sub: "Exec · Adoption · KPI · Regional · Exceptions" },
        { label: "Critical Exceptions", value: "5", sub: "Flagged <85% threshold automatically" },
        { label: "Timeline Horizon", value: "24 mo", sub: "Rolling achievement & adoption trend" }
      ],
      insight: "Structured Power Query transformation pipeline converting raw SAP Ariba KPI master definitions into exception-prioritized consulting diagnostics."
    }
  ]
};

export const PROFESSIONAL_CERTIFICATION = {
  id: "sap-mdg",
  tier: "Professional Certification",
  name: "SAP Certified — Master Data Governance",
  organization: "SAP",
  fileBase: "sap-certified-sap-master-data-governance",
  summary: "Official SAP professional certification validating enterprise Master Data Governance architecture, data quality workflows, consolidation, and SAP S/4HANA integration principles.",
  relevance: "Directly underpins enterprise MDM delivery at Prospecta Software across Prospecta MDO, SAP field mapping, governance rules, and delta synchronization."
};

export const CERTIFICATIONS = [
  {
    id: "iit-kanpur-ds",
    name: "Professional Certificate Course in Data Science",
    organization: "E & ICT Academy, IIT Kanpur (MeitY & IIT Kanpur)",
    category: "data",
    categoryLabel: "Data & BI",
    fileBase: "professional data science course by IIT Kanpur",
    note: "Joint initiative of MeitY & IIT Kanpur"
  },
  {
    id: "harvard-cs50",
    name: "CS50x: Computer Science Fundamentals",
    organization: "Harvard University (CS50)",
    category: "cs",
    categoryLabel: "CS & SQL",
    fileBase: "CS50 CS Fundamentals by Harvward University",
    note: "Ten problem sets, ten labs, and one final project"
  },
  {
    id: "atlassian-cloud",
    name: "Atlassian Credentialed in Cloud Fundamentals",
    organization: "Atlassian",
    category: "cloud",
    categoryLabel: "Cloud & Platforms",
    fileBase: "atlassian cloud fundamentals",
    note: "Issued Aug 2026 · Cloud apps, integrations, AI & Guard"
  },
  {
    id: "hackerrank-sql-adv",
    name: "SQL (Advanced)",
    organization: "HackerRank",
    category: "cs",
    categoryLabel: "CS & SQL",
    fileBase: "sql advanced by hacker rank",
    note: "Earned Jul 17, 2025 · ID: DF41FE13A56C"
  },
  {
    id: "ibm-prompt",
    name: "Prompt Engineering for Everyone",
    organization: "IBM Skills Network (Cognitive Class)",
    category: "ai",
    categoryLabel: "AI & ML",
    fileBase: "prompt engineering by IBM",
    note: "Issued May 28, 2025 · Course AI0117EN"
  },
  {
    id: "ibm-ml-python",
    name: "Machine Learning with Python",
    organization: "IBM Developer Skills Network (Cognitive Class)",
    category: "ai",
    categoryLabel: "AI & ML",
    fileBase: "machine learning with Python by IBM",
    note: "Issued Jun 18, 2023 · Course ML0101EN"
  },
  {
    id: "linkedin-powerbi",
    name: "Power BI: Dashboards for Beginners",
    organization: "LinkedIn Learning",
    category: "data",
    categoryLabel: "Data & BI",
    fileBase: "power bi dashboard by linkedin",
    note: "Completed Jan 27, 2024 · Microsoft Power BI"
  },
  {
    id: "google-genai",
    name: "Introduction to Generative AI",
    organization: "Google Cloud",
    category: "ai",
    categoryLabel: "AI & ML",
    fileBase: "introduction to generative ai by google",
    note: "Completion Badge · Oct 4, 2023"
  },
  {
    id: "accenture-ai",
    name: "Digital Skills: Artificial Intelligence",
    organization: "Accenture",
    category: "ai",
    categoryLabel: "AI & ML",
    fileBase: "Artificial Intelligence by Accenture",
    note: "Certificate of Achievement · AI in the workplace"
  },
  {
    id: "ibm-rpa",
    name: "Installing IBM Robotic Process Automation",
    organization: "IBM Training",
    category: "cloud",
    categoryLabel: "Cloud & Platforms",
    fileBase: "IBM Robotic process automation by IBM",
    note: "Completed Jul 20, 2023"
  },
  {
    id: "hackerrank-ps",
    name: "Problem Solving (Basic)",
    organization: "HackerRank",
    category: "cs",
    categoryLabel: "CS & SQL",
    fileBase: "problem solving by hacker rank",
    note: "Earned Feb 21, 2024 · ID: B0FDC07FAF1C"
  }
];

