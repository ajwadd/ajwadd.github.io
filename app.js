const GITHUB_USER = "ajwadd";
const CACHE_KEY = "ajwadd_github_live_v2";
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

const EXCLUDED_REPOS = new Set([
  "ajwadd",
  "ajwadd.github.io",
  "test",
  "msh-erp-backend",
  "msh-erp-frontend",
  "eventpro-api",
  "eventpro-frontend",
  "Portfolio",
  "Full-Project-Ecom",
  "EcommerceBackend",
  "EcommerceFrontEnd",
  "getFrontend",
  "ged",
  "simple-app",
  "listing-app",
  "Angular-exercice",
  "Agile",
  "Designs-with-material-ui-and-reactJs"
]);

// Rich curated metadata for known repositories; any brand-new GitHub repo is auto-discovered too!
const CURATED_META = {
  "Microservices-EBank": {
    icon: "🏦",
    category: ["java"],
    tags: ["Java 17", "Spring Cloud", "Prometheus", "Grafana", "Tempo & Loki", "Kafka"],
    desc: {
      fr: "Architecture bancaire distribuée en Microservices (Spring Boot 3 / Spring Cloud) avec observabilité LGTM complète (Prometheus, Grafana, Tempo OpenTelemetry, Loki/Promtail), Eureka, API Gateway, Resilience4j, Kafka et Keycloak.",
      en: "Distributed banking microservices platform (Spring Boot 3 / Spring Cloud) featuring full LGTM observability (Prometheus, Grafana, OpenTelemetry Tempo, Loki/Promtail), Eureka, API Gateway, Resilience4j, Kafka, and Keycloak."
    }
  },
  "fleet-auto": {
    icon: "🚗",
    category: ["angular"],
    tags: ["Angular 17", "TypeScript", "Laravel API", "REST"],
    desc: {
      fr: "Application Web complète de gestion de flotte automobile : suivi des véhicules, entretiens, conducteurs et tableaux de bord opérationnels.",
      en: "Full web application for automotive fleet management: vehicle tracking, maintenance schedules, drivers, and operational dashboards."
    }
  },
  "eco-ride-platform": {
    icon: "⚡",
    category: ["java"],
    tags: ["Java 17", "Spring Boot", "Docker", "Actuator", "CI/CD"],
    desc: {
      fr: "Plateforme de covoiturage électrique (EV Carpooling) en Spring Boot avec configuration sécurisée par variables d'environnement, Docker Compose et CI GitHub Actions.",
      en: "EV Carpooling Spring Boot platform with environment-driven security configuration, Actuator observability, Docker Compose, and GitHub Actions CI."
    }
  },
  "hotel-management-v2": {
    icon: "🏨",
    category: ["java"],
    tags: ["Java 17", "PostgreSQL", "JDBC", "Pricing Policies", "Docker"],
    desc: {
      fr: "Système de gestion hôtelière v2 en Java / PostgreSQL : moteurs de tarification et de remboursement, réservations, facturation et configuration sécurisée par environnement.",
      en: "Java / PostgreSQL hotel management system v2 with pluggable pricing & refund policies, reservations, billing, and env-based database configuration."
    }
  },
  "jee-docteur": {
    icon: "🩺",
    category: ["java"],
    tags: ["Jakarta EE", "Hibernate", "PostgreSQL", "RBAC Filters", "Docker"],
    desc: {
      fr: "Application de gestion de clinique médicale (Jakarta EE / Hibernate) : rendez-vous, spécialités, disponibilités, dossiers médicaux et filtrage par rôles.",
      en: "Medical clinic management platform (Jakarta EE / Hibernate) handling appointments, doctors, specialties, waiting lists, and role-based access filters."
    }
  },
  "job-finder-angular": {
    icon: "💼",
    category: ["angular"],
    tags: ["Angular", "TypeScript", "Tailwind CSS", "Docker / Nginx"],
    desc: {
      fr: "Application Web de recherche d'emploi et suivi de candidatures en Angular & Tailwind CSS avec Auth Guards, intercepteurs HTTP et déploiement Nginx sécurisé.",
      en: "Job search and application tracker built with Angular & Tailwind CSS featuring Auth Guards, HTTP error interceptors, and hardened Nginx Docker deployment."
    }
  },
  "expense-tracker-fullstack": {
    icon: "📱",
    category: ["mobile", "react"],
    tags: ["React Native", "React / Vite", "Node.js", "MongoDB", "Docker"],
    desc: {
      fr: "Plateforme complète de suivi des dépenses : API Node.js/Express/MongoDB durcie, dashboard web React/Vite et application mobile iOS & Android (Expo).",
      en: "Full-stack expense tracker combining a hardened Node.js/Express/MongoDB API, React/Vite web dashboard, and iOS/Android Expo mobile app."
    }
  },
  "Smart-SIRH": {
    icon: "👥",
    category: ["java"],
    tags: ["Java", "Spring Boot", "PostgreSQL", "JPA"],
    desc: {
      fr: "Système d'Information Ressources Humaines (SIRH) conçu en Java / Spring Boot pour automatiser et centraliser la gestion RH.",
      en: "Human Resources Information System (HRIS) engineered with Java / Spring Boot to streamline and centralize HR operations."
    }
  },
  "Ticket-api": {
    icon: "🎫",
    category: ["java"],
    tags: ["Java", "Spring Boot", "REST API", "SQL"],
    desc: {
      fr: "Service API REST Java / Spring Boot dédié à la gestion des tickets, workflows de traitement et suivi des demandes.",
      en: "Java / Spring Boot REST API service dedicated to ticket management, status workflows, and request tracking."
    }
  },
  "react-ecommerce-frontend": {
    icon: "🛒",
    category: ["react"],
    tags: ["React", "Redux", "Node.js", "Express"],
    desc: {
      fr: "Boutique e-commerce complète avec catalogue, panier, authentification et commandes — frontend React/Redux et backend Node.js/Express.",
      en: "Complete e-commerce storefront with catalog, cart, authentication, and orders — React/Redux frontend paired with Node.js/Express API."
    }
  },
  "ionic-booking-mobile-app": {
    icon: "📲",
    category: ["mobile", "angular"],
    tags: ["Ionic", "Capacitor", "TypeScript", "Mobile"],
    desc: {
      fr: "Application mobile cross-platform de réservation conçue avec Ionic, Capacitor et TypeScript.",
      en: "Cross-platform mobile booking application built with Ionic, Capacitor, and TypeScript."
    }
  },
  "Admin-dashboard-material-ui": {
    icon: "📊",
    category: ["react"],
    tags: ["React", "Material UI", "JavaScript"],
    desc: {
      fr: "Tableau de bord d'administration moderne développé avec React et Material UI.",
      en: "Modern admin analytics dashboard built with React and Material UI."
    }
  }
};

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
    metric_e2e: "Synchronisé avec GitHub",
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
    eyebrow_projects: "02 / RÉALISATIONS GITHUB (LIVE)",
    title_projects: "Projets & Architectures",
    desc_projects: "Synchronisé automatiquement avec mon compte GitHub : microservices avec observabilité LGTM, ERP, gestion hôtelière, santé, flotte, mobile et e-commerce.",
    filter_all: "Tous",
    eyebrow_activity: "LIVE GITHUB FEED",
    title_activity: "Dernières actualités & commits GitHub",
    btn_refresh: "↻ Actualiser",
    eyebrow_skills: "03 / EXPERTISE TECHNIQUE",
    title_skills: "Stack maîtrisée de bout en bout",
    sk_be_title: "Backend & Architecture",
    sk_be_desc: "Conception d'APIs robustes, monolithes modulaires DDD, microservices et gestion de la concurrence transactionnelle.",
    sk_sec_title: "Sécurité & IAM",
    sk_sec_desc: "Sécurisation des APIs et isolation des données en production avec authentification moderne et contrôle d'accès granulaire.",
    sk_fe_title: "Frontend & Mobile",
    sk_fe_desc: "Interfaces web réactives, ergonomiques et multilingues (y compris RTL) ainsi qu'applications mobiles cross-platform.",
    sk_cloud_title: "Cloud AWS, Observabilité & DevOps",
    sk_cloud_desc: "Déploiement cloud sécurisé, Prometheus/Grafana/Tempo/Loki, Kafka, Docker, Linux et CI/CD GitHub Actions.",
    eyebrow_arch: "04 / APPROCHE D'INGÉNIERIE",
    title_arch: "Ce qui distingue mes réalisations",
    p1_title: "Intégrité & Concurrence",
    p1_desc: "Protection contre les conflits concurrents au niveau applicatif et base de données (verrous <code>PESSIMISTIC_WRITE</code>, contraintes d'exclusion PostgreSQL <code>btree_gist</code>, paiements idempotents).",
    p2_title: "Architecture & Observabilité",
    p2_desc: "DDD, Architecture Hexagonale, Microservices Spring Cloud et stack complète Prometheus / Grafana / OpenTelemetry Tempo / Loki.",
    p3_title: "Security by Design",
    p3_desc: "Secrets externalisés par variables d'environnement, bases RDS non-publiques chiffrées en SSL, JWT + RBAC strict et protection anti-IDOR.",
    eyebrow_contact: "05 / CONTACT",
    title_contact: "Construisons votre prochain projet ensemble",
    desc_contact: "Disponible pour des opportunités en tant qu'Ingénieur Full-Stack Java / Angular / Cloud AWS ou des missions d'architecture logicielle.",
    btn_copy_email: "Copier l'email",
    footer_built: "Synchronisé en direct avec l'API GitHub",
    toast_copied: "Email copié : hafid.belfqir@gmail.com",
    toast_synced: "Actualités GitHub synchronisées !"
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
    metric_e2e: "Live GitHub Sync",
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
    eyebrow_projects: "02 / LIVE GITHUB PROJECTS",
    title_projects: "Selected Works & Architectures",
    desc_projects: "Automatically synced with my GitHub account: LGTM-observable microservices, ERP, hospitality, healthcare, fleet, mobile, and e-commerce.",
    filter_all: "All",
    eyebrow_activity: "LIVE GITHUB FEED",
    title_activity: "Latest GitHub Updates & Commits",
    btn_refresh: "↻ Refresh",
    eyebrow_skills: "03 / TECHNICAL EXPERTISE",
    title_skills: "End-to-End Engineering Stack",
    sk_be_title: "Backend & Architecture",
    sk_be_desc: "Resilient REST APIs, DDD modular monoliths, microservices, and high-concurrency transactional systems.",
    sk_sec_title: "Security & IAM",
    sk_sec_desc: "Production API security, strict data isolation, modern authentication, and fine-grained access control.",
    sk_fe_title: "Frontend & Mobile",
    sk_fe_desc: "Responsive, accessible, multilingual web applications (including RTL) and cross-platform mobile apps.",
    sk_cloud_title: "AWS Cloud, Observability & DevOps",
    sk_cloud_desc: "Secure cloud deployments, Prometheus/Grafana/Tempo/Loki, Kafka, Docker, Linux, and GitHub Actions CI/CD.",
    eyebrow_arch: "04 / ENGINEERING PRINCIPLES",
    title_arch: "What sets my engineering apart",
    p1_title: "Data Integrity & Concurrency",
    p1_desc: "Double-layer race-condition protection across app and database (<code>PESSIMISTIC_WRITE</code> locks, PostgreSQL <code>btree_gist</code> exclusion constraints, idempotent payments).",
    p2_title: "Architecture & Observability",
    p2_desc: "DDD, Hexagonal Architecture, Spring Cloud Microservices, and full Prometheus / Grafana / OpenTelemetry Tempo / Loki observability.",
    p3_title: "Security by Design",
    p3_desc: "Environment-injected secrets, private SSL-enforced RDS databases, strict JWT + RBAC enforcement, and anti-IDOR protection.",
    eyebrow_contact: "05 / CONTACT",
    title_contact: "Let's build your next project together",
    desc_contact: "Open to Full-Stack Java / Angular / AWS Software Engineering opportunities and software architecture consulting.",
    btn_copy_email: "Copy Email",
    footer_built: "Live-synced with GitHub API",
    toast_copied: "Email copied: hafid.belfqir@gmail.com",
    toast_synced: "GitHub feed refreshed!"
  }
};

