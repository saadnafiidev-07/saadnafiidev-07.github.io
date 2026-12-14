"use strict"

const langMenu = document.getElementById("lang-menu");
const langTrigger = document.getElementById("lang-trigger");
const langList = document.getElementById("lang-list");
const langCurrent = document.getElementById("lang-current");
const translations = {

    /* ========== FRENCH ========== */

    fr: {
        navHome: "Accueil",
        navAbout: "À propos",
        navSkills: "Compétences",
        navProjects: "Projets",
        navJourney: "Parcours",
        navContact: "Contact",

        heroLabel: "STAGIAIRE EN DÉVELOPPEMENT FULL STACK",
        heroSubtitle: "Stagiaire en Développement Full Stack",
        heroDescription: "Étudiant en Développement Digital à l'OFPPT. Je développe progressivement mes compétences en développement web et j'aime transformer des idées en expériences numériques.",
        heroProjects: "Découvrir mes projets",
        heroContact: "Me contacter",
        cvView: "Voir le CV",
        cvDownload: "Télécharger le CV",

        aboutLabel: "01 / À PROPOS",
        aboutTitle: "À propos de moi",
        aboutHeading: "Un futur développeur passionné par la création.",
        aboutText1: "Je suis stagiaire en Développement Digital à l'OFPPT, actuellement en deuxième année. Je développe progressivement mes compétences en Front End et Back End.",
        aboutText2: "Mon objectif est de continuer à apprendre, réaliser des projets concrets et évoluer dans le domaine du développement Full Stack.",

        detailEducation: "Formation",
        detailEducationValue: "OFPPT — Développement Digital",
        detailLevel: "Niveau",
        detailLevelValue: "2ème année",
        detailLocation: "Localisation",
        detailLocationValue: "Casablanca, Maroc",
        detailFocus: "Domaine",
        detailFocusValue: "Développement Full Stack",

        skillsLabel: "02 / COMPÉTENCES",
        frontend: "Frontend",
        backend: "Backend",
        databases: "Bases de données",
        tools: "Outils",

        projectsLabel: "03 / MES RÉALISATIONS",
        projectsTitle: "Projets phares",
        moreProjectsTitle: "Autres projets",
        moreProjectsText: "Des bibliothèques d'interface en HTML et CSS purs, prêtes à copier.",

        journeyLabel: "04 / MON PARCOURS",
        journeyTitle: "Formation et parcours",

        bacTitle: "Baccalauréat — Sciences Physiques",
        bacDescription: "Baccalauréat en Sciences Physiques (Science PC).",

        journeyDate: "2025 / 2026 — En cours",
        trainingTitle: "OFPPT — Développement Digital",
        journeyLevel: "2ème année",
        journeyDescription: "Formation en développement digital et apprentissage progressif des technologies du développement web.",

        contactLabel: "05 / CONTACT",
        contactTitle: "Travaillons ensemble",
        contactHeading: "Restons en contact.",
        contactDescription: "Je suis ouvert aux échanges, aux collaborations et aux opportunités d'apprentissage.",

        formName: "Votre nom",
        formEmail: "Votre email",
        formMessage: "Votre message",

        formNamePlaceholder: "Votre nom",
        formEmailPlaceholder: "exemple@email.com",
        formMessagePlaceholder: "Écrivez votre message...",

        formSend: "Envoyer le message",
        formSending: "Envoi en cours…",
        formSuccess: "Merci ! Votre message a bien été envoyé. Je vous répondrai bientôt.",
        formError: "L’envoi a échoué. Écrivez-moi directement à",

        footerRights: "Tous droits réservés.",
        backToTop: "Retour en haut ↑",

        statusRequired: "Veuillez remplir tous les champs.",
        statusEmail: "Votre application e-mail va s'ouvrir pour préparer le message.",

        firstName: "Saad",
        lastName: "Nafii",
        skillsTitle: "Compétences techniques",
        locationText: "Casablanca, Maroc"
    },

    /* ========== ENGLISH ========== */
    
    en: {
        navHome: "Home",
        navAbout: "About",
        navSkills: "Skills",
        navProjects: "Projects",
        navJourney: "Journey",
        navContact: "Contact",

        heroLabel: "FULL STACK DEVELOPMENT TRAINEE",
        heroSubtitle: "Full Stack Development Trainee",
        heroDescription: "A Digital Development student at OFPPT. I am progressively developing my web development skills and enjoy turning ideas into digital experiences.",
        heroProjects: "Discover my projects",
        heroContact: "Contact me",
        cvView: "View CV",
        cvDownload: "Download CV",

        aboutLabel: "01 / ABOUT ME",
        aboutTitle: "About me",
        aboutHeading: "A future developer passionate about building things.",
        aboutText1: "I am a Digital Development trainee at OFPPT, currently in my second year. I am progressively developing my Front End and Back End skills.",
        aboutText2: "My goal is to keep learning, build practical projects and grow in Full Stack Development.",

        detailEducation: "Education",
        detailEducationValue: "OFPPT — Digital Development",
        detailLevel: "Level",
        detailLevelValue: "Second year",
        detailLocation: "Location",
        detailLocationValue: "Casablanca, Morocco",
        detailFocus: "Field",
        detailFocusValue: "Full-Stack Development",

        skillsLabel: "02 / MY EXPERTISE",
        frontend: "Frontend",
        backend: "Backend",
        databases: "Databases",
        tools: "Tools",

        projectsLabel: "03 / MY WORK",
        projectsTitle: "Featured Projects",
        moreProjectsTitle: "More Projects",
        moreProjectsText: "UI libraries in pure HTML and CSS, ready to copy.",

        journeyLabel: "04 / MY BACKGROUND",
        journeyTitle: "Education & Journey",

        bacTitle: "High School Diploma — Physical Sciences",
        bacDescription: "High School Diploma in Physical Sciences (Science PC).",

        journeyDate: "2025 / 2026 — In progress",
        trainingTitle: "OFPPT — Digital Development",
        journeyLevel: "Second year",
        journeyDescription: "Digital Development training and progressive learning of web development technologies.",

        contactLabel: "05 / GET IN TOUCH",
        contactTitle: "Let's work together",
        contactHeading: "Let's stay in touch.",
        contactDescription: "I am open to conversations, collaborations and learning opportunities.",

        formName: "Your name",
        formEmail: "Your email",
        formMessage: "Your message",

        formNamePlaceholder: "Your name",
        formEmailPlaceholder: "exemple@email.com",
        formMessagePlaceholder: "Write your message...",

        formSend: "Send message",
        formSending: "Sending…",
        formSuccess: "Thank you! Your message was sent. I will get back to you soon.",
        formError: "Sending failed. Please write to me directly at",

        footerRights: "All rights reserved.",
        backToTop: "Back to top ↑",

        statusRequired: "Please fill in all fields.",
        statusEmail: "Your email application will open to prepare the message.",

        firstName: "Saad",
        lastName: "Nafii",
        skillsTitle: "Technical Skills",
        locationText: "Casablanca, Morocco"
    },

    /* ========== ARABIC ========== */

    ar: {
        navHome: "الرئيسية",
        navAbout: "من أنا",
        navSkills: "المهارات",
        navProjects: "المشاريع",
        navJourney: "المسار",
        navContact: "اتصل بي",

        heroLabel: "متدرب في تطوير Full Stack",
        heroSubtitle: "متدرب في تطوير Full Stack",
        heroDescription: "طالب في شعبة التنمية الرقمية بمعهد OFPPT. أعمل تدريجياً على تطوير مهاراتي في تطوير الويب وأحب تحويل الأفكار إلى تجارب رقمية.",
        heroProjects: "اكتشف مشاريعي",
        heroContact: "تواصل معي",
        cvView: "عرض السيرة الذاتية",
        cvDownload: "تحميل السيرة الذاتية",

        aboutLabel: "01 / نبذة عني",
        aboutTitle: "نبذة عني",
        aboutHeading: "مطور مستقبلي شغوف ببناء الأشياء.",
        aboutText1: "أنا متدرب في شعبة التنمية الرقمية بمعهد OFPPT، وأتابع حالياً السنة الثانية. أعمل تدريجياً على تطوير مهاراتي في Front End و Back End.",
        aboutText2: "هدفي هو مواصلة التعلم وإنجاز مشاريع تطبيقية والتطور في مجال تطوير Full Stack.",

        detailEducation: "التكوين",
        detailEducationValue: "OFPPT — التنمية الرقمية",
        detailLevel: "المستوى",
        detailLevelValue: "السنة الثانية",
        detailLocation: "الموقع",
        detailLocationValue: "الدار البيضاء، المغرب",
        detailFocus: "المجال",
        detailFocusValue: "تطوير Full Stack",

        skillsLabel: "02 / المهارات",
        frontend: "الواجهة الأمامية",
        backend: "الواجهة الخلفية",
        databases: "قواعد البيانات",
        tools: "الأدوات",

        projectsLabel: "03 / أعمالي",
        projectsTitle: "المشاريع المميزة",
        moreProjectsTitle: "مشاريع أخرى",
        moreProjectsText: "مكتبات واجهات بـ HTML وCSS خالصين، جاهزة للنسخ.",

        journeyLabel: "04 / مساري",
        journeyTitle: "التكوين والمسار",

        bacTitle: "شهادة البكالوريا — العلوم الفيزيائية",
        bacDescription: "شهادة البكالوريا في شعبة العلوم الفيزيائية (Science PC).",

        journeyDate: "2025 / 2026 — مستمر",
        trainingTitle: "OFPPT — التنمية الرقمية",
        journeyLevel: "السنة الثانية",
        journeyDescription: "تكوين في التنمية الرقمية وتعلم تدريجي لتقنيات تطوير الويب.",

        contactLabel: "05 / التواصل",
        contactTitle: "لنعمل معاً",
        contactHeading: "لنبقَ على تواصل.",
        contactDescription: "أنا منفتح على التواصل والتعاون وفرص التعلم.",

        formName: "اسمك",
        formEmail: "بريدك الإلكتروني",
        formMessage: "رسالتك",

        formNamePlaceholder: "أدخل اسمك",
        formEmailPlaceholder: "exemple@email.com",
        formMessagePlaceholder: "اكتب رسالتك...",

        formSend: "إرسال الرسالة",
        formSending: "جارٍ الإرسال…",
        formSuccess: "شكراً لك! تم إرسال رسالتك وسأرد عليك قريباً.",
        formError: "تعذّر الإرسال. راسلني مباشرة على",

        footerRights: "جميع الحقوق محفوظة.",
        backToTop: "العودة إلى الأعلى ↑",

        statusRequired: "يرجى ملء جميع الخانات.",
        statusEmail: "سيتم فتح تطبيق البريد الإلكتروني لتحضير الرسالة.",

        firstName: "سعد",
        lastName: "نافعي",
        skillsTitle: "المهارات التقنية",
        locationText: "الدار البيضاء، المغرب"
    }

};


