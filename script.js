(function () {
  "use strict";
  var root = document.documentElement;

  /* Theme: remembers the choice, falls back quietly if storage is blocked */
  try {
    var saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);
  } catch (e) {}
  document.getElementById("theme").addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  /* Mobile menu */
  var burger = document.getElementById("burger");
  var menu = document.getElementById("menu");
  function closeMenu() {
    menu.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Open menu");
  }
  burger.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  menu.addEventListener("click", function (e) { if (e.target.tagName === "A") closeMenu(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  /* Active navigation link */
  var links = Array.prototype.slice.call(menu.querySelectorAll("a"));
  var targets = links.map(function (a) { return document.querySelector(a.getAttribute("href")); });
  function setActive() {
    var y = window.scrollY + 120, current = -1;
    targets.forEach(function (t, i) { if (t && t.offsetTop <= y) current = i; });
    links.forEach(function (a, i) { a.classList.toggle("active", i === current); });
  }

  /* Back-to-top button */
  var toTop = document.getElementById("toTop");
  function onScroll() {
    setActive();
    toTop.hidden = window.scrollY < 600;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  onScroll();

  /* Project tabs (click and arrow keys) */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function showTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { showTab(tab, false); });
    tab.addEventListener("keydown", function (e) {
      var n = null;
      if (e.key === "ArrowRight") n = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === "Home") n = tabs[0];
      if (e.key === "End") n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); showTab(n, true); }
    });
  });

  /* Footer year */
  document.getElementById("year").textContent = new Date().getFullYear();
})();

