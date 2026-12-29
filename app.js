const PROJECTS = [
  {
    icon: "🚗",
    title: "FleetAuto",
    category: ["angular"],
    year: "2026",
    desc: {
      fr: "Application Web complète de gestion de flotte automobile : suivi des véhicules, entretiens, conducteurs et tableaux de bord opérationnels.",
      en: "Full web application for automotive fleet management: vehicle tracking, maintenance schedules, drivers, and operational dashboards."
    },
    tags: ["Angular 17", "TypeScript", "Laravel API", "REST"],
    links: [{ label: "GitHub", url: "https://github.com/ajwadd/fleet-auto" }]
  },
  {
    icon: "🏦",
    title: "Microservices-EBank",
    category: ["java"],
    year: "2025",
    desc: {
      fr: "Architecture bancaire distribuée en Microservices (Java / Spring Boot) avec découpage par domaines métier et communication inter-services.",
      en: "Distributed banking architecture built with Java / Spring Boot microservices, domain decomposition, and inter-service communication."
    },
    tags: ["Java", "Spring Boot", "Microservices", "REST"],
    links: [{ label: "GitHub", url: "https://github.com/ajwadd/Microservices-EBank" }]
  },
  {
    icon: "👥",
    title: "Smart-SIRH",
    category: ["java"],
    year: "2026",
    desc: {
      fr: "Système d'Information Ressources Humaines (SIRH) conçu en Java / Spring Boot pour automatiser et centraliser la gestion RH.",
      en: "Human Resources Information System (HRIS) engineered with Java / Spring Boot to streamline and centralize HR operations."
    },
    tags: ["Java", "Spring Boot", "PostgreSQL", "JPA"],
    links: [{ label: "GitHub", url: "https://github.com/ajwadd/Smart-SIRH" }]
  },
  {
    icon: "🎫",
    title: "Ticket-API",
    category: ["java"],
    year: "2026",
    desc: {
      fr: "Service API REST Java / Spring Boot dédié à la gestion des tickets, workflows de traitement et suivi des demandes.",
      en: "Java / Spring Boot REST API service dedicated to ticket management, status workflows, and request tracking."
    },
    tags: ["Java", "Spring Boot", "REST API", "SQL"],
    links: [{ label: "GitHub", url: "https://github.com/ajwadd/Ticket-api" }]
  },
  {
    icon: "🛒",
    title: "E-Commerce Full-Stack (MERN)",
    category: ["react"],
    year: "2021",
    desc: {
      fr: "Boutique e-commerce complète avec catalogue, panier, authentification et commandes — frontend React/Redux et backend Node.js/Express.",
      en: "Complete e-commerce storefront with catalog, cart, authentication, and orders — React/Redux frontend paired with Node.js/Express API."
    },
    tags: ["React", "Redux", "Node.js", "Express"],
    links: [
      { label: "Frontend", url: "https://github.com/ajwadd/react-ecommerce-frontend" },
      { label: "Backend", url: "https://github.com/ajwadd/ExpressJs-Ecommerce-backend" }
    ]
  },
  {
    icon: "📱",
    title: "Ionic Booking Mobile & Admin UI",
    category: ["mobile", "angular", "react"],
    year: "2021",
    desc: {
      fr: "Application mobile cross-platform de réservation (Ionic / Capacitor / TypeScript) accompagnée d'un tableau de bord d'administration Material UI.",
      en: "Cross-platform mobile booking app (Ionic / Capacitor / TypeScript) paired with a modern Material UI admin dashboard."
    },
    tags: ["Ionic", "Capacitor", "TypeScript", "Material UI"],
    links: [
      { label: "Mobile App", url: "https://github.com/ajwadd/ionic-booking-mobile-app" },
      { label: "Admin UI", url: "https://github.com/ajwadd/Admin-dashboard-material-ui" }
    ]
  }
];

