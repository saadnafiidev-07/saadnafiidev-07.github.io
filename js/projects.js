"use strict";

// PROJECTS DATA
// Two tiers: `featured: true` shows a large card in "Featured Projects",
// `featured: false` shows a compact card in "More Projects".
// Replace `github` with the repository link and `demo` with the live URL.
// An empty `demo` shows a "coming soon" badge on featured cards and no demo button on compact cards.
// The libraries use GitHub Pages URLs: enable Pages on each repository (Settings > Pages) for them to work.

const projects = [
  // ----- Featured projects -----
  {
    featured: true,
    title: "SNF",
    description: {
      fr: "Plateforme e-commerce full stack : boutique responsive en 3 langues, panier, liste de souhaits et authentification sécurisée en PHP et MySQL.",
      en: "Full stack e-commerce platform: responsive 3-language store, cart, wishlist and secure PHP and MySQL authentication.",
      ar: "منصة تجارة إلكترونية متكاملة: متجر متجاوب بثلاث لغات، سلة مشتريات، قائمة أمنيات ومصادقة آمنة باستخدام PHP وMySQL.",
    },
    image: "assets/images/project-1.jpg",
    technologies: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
    github: "https://github.com/saadnafiidev-07/SNF",
    demo: "",
  },
  {
    featured: true,
    title: "Notely",
    description: {
      fr: "Application de prise de notes privée : comptes sécurisés, éditeur riche avec sauvegarde automatique, catégories colorées, recherche, mode clair/sombre et interface responsive en PHP et MySQL.",
      en: "Private note-taking app: secure accounts, rich text editor with auto-save, color-coded categories, search, light/dark mode and responsive interface built with PHP and MySQL.",
      ar: "تطبيق ملاحظات خاص: حسابات آمنة، محرر نصوص غني مع حفظ تلقائي، فئات ملوّنة، بحث، وضع فاتح/داكن وواجهة متجاوبة باستخدام PHP وMySQL.",
    },
    image: "assets/images/project-2.png",
    technologies: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
    github: "https://github.com/saadnafiidev-07/Notely",
    demo: "",
  },

  // ----- More projects: UI libraries -----
  {
    featured: false,
    title: "Button Library",
    description: {
      fr: "100 boutons prêts à l'emploi en HTML et CSS purs : thèmes de couleurs, tailles, formes, icônes et états hover, active, focus et disabled.",
      en: "100 ready-to-use buttons in pure HTML and CSS: color themes, sizes, shapes, icons and hover, active, focus and disabled states.",
      ar: "100 زر جاهز للاستخدام بـ HTML وCSS خالصين: ألوان، أحجام، أشكال، أيقونات وحالات hover وactive وfocus وdisabled.",
    },
    image: "assets/images/project-button.jpg",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/saadnafiidev-07/Button-library",
    demo: "https://saadnafiidev-07.github.io/Button-library/",
  },
  {
    featured: false,
    title: "Alert Library",
    description: {
      fr: "50 alertes et notifications toast en HTML et CSS purs : couleurs de statut, animations d'entrée, effets au survol et variantes de style.",
      en: "50 alerts and toast notifications in pure HTML and CSS: status colors, entrance animations, hover effects and style variants.",
      ar: "50 تنبيهاً وإشعاراً (toast) بـ HTML وCSS خالصين: ألوان الحالة، حركات الدخول، تأثيرات التمرير وأنماط متعددة.",
    },
    image: "assets/images/project-alert.jpg",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/saadnafiidev-07/Alert-library",
    demo: "https://saadnafiidev-07.github.io/Alert-library/",
  },
  {
    featured: false,
    title: "Glow Icons",
    description: {
      fr: "50 icônes de marques avec un effet de lueur au survol aux couleurs de chaque logo, en HTML et CSS purs, avec une galerie de recherche.",
      en: "50 brand icons with a glowing hover effect in the color of each logo, in pure HTML and CSS, with a searchable gallery.",
      ar: "50 أيقونة لعلامات تجارية بتأثير توهج عند التمرير بألوان كل شعار، بـ HTML وCSS خالصين مع معرض بحث.",
    },
    image: "assets/images/project-glow.jpg",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/saadnafiidev-07/Glow-icons",
    demo: "https://saadnafiidev-07.github.io/Glow-icons/",
  },
    {
    featured: false,
    title: "Calculator",
    description: {
      fr: "Calculatrice scientifique en HTML, CSS et JavaScript purs, sans eval() : fonctions trigonométriques, mémoire, historique, mode DEG/RAD et clavier.",
      en: "Scientific calculator in plain HTML, CSS and JavaScript, without eval(): trigonometric functions, memory keys, history, DEG/RAD mode and keyboard support.",
      ar: "آلة حاسبة علمية بـ HTML وCSS وJavaScript خالصة بدون eval(): دوال مثلثية، مفاتيح الذاكرة، سجل العمليات، وضع DEG/RAD ودعم لوحة المفاتيح.",
    },
    image: "assets/images/project-calculator.jpg",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/saadnafiidev-07/Calculator",
    demo: "https://saadnafiidev-07.github.io/Calculator/",
  },
  {
    featured: false,
    title: "Weather App",
    description: {
      fr: "Application météo : recherche avec autocomplétion, météo actuelle, prévisions sur 5 jours, mode clair/sombre et géolocalisation, via l'API OpenWeatherMap.",
      en: "Weather app: search with autocomplete, current conditions, 5-day forecast, light/dark mode and geolocation, powered by the OpenWeatherMap API.",
      ar: "تطبيق طقس: بحث مع اقتراحات تلقائية، الطقس الحالي، توقعات 5 أيام، وضع فاتح/داكن وتحديد الموقع باستخدام واجهة OpenWeatherMap.",
    },
    image: "assets/images/project-weather.jpg",
    technologies: ["HTML5", "CSS3", "JavaScript", "OpenWeather API"],
    github: "https://github.com/saadnafiidev-07/Weather",
    demo: "https://saadnafiidev-07.github.io/Weather/",
  },
  {
    featured: false,
    title: "DayList",
    description: {
      fr: "Application de tâches : ajout, modification, filtres, recherche, barre de progression, mode Focus, thèmes clair/sombre et sauvegarde dans le navigateur.",
      en: "To-do app: add, edit, filter and search tasks, progress bar, Focus view, light/dark themes and automatic saving in the browser.",
      ar: "تطبيق مهام: إضافة وتعديل وتصفية وبحث، شريط التقدم، وضع التركيز، سمات فاتحة/داكنة وحفظ تلقائي في المتصفح.",
    },
    image: "assets/images/project-daylist.jpg",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/saadnafiidev-07/DayList",
    demo: "https://saadnafiidev-07.github.io/DayList/",
  },
];

