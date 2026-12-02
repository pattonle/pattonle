// Initialize Lucide icons and GSAP ScrollTrigger animations
document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Mobile navigation toggle
  const menuBtn = document.querySelector(".mobile-menu-btn");
  const nav = document.querySelector(".site-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Respect reduced motion preference
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || !window.gsap) return;

  gsap.registerPlugin(ScrollTrigger);

  // Hero entrance
  gsap.from(".hero-eye", {
    scale: 0.7,
    opacity: 0,
    rotation: -18,
    duration: 0.9,
    ease: "back.out(1.4)",
  });

  gsap.from(".hero-title .title-line", {
    y: 45,
    opacity: 0,
    duration: 0.85,
    stagger: 0.12,
    ease: "power3.out",
  });

  gsap.from([".year-tag", ".hero-subtitle", ".hero-actions"], {
    y: 22,
    opacity: 0,
    duration: 0.7,
    stagger: 0.1,
    delay: 0.25,
    ease: "power2.out",
  });

  // Continuous slow rotation on the 8-point starburst
  gsap.to(".spin-slow", {
    rotation: 360,
    duration: 28,
    repeat: -1,
    ease: "none",
  });

  // Scroll-triggered reveals
  gsap.utils.toArray(".reveal-up").forEach((el) => {
    gsap.from(el, {
      y: 36,
      opacity: 0,
      duration: 0.75,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 86%",
        once: true,
      },
    });
  });

  // Subtle parallax on the hero eye
  gsap.to(".parallax-slow", {
    y: -30,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });
});