const I18N = {
  fr: {
    nav_flagship: "Projets Phares",
    nav_projects: "Réalisations",
    nav_skills: "Expertise",
    nav_arch: "Ingénierie",
    nav_contact: "Contact",
    hero_badge: "Disponible • Ingénieur Full-Stack & Architecture Cloud",
    hero_greeting: "Bonjour, je suis",
    hero_subtitle: "Je conçois et déploie des applications <strong>Full-Stack orientées production</strong>, avec une forte expertise en <strong>Java 17 / Spring Boot 3</strong>, <strong>Angular / React</strong>, <strong>Sécurité applicative (JWT, RBAC, Keycloak)</strong> et <strong>Cloud AWS</strong>.",
    cta_projects: "Découvrir mes projets",
    cta_contact: "Me contacter",
    metric_repos: "Dépôts GitHub publics",
    metric_since: "Actif sur GitHub depuis",
    metric_e2e: "DDD • API • UI • AWS",
    card_focus: "SaaS • FinTech • Cloud",
    eyebrow_flagship: "01 / PROJETS PHARES",
    title_flagship: "Systèmes Full-Stack conçus pour la production",
    desc_flagship: "Des plateformes complètes combinant architecture backend rigoureuse, sécurité avancée, interfaces réactives et déploiement cloud.",
    msh_desc: "Plateforme SaaS ERP & PMS multi-tenant pour l'hôtellerie marocaine (Hôtels, Riads). Architecture Monolithe Modulaire DDD & Hexagonale avec isolation multi-tenant stricte, anti-double réservation native PostgreSQL (<code>btree_gist</code>), facturation fiscale marocaine (TVA & taxe de séjour), conformité CNDP et Concierge IA RAG.",
    msh_h1: "Backend Spring Boot 3.3 / Java 17 : 8 modules DDD, Flyway, ArchUnit, JWT & paiement idempotent",
    msh_h2: "Frontend Angular Standalone & Signals : design system marocain, trilingue FR / AR (RTL) / EN",
    msh_h3: "Infra conteneurisée Docker Compose : PostgreSQL 16, MinIO S3 & Mailpit",
    eventpro_desc: "Plateforme complète de gestion d'événements et billetterie haute concurrence déployée en production sur AWS. Conçue pour garantir zéro surbooking grâce aux verrous pessimistes, réservations temporaires 10 min avec scheduler, paiements idempotents et compostage unique (<code>409 Conflict</code>).",
    ep_h1: "API Spring Boot 3 : <code>PESSIMISTIC_WRITE</code>, JWT + RBAC (4 rôles), règle remboursement 48h, JUnit 5 / Mockito",
    ep_h2: "Angular SPA : Role Guards, intercepteur Bearer, checkout avec compte à rebours & scanner Check-In",
    ep_h3: "Déploiement AWS : Amazon EC2 (Linux 2023 / systemd) + Amazon RDS PostgreSQL privé chiffré SSL",
    eyebrow_projects: "02 / AUTRES RÉALISATIONS GITHUB",
    title_projects: "Projets & Architectures",
    desc_projects: "Sélection de projets open-source issus de mes 25+ dépôts GitHub couvrant microservices, gestion RH, flotte automobile, e-commerce et mobile.",
    filter_all: "Tous",
    eyebrow_skills: "03 / EXPERTISE TECHNIQUE",
    title_skills: "Stack maîtrisée de bout en bout",
    sk_be_title: "Backend & Architecture",
    sk_be_desc: "Conception d'APIs robustes, monolithes modulaires DDD, microservices et gestion de la concurrence transactionnelle.",
    sk_sec_title: "Sécurité & IAM",
    sk_sec_desc: "Sécurisation des APIs et isolation des données en production avec authentification moderne et contrôle d'accès granulaire.",
    sk_fe_title: "Frontend & Mobile",
    sk_fe_desc: "Interfaces web réactives, ergonomiques et multilingues (y compris RTL) ainsi qu'applications mobiles cross-platform.",
    sk_cloud_title: "Cloud AWS, BDD & DevOps",
    sk_cloud_desc: "Déploiement sécurisé sur le cloud, administration Linux, conteneurisation et tests automatisés.",
    eyebrow_arch: "04 / APPROCHE D'INGÉNIERIE",
    title_arch: "Ce qui distingue mes réalisations",
    p1_title: "Intégrité & Concurrence",
    p1_desc: "Protection contre les conflits concurrents au niveau applicatif et base de données (verrous <code>PESSIMISTIC_WRITE</code>, contraintes d'exclusion PostgreSQL <code>btree_gist</code>, paiements idempotents).",
    p2_title: "Architecture Maintenable",
    p2_desc: "Découpage clair par domaines métier (DDD, Architecture Hexagonale, Monolithe Modulaire) validé automatiquement par des tests d'architecture ArchUnit.",
    p3_title: "Security by Design",
    p3_desc: "Secrets externalisés par variables d'environnement, bases RDS non-publiques chiffrées en SSL, JWT + RBAC strict et protection anti-IDOR.",
    eyebrow_contact: "05 / CONTACT",
    title_contact: "Construisons votre prochain projet ensemble",
    desc_contact: "Disponible pour des opportunités en tant qu'Ingénieur Full-Stack Java / Angular / Cloud AWS ou des missions d'architecture logicielle.",
    btn_copy_email: "Copier l'email",
    footer_built: "Conçu et déployé sur GitHub Pages",
    toast_copied: "Email copié : hafid.belfqir@gmail.com"
  },
  en: {
    nav_flagship: "Flagship",
    nav_projects: "Projects",
    nav_skills: "Skills",
    nav_arch: "Engineering",
    nav_contact: "Contact",
    hero_badge: "Available • Full-Stack Software Engineer & Cloud",
    hero_greeting: "Hello, I'm",
    hero_subtitle: "I design and ship <strong>production-grade Full-Stack applications</strong>, with deep expertise in <strong>Java 17 / Spring Boot 3</strong>, <strong>Angular / React</strong>, <strong>Application Security (JWT, RBAC, Keycloak)</strong>, and <strong>AWS Cloud</strong>.",
    cta_projects: "Explore Projects",
    cta_contact: "Get in Touch",
    metric_repos: "Public GitHub Repos",
    metric_since: "Active on GitHub since",
    metric_e2e: "DDD • API • UI • AWS",
    card_focus: "SaaS • FinTech • Cloud",
    eyebrow_flagship: "01 / FLAGSHIP PROJECTS",
    title_flagship: "Production-ready Full-Stack Systems",
    desc_flagship: "End-to-end platforms combining clean backend architecture, hardened security, modern reactive UIs, and cloud deployment.",
    msh_desc: "Multi-tenant SaaS ERP & PMS platform for Moroccan hospitality (Hotels & Riads). Modular Monolith built with DDD & Hexagonal architecture, strict tenant isolation, PostgreSQL native anti-double-booking (<code>btree_gist</code>), Moroccan VAT & tourist tax billing, CNDP compliance, and RAG AI Concierge.",
    msh_h1: "Spring Boot 3.3 / Java 17 backend: 8 DDD modules, Flyway, ArchUnit, JWT & idempotent payments",
    msh_h2: "Angular Standalone & Signals frontend: custom Moroccan design system, live FR / AR (RTL) / EN",
    msh_h3: "Containerized Docker Compose infra: PostgreSQL 16, MinIO S3 & Mailpit",
    eventpro_desc: "High-concurrency event management and ticketing platform deployed on AWS. Engineered for zero overbooking using pessimistic locks, 10-minute reservation holds with scheduled expiration, idempotent payments, and single-use check-in (<code>409 Conflict</code>).",
    ep_h1: "Spring Boot 3 API: <code>PESSIMISTIC_WRITE</code>, JWT + RBAC (4 roles), 48h refund policy, JUnit 5 / Mockito",
    ep_h2: "Angular SPA: Role Guards, Bearer interceptor, countdown checkout & Check-In scanner",
    ep_h3: "AWS Infrastructure: Amazon EC2 (Linux 2023 / systemd) + private SSL-encrypted Amazon RDS PostgreSQL",
    eyebrow_projects: "02 / MORE GITHUB PROJECTS",
    title_projects: "Selected Works & Architectures",
    desc_projects: "Open-source repositories from my 25+ GitHub projects spanning microservices, HRIS, fleet management, e-commerce, and mobile.",
    filter_all: "All",
    eyebrow_skills: "03 / TECHNICAL EXPERTISE",
    title_skills: "End-to-End Engineering Stack",
    sk_be_title: "Backend & Architecture",
    sk_be_desc: "Resilient REST APIs, DDD modular monoliths, microservices, and high-concurrency transactional systems.",
    sk_sec_title: "Security & IAM",
    sk_sec_desc: "Production API security, strict data isolation, modern authentication, and fine-grained access control.",
    sk_fe_title: "Frontend & Mobile",
    sk_fe_desc: "Responsive, accessible, multilingual web applications (including RTL) and cross-platform mobile apps.",
    sk_cloud_title: "AWS Cloud, Data & DevOps",
    sk_cloud_desc: "Secure cloud deployments, Linux administration, containerization, and automated test suites.",
    eyebrow_arch: "04 / ENGINEERING PRINCIPLES",
    title_arch: "What sets my engineering apart",
    p1_title: "Data Integrity & Concurrency",
    p1_desc: "Double-layer race-condition protection across app and database (<code>PESSIMISTIC_WRITE</code> locks, PostgreSQL <code>btree_gist</code> exclusion constraints, idempotent payments).",
    p2_title: "Maintainable Architecture",
    p2_desc: "Clear bounded contexts (DDD, Hexagonal Architecture, Modular Monolith) continuously verified with ArchUnit architecture tests.",
    p3_title: "Security by Design",
    p3_desc: "Environment-injected secrets, private SSL-enforced RDS databases, strict JWT + RBAC enforcement, and anti-IDOR protection.",
    eyebrow_contact: "05 / CONTACT",
    title_contact: "Let's build your next project together",
    desc_contact: "Open to Full-Stack Java / Angular / AWS Software Engineering opportunities and software architecture consulting.",
    btn_copy_email: "Copy Email",
    footer_built: "Designed & deployed on GitHub Pages",
    toast_copied: "Email copied: hafid.belfqir@gmail.com"
  }
};