let currentLang = "fr";
let currentFilter = "all";
let liveProjects = buildFallbackProjects();
let liveEvents = [];

function inferCategories(repo) {
  const lang = (repo.language || "").toLowerCase();
  const text = `${repo.name} ${repo.description || ""}`.toLowerCase();
  const cats = new Set();
  if (lang === "java" || text.includes("spring") || text.includes("jee")) cats.add("java");
  if (lang === "typescript" || text.includes("angular")) cats.add("angular");
  if (lang === "javascript" || text.includes("react") || text.includes("node") || text.includes("express")) cats.add("react");
  if (text.includes("mobile") || text.includes("ionic") || text.includes("expo") || text.includes("ios") || text.includes("android")) cats.add("mobile");
  if (cats.size === 0) cats.add("java");
  return Array.from(cats);
}

function buildFallbackProjects() {
  return Object.entries(CURATED_META).map(([name, meta]) => ({
    icon: meta.icon,
    title: name,
    category: meta.category,
    year: "2026",
    desc: meta.desc,
    tags: meta.tags,
    url: `https://github.com/${GITHUB_USER}/${name}`,
    updatedAt: "2026-12-30T00:00:00Z"
  }));
}

function mapGithubReposToProjects(repos) {
  const filtered = repos.filter((r) => !r.fork && !r.archived && !EXCLUDED_REPOS.has(r.name));
  return filtered.map((r) => {
    const curated = CURATED_META[r.name];
    const year = r.pushed_at ? new Date(r.pushed_at).getFullYear().toString() : "2026";
    if (curated) {
      return {
        icon: curated.icon,
        title: r.name,
        category: curated.category,
        year,
        desc: curated.desc,
        tags: curated.tags,
        url: r.html_url,
        updatedAt: r.pushed_at
      };
    }
    const fallbackDesc = r.description || (currentLang === "fr"
      ? `Dépôt GitHub open-source développé en ${r.language || "Full-Stack"}.`
      : `Open-source GitHub repository built with ${r.language || "Full-Stack"}.`);
    return {
      icon: "🚀",
      title: r.name,
      category: inferCategories(r),
      year,
      desc: { fr: fallbackDesc, en: fallbackDesc },
      tags: [r.language || "Full-Stack", "GitHub"].concat((r.topics || []).slice(0, 3)),
      url: r.html_url,
      updatedAt: r.pushed_at
    };
  });
}

