/* ==========================================
   KAKASHI OS — scroll.js
   Scroll-reveal animations, stat counters,
   and active nav-link highlighting
========================================== */

(function () {

  // ===========================
  // Reveal on scroll
  // ===========================

  const revealEls = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  // ===========================
  // Animated stat counters
  // ===========================

  const counters = document.querySelectorAll("[data-counter]");

  const countObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        const target = parseInt(el.dataset.counter, 10) || 0;
        const duration = 1400;
        const start = performance.now();

        function update(now) {
          const progress = Math.min((now - start) / duration, 1);
          el.textContent = Math.floor(progress * target);
          if (progress < 1) {
            requestAnimationFrame(update);
          } else {
            el.textContent = target;
          }
        }

        requestAnimationFrame(update);
        countObserver.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((el) => countObserver.observe(el));

  // ===========================
  // Active nav link on scroll
  // ===========================

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );
        });
      });
    },
    { threshold: 0.4, rootMargin: "-80px 0px -50% 0px" }
  );

  sections.forEach((section) => navObserver.observe(section));
})();