let currentLang = "fr";
let currentFilter = "all";

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  const filtered = currentFilter === "all"
    ? PROJECTS
    : PROJECTS.filter((p) => p.category.includes(currentFilter));

  grid.innerHTML = filtered.map((p) => `
    <article class="project-card">
      <div class="project-head">
        <span class="project-icon">${p.icon}</span>
        <span class="mono muted">${p.year}</span>
      </div>
      <h3>${p.title}</h3>
      <p>${p.desc[currentLang]}</p>
      <div class="tech-pills">
        ${p.tags.map((t) => `<span>${t}</span>`).join("")}
      </div>
      <div class="card-links">
        ${p.links.map((l) => `<a class="project-link" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label} ↗</a>`).join("")}
      </div>
    </article>
  `).join("");
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.innerHTML = dict[key];
  });
  document.getElementById("langToggle").textContent = lang === "fr" ? "EN" : "FR";
  renderProjects();
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("portfolio-theme", theme);
  document.getElementById("iconSun").classList.toggle("hidden", theme === "dark");
  document.getElementById("iconMoon").classList.toggle("hidden", theme === "light");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

// Init
document.getElementById("year").textContent = new Date().getFullYear();

const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
applyTheme(savedTheme);
applyLanguage("fr");

document.getElementById("themeToggle").addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
});

document.getElementById("langToggle").addEventListener("click", () => {
  applyLanguage(currentLang === "fr" ? "en" : "fr");
});

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.getAttribute("data-filter");
    renderProjects();
  });
});

document.getElementById("copyEmailBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("hafid.belfqir@gmail.com");
    showToast(I18N[currentLang].toast_copied);
  } catch {
    showToast("hafid.belfqir@gmail.com");
  }
});

// Scroll reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
