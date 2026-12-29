/* ==========================================================================
   S7R-d [Built Different] — portfolio interactions
   ========================================================================== */
(function () {
  "use strict";

  var GH = "https://github.com/Sah7r-Khan/";

  /* ----- Data: real public repositories ----- */
  var PROJECTS = [
    {
      name: "S7R-d PPS", icon: "📱", lang: "Python", repo: "S7R-d-PPS",
      desc: "Phone, PC and screen control center — ADB tools, scrcpy mirroring, device actions and a desktop UI.",
      tags: ["Python", "tkinter", "ADB", "scrcpy"], focus: ["android"]
    },
    {
      name: "S7R-d cdr-intel", icon: "📞", lang: "Python", repo: "S7R-d-cdr-intel",
      desc: "Call-record analytics with Postgres, a Neo4j call graph, anomaly detection, risk scoring and an API-key protected FastAPI service.",
      tags: ["Python", "FastAPI", "Neo4j", "PostgreSQL"], focus: ["telecom"]
    },
    {
      name: "S7R-d cdr-enterprise", icon: "🏗️", lang: "Java", repo: "S7R-d-cdr-enterprise",
      desc: "Lightweight microservices for ingestion, risk scoring and cell-tower geo, with a React dashboard. Tests run in CI.",
      tags: ["Java", "Python", "React", "CI"], focus: ["telecom"]
    },
    {
      name: "S7R-d PHONE-PC", icon: "🔌", lang: "Python", repo: "S7R-d-PHONE-PC",
      desc: "Turn a laptop into a full smartphone interface: calls, SMS, contacts, data and hotspot over Bluetooth. Windows and Ubuntu.",
      tags: ["Python", "Flask", "React"], focus: ["android"]
    },
    {
      name: "S7R-d Doc-Organizer", icon: "🗂️", lang: "TypeScript", repo: "S7R-d-Doc-Organizer",
      desc: "Document organizer for legal and office work: Year/Month/Date filing, an OCR lab, document repair and a vault lock.",
      tags: ["TypeScript", "React", "Express", "Vite"], focus: ["docs"]
    },
    {
      name: "S7R-d Shopping Mall", icon: "🛍️", lang: "JavaScript", repo: "S7R-d-Shopping-Mall",
      desc: "Modular no-build Shopify storefront with live catalog sync, sales-ranked best sellers, a cart drawer and checkout handoff.",
      tags: ["HTML", "CSS", "JavaScript"], focus: ["web"]
    },
    {
      name: "S7R-d Theme", icon: "🎨", lang: "PowerShell", repo: "S7R-d-Theme-",
      desc: "Local-first Windows 10/11 theme pack and live customization studio: wallpapers, icons, cursors, sounds — with dry-run and safe uninstall.",
      tags: ["PowerShell", "Windows"], focus: ["windows"]
    },
    {
      name: "S7R-d Script-Doctor", icon: "🩺", lang: "PowerShell", repo: "S7R-d-Script-Doctor",
      desc: "Best-effort PowerShell script checker and fixer that uses the real parser and never touches your original file.",
      tags: ["PowerShell"], focus: ["windows"]
    },
    {
      name: "S7R-d Launcher", icon: "🚀", lang: "Kotlin", repo: "S7R-d-Launcher",
      desc: "Kotlin Multiplatform app targeting Android, desktop (JVM), iOS, web (Wasm) and a Ktor server, with shared Compose UI.",
      tags: ["Kotlin", "KMP", "Compose"], focus: ["android"]
    }
  ];

  var FILTERS = [
    { key: "all", label: "All" },
    { key: "android", label: "Android & ADB" },
    { key: "telecom", label: "Telecom" },
    { key: "windows", label: "Windows" },
    { key: "docs", label: "Documents" },
    { key: "web", label: "Web" }
  ];

  var FOCUS = [
    { ic: "📡", title: "Android & ADB", body: "Device control, screen mirroring and firmware helpers." },
    { ic: "📊", title: "Telecom analytics", body: "Call-record analysis, risk scoring, graph databases and cell-tower geo." },
    { ic: "🪟", title: "Windows tooling", body: "Themes, launchers and scripts that check and fix other scripts." },
    { ic: "📶", title: "Phone-as-a-modem", body: "Calls, SMS and data from a PC over Bluetooth." },
    { ic: "📁", title: "Document workflows", body: "Filing, OCR and repair for office and legal documents." }
  ];

  var STACK = [
    { title: "Languages", items: ["Python", "Java", "TypeScript", "JavaScript", "Kotlin", "PowerShell"] },
    { title: "Frameworks", items: ["React", "FastAPI", "Flask", "Express", "Compose", "Android"] },
    { title: "Data & tooling", items: ["PostgreSQL", "Neo4j", "Docker", "GitHub Actions"] }
  ];

  /* ----- Helpers ----- */
  function el(tag, cls, html) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (html != null) node.innerHTML = html;
    return node;
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  /* ----- Render projects ----- */
  var grid = document.getElementById("projects-grid");

  function renderProjects(filter) {
    if (!grid) return;
    grid.innerHTML = "";
    PROJECTS.filter(function (p) {
      return filter === "all" || p.focus.indexOf(filter) !== -1;
    }).forEach(function (p, i) {
      var card = el("article", "card reveal");
      card.style.transitionDelay = Math.min(i * 60, 300) + "ms";
      var tags = p.tags.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");
      card.innerHTML =
        '<div class="card__top">' +
          '<span class="card__icon" aria-hidden="true">' + p.icon + "</span>" +
          '<span class="card__lang">' + esc(p.lang) + "</span>" +
        "</div>" +
        '<h3 class="card__title"><a href="' + GH + esc(p.repo) + '" target="_blank" rel="noopener">' + esc(p.name) + "</a></h3>" +
        '<p class="card__desc">' + esc(p.desc) + "</p>" +
        '<div class="card__tags">' + tags + "</div>" +
        '<a class="card__link" href="' + GH + esc(p.repo) + '" target="_blank" rel="noopener">View repo <span class="arrow" aria-hidden="true">→</span></a>';
      grid.appendChild(card);
    });
    observeReveals();
  }

  /* ----- Render filters ----- */
  var filtersWrap = document.getElementById("filters");
  if (filtersWrap) {
    FILTERS.forEach(function (f) {
      var b = el("button", "filter" + (f.key === "all" ? " is-active" : ""), f.label);
      b.type = "button";
      b.setAttribute("data-filter", f.key);
      b.addEventListener("click", function () {
        filtersWrap.querySelectorAll(".filter").forEach(function (x) { x.classList.remove("is-active"); });
        b.classList.add("is-active");
        renderProjects(f.key);
      });
      filtersWrap.appendChild(b);
    });
  }

  /* ----- Render focus ----- */
  var focusGrid = document.getElementById("focus-grid");
  if (focusGrid) {
    FOCUS.forEach(function (f) {
      var item = el("div", "focus__item reveal");
      item.innerHTML = '<div class="ic" aria-hidden="true">' + f.ic + "</div><h3>" + esc(f.title) + "</h3><p>" + esc(f.body) + "</p>";
      focusGrid.appendChild(item);
    });
  }

  /* ----- Render stack ----- */
  var stackGrid = document.getElementById("stack-grid");
  if (stackGrid) {
    STACK.forEach(function (g) {
      var group = el("div", "stack__group reveal");
      var chips = g.items.map(function (i) { return '<span class="chip">' + esc(i) + "</span>"; }).join("");
      group.innerHTML = "<h3>" + esc(g.title) + '</h3><div class="chips">' + chips + "</div>";
      stackGrid.appendChild(group);
    });
  }

  /* ----- Scroll reveal ----- */
  var io = null;
  function observeReveals() {
    var items = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (n) { n.classList.add("is-visible"); });
      return;
    }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    }
    items.forEach(function (n) { io.observe(n); });
  }

  /* ----- Count-up stats ----- */
  function countUp() {
    var nums = document.querySelectorAll("#heroStats strong[data-count]");
    if (!("IntersectionObserver" in window)) { return; }
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        seen.unobserve(e.target);
        var target = parseInt(e.target.getAttribute("data-count"), 10) || 0;
        var dur = 900, start = performance.now();
        function step(now) {
          var t = Math.min((now - start) / dur, 1);
          e.target.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
          if (t < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }, { threshold: 0.6 });
    nums.forEach(function (n) { seen.observe(n); });
  }

  /* ----- Nav: scrolled + active link + mobile ----- */
  var nav = document.getElementById("nav");
  var burger = document.getElementById("navBurger");
  var links = document.querySelector(".nav__links");

  window.addEventListener("scroll", function () {
    if (nav) nav.classList.toggle("is-scrolled", window.scrollY > 8);
  }, { passive: true });

  if (burger && links) {
    burger.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__links a[href^="#"]'));
  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.getAttribute("id");
        navLinks.forEach(function (a) {
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + id);
        });
      });
    }, { threshold: 0.5 });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ----- Theme toggle ----- */
  var toggle = document.getElementById("themeToggle");
  var root = document.documentElement;
  function setTheme(mode) {
    if (mode === "light") root.setAttribute("data-theme", "light");
    else root.removeAttribute("data-theme");
    if (toggle) toggle.setAttribute("aria-pressed", String(mode === "light"));
    try { localStorage.setItem("s7r-theme", mode); } catch (e) {}
  }
  (function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem("s7r-theme"); } catch (e) {}
    if (saved) setTheme(saved);
  })();
  if (toggle) {
    toggle.addEventListener("click", function () {
      var isLight = root.getAttribute("data-theme") === "light";
      setTheme(isLight ? "dark" : "light");
    });
  }

  /* ----- Footer year ----- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ----- Boot ----- */
  renderProjects("all");
  observeReveals();
  countUp();
})();
