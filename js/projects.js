"use strict";

// PROJECTS DATA
// Replace `github` with the repository link and `demo` with the live URL.
// An empty `demo` shows a "coming soon" badge instead of a link.

const projects = [
  {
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
];

const labels = {
  fr: { github: "GitHub", demo: "Démo live", soon: "Démo bientôt" },
  en: { github: "GitHub", demo: "Live demo", soon: "Demo coming soon" },
  ar: { github: "GitHub", demo: "عرض مباشر", soon: "العرض المباشر قريباً" },
};

const projectsGrid = document.getElementById("projects-grid");

const currentLanguage = () => {
  const lang = document.documentElement.lang;
  return labels[lang] ? lang : "fr";
};

const isRealLink = (url) => /^https?:\/\//.test(url || "");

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

function displayProjects() {
  if (!projectsGrid) return;

  const lang = currentLanguage();
  const text = labels[lang];

  projectsGrid.classList.toggle("is-single", projects.length === 1);

  projectsGrid.innerHTML = projects
    .map(
      (project) => `
        <article class="project-card">
            <div class="project-image">
                <img src="${project.image || ""}" alt="${project.title}" loading="lazy">
                <div class="project-image-placeholder">
                    <i class="fa-solid fa-code"></i>
                    <span>${project.title}</span>
                </div>
            </div>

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

  projectsGrid.querySelectorAll(".project-image img").forEach((img) => {
    const showPlaceholder = () => {
      img.style.display = "none";
      img.parentElement.classList.add("image-missing");
    };
    img.addEventListener("error", showPlaceholder);
    if (!img.getAttribute("src")) showPlaceholder();
    if (img.complete && img.naturalWidth === 0) showPlaceholder();
  });
}

/* ========== INITIALIZE ========== */

displayProjects();
document.addEventListener("portfolio-language-change", displayProjects);
