/* Project page: builds every section from data/projects.js using ?id= */
(function () {
  "use strict";
  const { el, esc } = App;
  const t = k => App.t(k);
  const L = v => App.L(v);

  const main = document.getElementById("project");
  const list = (window.PROJECTS || []).filter(p => p.visible !== false);
  const id = new URLSearchParams(location.search).get("id");
  const idx = list.findIndex(p => p.id === id);
  const P = list[idx];

  document.getElementById("nav-logo").textContent = SITE.name || SITE.monogram || "";
  document.getElementById("footer-name").textContent = SITE.name || "";
  document.getElementById("to-top").addEventListener("click", e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); });

  if (!P) {
    main.innerHTML = '<section class="wrap notfound"><h1>' + esc(t("project.notFound")) + '</h1><a class="btn" href="index.html#work">← ' + esc(t("nav.back")) + '</a></section>';
    App.onLang(() => location.reload());
    return;
  }

  let stageIndex = 0, imageIndex = 0, comparePos = 50;

  function sectionHead(num, key) {
    return '<div class="section-head reveal"><h2>' + esc(t(key)) + '</h2></div>';
  }

  function stageLabel(s) { return L(s.label) || t("stage." + s.id); }
  function stageText(s) { return L(s.text) || t("stageText." + s.id); }

  /* Hero */
  function heroSection() {
    const s = el("section", "pj-hero");
    s.innerHTML =
      '<div class="pj-hero__media"></div>' +
      '<div class="pj-hero__shade"></div>' +
      '<div class="pj-hero__text">' +
        '<p class="pj-hero__cat intro" style="--d:.2s">' + esc(L(P.category)) + '</p>' +
        '<h1 class="pj-hero__title intro" style="--d:.35s">' + esc(L(P.title)) + '</h1>' +
        '<div class="pj-hero__row intro" style="--d:.55s"><span>' + App.pad(idx + 1) + ' / ' + App.pad(list.length) + '</span><span>' + esc(P.year || "") + '</span><span class="pj-hero__scroll">↓</span></div>' +
      '</div>';
    s.querySelector(".pj-hero__media").appendChild(App.media(P.cover, { label: t("ph.cover"), lazy: false, cls: "pj-hero__img" }));
    return s;
  }

  /* Overview + specs */
  function overviewSection(n) {
    if (!String(L(P.description) || "").trim() && !Object.keys(P.specs || {}).length && !P.year) return null;
    const s = el("section", "wrap");
    const paras = String(L(P.description) || "").split(/\n\s*\n/).filter(Boolean).map(p => "<p>" + esc(p) + "</p>").join("");
    const sp = Object.assign({}, P.specs || {});
    if (P.year && !sp.year) sp.year = P.year;

    const order = ["software", "role", "time", "polycount", "render", "year"];
    const keys = order.filter(k => sp[k] != null).concat(Object.keys(sp).filter(k => !order.includes(k)));
    const rows = keys.map(k => {
      let v = sp[k];
      v = Array.isArray(v) ? v.join(" · ") : L(v);
      if (!v) return "";
      const label = t("specs." + k) === "specs." + k ? k : t("specs." + k);
      return '<div><dt>' + esc(label) + '</dt><dd>' + esc(v) + '</dd></div>';
    }).join("");
    s.innerHTML = sectionHead(n, "project.overview") +
      '<div class="pj-overview">' +
        '<div class="pj-overview__text reveal">' + paras + '</div>' +
        (rows ? '<dl class="specs reveal">' + rows + '</dl>' : '') +
      '</div>';
    return s;
  }

  /* Process (stage tabs) */
  function processSection(n) {
    const stages = P.stages || [];
    const s = el("section", "wrap");
    s.innerHTML = sectionHead(n, "project.process") +
      '<div class="process reveal">' +
        '<div class="steps-wrap"><ol class="steps" style="--n:' + stages.length + '"></ol></div>' +
        '<div class="stage">' +
          '<div class="stage__viewer">' +
            '<div class="stage__frame" tabindex="0" role="button" aria-label="Open image"></div>' +
            '<div class="stage__ctrls">' +
              '<button class="round" type="button" data-dir="-1" aria-label="Previous">' + App.icon("left") + '</button>' +
              '<button class="round" type="button" data-dir="1" aria-label="Next">' + App.icon("right") + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="stage__side">' +
            '<span class="stage__num"></span>' +
            '<h3 class="stage__title"></h3>' +
            '<p class="stage__text"></p>' +
            '<div class="thumbs"></div>' +
            '<span class="stage__count"></span>' +
          '</div>' +
        '</div>' +
      '</div>';

    const ol = s.querySelector(".steps");
    stages.forEach((st, i) => {
      const li = el("li");
      li.innerHTML = '<button class="step" type="button"><span class="step__num">' + App.pad(i + 1) + '</span><span class="step__label">' + esc(stageLabel(st)) + '</span></button>';
      li.querySelector("button").addEventListener("click", () => show(i, 0));
      ol.appendChild(li);
    });

    const frame = s.querySelector(".stage__frame");
    const wrap = s.querySelector(".steps-wrap");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const syncFade = () => {
      wrap.classList.toggle("is-overflowing", wrap.scrollWidth > wrap.clientWidth + 1);
      wrap.classList.toggle("is-end", wrap.scrollLeft + wrap.clientWidth >= wrap.scrollWidth - 2);
    };
    wrap.addEventListener("scroll", syncFade, { passive: true });
    window.addEventListener("resize", syncFade);
    requestAnimationFrame(syncFade);
    const bar = ol;

    function imgs(i) { return (stages[i].images || []).length ? stages[i].images : [""]; }

    function show(si, ii, instant) {
      stageIndex = (si + stages.length) % stages.length;
      const list = imgs(stageIndex);
      imageIndex = (ii + list.length) % list.length;
      const st = stages[stageIndex];

      s.querySelectorAll(".step").forEach((b, k) => {
        b.classList.toggle("is-active", k === stageIndex);
        b.classList.toggle("is-done", k < stageIndex);
      });
      bar.style.setProperty("--active", stageIndex);
      const activeBtn = s.querySelectorAll(".step")[stageIndex];
      if (activeBtn && wrap.scrollWidth > wrap.clientWidth) {
        const left = activeBtn.offsetLeft - (wrap.clientWidth - activeBtn.offsetWidth) / 2;
        wrap.scrollTo({ left, behavior: instant || reduceMotion ? "auto" : "smooth" });
      }

      s.querySelector(".stage__num").textContent = App.pad(stageIndex + 1) + " — " + App.pad(stages.length);
      s.querySelector(".stage__title").textContent = stageLabel(st);
      s.querySelector(".stage__text").textContent = stageText(st);
      s.querySelector(".stage__count").textContent = App.pad(imageIndex + 1) + " / " + App.pad(list.length);

      frame.innerHTML = "";
      const m = App.media(list[imageIndex], { label: stageLabel(st) + " · " + App.pad(imageIndex + 1), lazy: false, cls: "stage__img" + (instant ? "" : " is-entering") });
      frame.appendChild(m);

      const th = s.querySelector(".thumbs");
      th.innerHTML = "";
      if (list.length > 1) {
        list.forEach((src, k) => {
          const b = el("button", "thumb" + (k === imageIndex ? " is-active" : ""));
          b.type = "button";
          b.setAttribute("aria-label", stageLabel(st) + " " + (k + 1));
          b.appendChild(App.media(src, { label: App.pad(k + 1), cls: "thumb__img" }));
          b.addEventListener("click", () => show(stageIndex, k));
          th.appendChild(b);
        });
      }
    }

    function go(dir, instant) {
      const list = imgs(stageIndex);
      const next = imageIndex + dir;
      if (next >= list.length) show(stageIndex + 1, 0, instant);
      else if (next < 0) { const prev = (stageIndex - 1 + stages.length) % stages.length; show(prev, imgs(prev).length - 1, instant); }
      else show(stageIndex, next, instant);
    }
    s.querySelectorAll(".round").forEach(b => b.addEventListener("click", () => go(+b.dataset.dir)));

    const openLb = () => {
      const st = stages[stageIndex];
      App.openLightbox(imgs(stageIndex).map((src, k) => ({ src, label: stageLabel(st) + " · " + App.pad(k + 1) })), imageIndex);
    };
    frame.addEventListener("click", openLb);
    frame.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLb(); }
      if (e.key === "ArrowRight") go(1, true);
      if (e.key === "ArrowLeft") go(-1, true);
    });

    let sx = null;
    frame.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
    frame.addEventListener("touchend", e => {
      if (sx == null) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
      sx = null;
    });

    show(stageIndex, imageIndex, true);
    return s;
  }

  /* Before / after slider */
  function compareSection(n) {
    const c = P.compare;
    const s = el("section", "wrap");
    const bl = L(c.beforeLabel) || t("stage.greybox");
    const al = L(c.afterLabel) || t("stage.final");
    s.innerHTML = sectionHead(n, "project.compare") +
      '<div class="compare reveal" style="--pos:' + comparePos + '%">' +
        '<div class="compare__layer compare__after"></div>' +
        '<div class="compare__layer compare__before"></div>' +
        '<span class="compare__tag compare__tag--l" title="' + esc(bl) + '">' + esc(bl) + '</span>' +
        '<span class="compare__tag compare__tag--r" title="' + esc(al) + '">' + esc(al) + '</span>' +
        '<input type="range" min="0" max="100" step="0.1" value="' + comparePos + '" aria-label="' + esc(t("project.compareHint")) + '">' +
        '<span class="compare__handle"><span class="compare__knob">' + App.icon("drag") + '</span></span>' +
      '</div>' +
      '<p class="hint">' + esc(t("project.compareHint")) + '</p>';
    s.querySelector(".compare__after").appendChild(App.media(c.after, { label: al, cls: "compare__img" }));
    s.querySelector(".compare__before").appendChild(App.media(c.before, { label: bl, cls: "compare__img compare__img--before" }));
    const box = s.querySelector(".compare");
    s.querySelector("input").addEventListener("input", e => {
      comparePos = +e.target.value;
      box.style.setProperty("--pos", comparePos + "%");
    });
    return s;
  }

  /* Video / Sketchfab */
  function mediaSection(n) {
    const s = el("section", "wrap");
    let html = sectionHead(n, "project.media") + '<div class="embeds reveal">';
    if (P.youtube) html += '<div class="embed"><iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(P.youtube) + '" title="Video" loading="lazy" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div>';
    if (P.sketchfab) html += '<div class="embed"><iframe src="https://sketchfab.com/models/' + encodeURIComponent(P.sketchfab) + '/embed?autostart=0&ui_hint=2" title="3D model" loading="lazy" allow="autoplay; fullscreen; xr-spatial-tracking" allowfullscreen></iframe></div>';
    s.innerHTML = html + "</div>";
    return s;
  }

  /* Gallery */
  function gallerySection(n) {
    const items = (P.gallery || []).map(g => typeof g === "string" ? { src: g } : g);
    const s = el("section", "wrap");
    s.innerHTML = sectionHead(n, "project.gallery") + '<div class="gallery"></div>';
    const g = s.querySelector(".gallery");
    const lbItems = items.map((it, k) => ({ src: it.src, label: t("stage.final") + " · " + App.pad(k + 1), caption: L(it.caption) }));
    items.forEach((it, k) => {
      const b = el("button", "gallery__item reveal");
      b.type = "button";
      b.appendChild(App.media(it.src, { label: lbItems[k].label, cls: "gallery__img" }));
      if (it.caption) { const cap = el("span", "gallery__cap"); cap.textContent = L(it.caption); b.appendChild(cap); }
      b.addEventListener("click", () => App.openLightbox(lbItems, k));
      g.appendChild(b);
    });
    return s;
  }

  /* Next project */
  function nextSection() {
    const nx = list[(idx + 1) % list.length];
    const a = el("a", "pj-next");
    a.href = "project.html?id=" + encodeURIComponent(nx.id);
    a.setAttribute("data-transition", "");
    a.innerHTML = '<span class="label">' + esc(t("project.next")) + ' →</span><span class="pj-next__title">' + esc(L(nx.title)) + '</span><span class="pj-next__cat">' + esc(L(nx.category)) + '</span>';
    return a;
  }

  /* Page assembly (section order) */
  function render(isLangSwitch) {
    main.classList.toggle("is-static", isLangSwitch === true);
    document.title = L(P.title) + " · " + (SITE.name || "");
    main.innerHTML = "";
    main.appendChild(heroSection());
    let n = 1;
    const ov = overviewSection(n);
    if (ov) { main.appendChild(ov); n++; }
    if (P.stages && P.stages.length) main.appendChild(processSection(n++));
    if (P.compare && (P.compare.before || P.compare.after)) main.appendChild(compareSection(n++));
    if (P.youtube || P.sketchfab) main.appendChild(mediaSection(n++));
    if (P.gallery && P.gallery.length) main.appendChild(gallerySection(n++));
    if (list.length > 1) main.appendChild(nextSection());
    App.reveal(main, isLangSwitch === true);
  }

  render(false);
  App.onLang(() => render(true));
})();