function formatRelativeDate(isoStr) {
  if (!isoStr) return "";
  const diffMs = Date.now() - new Date(isoStr).getTime();
  const mins = Math.max(1, Math.floor(diffMs / 60000));
  if (mins < 60) return currentLang === "fr" ? `il y a ${mins} min` : `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return currentLang === "fr" ? `il y a ${hrs} h` : `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return currentLang === "fr" ? `il y a ${days} j` : `${days}d ago`;
  return new Date(isoStr).toLocaleDateString(currentLang === "fr" ? "fr-FR" : "en-US", { month: "short", day: "numeric" });
}

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  const filtered = currentFilter === "all"
    ? liveProjects
    : liveProjects.filter((p) => p.category.includes(currentFilter));

  grid.innerHTML = filtered.slice(0, 12).map((p) => `
    <article class="project-card">
      <div class="project-head">
        <span class="project-icon">${p.icon}</span>
        <span class="mono muted">${p.year}</span>
      </div>
      <h3>${p.title}</h3>
      <p>${p.desc[currentLang] || p.desc.fr}</p>
      <div class="tech-pills">
        ${p.tags.map((t) => `<span>${t}</span>`).join("")}
      </div>
      <div class="card-links">
        <a class="project-link" href="${p.url}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </div>
    </article>
  `).join("");
}

