// Futuristic touches for the portfolio pages (loaded site-wide via `footer_text` in _config.yml):
// 1. Text decode: menu links scramble and resolve on hover; page titles decode once on load.
// 2. Blur-in on scroll: content sharpens into focus the first time it scrolls into view.
// Both are skipped for visitors who prefer reduced motion. Styles live in _sass/_custom.scss.
(function () {
  "use strict";
  if (window.__siteEffects) return;
  window.__siteEffects = true;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // ---- 1. Text decode ------------------------------------------------------
  var GLYPHS = "abcdefghijklmnopqrstuvwxyz#%&*+=/<>";
  function firstTextNode(el) {
    for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && n.nodeValue.trim()) return n;
    return null;
  }
  function decode(el, duration) {
    var node = firstTextNode(el);
    if (!node || el.__decoding) return;
    var original = node.__original || (node.__original = node.nodeValue);
    var lead = original.match(/^\s*/)[0],
      word = original.trim(),
      tail = original.slice(lead.length + word.length);
    var width = el.getBoundingClientRect().width;
    el.style.minWidth = width + "px"; // keep neighbours from shifting while letters change
    el.__decoding = true;
    var start = performance.now();
    (function frame(now) {
      var t = Math.min(1, (now - start) / duration);
      var settled = Math.floor(t * word.length);
      var out = "";
      for (var i = 0; i < word.length; i++) {
        var ch = word[i];
        out += i < settled || ch === " " ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      node.nodeValue = lead + out + tail;
      if (t < 1) requestAnimationFrame(frame);
      else {
        node.nodeValue = original;
        el.style.minWidth = "";
        el.__decoding = false;
      }
    })(start);
  }
  document.querySelectorAll(".navbar .nav-link").forEach(function (a) {
    if (!firstTextNode(a)) return; // skip icon-only items (search, theme toggle)
    a.addEventListener("mouseenter", function () {
      decode(a, 420);
    });
    a.addEventListener("focus", function () {
      decode(a, 420);
    });
  });
  // Page titles like "Projects" / "Publications" (plain-text headings only, not the name on About)
  document.querySelectorAll(".post-header .post-title").forEach(function (h) {
    if (h.children.length === 0) decode(h, 650);
  });

  // ---- 2. Blur-in on scroll -----------------------------------------------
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
