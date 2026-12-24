
// ========================================
// DARK / LIGHT THEME TOGGLE
// ========================================

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("mvbr-theme");

if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    themeToggle.textContent = "☀";
}

themeToggle.addEventListener("click", () => {

    const isDark =
        document.documentElement.getAttribute("data-theme") === "dark";

    if (isDark) {
        document.documentElement.removeAttribute("data-theme");

        localStorage.setItem("mvbr-theme", "light");

        themeToggle.textContent = "☾";

    } else {
        document.documentElement.setAttribute("data-theme", "dark");

        localStorage.setItem("mvbr-theme", "dark");

        themeToggle.textContent = "☀";
    }

});


// ========================================
// MOBILE NAVIGATION
// ========================================

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const open = navLinks.classList.toggle("open");

    menuToggle.textContent = open ? "✕" : "☰";

    menuToggle.setAttribute(
        "aria-expanded",
        String(open)
    );

});


// ========================================
// CLOSE MOBILE MENU AFTER CLICK
// ========================================

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// ========================================
// ACTIVE NAVIGATION HIGHLIGHT
// ========================================

const sections = document.querySelectorAll("main section[id]");

const links = document.querySelectorAll(".nav-links a");

function updateNavigation() {

    let current = "";

    sections.forEach(section => {

        if (section.getBoundingClientRect().top <= 170) {
            current = section.id;
        }

    });

    links.forEach(link => {

        const active =
            link.getAttribute("href") === `#${current}`;

        link.classList.toggle("active", active);

        if (active) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }

    });

}

window.addEventListener("scroll", updateNavigation, {
    passive: true
});

updateNavigation();


// ========================================
// BACK TO TOP BUTTON
// ========================================

const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {

    backTop.classList.toggle(
        "visible",
        window.scrollY > 450
    );

}, { passive: true });


backTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ========================================
// AUTOMATIC COPYRIGHT YEAR
// ========================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ========================================
// END OF SCRIPT
// ========================================
