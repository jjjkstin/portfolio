---
layout: page
title: projects
permalink: /projects/
description: Ventures, research, and other work I have led or contributed to.
nav: true
nav_order: 2
---

<!-- pages/projects.md: editorial index, newest first (styles in _sass/_custom.scss) -->

{% assign items = site.projects | sort: "start" | reverse %}

<div class="project-carousel">
  <div class="carousel-controls">
    <button type="button" class="carousel-btn carousel-prev" aria-label="Previous projects">←</button>
    <button type="button" class="carousel-btn carousel-next" aria-label="Next projects">→</button>
  </div>
  <ol class="carousel-track" aria-label="Projects">
    {% for project in items %}
      <li class="carousel-panel" role="link" tabindex="0" data-href="{{ project.url | relative_url }}">
        <span class="project-meta">{{ project.category }} · {{ project.when }}</span>
        <h3 class="project-title">{{ project.title }}</h3>
        <p class="project-desc">{{ project.description }}</p>
        <span class="project-num" aria-hidden="true">{{ forloop.index | prepend: "0" }}</span>
      </li>
    {% endfor %}
  </ol>
</div>

<script>
  (function () {
    // Panels navigate via JS (not <a href>) so the browser doesn't show a URL preview on hover.
    document.querySelectorAll(".carousel-panel[data-href]").forEach(function (panel) {
      function go(e) {
        var url = panel.dataset.href;
        if (e.metaKey || e.ctrlKey || e.button === 1) window.open(url, "_blank", "noopener");
        else window.location.href = url;
      }
      panel.addEventListener("click", go);
      panel.addEventListener("auxclick", function (e) {
        if (e.button === 1) go(e);
      });
      panel.addEventListener("keydown", function (e) {
        if (e.key === "Enter") go(e);
      });
    });

    // Light sheen + slight 3D tilt that follow the mouse over each panel (mouse devices only).
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      var tilt = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.querySelectorAll(".carousel-panel").forEach(function (panel) {
        panel.addEventListener("pointermove", function (e) {
          var r = panel.getBoundingClientRect();
          var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          panel.style.setProperty("--sheen-x", x * 100 + "%");
          panel.style.setProperty("--sheen-y", y * 100 + "%");
          panel.classList.add("is-lit");
          if (tilt) panel.style.transform = "perspective(900px) rotateX(" + (0.5 - y) * 5 + "deg) rotateY(" + (x - 0.5) * 6 + "deg)";
        });
        panel.addEventListener("pointerleave", function () {
          panel.classList.remove("is-lit");
          panel.style.transform = "";
        });
      });
    }

    // Arrow buttons scroll by one panel; disabled at either end.
    var track = document.querySelector(".carousel-track");
    var prev = document.querySelector(".carousel-prev");
    var next = document.querySelector(".carousel-next");
    if (!track || !prev || !next) return;
    function step() {
      var panel = track.querySelector(".carousel-panel");
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return panel ? panel.getBoundingClientRect().width + gap : track.clientWidth;
    }
    function update() {
      var max = track.scrollWidth - track.clientWidth - 2;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max;
    }
    prev.addEventListener("click", function () {
      track.scrollBy({ left: -step(), behavior: "smooth" });
    });
    next.addEventListener("click", function () {
      track.scrollBy({ left: step(), behavior: "smooth" });
    });
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  })();
</script>
