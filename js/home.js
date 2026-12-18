/* Home page: hero, entry gate, project grid, about and contact. */
(function () {
  "use strict";
  const { el, esc } = App;
  const t = k => App.t(k);
  const L = v => App.L(v);

  const body = document.body;
  const projects = (window.PROJECTS || []).filter(p => p.visible !== false);
  const canHover = window.matchMedia("(hover: hover)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Hero */
  function renderHero() {
    const mono = document.getElementById("hero-mono");
    if (mono.textContent === (SITE.monogram || "PAG") && mono.children.length) {
      /* letters already there: keep them so a language switch doesn't replay the entrance */
    } else {
    mono.innerHTML = "";
    [...(SITE.monogram || "PAG")].forEach((ch, i) => {
      const s = el("span", "hero__letter");
      s.style.setProperty("--i", i);
      s.textContent = ch;
      mono.appendChild(s);
    });
    }
    document.getElementById("nav-logo").textContent = SITE.name || SITE.monogram || "";
    document.getElementById("hero-name").textContent = SITE.name || "";
    document.getElementById("hero-title").textContent = L(SITE.title);
    document.getElementById("hero-loc").textContent = L(SITE.location);
    document.getElementById("footer-name").textContent = SITE.name || "";
  }

  /* Entry gate: page stays locked until Enter is pressed */
  let entered = false;
  function enter(scrollTo) {
    if (!entered) {
      entered = true;
      body.classList.remove("is-gated");
      body.classList.add("is-entered");
      setGateInert(false);
      }
    if (scrollTo) {
      const target = document.querySelector(scrollTo);
      if (target) target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    }
  }

  /* While gated, everything below the hero is unreachable by keyboard too */
  function setGateInert(on) {
    document.querySelectorAll("main > section:not(.hero), .footer").forEach(n => { n.inert = on; });
  }

  function initGate() {

    const hash = location.hash;
    if (["#work", "#about", "#contact"].includes(hash)) {
      enter(null);
      requestAnimationFrame(() => { const n = document.querySelector(hash); if (n) n.scrollIntoView(); });
    } else {
      body.classList.add("is-gated");
      setGateInert(true);
      window.scrollTo(0, 0);
    }

    document.getElementById("enter-btn").addEventListener("click", () => enter("#work"));
    window.addEventListener("keydown", e => {
      if (entered || e.target.closest("input,textarea,button")) return;
      if (e.key === "Enter") { e.preventDefault(); enter("#work"); }
    });

    /* Scroll stays locked until the Enter button (or the Enter key) is used */
    const block = e => { if (!entered) e.preventDefault(); };
    window.addEventListener("wheel", block, { passive: false });
    window.addEventListener("touchmove", block, { passive: false });
    window.addEventListener("keydown", e => {
      if (entered) return;
      if ([" ", "ArrowDown", "ArrowUp", "PageDown", "PageUp", "End", "Home"].includes(e.key) && !e.target.closest("input,textarea,button")) e.preventDefault();
    });

    document.querySelectorAll('.nav__links a, .footer a[href^="#"]').forEach(a => {
      a.addEventListener("click", e => {
        const href = a.getAttribute("href");
        if (!href || href[0] !== "#") return;
        e.preventDefault();
        if (href === "#top") { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
        if (entered) enter(href);
      });
    });
    document.getElementById("nav-logo").addEventListener("click", e => {
      e.preventDefault();
      if (entered) window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* Project cards */
  let cardsRevealed = false;

  function cardPlaceholder(p) {
    return ph => {
      ph.classList.add("ph--card");
      const big = el("span", "ph__title");
      big.textContent = L(p.title);
      ph.prepend(big);
    };
  }

  function renderCards() {
    const grid = document.getElementById("project-grid");
    grid.innerHTML = "";
    projects.forEach((p, i) => {
      const a = el("a", "card" + (cardsRevealed ? " is-in" : ""));
      a.href = "project.html?id=" + encodeURIComponent(p.id);
      a.setAttribute("data-transition", "");

      a.innerHTML =
        '<div class="card__body">' +
          '<div class="card__media">' +
            '<span class="card__shade"></span>' +
            '<span class="card__cta">' + esc(t("card.view")) + ' →</span>' +
          '</div>' +
          '<div class="card__info">' +
            '<div><span class="card__num">' + App.pad(i + 1) + '</span>' +
            '<h3 class="card__title">' + esc(L(p.title)) + '</h3>' +
            '<span class="card__cat">' + esc(L(p.category)) + '</span></div>' +
            '<span class="card__year">' + esc(p.year || "") + '</span>' +
          '</div>' +
        '</div>';

      const media = App.media(p.cover, { label: t("ph.cover"), cls: "card__img", onPh: cardPlaceholder(p) });
      a.querySelector(".card__media").prepend(media);

      if (canHover && !reduceMotion) {
        const bodyEl = a.querySelector(".card__body");
        a.addEventListener("pointermove", e => {
          if (e.pointerType !== "mouse") return;
          const r = a.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          bodyEl.classList.add("is-tilting");
          bodyEl.style.transform = "rotateX(" + (-y * 6).toFixed(2) + "deg) rotateY(" + (x * 6).toFixed(2) + "deg)";
        });
        a.addEventListener("pointerleave", () => {
          bodyEl.classList.remove("is-tilting");
          bodyEl.style.transform = "";
        });
      }
      grid.appendChild(a);
    });

    if (!cardsRevealed && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
        });
        if (grid.querySelectorAll(".card:not(.is-in)").length === 0) cardsRevealed = true;
      }, { threshold: 0.15 });
      grid.querySelectorAll(".card").forEach(c => io.observe(c));
    } else {
      grid.querySelectorAll(".card").forEach(c => c.classList.add("is-in"));
      cardsRevealed = true;
    }
  }

  /* About */
  function renderAbout() {
    const box = document.getElementById("about-body");
    box.innerHTML = "";

    const left = el("div", "about__portrait reveal");
    left.appendChild(App.media(SITE.portrait, { label: "Portrait", cls: "about__img" }));

    const right = el("div", "about__text");
    const bio = el("div", "about__bio reveal");
    (L(SITE.about) || []).forEach(par => { const p = el("p"); p.textContent = par; bio.appendChild(p); });
    right.appendChild(bio);

    const cols = el("div", "about__cols reveal");

    const sw = el("div");
    sw.innerHTML = '<span class="label">' + esc(t("about.software")) + '</span>';
    const chips = el("div", "chips");
    (SITE.software || []).forEach(s => { const c = el("span", "chip"); c.textContent = s; chips.appendChild(c); });
    sw.appendChild(chips);

    const sk = el("div");
    sk.innerHTML = '<span class="label">' + esc(t("about.skills")) + '</span>';
    const chips2 = el("div", "chips");
    (L(SITE.skills) || []).forEach(s => { const c = el("span", "chip chip--soft"); c.textContent = s; chips2.appendChild(c); });
    sk.appendChild(chips2);

    const ed = el("div", "about__edu");
    ed.innerHTML = '<span class="label">' + esc(t("about.education")) + '</span>';
    const ul = el("ul", "edu");
    (SITE.education || []).forEach(e => {
      const li = el("li");
      li.innerHTML = '<strong>' + esc(e.school) + '</strong><span>' + esc(L(e.degree)) + '</span><em>' + esc(e.years || "") + '</em>';
      ul.appendChild(li);
    });
    ed.appendChild(ul);

    cols.append(sw, sk, ed);
    right.appendChild(cols);
    box.append(left, right);
  }

  /* Contact */
  const LINK_NAMES = { linkedin: "LinkedIn", instagram: "Instagram", artstation: "ArtStation", github: "GitHub", behance: "Behance", youtube: "YouTube", vimeo: "Vimeo", sketchfab: "Sketchfab" };

  function renderContact() {
    const box = document.getElementById("contact-body");
    box.innerHTML = "";

    if (SITE.email) {
      const mail = el("a", "contact__mail reveal" + (SITE.email.length > 28 ? " contact__mail--long" : ""));
      mail.href = "mailto:" + SITE.email;
      /* break long addresses only at natural points: before "@" and after dots */
      mail.innerHTML = esc(SITE.email).replace(/@/g, "<wbr>@").replace(/\./g, ".<wbr>");
      box.appendChild(mail);
    }

    const row = el("div", "contact__row reveal");
    const links = el("div", "contact__links");
    Object.entries(SITE.links || {}).forEach(([k, url]) => {
      if (!url) return;
      const a = el("a");
      a.href = url; a.target = "_blank"; a.rel = "noopener";
      a.innerHTML = esc(LINK_NAMES[k] || k) + ' <span>↗</span>';
      links.appendChild(a);
    });
    row.appendChild(links);

    const cv = el("a", "btn");
    if (SITE.cv) {
      cv.href = SITE.cv;
      cv.setAttribute("download", "");
      cv.innerHTML = '<span>' + esc(t("contact.cv")) + '</span><span class="btn__arrow">↓</span>';
    } else {
      cv.setAttribute("aria-disabled", "true");
      cv.classList.add("btn--disabled");
      cv.innerHTML = '<span>' + esc(t("contact.cvSoon")) + '</span>';
    }
    row.appendChild(cv);
    box.appendChild(row);
  }

  /* Hero background: perspective grid + wireframe icosahedron */
  function heroCanvas() {
    const c = document.getElementById("hero-canvas");
    if (!c || !c.getContext) return;
    const ctx = c.getContext("2d");
    let w = 0, h = 0;

    const inkHex = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#151515";
    const rgb = (() => {
      const m = inkHex.replace("#", "");
      const full = m.length === 3 ? m.split("").map(x => x + x).join("") : m;
      const n = parseInt(full, 16);
      return isNaN(n) ? [21, 21, 21] : [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    })();
    const col = a => "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + "," + a + ")";

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5); /* decorative, faint lines: 1.5x is enough and ~45% fewer pixels than 2x */
      w = c.clientWidth; h = c.clientHeight;
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduceMotion) draw(0);
    }

    const phi = (1 + Math.sqrt(5)) / 2;
    const V = [[-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0], [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi], [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]];
    const E = [];
    for (let i = 0; i < V.length; i++) for (let j = i + 1; j < V.length; j++) {
      const d = (V[i][0] - V[j][0]) ** 2 + (V[i][1] - V[j][1]) ** 2 + (V[i][2] - V[j][2]) ** 2;
      if (Math.abs(d - 4) < 0.01) E.push([i, j]);
    }

    let mx = 0, my = 0, tx = 0, ty = 0;
    window.addEventListener("pointermove", e => { tx = e.clientX / window.innerWidth - 0.5; ty = e.clientY / window.innerHeight - 0.5; }, { passive: true });

    function draw(time) {
      mx += (tx - mx) * 0.05; my += (ty - my) * 0.05;
      ctx.clearRect(0, 0, w, h);
      const f = Math.min(w, h) * 0.95;
      const cx = w / 2, cy = h * 0.46;
      const camX = mx * 1.6, camY = my * 0.5;
      const P = (x, y, z) => [cx + ((x - camX) * f) / z, cy + ((y - camY) * f) / z];

      /* Floor grid: horizontals in one path, verticals in another (2 strokes instead of ~85 per frame) */
      const floorY = 1.7, far = 34, near = 1.2;
      const off = reduceMotion ? 0 : (time * 0.00035) % 1;
      const yAt = z => P(0, floorY, z)[1];
      const yNear = yAt(near), yFar = yAt(far);
      const g = ctx.createLinearGradient(0, yNear, 0, yFar);
      [near, 1.6, 2.2, 3, 4.5, 7, 11, 18, far].forEach(z => {
        const t = Math.min(1, Math.max(0, (yNear - yAt(z)) / (yNear - yFar || 1)));
        g.addColorStop(t, col((0.14 * (1 - z / far)).toFixed(3)));
      });
      ctx.lineWidth = 1;
      ctx.strokeStyle = g;
      ctx.beginPath();
      for (let i = 0; i <= far; i++) {
        const z = near + i - off;
        if (z < near) continue;
        const p1 = P(-30, floorY, z), p2 = P(30, floorY, z);
        ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]);
      }
      ctx.stroke();
      /* Vertical lines: a plain linear fade toward the horizon, as before */
      const gv = ctx.createLinearGradient(0, yNear, 0, yFar);
      gv.addColorStop(0, col(0.12)); gv.addColorStop(1, col(0));
      ctx.strokeStyle = gv;
      ctx.beginPath();
      for (let k = -24; k <= 24; k++) {
        const p1 = P(k, floorY, near), p2 = P(k, floorY, far);
        ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]);
      }
      ctx.stroke();

      const a = time * 0.00012 + mx * 1.2, b = time * 0.00008 - my * 1.2;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      const S = 1.15, Z = 5.4;
      const pts = V.map(([x, y, z]) => {
        let X = x * ca - z * sa, Zz = x * sa + z * ca;
        let Y = y * cb - Zz * sb; Zz = y * sb + Zz * cb;
        return [P(X * S, Y * S - 0.15, Zz * S + Z), Zz];
      });
      ctx.lineWidth = 1;
      E.forEach(([i, j]) => {
        const depth = (pts[i][1] + pts[j][1]) / 2;
        ctx.strokeStyle = col((0.13 + (1 - (depth + 1.7) / 3.4) * 0.14).toFixed(3));
        ctx.beginPath(); ctx.moveTo(pts[i][0][0], pts[i][0][1]); ctx.lineTo(pts[j][0][0], pts[j][0][1]); ctx.stroke();
      });
      ctx.fillStyle = col(0.35);
      ctx.beginPath();
      pts.forEach(p => { ctx.moveTo(p[0][0] + 1.6, p[0][1]); ctx.arc(p[0][0], p[0][1], 1.6, 0, Math.PI * 2); });
      ctx.fill();
    }

    let visible = true;
    if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(c);
    window.addEventListener("resize", resize);
    resize();
    if (reduceMotion) { draw(0); return; }
    (function loop(time) {
      if (visible && !document.hidden) draw(time);
      requestAnimationFrame(loop);
    })(0);
  }

  /* Init */
  function renderAll(isLangSwitch) {
    renderHero();
    renderCards();
    renderAbout();
    renderContact();
    App.reveal(document, isLangSwitch === true);
  }

  renderAll(false);
  initGate();
  heroCanvas();
  App.onLang(() => {
    body.classList.add("is-static");
    cardsRevealed = true;
    renderAll(true);
    requestAnimationFrame(() => requestAnimationFrame(() => body.classList.remove("is-static")));
  });
})();