function renderActivity() {
  const feed = document.getElementById("activityFeed");
  if (!feed) return;
  if (!liveEvents.length) {
    feed.innerHTML = `<p class="muted">${currentLang === "fr" ? "Chargement des dernières activités GitHub..." : "Loading latest GitHub activity..."}</p>`;
    return;
  }

  const items = liveEvents.slice(0, 6).map((ev) => {
    const repoShort = (ev.repo?.name || "").replace(`${GITHUB_USER}/`, "");
    let typeLabel = "Update";
    let detail = "";
    let url = `https://github.com/${ev.repo?.name || GITHUB_USER}`;

    if (ev.type === "PullRequestEvent") {
      const action = ev.payload?.action === "closed" && ev.payload?.pull_request?.merged ? "PR Merged" : "Pull Request";
      typeLabel = `🔀 ${action}`;
      detail = ev.payload?.pull_request?.title || repoShort;
      url = ev.payload?.pull_request?.html_url || url;
    } else if (ev.type === "PushEvent") {
      typeLabel = "📦 Commit Push";
      const commits = ev.payload?.commits || [];
      detail = commits.length ? commits[commits.length - 1].message.split("\n")[0] : `Updated ${ev.payload?.ref?.replace("refs/heads/", "") || "main"}`;
    } else if (ev.type === "IssuesEvent") {
      typeLabel = `🎯 Issue ${ev.payload?.action || ""}`;
      detail = ev.payload?.issue?.title || repoShort;
      url = ev.payload?.issue?.html_url || url;
    } else if (ev.type === "CreateEvent") {
      typeLabel = `✨ New ${ev.payload?.ref_type || "repo"}`;
      detail = ev.payload?.ref || repoShort;
    }

    return `
      <a class="activity-card" href="${url}" target="_blank" rel="noopener noreferrer">
        <div class="activity-top">
          <span class="activity-type mono">${typeLabel}</span>
          <span class="mono muted">${formatRelativeDate(ev.created_at)}</span>
        </div>
        <div class="activity-repo">${repoShort}</div>
        <div class="activity-detail">${detail}</div>
      </a>
    `;
  });

  feed.innerHTML = items.join("");
}

