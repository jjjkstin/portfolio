// Margin constellation for the portfolio pages (loaded site-wide via `footer_text` in _config.yml).
// A very faint grey network of drifting nodes lives only in the empty side margins, never behind
// the reading column. Near the mouse, nodes darken, lean toward it and link to it, like the cover.
// Arriving from the cover page, the nodes unfold outward from the edges of the column.
(function () {
  "use strict";
  if (window.__marginConstellation) return;
  window.__marginConstellation = true;

  var column = document.querySelector('.container[role="main"]');
  if (!column) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fromCover = false;
  try {
    fromCover = sessionStorage.getItem("fromCover") === "1";
    sessionStorage.removeItem("fromCover");
  } catch (e) {}

  var cv = document.createElement("canvas");
  cv.setAttribute("aria-hidden", "true");
  cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none";
  document.body.insertBefore(cv, document.body.firstChild);
  var ctx = cv.getContext("2d");

  var R = 200,
    L = 100,
    GAP = 28; // pointer reach, max link length, clearance around the column
  var W,
    H,
    P = [],
    lo,
    hi,
    rgb = "17,17,17",
    active = false;
  var mx = -9999,
    my = -9999,
    ex = -9999,
    ey = -9999,
    on = 0,
    onT = 0,
    assemble = 0;

  function readColor() {
    var m = getComputedStyle(document.body).color.match(/\d+/g);
    if (m) rgb = m[0] + "," + m[1] + "," + m[2];
  }

  function size() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    cv.width = W * dpr;
    cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var r = column.getBoundingClientRect();
    lo = r.left - GAP; // left margin is [0, lo]
    hi = r.right + GAP; // right margin is [hi, W]
    active = lo > 70 && W - hi > 70; // skip on narrow screens with no real margins
    readColor();
    P = [];
    if (!active) {
      ctx.clearRect(0, 0, W, H);
      return;
    }
    var n = Math.min(160, Math.round(((lo + (W - hi)) * H) / 6500));
    for (var i = 0; i < n; i++) {
      var left = Math.random() < lo / (lo + (W - hi));
      var x = left ? Math.random() * lo : hi + Math.random() * (W - hi);
      var y = Math.random() * H;
      P.push({ x: x, y: y, hx: x, vx: (Math.random() - 0.5) * 0.2, vy: (Math.random() - 0.5) * 0.2, left: left, k: 0 });
    }
    if ((fromCover || assemble) && !reduce) {
      // (also re-seeds if a re-layout, e.g. fonts loading, happens mid-animation)
      for (var j = 0; j < P.length; j++) {
        P[j].sx = P[j].left ? lo : hi; // unfold outward from the edges of the text column
        P[j].sy = P[j].y;
        P[j].ty = P[j].y;
      }
      assemble = 1;
      fromCover = false;
    }
    if (reduce) draw();
  }

  function inMargin(p) {
    return p.left ? p.x < lo : p.x > hi;
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    if (!active) return;
    var i,
      j,
      p,
      a,
      b,
      d,
      k,
      al,
      t = 1;
    if (assemble) {
      assemble++;
      t = Math.min(1, assemble / 55);
      t = 1 - Math.pow(1 - t, 3); // ease-out
      if (t >= 1) assemble = 0;
    }
    for (i = 0; i < P.length; i++) {
      p = P[i];
      if (!reduce && !assemble) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.left ? p.x < 0 || p.x > lo : p.x < hi || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      }
      if (assemble) {
        p.dx = p.sx + (p.hx - p.sx) * t;
        p.dy = p.sy + (p.ty - p.sy) * t;
      } else {
        p.dx = p.x;
        p.dy = p.y;
      }
      d = Math.hypot(p.dx - ex, p.dy - ey);
      p.k = d < R ? (1 - d / R) * on : 0;
      if (p.k > 0 && !assemble) {
        p.x += (ex - p.x) * 0.005 * p.k;
        p.y += (ey - p.y) * 0.005 * p.k;
        if (!inMargin(p)) p.x = p.left ? lo : hi; // never drift into the column
      }
    }
    var fade = assemble ? t : 1;
    for (i = 0; i < P.length; i++) {
      a = P[i];
      for (j = i + 1; j < P.length; j++) {
        b = P[j];
        if (a.left !== b.left || Math.abs(a.dx - b.dx) > L || Math.abs(a.dy - b.dy) > L) continue;
        d = Math.hypot(a.dx - b.dx, a.dy - b.dy);
        if (d >= L) continue;
        k = Math.max(a.k, b.k);
        al = (1 - d / L) * (0.045 + 0.4 * k) * fade;
        ctx.strokeStyle = "rgba(" + rgb + "," + al + ")";
        ctx.lineWidth = 0.6 + 0.5 * k;
        ctx.beginPath();
        ctx.moveTo(a.dx, a.dy);
        ctx.lineTo(b.dx, b.dy);
        ctx.stroke();
      }
    }
    for (i = 0; i < P.length; i++) {
      p = P[i];
      ctx.fillStyle = "rgba(" + rgb + "," + (0.16 + 0.5 * p.k) * fade + ")";
      ctx.beginPath();
      ctx.arc(p.dx, p.dy, 1 + 1.4 * p.k, 0, 6.2832);
      ctx.fill();
    }
    if (on > 0.02 && (ex < lo || ex > hi)) {
      ctx.strokeStyle = "rgb(" + rgb + ")";
      ctx.lineWidth = 0.6;
      for (i = 0; i < P.length; i++) {
        p = P[i];
        if (p.k > 0.15) {
          ctx.globalAlpha = Math.min(1, p.k) * 0.35;
          ctx.beginPath();
          ctx.moveTo(ex, ey);
          ctx.lineTo(p.dx, p.dy);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    }
  }

  function loop() {
    ex += (mx - ex) * 0.15;
    ey += (my - ey) * 0.15;
    on += (onT - on) * 0.08;
    draw();
    requestAnimationFrame(loop);
  }

  window.addEventListener("resize", size);
  // Re-read the text color when the site's light/dark toggle changes the theme.
  new MutationObserver(function () {
    readColor();
    if (reduce) draw();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  if (!reduce) {
    document.addEventListener("pointermove", function (e) {
      mx = e.clientX;
      my = e.clientY;
      if (ex < -1000) {
        ex = mx;
        ey = my;
      }
      onT = e.clientX < lo || e.clientX > hi ? 1 : 0; // only react while the mouse is in a margin
    });
    document.documentElement.addEventListener("mouseleave", function () {
      onT = 0;
    });
  }
  size();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(size);
  if (!reduce) requestAnimationFrame(loop);
})();