/* ===== Motion v2: network background, typing, counters, reveal, tilt ===== */
(function () {
  "use strict";
  var root = document.documentElement;
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };

  /* ---- background: drifting power network with energy packets ---- */
  var cv = document.getElementById("bg"), g = cv.getContext("2d");
  var W, H, dpr, D = 140, nodes = [], packs = [], mx = -999, my = -999, C = "34,211,238", B = "79,140,255", dark = true;
  function rgb(h) { h = h.trim().replace("#", ""); return parseInt(h.slice(0, 2), 16) + "," + parseInt(h.slice(2, 4), 16) + "," + parseInt(h.slice(4, 6), 16); }
  function pal() {
    var s = getComputedStyle(root);
    dark = root.getAttribute("data-theme") !== "light";
    C = rgb(s.getPropertyValue("--cyan")); B = rgb(s.getPropertyValue("--blue"));
  }
  function build() {
    dpr = Math.min(window.devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; D = W < 700 ? 105 : 145; packs = [];
    var n = Math.max(28, Math.min(85, Math.round(W * H / 17000))); nodes = [];
    for (var i = 0; i < n; i++) nodes.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28, r: 1.2 + Math.random() * 1.6, px: 0, py: 0 });
    frame(0);
  }
  function frame(dt) {
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    var off = scrollY * 0.22, E = [], i, j, a, b, d;
    for (i = 0; i < nodes.length; i++) {
      a = nodes[i];
      a.x = (a.x + a.vx * dt * 60 + W) % W; a.y = (a.y + a.vy * dt * 60 + H) % H;
      a.px = a.x; a.py = (((a.y - off) % H) + H) % H;
    }
    g.lineWidth = 1;
    for (i = 0; i < nodes.length; i++) {
      a = nodes[i];
      for (j = i + 1; j < nodes.length; j++) {
        b = nodes[j]; d = Math.hypot(a.px - b.px, a.py - b.py);
        if (d < D) {
          E.push([a, b]);
          g.strokeStyle = "rgba(" + C + "," + (1 - d / D) * (dark ? 0.28 : 0.32) + ")";
          g.beginPath(); g.moveTo(a.px, a.py); g.lineTo(b.px, b.py); g.stroke();
        }
      }
      d = Math.hypot(a.px - mx, a.py - my);
      if (d < D * 1.3) {
        g.strokeStyle = "rgba(" + B + "," + (1 - d / (D * 1.3)) * 0.7 + ")";
        g.beginPath(); g.moveTo(a.px, a.py); g.lineTo(mx, my); g.stroke();
      }
    }
    g.globalCompositeOperation = dark ? "lighter" : "source-over";
    g.fillStyle = "rgba(" + C + "," + (dark ? 0.75 : 0.6) + ")";
    for (i = 0; i < nodes.length; i++) { a = nodes[i]; g.beginPath(); g.arc(a.px, a.py, a.r, 0, 6.283); g.fill(); }
    if (!still) {
      if (packs.length < 16 && E.length && Math.random() < 0.1) packs.push({ e: E[Math.random() * E.length | 0], t: 0, s: 0.6 + Math.random() * 0.6, c: Math.random() < 0.65 ? C : B });
      packs = packs.filter(function (p) {
        var A = p.e[0], Z = p.e[1];
        p.t += p.s * dt;
        if (p.t >= 1 || Math.hypot(A.px - Z.px, A.py - Z.py) > D * 1.5) return false;
        var x = A.px + (Z.px - A.px) * p.t, y = A.py + (Z.py - A.py) * p.t, gr = g.createRadialGradient(x, y, 0, x, y, 9);
        gr.addColorStop(0, "rgba(" + p.c + ",.95)"); gr.addColorStop(1, "rgba(" + p.c + ",0)");
        g.fillStyle = gr; g.fillRect(x - 9, y - 9, 18, 18);
        return true;
      });
    }
    g.globalCompositeOperation = "source-over";
  }
  var last = 0;
  function loop(now) {
    requestAnimationFrame(loop);
    var dt = Math.min((now - last) / 1000, 0.05); last = now;
    if (!document.hidden) frame(dt);
  }
  pal(); build();
  addEventListener("pointermove", function (e) { mx = e.clientX; my = e.clientY; }, { passive: true });
  document.documentElement.addEventListener("mouseleave", function () { mx = my = -999; });
  addEventListener("resize", function () { if (innerWidth !== W || Math.abs(innerHeight - H) > 150) build(); });
  new MutationObserver(function () { pal(); if (still) frame(0); }).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  if (!still) requestAnimationFrame(loop);

  /* ---- scroll meter ---- */
  var bar = document.getElementById("bar");
  function meter() { var m = root.scrollHeight - innerHeight; bar.style.transform = "scaleX(" + (m > 0 ? scrollY / m : 0) + ")"; }
  addEventListener("scroll", meter, { passive: true }); meter();

  /* ---- hero: staggered intro + typing line ---- */
  each(document.querySelectorAll(".hero-text>*"), function (el, i) { el.style.setProperty("--i", i); });
  var tEl = document.getElementById("type");
  if (tEl && !still) {
    var words = ["power systems", "renewable energy", "DC microgrids", "battery energy storage", "electric vehicles", "MATLAB and Simulink"];
    var wi = 0, ci = words[0].length, del = true;
    (function tick() {
      var d;
      if (del) { ci--; if (ci <= 0) { del = false; wi = (wi + 1) % words.length; ci = 0; d = 300; } else d = 28; }
      else { ci++; if (ci >= words[wi].length) { del = true; d = 1600; } else d = 55; }
      tEl.textContent = words[wi].slice(0, ci);
      setTimeout(tick, d);
    })();
  }

  /* ---- count-up for the key facts ---- */
  function count(el) {
    var m = /^(\d+(?:\.\d+)?)(%?)$/.exec(el.textContent.trim());
    if (!m) return;
    var end = parseFloat(m[1]), dec = (m[1].split(".")[1] || "").length, t0 = performance.now();
    (function f(now) {
      var k = Math.min((now - t0) / 1600, 1), e = 1 - Math.pow(1 - k, 3);
      el.textContent = (end * e).toFixed(dec) + m[2];
      if (k < 1) requestAnimationFrame(f);
    })(t0);
  }
  var facts = document.querySelector(".facts");
  if (facts && !still && "IntersectionObserver" in window) {
    new IntersectionObserver(function (es, o) {
      if (es[0].isIntersecting) { each(facts.querySelectorAll("strong"), count); o.disconnect(); }
    }, { threshold: 0.4 }).observe(facts);
  }

  /* ---- scroll reveal with stagger ---- */
  if (!still && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target; el.classList.add("in"); io.unobserve(el);
        setTimeout(function () { el.style.setProperty("--d", "0s"); }, 1500);
      });
    }, { threshold: 0.12 });
    each(document.querySelectorAll("h2, .card, .project, .interests li, .timeline li, .facts li"), function (el) {
      el.style.setProperty("--d", (Array.prototype.indexOf.call(el.parentNode.children, el) % 4) * 0.09 + "s");
      el.classList.add("reveal"); io.observe(el);
    });
  }

  /* ---- cards: cursor spotlight + gentle 3D tilt; magnetic buttons ---- */
  each(document.querySelectorAll(".card, .interests li, .project"), function (el) {
    var tilt = !still && !el.classList.contains("project");
    el.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      var r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      el.style.setProperty("--mx", x + "px"); el.style.setProperty("--my", y + "px");
      if (tilt) {
        el.classList.add("tilting");
        el.style.transform = "perspective(700px) rotateX(" + ((0.5 - y / r.height) * 8) + "deg) rotateY(" + ((x / r.width - 0.5) * 8) + "deg) translateY(-4px)";
      }
    });
    el.addEventListener("pointerleave", function () { el.style.transform = ""; el.classList.remove("tilting"); });
  });
  if (fine && !still) each(document.querySelectorAll(".btn"), function (b) {
    b.addEventListener("pointermove", function (e) {
      var r = b.getBoundingClientRect();
      b.style.transform = "translate(" + (e.clientX - r.left - r.width / 2) * 0.18 + "px," + ((e.clientY - r.top - r.height / 2) * 0.28 - 2) + "px)";
    });
    b.addEventListener("pointerleave", function () { b.style.transform = ""; });
  });
})();
/* ===== Custom cursor ===== */
(function () {
  "use strict";
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  var root = document.documentElement;
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ring = document.createElement("div"), dot = document.createElement("div");
  ring.className = "cur-ring"; dot.className = "cur-dot";
  ring.setAttribute("aria-hidden", "true"); dot.setAttribute("aria-hidden", "true");
  document.body.appendChild(ring); document.body.appendChild(dot);

  var x = -100, y = -100, rx = -100, ry = -100, shown = false;
  document.addEventListener("mousemove", function (e) {
    x = e.clientX; y = e.clientY;
    if (!shown) { rx = x; ry = y; shown = true; root.classList.add("cur-on"); }
    root.classList.toggle("cur-hover", !!e.target.closest("a,button,[role=tab],.card,.project,.interests li"));
  });
  document.addEventListener("mousedown", function () { root.classList.add("cur-down"); });
  document.addEventListener("mouseup", function () { root.classList.remove("cur-down"); });
  root.addEventListener("mouseleave", function () { shown = false; root.classList.remove("cur-on"); });

  (function loop() {
    var f = still ? 1 : 0.18;
    rx += (x - rx) * f; ry += (y - ry) * f;
    ring.style.transform = "translate3d(" + rx + "px," + ry + "px,0) translate(-50%,-50%)";
    dot.style.transform = "translate3d(" + x + "px," + y + "px,0) translate(-50%,-50%)";
    requestAnimationFrame(loop);
  })();
})();