// Make translations available to main.js
window.portfolioTranslations = translations;


/* ========== APPLY LANGUAGE ========== */

function applyLanguage(language) {
    const dictionary = translations[language];
    if (!dictionary) return;

    // Change page language and direction
    document.documentElement.lang = language;
    document.documentElement.dir =
        language === "ar" ? "rtl" : "ltr";

    // Translate normal text
    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
            element.textContent = dictionary[key];
        }
    });

    // Translate form placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        const key = element.dataset.i18nPlaceholder;
        if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
            element.placeholder = dictionary[key];
        }
    });

    // Update language selector
    if (langCurrent) {
        langCurrent.textContent = language.toUpperCase();
    }
    langList?.querySelectorAll("[role='option']").forEach(option => {
        option.setAttribute("aria-selected", String(option.dataset.lang === language));
    });

    // Save selected language
    try {
        localStorage.setItem("portfolio-language", language);

    } catch (error) {
        // Language still works if browser storage is unavailable.
    }

    // Notify other scripts
    document.dispatchEvent(
        new CustomEvent("portfolio-language-change", {
            detail: { language }
        })
    );
}

/* ========== LOAD SAVED LANGUAGE ========== */

let savedLanguage = "fr";

try {
    savedLanguage =
        localStorage.getItem("portfolio-language") || "fr";

} catch (error) {
    savedLanguage = "fr";
}

