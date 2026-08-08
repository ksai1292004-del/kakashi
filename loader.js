/* ==========================================
   KAKASHI OS — loader.js
   Handles the boot/preloader screen
========================================== */

(function () {

  const loader = document.getElementById("loader");
  if (!loader) return;

  const hideLoader = () => {
    loader.style.opacity = "0";
    loader.style.pointerEvents = "none";
    setTimeout(() => {
      loader.style.display = "none";
    }, 500);
  };

  // If the loader was left visible in the markup, hide it shortly
  // after everything has loaded so it never blocks the page.
  if (loader.style.display !== "none") {
    window.addEventListener("load", () => {
      setTimeout(hideLoader, 600);
    });
  }
})();