const labels = {
  fr: { github: "GitHub", demo: "Démo live", soon: "Démo bientôt" },
  en: { github: "GitHub", demo: "Live demo", soon: "Demo coming soon" },
  ar: { github: "GitHub", demo: "عرض مباشر", soon: "العرض المباشر قريباً" },
};

const featuredGrid = document.getElementById("projects-grid");
const moreGrid = document.getElementById("more-projects-grid");

const currentLanguage = () => {
  const lang = document.documentElement.lang;
  return labels[lang] ? lang : "fr";
};

const isRealLink = (url) => /^https?:\/\//.test(url || "");

// Featured cards: GitHub link plus a live demo link or a "coming soon" badge
function renderLinks(project, text) {
  const github = isRealLink(project.github)
    ? `<a class="project-link" href="${project.github}" target="_blank" rel="noopener noreferrer">
         <i class="fa-brands fa-github" aria-hidden="true"></i>${text.github}
       </a>`
    : "";

  const demo = isRealLink(project.demo)
    ? `<a class="project-link project-link-demo" href="${project.demo}" target="_blank" rel="noopener noreferrer">
         <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>${text.demo}
       </a>`
    : `<span class="project-link project-link-soon" aria-disabled="true">
         <i class="fa-regular fa-clock" aria-hidden="true"></i>${text.soon}
       </span>`;

  return `<div class="project-links">${github}${demo}</div>`;
}

// Compact cards: only the links that exist, no "coming soon" badge
function renderMiniLinks(project, text) {
  const demo = isRealLink(project.demo)
    ? `<a class="mini-link mini-link-demo" href="${project.demo}" target="_blank" rel="noopener noreferrer">
         <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>${text.demo}
       </a>`
    : "";

  const github = isRealLink(project.github)
    ? `<a class="mini-link" href="${project.github}" target="_blank" rel="noopener noreferrer">
         <i class="fa-brands fa-github" aria-hidden="true"></i>${text.github}
       </a>`
    : "";

  return `<div class="mini-links">${demo}${github}</div>`;
}

// If a screenshot is missing or broken, show the icon placeholder instead
function handleMissingImages(container, selector) {
  container.querySelectorAll(selector).forEach((img) => {
    const showPlaceholder = () => {
      img.style.display = "none";
      img.parentElement.classList.add("image-missing");
    };
    img.addEventListener("error", showPlaceholder);
    if (!img.getAttribute("src")) showPlaceholder();
    if (img.complete && img.naturalWidth === 0) showPlaceholder();
  });
}

const imageMarkup = (project) => `
  <img src="${project.image || ""}" alt="${project.title}" loading="lazy">
  <div class="project-image-placeholder">
      <i class="fa-solid fa-code"></i>
      <span>${project.title}</span>
  </div>`;

function displayProjects() {
  const lang = currentLanguage();
  const text = labels[lang];
  const featured = projects.filter((project) => project.featured);
  const more = projects.filter((project) => !project.featured);

  if (featuredGrid) {
    featuredGrid.classList.toggle("is-single", featured.length === 1);

    featuredGrid.innerHTML = featured
      .map(
        (project) => `
        <article class="project-card">
            <div class="project-image">${imageMarkup(project)}</div>

            <div class="project-info">
                <h3>${project.title}</h3>
                <p>${project.description[lang] || project.description.fr}</p>
                <div class="project-tags">
                    ${project.technologies.map((t) => `<span>${t}</span>`).join("")}
                </div>
                ${renderLinks(project, text)}
            </div>
        </article>
      `,
      )
      .join("");

    handleMissingImages(featuredGrid, ".project-image img");
  }

  if (moreGrid) {
    // Hide the whole section when there is nothing to show
    const moreSection = document.getElementById("more-projects");
    if (moreSection) moreSection.hidden = more.length === 0;

    moreGrid.innerHTML = more
      .map(
        (project) => `
        <article class="mini-card">
            <div class="mini-image project-image">${imageMarkup(project)}</div>

            <div class="mini-info">
                <h3>${project.title}</h3>
                <p>${project.description[lang] || project.description.fr}</p>
                <div class="project-tags">
                    ${project.technologies.map((t) => `<span>${t}</span>`).join("")}
                </div>
                ${renderMiniLinks(project, text)}
            </div>
        </article>
      `,
      )
      .join("");

    handleMissingImages(moreGrid, ".mini-image img");
  }
}

/* ========== INITIALIZE ========== */

displayProjects();
document.addEventListener("portfolio-language-change", displayProjects);