if (!translations[savedLanguage]) {
    savedLanguage = "fr";
}

/* ========== LANGUAGE SELECT EVENT ========== */

function setLangMenu(open) {
    if (!langList || !langTrigger) return;
    langList.hidden = !open;
    langMenu.classList.toggle("open", open);
    langTrigger.setAttribute("aria-expanded", String(open));
}

langTrigger?.addEventListener("click", () => {
    setLangMenu(langList.hidden);
});

langList?.addEventListener("click", event => {
    const option = event.target.closest("[data-lang]");
    if (!option) return;
    applyLanguage(option.dataset.lang);
    setLangMenu(false);
    langTrigger.focus();
});

langList?.addEventListener("keydown", event => {
    const options = [...langList.querySelectorAll("[role='option']")];
    const index = options.indexOf(document.activeElement);
    if (event.key === "ArrowDown") { event.preventDefault(); options[(index + 1) % options.length].focus(); }
    if (event.key === "ArrowUp") { event.preventDefault(); options[(index - 1 + options.length) % options.length].focus(); }
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); document.activeElement.click(); }
});

langTrigger?.addEventListener("keydown", event => {
    if (event.key === "ArrowDown") {
        event.preventDefault();
        setLangMenu(true);
        langList.querySelector("[aria-selected='true']")?.focus();
    }
});

document.addEventListener("click", event => {
    if (langMenu && !langMenu.contains(event.target)) setLangMenu(false);
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && langList && !langList.hidden) {
        setLangMenu(false);
        langTrigger.focus();
    }
});

// Apply language when page loads
applyLanguage(savedLanguage);