// GSAP + ScrollTrigger choreography, magnetic buttons, parallax, and desktop cursor.

export function initAnimations() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(pointer: coarse)").matches;
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  // Custom Cursor (fine pointer desktop only)
  if (!isTouch && !prefersReducedMotion) {
    const dot = document.querySelector(".cursor-dot");
    const ring = document.querySelector(".cursor-ring");
    if (dot && ring && gsap) {
      let visible = false;
      window.addEventListener(
        "mousemove",
        (e) => {
          if (!visible) {
            visible = true;
            dot.classList.add("is-visible");
            ring.classList.add("is-visible");
          }
          gsap.to(dot, { x: e.clientX, y: e.clientY, duration: 0.08, overwrite: "auto" });
          gsap.to(ring, { x: e.clientX, y: e.clientY, duration: 0.28, ease: "power2.out", overwrite: "auto" });
        },
        { passive: true }
      );

      document.addEventListener("mouseover", (e) => {
        if (e.target.closest("a, button, .project-media, .cert-card, .archive-card")) {
          ring.classList.add("is-hovering");
        }
      });

      document.addEventListener("mouseout", (e) => {
        if (e.target.closest("a, button, .project-media, .cert-card, .archive-card")) {
          ring.classList.remove("is-hovering");
        }
      });
    }
  }

  // Magnetic buttons on desktop
  if (!isTouch && !prefersReducedMotion && gsap) {
    document.querySelectorAll(".magnetic-btn").forEach((btn) => {
      const strength = parseFloat(btn.dataset.magnetic || "0.22");
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
        gsap.to(btn, { x: dx, y: dy, duration: 0.3, ease: "power2.out" });
      });
      btn.addEventListener("mouseleave", () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.45, ease: "elastic.out(1, 0.5)" });
      });
    });
  }

  if (prefersReducedMotion || !gsap) return;
  if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  // Hero Entrance Choreography (fast, crisp, non-blocking)
  const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
  heroTl
    .from(".hero-headline .line-inner", {
      yPercent: 90,
      opacity: 0,
      duration: 0.52,
      stagger: 0.06,
    })
    .from(
      ".availability-pill, .hero-identity, .hero-tagline, .hero-subcopy, .hero-cta-group",
      {
        y: 12,
        opacity: 0,
        duration: 0.38,
        stagger: 0.04,
      },
      "-=0.3"
    )
    .from(
      ".scroll-cue",
      {
        opacity: 0,
        y: 8,
        duration: 0.35,
      },
      "-=0.15"
    );

  if (!ScrollTrigger) return;

  // Section reveal elements
  document.querySelectorAll(".reveal-up").forEach((el) => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        once: true,
      },
      y: 26,
      opacity: 0,
      duration: 0.72,
      ease: "power2.out",
      clearProps: "transform",
    });
  });

  // Timeline progress bar fill on scroll
  const timelineProgress = document.getElementById("timeline-progress");
  const timelineWrapper = document.querySelector(".timeline-wrapper");
  if (timelineProgress && timelineWrapper) {
    gsap.to(timelineProgress, {
      scaleY: 1,
      ease: "none",
      scrollTrigger: {
        trigger: timelineWrapper,
        start: "top 75%",
        end: "bottom 70%",
        scrub: 0.4,
      },
    });
  }

  // Subtle portrait parallax
  document.querySelectorAll("[data-parallax]").forEach((el) => {
    const ratio = parseFloat(el.dataset.parallax || "0.06");
    gsap.to(el, {
      yPercent: ratio * -100,
      ease: "none",
      scrollTrigger: {
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  });

  // Interactive spotlight cursor coordinates on skill cards
  document.addEventListener(
    "pointermove",
    (e) => {
      const card = e.target.closest(".skill-group-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    },
    { passive: true }
  );
}
