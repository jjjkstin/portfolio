// Blur-in on scroll for the portfolio pages (loaded site-wide via `footer_text` in _config.yml):
// content below the fold sharpens into focus the first time it scrolls into view.
// Skipped for visitors who prefer reduced motion. Styles live in _sass/_custom.scss.
(function () {
  "use strict";
  if (window.__siteEffects) return;
  window.__siteEffects = true;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // ---- Blur-in on scroll -----------------------------------------------
  if (!("IntersectionObserver" in window)) return;
  var targets = document.querySelectorAll(
    [
      ".post-header .post-description",
      ".post:has(.profile) .clearfix > p",
      ".post .profile",
      ".impact-stats",
      ".carousel-panel",
      ".publications ol.bibliography > li",
      ".publications h2.bibliography",
    ].join(",")
  );
  if (!targets.length) return;
  var io = new IntersectionObserver(
    function (entries) {
      var batch = 0;
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        el.style.transitionDelay = Math.min(batch++, 6) * 70 + "ms";
        io.unobserve(el);
        // wait a frame so the blurred starting state is painted before transitioning
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            el.classList.add("reveal-in");
          });
        });
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -5% 0px" }
  );
  // Only content that starts below the fold animates; what's already on screen stays put (no flash).
  targets.forEach(function (el) {
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add("reveal-init");
    io.observe(el);
  });
})();
