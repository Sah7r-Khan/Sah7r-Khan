/* ==========================================================================
   S7R-d [Built Different] — portfolio interactions
   ========================================================================== */
(function () {
  "use strict";

  var GH_USER = "Sah7r-Khan";
  var GH = "https://github.com/" + GH_USER + "/";
  var PHONE = "+923119270763";
  var EMAIL = "sgramdkhn@gmail.com";

  /* ---------- Data: real public repositories ---------- */
  var PROJECTS = [
    { name: "S7R-d PPS", icon: "📱", lang: "Python", repo: "S7R-d-PPS",
      desc: "Phone, PC and screen control center — ADB tools, scrcpy mirroring, device actions and a desktop UI.",
      tags: ["Python", "tkinter", "ADB", "scrcpy"], focus: ["android"] },
    { name: "S7R-d cdr-intel", icon: "📞", lang: "Python", repo: "S7R-d-cdr-intel",
      desc: "Call-record analytics with Postgres, a Neo4j call graph, anomaly detection, risk scoring and an API-key protected FastAPI service.",
      tags: ["Python", "FastAPI", "Neo4j", "PostgreSQL"], focus: ["telecom"] },
    { name: "S7R-d cdr-enterprise", icon: "🏗️", lang: "Java", repo: "S7R-d-cdr-enterprise",
      desc: "Lightweight microservices for ingestion, risk scoring and cell-tower geo, with a React dashboard. Tests run in CI.",
      tags: ["Java", "Python", "React", "CI"], focus: ["telecom"] },
    { name: "S7R-d PHONE-PC", icon: "🔌", lang: "Python", repo: "S7R-d-PHONE-PC",
      desc: "Turn a laptop into a full smartphone interface: calls, SMS, contacts, data and hotspot over Bluetooth. Windows and Ubuntu.",
      tags: ["Python", "Flask", "React"], focus: ["android"] },
    { name: "S7R-d Doc-Organizer", icon: "🗂️", lang: "TypeScript", repo: "S7R-d-Doc-Organizer",
      desc: "Document organizer for legal and office work: Year/Month/Date filing, an OCR lab, document repair and a vault lock.",
      tags: ["TypeScript", "React", "Express", "Vite"], focus: ["docs"] },
    { name: "S7R-d Shopping Mall", icon: "🛍️", lang: "JavaScript", repo: "S7R-d-Shopping-Mall",
      desc: "Modular no-build Shopify storefront with live catalog sync, sales-ranked best sellers, a cart drawer and checkout handoff.",
      tags: ["HTML", "CSS", "JavaScript"], focus: ["web"] },
    { name: "S7R-d Theme", icon: "🎨", lang: "PowerShell", repo: "S7R-d-Theme-",
      desc: "Local-first Windows 10/11 theme pack and live customization studio: wallpapers, icons, cursors, sounds — with dry-run and safe uninstall.",
      tags: ["PowerShell", "Windows"], focus: ["windows"] },
    { name: "S7R-d Script-Doctor", icon: "🩺", lang: "PowerShell", repo: "S7R-d-Script-Doctor",
      desc: "Best-effort PowerShell script checker and fixer that uses the real parser and never touches your original file.",
      tags: ["PowerShell"], focus: ["windows"] },
    { name: "S7R-d Launcher", icon: "🚀", lang: "Kotlin", repo: "S7R-d-Launcher",
      desc: "Kotlin Multiplatform app targeting Android, desktop (JVM), iOS, web (Wasm) and a Ktor server, with shared Compose UI.",
      tags: ["Kotlin", "KMP", "Compose"], focus: ["android"] }
  ];

  var FILTERS = [
    { key: "all", label: "All" }, { key: "android", label: "Android & ADB" },
    { key: "telecom", label: "Telecom" }, { key: "windows", label: "Windows" },
    { key: "docs", label: "Documents" }, { key: "web", label: "Web" }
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

  var CONTACTS = [
    { ic: "💬", label: "WhatsApp", value: PHONE, href: "https://wa.me/923119270763", copy: PHONE },
    { ic: "📱", label: "Call / Cell", value: PHONE, href: "tel:" + PHONE, copy: PHONE },
    { ic: "✉️", label: "Gmail", value: EMAIL, href: "mailto:" + EMAIL, copy: EMAIL },
    { ic: "🟦", label: "Microsoft / Outlook", value: EMAIL, href: "mailto:" + EMAIL, copy: EMAIL },
    { ic: "🐙", label: "GitHub", value: "@" + GH_USER, href: GH, copy: GH },
    { ic: "📍", label: "Location", value: "Peshawar, Pakistan", href: "", copy: "" }
  ];

  var THEMES = [
    { id: "luxe", name: "Luxe Dark", dot: "linear-gradient(120deg,#E91E8C,#B565FF)" },
    { id: "cyber", name: "Cyber", dot: "linear-gradient(120deg,#22D3EE,#3B82F6)" },
    { id: "ember", name: "Ember", dot: "linear-gradient(120deg,#FB7185,#F59E0B)" },
    { id: "ocean", name: "Ocean", dot: "linear-gradient(120deg,#38BDF8,#6366F1)" },
    { id: "matrix", name: "Matrix", dot: "linear-gradient(120deg,#4ADE80,#16A34A)" },
    { id: "light", name: "Light", dot: "linear-gradient(120deg,#C01574,#7C22C7)" }
  ];

  var ROTATE = ["practical tools", "Android tooling", "telecom analytics", "Windows automation", "honest software"];

  /* ---------- Helpers ---------- */
  function el(t, c, h) { var n = document.createElement(t); if (c) n.className = c; if (h != null) n.innerHTML = h; return n; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function $(id) { return document.getElementById(id); }

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Themes ---------- */
  (function themes() {
    var root = document.documentElement, menu = $("themeMenu"), btn = $("themeBtn"), picker = $("themePicker");
    function apply(id) {
      root.setAttribute("data-theme", id);
      try { localStorage.setItem("s7r-theme", id); } catch (e) {}
      Array.prototype.forEach.call(menu.children, function (c) { c.classList.toggle("is-active", c.getAttribute("data-theme") === id); });
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", getComputedStyle(root).getPropertyValue("--bg").trim() || "#0F0615");
    }
    THEMES.forEach(function (t) {
      var b = el("button", "theme-opt", '<span class="theme-opt__dot" style="background:' + t.dot + '"></span>' + esc(t.name));
      b.type = "button"; b.setAttribute("role", "menuitem"); b.setAttribute("data-theme", t.id);
      b.addEventListener("click", function () { apply(t.id); close(); });
      menu.appendChild(b);
    });
    function open() { menu.classList.add("is-open"); btn.setAttribute("aria-expanded", "true"); }
    function close() { menu.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); }
    btn.addEventListener("click", function (e) { e.stopPropagation(); menu.classList.contains("is-open") ? close() : open(); });
    document.addEventListener("click", function (e) { if (!picker.contains(e.target)) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    var saved = null; try { saved = localStorage.getItem("s7r-theme"); } catch (e) {}
    apply(saved && THEMES.some(function (t) { return t.id === saved; }) ? saved : "luxe");
  })();

  /* ---------- Render projects (with search + filter) ---------- */
  var grid = $("projects-grid"), emptyMsg = $("projectsEmpty");
  var state = { filter: "all", q: "" };
  function renderProjects() {
    grid.innerHTML = "";
    var q = state.q.trim().toLowerCase();
    var list = PROJECTS.filter(function (p) {
      var inFocus = state.filter === "all" || p.focus.indexOf(state.filter) !== -1;
      var inQ = !q || (p.name + " " + p.desc + " " + p.tags.join(" ") + " " + p.lang).toLowerCase().indexOf(q) !== -1;
      return inFocus && inQ;
    });
    emptyMsg.hidden = list.length !== 0;
    list.forEach(function (p, i) {
      var card = el("article", "card reveal");
      if (!reduceMotion) card.style.transitionDelay = Math.min(i * 55, 280) + "ms";
      var tags = p.tags.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");
      card.innerHTML =
        '<div class="card__top"><span class="card__icon" aria-hidden="true">' + p.icon + '</span><span class="card__lang">' + esc(p.lang) + '</span></div>' +
        '<h3 class="card__title"><a href="' + GH + esc(p.repo) + '" target="_blank" rel="noopener">' + esc(p.name) + '</a></h3>' +
        '<p class="card__desc">' + esc(p.desc) + '</p>' +
        '<div class="card__tags">' + tags + '</div>' +
        '<a class="card__link" href="' + GH + esc(p.repo) + '" target="_blank" rel="noopener">View repo <span class="arrow" aria-hidden="true">→</span></a>';
      grid.appendChild(card);
    });
    observeReveals();
  }

  (function filters() {
    var wrap = $("filters");
    FILTERS.forEach(function (f) {
      var b = el("button", "filter" + (f.key === "all" ? " is-active" : ""), f.label);
      b.type = "button"; b.setAttribute("data-filter", f.key);
      b.addEventListener("click", function () {
        wrap.querySelectorAll(".filter").forEach(function (x) { x.classList.remove("is-active"); });
        b.classList.add("is-active"); state.filter = f.key; renderProjects();
      });
      wrap.appendChild(b);
    });
    var search = $("projectSearch"), t;
    search.addEventListener("input", function () { clearTimeout(t); t = setTimeout(function () { state.q = search.value; renderProjects(); }, 120); });
  })();

  /* ---------- Focus / Stack / Contacts ---------- */
  (function () {
    var fg = $("focus-grid");
    FOCUS.forEach(function (f) { var i = el("div", "focus__item reveal", '<div class="ic" aria-hidden="true">' + f.ic + '</div><h3>' + esc(f.title) + '</h3><p>' + esc(f.body) + '</p>'); fg.appendChild(i); });
    var sg = $("stack-grid");
    STACK.forEach(function (g) { var grp = el("div", "stack__group reveal", "<h3>" + esc(g.title) + '</h3><div class="chips">' + g.items.map(function (x) { return '<span class="chip">' + esc(x) + "</span>"; }).join("") + "</div>"); sg.appendChild(grp); });
    var cg = $("contacts");
    CONTACTS.forEach(function (c) {
      var valHtml = c.href ? '<a href="' + esc(c.href) + '"' + (/^https/.test(c.href) ? ' target="_blank" rel="noopener"' : "") + ">" + esc(c.value) + "</a>" : esc(c.value);
      var copyBtn = c.copy ? '<button class="contact-card__copy" type="button" aria-label="Copy ' + esc(c.label) + '" data-copy="' + esc(c.copy) + '">⧉</button>' : "";
      var card = el("div", "contact-card reveal",
        '<span class="contact-card__ic" aria-hidden="true">' + c.ic + '</span>' +
        '<span class="contact-card__body"><span class="contact-card__label">' + esc(c.label) + '</span><span class="contact-card__value">' + valHtml + '</span></span>' + copyBtn);
      cg.appendChild(card);
    });
    cg.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest(".contact-card__copy") : null;
      if (!b) return;
      copyText(b.getAttribute("data-copy"));
    });
  })();

  function copyText(text) {
    function ok() { toast("Copied: " + text); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(ok, fallback);
    } else { fallback(); }
    function fallback() {
      try { var ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta); ok(); }
      catch (e) { toast("Couldn't copy — " + text); }
    }
  }
  var toastEl = $("toast"), toastT;
  function toast(msg) { toastEl.textContent = msg; toastEl.hidden = false; requestAnimationFrame(function () { toastEl.classList.add("is-shown"); }); clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove("is-shown"); setTimeout(function () { toastEl.hidden = true; }, 250); }, 1800); }

  /* ---------- Reveal ---------- */
  var io = null;
  function observeReveals() {
    var items = document.querySelectorAll(".reveal:not(.is-visible)");
    if (reduceMotion || !("IntersectionObserver" in window)) { items.forEach(function (n) { n.classList.add("is-visible"); }); return; }
    if (!io) io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } }); }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (n) { io.observe(n); });
  }

  /* ---------- Count-up ---------- */
  function countUp(node) {
    var target = parseInt(node.getAttribute("data-count"), 10) || 0;
    if (reduceMotion) { node.textContent = target; return; }
    var dur = 900, start = performance.now();
    (function step(now) { var t = Math.min((now - start) / dur, 1); node.textContent = Math.round(target * (1 - Math.pow(1 - t, 3))); if (t < 1) requestAnimationFrame(step); })(start);
  }
  (function () {
    var nums = document.querySelectorAll("#heroStats strong[data-count]");
    if (!("IntersectionObserver" in window)) { nums.forEach(countUp); return; }
    var seen = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { seen.unobserve(e.target); countUp(e.target); } }); }, { threshold: 0.6 });
    nums.forEach(function (n) { seen.observe(n); });
  })();

  /* ---------- Realtime: live clock + availability ---------- */
  (function clock() {
    var elc = $("clock"), avail = $("availability"), dot = $("statusDot");
    function tick() {
      try {
        var now = new Date();
        var parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).formatToParts(now);
        var o = {}; parts.forEach(function (p) { o[p.type] = p.value; });
        elc.textContent = o.hour + ":" + o.minute + ":" + o.second + " PKT";
        var h = parseInt(o.hour, 10);
        var online = h >= 9 && h < 23;
        avail.textContent = online ? "Available now" : "Offline — Peshawar";
        dot.classList.toggle("is-off", !online);
      } catch (e) { elc.textContent = ""; }
    }
    tick(); setInterval(tick, 1000);
  })();

  /* ---------- Realtime: rotating hero word ---------- */
  (function rotator() {
    var node = $("rotator"); if (reduceMotion) return;
    var i = 0;
    function swap() {
      i = (i + 1) % ROTATE.length;
      node.style.transition = "opacity .3s"; node.style.opacity = "0";
      setTimeout(function () { node.textContent = ROTATE[i]; node.style.opacity = "1"; }, 300);
    }
    setInterval(swap, 2600);
  })();

  /* ---------- Realtime: live GitHub stats (works where network allowed) ---------- */
  (function githubStats() {
    if (!window.fetch) return;
    fetch("https://api.github.com/users/" + GH_USER, { headers: { "Accept": "application/vnd.github+json" } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d) return;
        var repos = $("statRepos"), foll = $("statFollowers");
        if (typeof d.public_repos === "number") { repos.setAttribute("data-count", d.public_repos); countUp(repos); }
        if (typeof d.followers === "number") { foll.setAttribute("data-count", d.followers); countUp(foll); }
      })
      .catch(function () { /* CSP / offline — keep static values */ });
  })();

  /* ---------- Nav: scrolled, active link, mobile, progress ---------- */
  var nav = $("nav"), burger = $("navBurger"), links = $("navLinks"), progress = $("scrollProgress"), toTop = $("toTop");
  function onScroll() {
    var y = window.scrollY || 0;
    if (nav) nav.classList.toggle("is-scrolled", y > 8);
    var docH = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = (docH > 0 ? (y / docH) * 100 : 0) + "%";
    if (toTop) toTop.classList.toggle("is-shown", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (burger && links) {
    burger.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    links.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { links.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); }); });
  }
  if (toTop) toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); });

  (function spy() {
    var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__links a[href^="#"]'));
    if (!("IntersectionObserver" in window) || !sections.length) return;
    var ob = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; var id = e.target.getAttribute("id"); navLinks.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + id); }); }); }, { threshold: 0.5 });
    sections.forEach(function (s) { ob.observe(s); });
  })();

  /* ---------- Futuristic: cursor spotlight ---------- */
  (function spotlight() {
    if (reduceMotion) return;
    var fine = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    var sp = $("spotlight");
    window.addEventListener("pointermove", function (e) {
      sp.style.setProperty("--mx", e.clientX + "px");
      sp.style.setProperty("--my", e.clientY + "px");
      sp.style.opacity = "1";
    });
    window.addEventListener("pointerleave", function () { sp.style.opacity = "0"; });
  })();

  /* ---------- Futuristic: magnetic buttons ---------- */
  (function magnetic() {
    if (reduceMotion) return;
    if (!(window.matchMedia && window.matchMedia("(pointer: fine)").matches)) return;
    document.querySelectorAll(".magnetic").forEach(function (b) {
      b.addEventListener("pointermove", function (e) {
        var r = b.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        b.style.transform = "translate(" + x * 0.18 + "px," + y * 0.26 + "px)";
      });
      b.addEventListener("pointerleave", function () { b.style.transform = ""; });
    });
  })();

  /* ---------- Footer year + boot ---------- */
  var yr = $("year"); if (yr) yr.textContent = String(new Date().getFullYear());
  renderProjects();
  observeReveals();
})();
