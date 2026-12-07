import {
  PROFILE,
  SKILL_GROUPS,
  FEATURED_PROJECTS,
  ARCHIVE_PROJECTS,
  TIMELINE_ITEMS,
  CERTIFICATES,
} from "./data.js";

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const ALL_PROJECTS = [...FEATURED_PROJECTS, ...ARCHIVE_PROJECTS];

export function renderPortfolioSections() {
  renderSkills("all");
  renderFeaturedProjects("all");
  renderArchiveProjects("all");
  renderTimeline();
  renderCertificates();
}

function renderSkills(filter) {
  const grid = document.getElementById("skills-grid");
  if (!grid) return;

  const groups =
    filter === "all" ? SKILL_GROUPS : SKILL_GROUPS.filter((g) => g.id === filter);

  grid.innerHTML = groups
    .map(
      (group) => `
      <article class="skill-group-card">
        <div class="skill-group-head">
          <h3 class="skill-group-title">${escapeHtml(group.title)}</h3>
          <span class="skill-group-count">${group.items.length} tools</span>
        </div>
        <p class="skill-group-note">${escapeHtml(group.note)}</p>
        <ul class="skill-tokens">
          ${group.items.map((item) => `<li class="skill-token">${escapeHtml(item)}</li>`).join("")}
        </ul>
      </article>
    `
    )
    .join("");
}

