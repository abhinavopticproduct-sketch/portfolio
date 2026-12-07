import { renderPortfolioSections, initInteractiveUI } from "./js/ui.js";
import { initAnimations } from "./js/animations.js";
import { initGitHubSection } from "./js/github.js";
import { initAssistant } from "./js/assistant.js";

window.history.scrollRestoration = "manual";

const resetPageScroll = () => {
  if (window.location.hash) {
    window.history.replaceState(
      window.history.state,
      "",
      `${window.location.pathname}${window.location.search}`
    );
  }

  const rootElement = document.documentElement;
  const originalScrollBehavior = rootElement.style.scrollBehavior;
  rootElement.style.scrollBehavior = "auto";
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  requestAnimationFrame(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    rootElement.style.scrollBehavior = originalScrollBehavior;
  });
};

resetPageScroll();
window.addEventListener("pageshow", resetPageScroll, { once: true });

document.addEventListener("DOMContentLoaded", () => {
  // 1. Render all verified sections immediately (zero layout shift)
  renderPortfolioSections();
  initInteractiveUI();
  initAssistant();
  initAnimations();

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
