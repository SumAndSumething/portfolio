const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

menuToggle?.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!open));
  primaryNav?.classList.toggle("open", !open);
});

primaryNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle?.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("open");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

const themeSwitch = document.querySelector("#theme-switch");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const savedTheme = localStorage.getItem("portfolio-theme");

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  if (themeSwitch) {
    themeSwitch.checked = theme === "dark";
    themeSwitch.setAttribute("aria-checked", String(themeSwitch.checked));
  }
  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) themeColor.content = theme === "dark" ? "#000000" : "#ffffff";
}

applyTheme(savedTheme === "dark" || savedTheme === "light" ? savedTheme : (systemTheme.matches ? "dark" : "light"));

themeSwitch?.addEventListener("change", () => {
  const theme = themeSwitch.checked ? "dark" : "light";
  localStorage.setItem("portfolio-theme", theme);
  applyTheme(theme);
});

const revealTargets = document.querySelectorAll(
  ".manifesto-grid, .approach-grid article, .timeline-item, .project, .impact-grid, .expertise-grid, .education-grid"
);

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  revealTargets.forEach((element) => element.classList.add("reveal"));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  revealTargets.forEach((element) => observer.observe(element));
}
