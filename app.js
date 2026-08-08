/* ==========================================
   KAKASHI OS — app.js
   Mobile nav toggle + contact form handling
========================================== */

(function () {

  // ===========================
  // Mobile menu toggle
  // ===========================

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinksList = document.querySelector(".nav-links");

  if (menuToggle && navLinksList) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinksList.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
    });

    navLinksList.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinksList.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      });
    });
  }

  // ===========================
  // Contact form (client-side demo)
  // No backend is wired up yet — this just gives the
  // visitor feedback. Swap this for a real submit
  // handler (Formspree, EmailJS, your own API, etc.)
  // when you're ready to actually receive messages.
  // ===========================

  const form = document.getElementById("contact-form");
  const note = document.getElementById("form-note");

  if (form && note) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      note.textContent = "Sending...";

      setTimeout(() => {
        note.textContent =
          "Thanks for reaching out! This form isn't connected to an inbox yet — " +
          "email me directly for now.";
        form.reset();
      }, 700);
    });
  }
})();
