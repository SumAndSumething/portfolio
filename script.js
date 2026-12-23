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

document.querySelectorAll('a[href="#top"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    history.replaceState(null, "", "#top");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#glossary-"]');
  if (!link) return;
  const target = document.querySelector(link.getAttribute("href"));
  if (!target) return;
  event.preventDefault();
  const headerHeight = document.querySelector(".site-header")?.offsetHeight || 70;
  const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 12;
  history.replaceState(null, "", link.getAttribute("href"));
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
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
  { pattern: "NX Open", target: "glossary-nx-open" },
  { pattern: "UFUNC", target: "glossary-ufunc" },
  { pattern: "GD&T", target: "glossary-gdt" },
  { pattern: "MBD", target: "glossary-mbd" },
  { pattern: "PMI", target: "glossary-pmi" },
  { pattern: "ECTR", target: "glossary-ectr" },
  { pattern: "ECN", target: "glossary-ecn" },
  { pattern: "ECR", target: "glossary-ecr" },
  { pattern: "PDP", target: "glossary-pdp" },
  { pattern: "NPD", target: "glossary-npd" },
  { pattern: "PLM", target: "glossary-plm" },
  { pattern: "PDM", target: "glossary-pdm" },
  { pattern: "ERP", target: "glossary-erp" },
  { pattern: "SAP", target: "glossary-sap" },
  { pattern: "PTS", target: "glossary-pts" },
  { pattern: "POC", target: "glossary-poc" },
  { pattern: "T4S", target: "glossary-t4s" },
  { pattern: "ALM", target: "glossary-alm" },
  { pattern: "CRM", target: "glossary-crm" },
  { pattern: "BOM", target: "glossary-bom" },
  { pattern: "KBE", target: "glossary-kbe" },
  { pattern: "CAD", target: "glossary-cad" },
  { pattern: "CAM", target: "glossary-cam" },
  { pattern: "Teamcenter", target: "glossary-teamcenter" },
  { pattern: "CATIA", target: "glossary-catia" },
  { pattern: "GA", target: "glossary-ga" },
  { pattern: "ISO", target: "glossary-iso" },
  { pattern: "ASTM", target: "glossary-astm" },
  { pattern: "ASME", target: "glossary-asme" },
  { pattern: "Agile", target: "glossary-agile" },
  { pattern: "Scrum", target: "glossary-scrum" },
  { pattern: "SPM", target: "glossary-spm" },
  { pattern: "BIW", target: "glossary-biw" },
  { pattern: "DFMEA", target: "glossary-dfmea" },
  { pattern: "DVP&R", target: "glossary-dvpr" },
  { pattern: "RCA", target: "glossary-rca" },
  { pattern: "Ufunc", target: "glossary-ufunc" },
  { pattern: "ENOVIA", target: "glossary-enovia" },
  { pattern: "Enovia", target: "glossary-enovia" },
  { pattern: "CSYS", target: "glossary-csys" },
  { pattern: "MDL", target: "glossary-mdl" },
  { pattern: "TEMA", target: "glossary-tema" },
  { pattern: "RAG", target: "glossary-rag" },
  { pattern: "LLM", target: "glossary-llm" },
  { pattern: "LLMs", target: "glossary-llm" },
  { pattern: "MCP", target: "glossary-mcp" },
  { pattern: "AI", target: "glossary-ai" },
  { pattern: "ML", target: "glossary-ml" },
  { pattern: "IP", target: "glossary-ip" },
  { pattern: "ANSI", target: "glossary-ansi" },
  { pattern: "Excel", target: "glossary-excel" },
  { pattern: "C#", target: "glossary-csharp" },
  { pattern: "VB.NET", target: "glossary-vbnet" },
  { pattern: "Python", target: "glossary-python" },
  { pattern: "C++", target: "glossary-cpp" },
  { pattern: "SQL", target: "glossary-sql" },
  { pattern: "VBA", target: "glossary-vba" },
  { pattern: "JavaScript", target: "glossary-javascript" },
  { pattern: "Computer vision", target: "glossary-computer-vision" },
  { pattern: "Agentic solutions", target: "glossary-agentic-solutions" },
  { pattern: "Data science", target: "glossary-data-science" },
  { pattern: "Jira", target: "glossary-jira" },
  { pattern: "Git", target: "glossary-git" },
  { pattern: "AutoCAD", target: "glossary-autocad" },
  { pattern: "Siemens NX", target: "glossary-nx" },
  { pattern: "NX", target: "glossary-nx" },
  { pattern: "MicroStation", target: "glossary-microstation" },
  { pattern: "SolidWorks", target: "glossary-solidworks" },
  { pattern: "Creo", target: "glossary-creo" },
  { pattern: "Revit", target: "glossary-revit" },
  { pattern: "Fusion", target: "glossary-fusion" },
  { pattern: "Tekla", target: "glossary-tekla" }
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
        link.setAttribute("aria-label", `${termText}: jump to term in Domain Reference`);
        link.title = "Jump to this term in 08 / DOMAIN REFERENCE";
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