function renderFeaturedProjects(filter) {
  const grid = document.getElementById("featured-projects-grid");
  if (!grid) return;

  const items =
    filter === "all"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === filter);

  if (items.length === 0) {
    grid.innerHTML = "";
    return;
  }

  grid.innerHTML = items
    .map(
      (p, idx) => `
      <article class="project-feature-card ${idx % 2 === 1 ? "is-reversed" : ""}">
        <div class="project-media" data-open-project="${escapeHtml(p.id)}" role="button" tabindex="0" aria-label="Open case study for ${escapeHtml(p.title)}">
          <picture>
            <source srcset="${escapeHtml(p.webp)}" type="image/webp">
            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.imageAlt)}" loading="lazy" decoding="async">
          </picture>
        </div>

        <div class="project-body">
          <div class="project-meta-top">
            <span class="project-category-label">${escapeHtml(p.categoryLabel)}</span>
            <span class="mono-meta">${escapeHtml(p.liveNote || p.badge)}</span>
          </div>
          <h3 class="project-title">${escapeHtml(p.title)}</h3>
          <p class="project-summary">${escapeHtml(p.summary)}</p>
          <ul class="project-stack">
            ${p.stack.map((tech) => `<li class="stack-tag">${escapeHtml(tech)}</li>`).join("")}
          </ul>
          <div class="project-actions">
            <button type="button" class="btn btn-primary btn-sm" data-open-project="${escapeHtml(p.id)}">
              Case Study
            </button>
            ${
              p.liveUrl
                ? `<a href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Live Demo &nearr;</a>`
                : ""
            }
            <a href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">GitHub</a>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function renderArchiveProjects(filter) {
  const grid = document.getElementById("archive-projects-grid");
  if (!grid) return;

  const items =
    filter === "all"
      ? ARCHIVE_PROJECTS
      : ARCHIVE_PROJECTS.filter((p) => p.category === filter);

  grid.innerHTML = items
    .map(
      (p) => `
      <article class="archive-card">
        <div>
          <div class="archive-card-head">
            <span class="project-category-label">${escapeHtml(p.categoryLabel)}</span>
            <span class="archive-status ${p.liveUrl ? "is-live" : ""}">
              ${p.liveUrl ? "&bull; Live Deployment" : escapeHtml(p.liveNote || "Repository")}
            </span>
          </div>
          <h4 class="archive-title">${escapeHtml(p.title)}</h4>
          <p class="archive-desc">${escapeHtml(p.summary)}</p>
          <ul class="project-stack">
            ${p.stack.slice(0, 5).map((t) => `<li class="stack-tag">${escapeHtml(t)}</li>`).join("")}
          </ul>
        </div>
        <div class="project-actions">
          <button type="button" class="btn btn-secondary btn-sm" data-open-project="${escapeHtml(p.id)}">Details</button>
          ${
            p.liveUrl
              ? `<a href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Live &nearr;</a>`
              : ""
          }
          <a href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Code</a>
        </div>
      </article>
    `
    )
    .join("");
}

function renderTimeline() {
  const list = document.getElementById("timeline-list");
  if (!list) return;

  list.innerHTML = TIMELINE_ITEMS.map(
    (item) => `
      <article class="timeline-item reveal-up">
        <div class="timeline-head">
          <h3 class="timeline-role">${escapeHtml(item.role)}</h3>
          <span class="timeline-period">${escapeHtml(item.period)}</span>
        </div>
        <div class="timeline-org">${escapeHtml(item.organization)}</div>
        <p class="timeline-summary">${escapeHtml(item.summary)}</p>
      </article>
    `
  ).join("");
}

function renderCertificates() {
  const grid = document.getElementById("certificates-grid");
  if (!grid) return;

  grid.innerHTML = CERTIFICATES.map(
    (c) => `
      <button type="button" class="cert-card" data-open-cert="${escapeHtml(c.id)}">
        <div class="cert-thumb">
          <picture>
            <source srcset="${escapeHtml(c.webp)}" type="image/webp">
            <img src="${escapeHtml(c.image)}" alt="${escapeHtml(c.title)} — ${escapeHtml(c.issuer)}" loading="lazy" decoding="async">
          </picture>
        </div>
        <span class="cert-title">${escapeHtml(c.title)}</span>
        <span class="cert-issuer">${escapeHtml(c.issuer)}</span>
      </button>
    `
  ).join("");
}

export function initInteractiveUI() {
  initNavbarAndDrawer();
  initFilters();
  initModals();
  initContactControls();
}

function initNavbarAndDrawer() {
  const header = document.getElementById("site-header");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const mobileLinks = Array.from(document.querySelectorAll(".mobile-nav-link"));
  const indicator = document.querySelector(".nav-indicator");
  const navPill = document.querySelector(".nav-pill");

  const updateScrollHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 36);
  };
  updateScrollHeader();
  window.addEventListener("scroll", updateScrollHeader, { passive: true });

  const positionIndicator = (activeLink) => {
    if (!indicator || !navPill || !activeLink) {
      if (indicator) indicator.style.opacity = "0";
      return;
    }
    const pillRect = navPill.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    indicator.style.opacity = "1";
    indicator.style.width = `${linkRect.width}px`;
    indicator.style.transform = `translateX(${linkRect.left - pillRect.left - 1}px)`;
  };

  const setActiveSection = (sectionId) => {
    let activeDesktop = null;
    navLinks.forEach((link) => {
      const match = link.dataset.section === sectionId;
      link.classList.toggle("is-active", match);
      if (match) activeDesktop = link;
    });
    mobileLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.section === sectionId);
    });
    positionIndicator(activeDesktop);
  };

  const sections = ["hero", "about", "skills", "projects", "experience", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) {
        setActiveSection(visible.target.id === "hero" ? "" : visible.target.id);
      }
    },
    { rootMargin: "-30% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
  );
  sections.forEach((s) => sectionObserver.observe(s));

  window.addEventListener("resize", () => {
    const current = navLinks.find((l) => l.classList.contains("is-active"));
    positionIndicator(current);
  });

  // Mobile Drawer
  const menuToggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const drawerClose = document.getElementById("drawer-close");

  const setDrawerOpen = (open) => {
    if (!drawer || !menuToggle) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open) drawerClose?.focus();
    else menuToggle.focus();
  };

  menuToggle?.addEventListener("click", () => setDrawerOpen(true));
  drawerClose?.addEventListener("click", () => setDrawerOpen(false));
  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => setDrawerOpen(false));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer?.classList.contains("is-open")) {
      setDrawerOpen(false);
    }
  });
}

function initFilters() {
  const skillButtons = document.querySelectorAll("[data-skill-filter]");
  skillButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      skillButtons.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      renderSkills(btn.dataset.skillFilter);
    });
  });

  const projectButtons = document.querySelectorAll("[data-project-filter]");
  projectButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      projectButtons.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      const filter = btn.dataset.projectFilter;
      renderFeaturedProjects(filter);
      renderArchiveProjects(filter);
    });
  });
}

function initModals() {
  const projectModal = document.getElementById("project-modal");
  const projectModalBody = document.getElementById("project-modal-body");
  const projectClose = document.getElementById("project-modal-close");

  const certModal = document.getElementById("cert-modal");
  const certImg = document.getElementById("cert-modal-img");
  const certTitle = document.getElementById("cert-modal-title");
  const certIssuer = document.getElementById("cert-modal-issuer");
  const certClose = document.getElementById("cert-modal-close");

  let lastFocus = null;

  const openProject = (id) => {
    const project = ALL_PROJECTS.find((p) => p.id === id);
    if (!project || !projectModal || !projectModalBody) return;
    lastFocus = document.activeElement;

    projectModalBody.innerHTML = `
      ${
        project.image
          ? `<img class="modal-project-img" src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt || project.title)}">`
          : ""
      }
      <span class="project-category-label">${escapeHtml(project.categoryLabel)}</span>
      <h3 id="modal-project-title" class="project-title" style="margin-top:0.4rem">${escapeHtml(project.title)}</h3>
      <p class="project-summary">${escapeHtml(project.summary)}</p>

      <div class="modal-section-grid">
        <div class="modal-detail-box">
          <h4>Challenge</h4>
          <p>${escapeHtml(project.challenge)}</p>
        </div>
        <div class="modal-detail-box">
          <h4>Solution</h4>
          <p>${escapeHtml(project.solution)}</p>
        </div>
      </div>

      <h4 class="eyebrow-label" style="margin-bottom:0.5rem">Key Features</h4>
      <ul class="modal-features-list">
        ${project.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
      </ul>

      <ul class="project-stack">
        ${project.stack.map((t) => `<li class="stack-tag">${escapeHtml(t)}</li>`).join("")}
      </ul>

      <div class="project-actions">
        ${
          project.liveUrl
            ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open Live App &nearr;</a>`
            : `<span class="mono-meta">Deployment: ${escapeHtml(project.liveNote || "Local / Source Repository")}</span>`
        }
        <a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">View Source on GitHub</a>
      </div>
    `;

    projectModal.hidden = false;
    document.body.style.overflow = "hidden";
    projectClose?.focus();
  };

  const openCert = (id) => {
    const cert = CERTIFICATES.find((c) => c.id === id);
    if (!cert || !certModal || !certImg || !certTitle || !certIssuer) return;
    lastFocus = document.activeElement;

    certImg.src = cert.image;
    certImg.alt = `${cert.title} — ${cert.issuer}`;
    certTitle.textContent = cert.title;
    certIssuer.textContent = cert.issuer;
    certModal.hidden = false;
    document.body.style.overflow = "hidden";
    certClose?.focus();
  };

  const closeModals = () => {
    if (projectModal) projectModal.hidden = true;
    if (certModal) certModal.hidden = true;
    if (certImg) {
      certImg.removeAttribute("src");
      certImg.alt = "";
    }
    document.body.style.overflow = "";
    if (lastFocus instanceof HTMLElement) lastFocus.focus();
  };

  document.addEventListener("click", (e) => {
    const projTrigger = e.target.closest("[data-open-project]");
    if (projTrigger) {
      openProject(projTrigger.dataset.openProject);
      return;
    }
    const certTrigger = e.target.closest("[data-open-cert]");
    if (certTrigger) {
      openCert(certTrigger.dataset.openCert);
      return;
    }
    if (e.target === projectModal || e.target === certModal) {
      closeModals();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.matches("[data-open-project]")) {
      openProject(e.target.dataset.openProject);
    }
    if (e.key === "Escape" && (!projectModal?.hidden || !certModal?.hidden)) {
      closeModals();
    }
  });

  projectClose?.addEventListener("click", closeModals);
  certClose?.addEventListener("click", closeModals);
}

function initContactControls() {
  // Kathmandu Local Time
  const ktmTimeEl = document.getElementById("ktm-time");
  const updateKtmTime = () => {
    if (!ktmTimeEl) return;
    try {
      const formatted = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kathmandu",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date());
      ktmTimeEl.textContent = `Local time in Kathmandu: ${formatted}`;
    } catch {
      ktmTimeEl.textContent = "Timezone: Asia/Kathmandu (UTC+5:45)";
    }
  };
  updateKtmTime();
  setInterval(updateKtmTime, 30000);

  // Copy Email Button
  const copyBtn = document.getElementById("copy-email-btn");
  const copyLabel = document.getElementById("copy-email-label");
  copyBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      if (copyLabel) copyLabel.textContent = "Copied!";
      setTimeout(() => {
        if (copyLabel) copyLabel.textContent = "Copy";
      }, 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  });

  // Validated Contact Form with honest mailto fallback (no fake server success)
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  if (!form || !feedback) return;

  const setFieldError = (id, msg) => {
    const input = document.getElementById(`contact-${id}`);
    const err = document.getElementById(`error-${id}`);
    if (input) input.setAttribute("aria-invalid", msg ? "true" : "false");
    if (err) err.textContent = msg;
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const subject = form.elements.subject.value.trim();
    const message = form.elements.message.value.trim();

    let valid = true;
    if (name.length < 2) {
      setFieldError("name", "Please enter your name (at least 2 characters).");
      valid = false;
    } else setFieldError("name", "");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError("email", "Please enter a valid email address.");
      valid = false;
    } else setFieldError("email", "");

    if (subject.length < 3) {
      setFieldError("subject", "Please provide a brief subject or inquiry type.");
      valid = false;
    } else setFieldError("subject", "");

    if (message.length < 10) {
      setFieldError("message", "Please share at least 10 characters about your inquiry.");
      valid = false;
    } else setFieldError("message", "");

    if (!valid) return;

    const fullBody = `Hi Abhinav,\n\nName: ${name}\nReply-to: ${email}\n\n${message}`;
    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      `[Portfolio] ${subject}`
    )}&body=${encodeURIComponent(fullBody)}`;

    feedback.hidden = false;
    feedback.innerHTML = `
      <div>
        <strong>Email draft prepared.</strong> Opening your default email client for <code>${escapeHtml(PROFILE.email)}</code>. If no email app opens automatically, use the direct link or copy your formatted message below.
      </div>
      <div class="form-feedback-actions">
        <a href="${mailtoHref}" class="btn btn-primary btn-sm">Open Email App</a>
        <button type="button" class="btn btn-secondary btn-sm" id="copy-draft-btn">Copy Message Draft</button>
      </div>
    `;

    const copyDraftBtn = document.getElementById("copy-draft-btn");
    copyDraftBtn?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(`To: ${PROFILE.email}\nSubject: [Portfolio] ${subject}\n\n${fullBody}`);
        copyDraftBtn.textContent = "Draft Copied!";
      } catch {
        copyDraftBtn.textContent = "Select & Copy Above";
      }
    });

    window.location.href = mailtoHref;
  });
}
