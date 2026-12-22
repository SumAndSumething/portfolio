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

applyTheme(savedTheme === "dark" || savedTheme === "light" ? savedTheme : "dark");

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

const domainTerms = [
  { pattern: "NX Open", target: "glossary-nx-open-ufunc" },
  { pattern: "UFUNC", target: "glossary-nx-open-ufunc" },
  { pattern: "GD&T", target: "glossary-gdt" },
  { pattern: "MBD", target: "glossary-mbd" },
  { pattern: "PMI", target: "glossary-pmi" },
  { pattern: "ECTR", target: "glossary-ectr" },
  { pattern: "ECN", target: "glossary-ecn-ecr" },
  { pattern: "ECR", target: "glossary-ecn-ecr" },
  { pattern: "PDP", target: "glossary-pdp-npd" },
  { pattern: "NPD", target: "glossary-pdp-npd" },
  { pattern: "PLM", target: "glossary-plm-pdm" },
  { pattern: "PDM", target: "glossary-plm-pdm" },
  { pattern: "ERP", target: "glossary-erp" },
  { pattern: "SAP", target: "glossary-sap" },
  { pattern: "PTS", target: "glossary-pts" },
  { pattern: "POC", target: "glossary-poc" },
  { pattern: "T4S", target: "glossary-t4s" },
  { pattern: "ALM", target: "glossary-alm" },
  { pattern: "CRM", target: "glossary-crm" },
  { pattern: "BOM", target: "glossary-bom" },
  { pattern: "KBE", target: "glossary-kbe" },
  { pattern: "CAD", target: "glossary-cad-cam" },
  { pattern: "CAM", target: "glossary-cad-cam" },
  { pattern: "Teamcenter", target: "glossary-teamcenter" },
  { pattern: "CATIA", target: "glossary-catia" },
  { pattern: "GA", target: "glossary-ga" },
  { pattern: "ISO", target: "glossary-iso" },
  { pattern: "ASTM", target: "glossary-astm-asme" },
  { pattern: "ASME", target: "glossary-astm-asme" },
  { pattern: "Agile", target: "glossary-agile-scrum" },
  { pattern: "Scrum", target: "glossary-agile-scrum" },
  { pattern: "SPM", target: "glossary-spm" },
  { pattern: "BIW", target: "glossary-biw" },
  { pattern: "DFMEA", target: "glossary-dfmea" },
  { pattern: "DVP&R", target: "glossary-dvpr" },
  { pattern: "RCA", target: "glossary-rca" },
  { pattern: "Ufunc", target: "glossary-nx-open-ufunc" }
];

function linkDomainTerms(root) {
  const skipSelector = "a, script, style, nav, .glossary, .hero-visual";
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.parentElement || node.parentElement.closest(skipSelector)) return NodeFilter.FILTER_REJECT;
      return node.textContent.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }
  });

  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);

  textNodes.forEach((textNode) => {
    const text = textNode.textData;
    const terms = [...domainTerms].sort((a, b) => b.pattern.length - a.pattern.length);
    const alternatives = terms
      .map(({ pattern }) => pattern.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
      .join("|");
    const termLookup = new Map(terms.map((term) => [term.pattern.toLowerCase(), term]));
    const re = new RegExp(`(^|[^A-Za-z0-9])(${alternatives})(?=[^A-Za-z0-9]|$)`, "gi");
    const matches = [...text.matchAll(re)];
    if (!matches.length) return;

    const fragment = document.createDocumentFragment();
    let cursor = 0;
    matches.forEach((match) => {
      const termText = match[2];
      const termStart = match.index + match[1].length;
      const termEnd = termStart + termText.length;
      if (termStart < cursor) return;
      if (termStart > cursor) fragment.append(document.createTextNode(text.slice(cursor, termStart)));
      const term = termLookup.get(termText.toLowerCase());
      if (term) {
        const link = document.createElement("a");
        link.className = "domain-link";
        link.href = `#${term.target}`;
        link.textContent = termText;
        fragment.append(link);
      } else {
        fragment.append(document.createTextNode(termText));
      }
      cursor = termEnd;
    });
    if (cursor < text.length) fragment.append(document.createTextNode(text.slice(cursor)));
    textNode.replaceWith(fragment);
  });
}

linkDomainTerms(document.querySelector("main"));
