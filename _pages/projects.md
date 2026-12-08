---
layout: page
title: projects
permalink: /projects/
description: Ventures, research, and other work I have led or contributed to.
nav: true
nav_order: 2
---

<!--
  pages/projects.md: asymmetric bento grid, newest first (styles in _sass/_custom.scss).
  To add a photo to a project, put the image in assets/img/projects/ and add
  `img: assets/img/projects/<file>.jpg` to that project's front matter in _projects/.
-->

{% assign items = site.projects | sort: "start" | reverse %}

<div class="bento">
  {% for project in items %}
    <div class="bento-tile" role="link" tabindex="0" data-href="{{ project.url | relative_url }}" aria-label="{{ project.title }}">
      {% if project.img %}
        <img src="{{ project.img | relative_url }}" alt="" loading="lazy">
      {% else %}
        <div class="bento-ph" aria-hidden="true">{{ forloop.index | prepend: "0" }}</div>
      {% endif %}
      <div class="bento-cap">
        <div class="bento-meta">{{ project.category }} · {{ project.when }}</div>
        <h3 class="bento-title">{{ project.title }}</h3>
        <div class="bento-role">{{ project.description }}</div>
      </div>
    </div>
  {% endfor %}
</div>
<canvas id="bento-net" aria-hidden="true"></canvas>

<script>
  (function () {
    var tiles = document.querySelectorAll(".bento-tile[data-href]");

    // Tiles navigate via JS (not <a href>) so the browser doesn't show a URL preview on hover.
    tiles.forEach(function (tile) {
      function go(e) {
        var url = tile.dataset.href;
        if (e.metaKey || e.ctrlKey || e.button === 1) window.open(url, "_blank", "noopener");
        else window.location.href = url;
      }
      tile.addEventListener("click", go);
      tile.addEventListener("auxclick", function (e) {
        if (e.button === 1) go(e);
      });
      tile.addEventListener("keydown", function (e) {
        if (e.key === "Enter") go(e);
      });
    });

    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    // Light sheen follows the cursor across the hovered tile.
    tiles.forEach(function (tile) {
      tile.addEventListener("pointermove", function (e) {
        var r = tile.getBoundingClientRect();
        tile.style.setProperty("--sheen-x", ((e.clientX - r.left) / r.width) * 100 + "%");
        tile.style.setProperty("--sheen-y", ((e.clientY - r.top) / r.height) * 100 + "%");
      });
    });

    // Constellation hover: faint nodes around the hovered tile, linked by hairlines,
    // with dotted threads reaching toward the other projects.
    var cv = document.getElementById("bento-net");
    var ctx = cv.getContext("2d");
    var W, H, hov = null, alpha = 0, near = [], far = [], raf = null;
    function size() {
      var d = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      cv.width = W * d;
      cv.height = H * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    }
    function build(t) {
      var r = t.getBoundingClientRect();
      var c = [[r.left, r.top], [r.right, r.top], [r.right, r.bottom], [r.left, r.bottom]];
      near = [];
      for (var i = 0; i < 4; i++) {
        var a = c[i], b = c[(i + 1) % 4];
        near.push({ x: a[0], y: a[1] });
        for (var k = 1; k < 3; k++) {
          var f = k / 3 + (Math.random() - 0.5) * 0.12;
          near.push({ x: a[0] + (b[0] - a[0]) * f + (Math.random() - 0.5) * 14, y: a[1] + (b[1] - a[1]) * f + (Math.random() - 0.5) * 14 });
        }
      }
      far = [];
      tiles.forEach(function (o) {
        if (o === t) return;
        var q = o.getBoundingClientRect();
        far.push({ x: q.left + q.width / 2, y: q.top + q.height / 2 });
      });
    }
    function frame() {
      raf = null;
      alpha += ((hov ? 1 : 0) - alpha) * 0.12;
      ctx.clearRect(0, 0, W, H);
      if (alpha > 0.01 && near.length) {
        ctx.lineWidth = 0.7;
        var i, a;
        for (i = 0; i < near.length; i++) {
          a = near[i];
          var b = near[(i + 1) % near.length];
          ctx.strokeStyle = "rgba(17,17,17," + 0.35 * alpha + ")";
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
          if (i % 3 === 0) {
            var c2 = near[(i + 5) % near.length];
            ctx.strokeStyle = "rgba(17,17,17," + 0.12 * alpha + ")";
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(c2.x, c2.y);
            ctx.stroke();
          }
        }
        ctx.setLineDash([2, 4]);
        far.forEach(function (f, j) {
          var s = near[(j * 3) % near.length];
          ctx.strokeStyle = "rgba(17,17,17," + 0.1 * alpha + ")";
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(f.x, f.y);
          ctx.stroke();
        });
        ctx.setLineDash([]);
        near.forEach(function (p) {
          ctx.fillStyle = "rgba(17,17,17," + 0.6 * alpha + ")";
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.8, 0, 6.2832);
          ctx.fill();
        });
      }
      if (hov || alpha > 0.01) raf = requestAnimationFrame(frame);
    }
    function kick() {
      if (!raf) raf = requestAnimationFrame(frame);
    }
    size();
    window.addEventListener("resize", size);
    window.addEventListener(
      "scroll",
      function () {
        if (hov) build(hov);
      },
      { passive: true },
    );
    tiles.forEach(function (t) {
      t.addEventListener("mouseenter", function () {
        hov = t;
        build(t);
        kick();
      });
      t.addEventListener("mouseleave", function () {
        hov = null;
        kick();
      });
    });
  })();
</script>
