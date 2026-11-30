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

<ol class="project-index">
  {% for project in items %}
    <li class="project-row" role="link" tabindex="0" data-href="{{ project.url | relative_url }}">
      <span class="project-num" aria-hidden="true">{{ forloop.index | prepend: "0" }}</span>
      <div class="project-main">
        <h3 class="project-title">{{ project.title }}</h3>
        <p class="project-desc">{{ project.description }}</p>
      </div>
      <span class="project-when">{{ project.when }}</span>
    </li>
  {% endfor %}
</ol>

<script>
  // Rows navigate via JS (not <a href>) so the browser doesn't show a URL preview on hover.
  document.querySelectorAll(".project-row[data-href]").forEach(function (row) {
    function go(e) {
      var url = row.dataset.href;
      if (e.metaKey || e.ctrlKey || e.button === 1) window.open(url, "_blank", "noopener");
      else window.location.href = url;
    }
    row.addEventListener("click", go);
    row.addEventListener("auxclick", function (e) {
      if (e.button === 1) go(e);
    });
    row.addEventListener("keydown", function (e) {
      if (e.key === "Enter") go(e);
    });
  });
</script>
