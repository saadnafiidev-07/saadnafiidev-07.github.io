"use strict";

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const htmlElement = document.documentElement;

function applyTheme(theme) {
    const validTheme = theme === "light" ? "light" : "dark";

    htmlElement.setAttribute("data-theme", validTheme);
    htmlElement.style.colorScheme = validTheme;

    if (themeIcon) {
        themeIcon.className = validTheme === "dark"
            ? "fa-solid fa-sun theme-icon"
            : "fa-solid fa-moon theme-icon";
    }

    if (themeToggle) {
        themeToggle.setAttribute(
            "aria-label",
            validTheme === "dark"
                ? "Activer le mode clair"
                : "Activer le mode sombre"
        );
    }

    try {
        localStorage.setItem("portfolio-theme", validTheme);
    } catch (error) {
        // Theme still works if browser storage is unavailable.
    }
}

let savedTheme = "dark";

try {
    savedTheme = localStorage.getItem("portfolio-theme") || "dark";
} catch (error) {
    savedTheme = "dark";
}

applyTheme(savedTheme);

themeToggle?.addEventListener("click", () => {
    const currentTheme = htmlElement.getAttribute("data-theme");
    applyTheme(currentTheme === "dark" ? "light" : "dark");
});