/* Shared helpers: i18n, image placeholders, lightbox, page transitions. */
(function () {
  "use strict";

  const STORE_KEY = "pag-lang";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const ICONS = {
    left:  '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    drag:  '<path d="M9 7l-5 5 5 5M15 7l5 5-5 5"/>'
  };
  const listeners = [];

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  function initialLang() {
    const q = new URLSearchParams(location.search).get("lang");
    if (q && I18N[q]) return q;
    const saved = store(STORE_KEY);
    if (saved && I18N[saved]) return saved;
    return (window.SITE && SITE.defaultLang && I18N[SITE.defaultLang]) ? SITE.defaultLang : "en";
  }

  let lang = initialLang();

  const App = {
    get lang() { return lang; },

    t(key) {
      const d = I18N[lang] || {};
      if (key in d) return d[key];
      return (I18N.en && I18N.en[key]) || key;
    },

    L(v) {
      if (v == null) return "";
      if (typeof v === "string" || typeof v === "number") return String(v);
      if (Array.isArray(v)) return v;
      return v[lang] != null ? v[lang] : (v.en != null ? v.en : (Object.values(v)[0] || ""));
    },

    setLang(code) {
      if (!I18N[code] || code === lang) return;
      lang = code;
      store(STORE_KEY, code);
      applyStatic();
      listeners.forEach(fn => fn(code));
    },

    onLang(fn) { listeners.push(fn); },

    el(tag, cls, html) {
      const n = document.createElement(tag);
      if (cls) n.className = cls;
      if (html != null) n.innerHTML = html;
      return n;
    },

    esc(s) {
      return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    },

    pad(n) { return String(n).padStart(2, "0"); },

    icon(name) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || "") + '</svg>';
    },

    loadFont(spec) {
      if (!spec) return;
      const id = "gf-" + spec.replace(/[^a-z0-9]/gi, "");
      if (document.getElementById(id)) return;
      const l = document.createElement("link");
      l.id = id;
      l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css2?family=" + spec + "&display=swap";
      document.head.appendChild(l);
    },

    media(src, opts) {
      opts = opts || {};
      const cls = opts.cls || "";
      const makePh = () => {
        const d = document.createElement("div");
        d.className = "ph " + cls;
        d.innerHTML =
          '<svg class="ph__icon" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4 42 14v20L24 44 6 34V14Z" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M6 14l18 10 18-10M24 24v20" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>' +
          '<span class="ph__label"></span><span class="ph__file"></span>';
        d.querySelector(".ph__label").textContent = opts.label || App.t("ph.add");
        d.querySelector(".ph__file").textContent = src || "";
        if (opts.onPh) opts.onPh(d);
        return d;
      };
      if (!src) return makePh();
      const img = new Image();
      img.className = cls;
      img.alt = opts.alt || opts.label || "";
      img.decoding = "async";
      if (opts.lazy !== false) img.loading = "lazy";
      img.addEventListener("error", () => { if (img.parentNode) img.replaceWith(makePh()); }, { once: true });
      img.src = src;
      return img;
    },

    reveal(root, instant) {
      const items = (root || document).querySelectorAll(".reveal:not(.is-in)");
      if (instant) { items.forEach(n => n.classList.add("is-in")); return; }
      if (!("IntersectionObserver" in window)) { items.forEach(n => n.classList.add("is-in")); return; }
      const io = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      items.forEach(n => io.observe(n));
    },

    openLightbox: null
  };

  /* Static text + language switch */
  function applyStatic() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(n => { n.textContent = App.t(n.dataset.i18n); });
    renderLangSwitch();
  }

  function renderLangSwitch() {
    document.querySelectorAll(".lang").forEach(box => {
      box.innerHTML = "";
      LANGS.forEach(l => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = l.label;
        b.className = l.code === lang ? "is-active" : "";
        b.setAttribute("aria-pressed", l.code === lang ? "true" : "false");
        b.addEventListener("click", () => App.setLang(l.code));
        box.appendChild(b);
      });
    });
  }

  /* Lightbox */
  let navTimer = null;
  let lb, lbItems = [], lbIndex = 0, lbReturn = null;
  function buildLightbox() {
    lb = App.el("div", "lb");
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Image viewer");
    lb.innerHTML =
      '<button class="lb__btn lb__close" type="button" aria-label="Close">' + App.icon("close") + '</button>' +
      '<button class="lb__btn lb__prev" type="button" aria-label="Previous">' + App.icon("left") + '</button>' +
      '<div class="lb__stage"></div>' +
      '<button class="lb__btn lb__next" type="button" aria-label="Next">' + App.icon("right") + '</button>' +
      '<div class="lb__cap"></div>';
    document.body.appendChild(lb);
    lb.querySelector(".lb__close").addEventListener("click", closeLightbox);
    lb.querySelector(".lb__prev").addEventListener("click", () => step(-1));
    lb.querySelector(".lb__next").addEventListener("click", () => step(1));
    lb.addEventListener("click", e => { if (e.target === lb) closeLightbox(); });
    document.addEventListener("keydown", e => {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "Tab") {
        const f = [...lb.querySelectorAll("button")].filter(b => b.style.display !== "none");
        const i = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    });
  }
  function showLb() {
    const it = lbItems[lbIndex];
    const stage = lb.querySelector(".lb__stage");
    stage.innerHTML = "";
    stage.appendChild(App.media(it.src, { label: it.label, lazy: false, cls: "lb__img" }));
    lb.querySelector(".lb__cap").textContent = (it.caption || it.label || "") + "   " + App.pad(lbIndex + 1) + " / " + App.pad(lbItems.length);
    const multi = lbItems.length > 1;
    lb.querySelector(".lb__prev").style.display = multi ? "" : "none";
    lb.querySelector(".lb__next").style.display = multi ? "" : "none";
  }
  function step(d) { lbIndex = (lbIndex + d + lbItems.length) % lbItems.length; showLb(); }
  function closeLightbox() {
    lb.classList.remove("is-open");
    document.documentElement.classList.remove("no-scroll");
    if (lbReturn && lbReturn.focus) lbReturn.focus({ preventScroll: true });
    lbReturn = null;
  }
  App.openLightbox = function (items, start) {
    if (!items || !items.length) return;
    if (!lb) buildLightbox();
    lbItems = items; lbIndex = start || 0;
    showLb();
    lbReturn = document.activeElement;
    lb.classList.add("is-open");
    document.documentElement.classList.add("no-scroll");
    requestAnimationFrame(() => lb.querySelector(".lb__close").focus({ preventScroll: true }));
  };

  /* Page transitions */
  function initTransitions() {
    const veil = document.querySelector(".veil");
    document.addEventListener("click", e => {
      const a = e.target.closest("a[data-transition]");
      if (!a || !veil) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
      e.preventDefault();
      const href = a.getAttribute("href");
      if (reduceMotion) { location.href = href; return; }
      try { sessionStorage.setItem("pag-veil", "1"); } catch (err) {}
      veil.classList.add("is-on");
      clearTimeout(navTimer);
      navTimer = setTimeout(() => { location.href = href; }, 350);
    });
    window.addEventListener("pageshow", ev => { if (ev.persisted && veil) veil.classList.remove("is-on"); });
  }

  /* Navigation bar */
  function initNav() {
    const nav = document.querySelector(".nav");
    if (!nav) return;
    const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  window.App = App;
  applyStatic();
  initTransitions();
  initNav();
  document.querySelectorAll(".js-year").forEach(n => { n.textContent = new Date().getFullYear(); });
})();
