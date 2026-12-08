"use strict";

/* ========== MOBILE NAVIGATION ========== */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

function closeMobileMenu() {
    if (!menuToggle || !navLinks) return;
    navLinks.classList.remove("active");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu");
}

menuToggle?.addEventListener("click", () => {
    if (!navLinks) return;
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Fermer le menu" : "Ouvrir le menu"
    );
});

navLinks?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMobileMenu);
});

document.addEventListener("click", event => {
    if (
        navLinks?.classList.contains("active") &&
        !navLinks.contains(event.target) &&
        !menuToggle?.contains(event.target)
    ) {
        closeMobileMenu();
    }
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
        closeMobileMenu();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeMobileMenu();
    }
});

/* ========== CURRENT YEAR ========== */

const currentYear = document.getElementById("current-year");
if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

/* ========== HEADER SCROLL EFFECT ========== */

const header = document.getElementById("header");

function updateHeader() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 30);
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

/* ========== ACTIVE NAVIGATION LINK ========== */

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a[href^='#']");

function updateActiveLink() {
    let currentSection = "";
    const scrollPosition = window.scrollY + 160;
    sections.forEach(section => {
        if (scrollPosition >= section.offsetTop) {
            currentSection = section.id;
        }
    });
    navigationLinks.forEach(link => {
        const isActive = link.getAttribute("href") === `#${currentSection}`;

        link.classList.toggle("active", isActive);
    });
}

window.addEventListener("scroll", updateActiveLink, { passive: true });
window.addEventListener("load", updateActiveLink);
updateActiveLink();

/* ========== PROFILE IMAGE FALLBACK ========== */

const profileImage = document.getElementById("profile-image");
const profilePlaceholder = document.getElementById("profile-placeholder");

function showProfilePlaceholder() {
    if (profileImage) {
        profileImage.style.display = "none";
    }
    if (profilePlaceholder) {
        profilePlaceholder.style.display = "flex";
    }
}

if (profileImage && profilePlaceholder) {
    profileImage.addEventListener("load", () => {
        profileImage.style.display = "block";
        profilePlaceholder.style.display = "none";
    });

    profileImage.addEventListener("error", showProfilePlaceholder);

    if (profileImage.complete) {
        if (profileImage.naturalWidth > 0) {
            profileImage.style.display = "block";
            profilePlaceholder.style.display = "none";
        } else {
            showProfilePlaceholder();
        }
    }
}

/* ========== SITE CONFIG ========== */
// Fill these in: empty entries are hidden automatically (no dead links).
const siteConfig = {
    email: "saadnafii.dev@gmail.com",
    linkedin: "https://www.linkedin.com/in/saad-nafii-934077455",
    cv: "assets/cv/Saad-Nafii-CV.pdf",           // put your PDF in assets/cv/ (or "" to hide the CV button)
    github: "https://github.com/saadnafiidev-07"
};

document.querySelectorAll("[data-social]").forEach(link => {
    const value = siteConfig[link.dataset.social];
    if (!value) {
        link.hidden = true;
        link.closest("li")?.setAttribute("hidden", "");
        return;
    }
    if (link.dataset.social === "email") {
        link.href = `mailto:${value}`;
        const label = link.querySelector("[data-email-label]");
        if (label) label.textContent = value;
    } else {
        link.href = value;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
    }
});

/* ========== CONTACT FORM ========== */

document.querySelectorAll("[data-cv]").forEach(link => {
    link.href = siteConfig.cv || "#";
});
if (!siteConfig.cv) {
    document.querySelector("[data-cv-group]")?.setAttribute("hidden", "");
}

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

// Messages are delivered straight to your inbox through FormSubmit (free, no backend).
// The first message triggers an activation email: click "Activate" once.
const formEndpoint = siteConfig.email
    ? `https://formsubmit.co/ajax/${siteConfig.email}`
    : "";

function setFormStatus(text, state) {
    if (!formStatus) return;
    formStatus.textContent = text;
    formStatus.className = `form-status${state ? " is-" + state : ""}`;
}

contactForm?.addEventListener("submit", async event => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    const lang = document.documentElement.lang || "fr";
    const t = window.portfolioTranslations?.[lang] || window.portfolioTranslations?.fr || {};
    const submit = contactForm.querySelector("[type='submit']");
    const data = new FormData(contactForm);

    if (!formEndpoint) {
        setFormStatus(`${t.formError || ""} ${siteConfig.email}`.trim(), "error");
        return;
    }

    submit.disabled = true;
    setFormStatus(t.formSending, "info");

    const payload = {
        name: data.get("name"),
        email: data.get("email"),
        message: data.get("message"),
        _replyto: data.get("email"),
        _subject: `Portfolio — message de ${data.get("name")}`,
        _template: "table",
        _captcha: "false",
        _honey: data.get("_honey") || ""
    };

    try {
        let response;
        try {
            // Normal path: JSON request, the answer can be checked.
            response = await fetch(formEndpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json", "Accept": "application/json" },
                body: JSON.stringify(payload)
            });
        } catch (networkError) {
            // Fallback (e.g. page opened from a local file): a plain form post
            // is not blocked by the browser, but its answer cannot be read.
            const body = new FormData();
            Object.entries(payload).forEach(([key, value]) => body.append(key, value));
            await fetch(formEndpoint.replace("/ajax/", "/"), { method: "POST", mode: "no-cors", body });
            contactForm.reset();
            setFormStatus(t.formSuccess, "success");
            return;
        }
        const result = await response.json().catch(() => ({}));
        if (!response.ok || result.success === "false" || result.success === false) {
            throw new Error("send failed");
        }
        contactForm.reset();
        setFormStatus(t.formSuccess, "success");
    } catch (error) {
        setFormStatus(`${t.formError} ${siteConfig.email}`, "error");
    } finally {
        submit.disabled = false;
    }
});
