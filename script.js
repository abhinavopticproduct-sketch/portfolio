import { renderPortfolioSections, initInteractiveUI } from "./js/ui.js";
import { initAnimations } from "./js/animations.js";
import { initGitHubSection } from "./js/github.js";
import { initAssistant } from "./js/assistant.js";

document.addEventListener("DOMContentLoaded", () => {
  // 1. Render all verified sections immediately (zero layout shift)
  renderPortfolioSections();
  initInteractiveUI();
  initAssistant();
  initAnimations();

  // Support clean deep-link routes (/about, /skills, /projects, /experience, /contact)
  const routeSection = window.location.pathname.replace(/^\/+|\/+$/g, "").toLowerCase();
  if (["about", "skills", "projects", "experience", "contact"].includes(routeSection)) {
    const target = document.getElementById(routeSection);
    if (target) {
      requestAnimationFrame(() => target.scrollIntoView({ behavior: "auto" }));
    }
  }

  // 2. Fetch live GitHub repository activity (non-blocking)
  initGitHubSection();

  // 3. Lazy-load the Three.js 3D Hero scene after initial paint
  const load3D = () => {
    import("./js/hero3d.js").then(({ initHero3D }) => initHero3D());
  };

  if ("requestIdleCallback" in window) {
    requestIdleCallback(load3D, { timeout: 600 });
  } else {
    setTimeout(load3D, 80);
  }
});