async function syncFromGithub(force = false) {
  try {
    if (!force) {
      const cachedRaw = localStorage.getItem(CACHE_KEY);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (Date.now() - cached.ts < CACHE_TTL_MS) {
          applyGithubData(cached.user, cached.repos, cached.events);
          return;
        }
      }
    }

    const [userRes, reposRes, eventsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USER}`),
      fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`),
      fetch(`https://api.github.com/users/${GITHUB_USER}/events/public?per_page=20`)
    ]);

    if (!userRes.ok || !reposRes.ok) return;
    const user = await userRes.json();
    const repos = await reposRes.json();
    const events = eventsRes.ok ? await eventsRes.json() : [];

    localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), user, repos, events }));
    applyGithubData(user, repos, events);
    if (force) showToast(I18N[currentLang].toast_synced);
  } catch {
    renderProjects();
  }
}

function applyGithubData(user, repos, events) {
  if (user && typeof user.public_repos === "number") {
    const countEl = document.getElementById("liveRepoCount");
    if (countEl) countEl.textContent = `${user.public_repos}`;
  }
  const syncEl = document.getElementById("liveLastSync");
  if (syncEl) syncEl.textContent = "Live";

  if (Array.isArray(repos) && repos.length) {
    liveProjects = mapGithubReposToProjects(repos);
    renderProjects();
  }
  if (Array.isArray(events)) {
    liveEvents = events.filter((e) => ["PullRequestEvent", "PushEvent", "IssuesEvent", "CreateEvent"].includes(e.type));
    renderActivity();
  }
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
  renderActivity();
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
syncFromGithub(false);

document.getElementById("themeToggle").addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
});

document.getElementById("langToggle").addEventListener("click", () => {
  applyLanguage(currentLang === "fr" ? "en" : "fr");
});

document.getElementById("refreshGithubBtn").addEventListener("click", () => {
  syncFromGithub(true);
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
