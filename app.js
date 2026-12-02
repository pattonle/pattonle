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

  // Natural eye blinking (single blink + occasional double blink)
  function scheduleBlink(selector, minDelay, maxDelay) {
    const el = document.querySelector(selector);
    if (!el) return;

    const blinkOnce = () => {
      const doubleBlink = Math.random() < 0.25;
      const tl = gsap.timeline({
        onComplete: () => {
          const next = minDelay + Math.random() * (maxDelay - minDelay);
          gsap.delayedCall(next, blinkOnce);
        },
      });

      tl.to(el, {
        scaleY: 0.06,
        transformOrigin: "50% 50%",
        duration: 0.09,
        ease: "power2.in",
      }).to(el, {
        scaleY: 1,
        duration: 0.12,
        ease: "power2.out",
      });

      if (doubleBlink) {
        tl.to(el, {
          scaleY: 0.06,
          duration: 0.08,
          delay: 0.12,
          ease: "power2.in",
        }).to(el, {
          scaleY: 1,
          duration: 0.11,
          ease: "power2.out",
        });
      }
    };

    gsap.delayedCall(minDelay, blinkOnce);
  }

  scheduleBlink(".hero-eye-lid", 2.4, 5.5);
  scheduleBlink(".wire-eye-lid", 3.6, 6.8);

  // Responsive pupil tracking toward the cursor using GSAP quickTo
  const setupEyeTracker = (svgSelector, pupilSelector, maxOffset) => {
    const svg = document.querySelector(svgSelector);
    const pupil = document.querySelector(pupilSelector);
    if (!svg || !pupil) return null;
    const xTo = gsap.quickTo(pupil, "x", { duration: 0.2, ease: "power2.out" });
    const yTo = gsap.quickTo(pupil, "y", { duration: 0.2, ease: "power2.out" });
    return (e) => {
      const rect = svg.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const angle = Math.atan2(dy, dx);
      const dist = Math.min(maxOffset, Math.hypot(dx, dy) / 18);
      xTo(Math.cos(angle) * dist);
      yTo(Math.sin(angle) * dist);
    };
  };

  const trackers = [
    setupEyeTracker(".hero-eye", ".hero-eye-pupil", 16),
    setupEyeTracker(".wire-eye", ".wire-eye-pupil", 11),
  ].filter(Boolean);

  if (trackers.length) {
    window.addEventListener("mousemove", (e) => {
      trackers.forEach((update) => update(e));
    });
  }

  // Gentle floating motion on the retro OS window callouts
  gsap.to(".win-role", {
    y: -6,
    duration: 2.6,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

  gsap.to(".win-meta", {
    y: 5,
    duration: 3.1,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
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
