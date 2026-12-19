(function () {
  var root = document.documentElement;
  var lang = root.lang === "fr" ? "fr" : "en";
  var T = {
    en: {
      toDark: "Switch to dark mode", toLight: "Switch to light mode",
      all: "All",
      wip: "In progress",
      open: "Open project", close: "Close", prev: "Previous project", next: "Next project",
      count: function (n, f) { return n + (n === 1 ? " project" : " projects") + (f ? " in " + f : ""); },
      more: function (n) { return "Show all " + n + " projects"; }, less: "Show fewer"
    },
    fr: {
      toDark: "Passer en mode sombre", toLight: "Passer en mode clair",
      all: "Tous",
      wip: "En cours",
      open: "Ouvrir le projet", close: "Fermer", prev: "Projet précédent", next: "Projet suivant",
      count: function (n, f) { return n + " projet" + (n === 1 ? "" : "s") + (f ? " · " + f : ""); },
      more: function (n) { return "Voir les " + n + " projets"; }, less: "Voir moins"
    }
  }[lang];

  function store(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function tr(v) { return v && typeof v === "object" ? (v[lang] || v.en) : v; }

  /* ---------- Theme ---------- */
  var toggle = document.getElementById("theme-toggle");
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  function applyTheme(theme) {
    root.dataset.theme = theme;
    if (themeMeta) themeMeta.content = theme === "dark" ? "#13110D" : "#F4F1EA";
    if (toggle) {
      toggle.setAttribute("aria-label", theme === "dark" ? T.toLight : T.toDark);
      toggle.title = toggle.getAttribute("aria-label");
    }
  }
  applyTheme(root.dataset.theme === "dark" ? "dark" : "light");
  if (toggle) toggle.addEventListener("click", function () {
    var next = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    store("theme", next);
  });
  // With no saved choice, follow the system setting as it changes.
  if (window.matchMedia) {
    var mq = matchMedia("(prefers-color-scheme: dark)");
    var follow = function (e) {
      var saved = null;
      try { saved = localStorage.getItem("theme"); } catch (err) {}
      if (!saved) applyTheme(e.matches ? "dark" : "light");
    };
    if (mq.addEventListener) mq.addEventListener("change", follow);
  }

  /* ---------- Language choice ---------- */
  document.querySelectorAll("[data-lang]").forEach(function (a) {
    a.addEventListener("click", function () { store("lang", a.dataset.lang); });
  });

  /* ---------- Waves ---------- */
  // Layered lines, each the sum of two slow sine waves, drawn in an SVG
  // that stretches to its box (strokes keep their width).
  var SVG = "http://www.w3.org/2000/svg";
  var reduceMotion = window.matchMedia ? matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  function waves(svg, o) {
    if (!svg) return;
    // The drawing is as wide as the screen in pixels, so the waves keep the
    // same length on a phone as on a desktop instead of being squeezed.
    var W = 1000, H = 400, STEP = 10;
    function size() {
      W = Math.max(320, Math.round(svg.getBoundingClientRect().width) || 1000);
      svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    }
    size();
    svg.setAttribute("preserveAspectRatio", "none");
    var paths = [];
    for (var k = 0; k < o.lines; k++) {
      var path = document.createElementNS(SVG, "path");
      var hot = o.hot && o.hot.indexOf(k) !== -1;
      path.style.stroke = hot ? o.hotColor : o.color;
      path.style.strokeWidth = hot ? 1.5 : 1;
      path.style.opacity = hot ? 0.7 : (0.3 + 0.45 * Math.sin(Math.PI * (k + 1) / (o.lines + 1)));
      svg.appendChild(path);
      paths.push(path);
    }
    function draw(t) {
      for (var k = 0; k < paths.length; k++) {
        var base = H * (o.top + (o.bottom - o.top) * k / Math.max(1, paths.length - 1));
        var d = "";
        for (var x = 0; x <= W; x += STEP) {
          var y = base
            + o.amp * Math.sin(x * 0.0062 + t * 0.00021 + k * 0.32)
            + o.amp * 0.55 * Math.sin(x * 0.0131 - t * 0.00034 + k * 0.57);
          d += (x ? "L" : "M") + x + " " + y.toFixed(1);
        }
        paths[k].setAttribute("d", d);
      }
    }
    draw(o.start || 0);
    var last = o.start || 0;
    window.addEventListener("resize", function () { size(); draw(last); });
    if (!o.animate) return;
    // Drift only while the waves are on screen, and not with reduced motion.
    var visible = true, raf = 0, t0 = performance.now() - (o.start || 0);
    function loop(now) { last = now - t0; draw(last); raf = requestAnimationFrame(loop); }
    function sync() {
      cancelAnimationFrame(raf);
      raf = 0;
      if (visible && !reduceMotion.matches && !document.hidden) raf = requestAnimationFrame(loop);
    }
    if (window.IntersectionObserver) {
      new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; sync(); }).observe(svg);
    }
    document.addEventListener("visibilitychange", sync);
    if (reduceMotion.addEventListener) reduceMotion.addEventListener("change", sync);
    sync();
  }
  waves(document.querySelector(".hero-waves"), {
    lines: 14, top: 0.32, bottom: 0.72, amp: 46, color: "var(--wave)", hotColor: "var(--wave-hot)", hot: [6, 7], animate: true, start: 4000
  });
  waves(document.querySelector(".foot-waves"), {
    lines: 5, top: 0.3, bottom: 0.7, amp: 70, color: "#2C5F58", start: 9000
  });

  /* ---------- Projects: a masonry wall ---------- */
  // Image paths in projects.js are relative to this script's folder (assets/).
  var script = document.currentScript;
  var assetsBase = script ? new URL(".", script.src).href : "";
  var mount = document.getElementById("projects");
  var data = window.PROJECTS || [];
  if (!mount || !data.length) return;
  var TAGS = window.TAGS || {};
  var LIMIT = 9;
  var state = { filter: null, all: false };

  var countEl = document.getElementById("work-count");
  var filtersEl = el("div", "filters");
  filtersEl.setAttribute("role", "group");
  filtersEl.setAttribute("aria-label", lang === "fr" ? "Filtrer les projets" : "Filter projects");
  var wall = el("div", "wall");
  var moreBtn = el("button", "more-btn");
  moreBtn.type = "button";
  moreBtn.addEventListener("click", function () { state.all = !state.all; render(); });
  var footer = document.querySelector(".work-foot");
  if (footer) footer.prepend(moreBtn);
  // The "your project could be next" link becomes the wall's last pin.
  var nextLink = document.querySelector(".work-foot .next");
  mount.replaceChildren(filtersEl, wall);

  function tagLabel(k) { return tr(TAGS[k]) || k; }
  // Redrawing replaces the buttons, so the clicked one gets focus back by its key.
  var focusKey = null;
  function pressButton(key, cls, label, pressed, onClick, extra) {
    var b = el("button", cls, label);
    b.type = "button";
    b.dataset.key = key;
    b.setAttribute("aria-pressed", pressed ? "true" : "false");
    if (extra) b.appendChild(extra);
    b.addEventListener("click", function () { focusKey = key; onClick(); });
    return b;
  }
  function tagList(p) {
    var ul = el("ul", "tags");
    p.tags.slice(0, 3).forEach(function (k) { ul.appendChild(el("li", "", tagLabel(k))); });
    return ul;
  }
  function links(p) {
    if (!p.links || !p.links.length) return null;
    var d = el("p", "links");
    p.links.forEach(function (l) {
      var a = el("a", "", tr(l.label) + " ↗");
      a.href = l.href;
      a.rel = "noopener";
      d.appendChild(a);
    });
    return d;
  }
  function status(p) { return p.status === "wip" ? el("span", "status", T.wip) : null; }

  // The picture at the top of a pin: the project's screenshot at its own
  // proportions, or, until it has one, a cover drawn from its name and tags.
  var COVERS = ["ink", "accent", "lagoon"];
  var SHAPES = ["4 / 5", "1 / 1", "5 / 6"];
  function media(p, i) {
    if (p.image) {
      var fig = el("figure", "pin-media");
      var img = el("img");
      img.src = assetsBase + p.image.src;
      img.alt = tr(p.image.alt) || "";
      img.loading = "lazy";
      img.decoding = "async";
      img.width = p.image.width || 1600;
      img.height = p.image.height || 1000;
      fig.appendChild(img);
      return fig;
    }
    var cover = el("div", "pin-media cover cover-" + COVERS[i % COVERS.length]);
    cover.setAttribute("aria-hidden", "true");
    cover.style.aspectRatio = SHAPES[i % SHAPES.length];
    var art = el("div", "cover-art " + (p.tags.indexOf("ai") !== -1 ? "art-wave" : "art-grid"));
    var n = p.tags.indexOf("ai") !== -1 ? 28 : 48;
    for (var k = 0; k < n; k++) {
      var b = el("i");
      if (p.tags.indexOf("ai") !== -1) b.style.height = Math.round(20 + Math.abs(Math.sin(k * 0.55 + i) * Math.cos(k * 0.21)) * 80) + "%";
      else b.style.opacity = (0.15 + ((k * 7 + i * 3) % 10) / 12).toFixed(2);
      art.appendChild(b);
    }
    cover.append(el("span", "cover-tag", tagLabel(p.tags[0])), art, el("span", "cover-name", tr(p.name)));
    return cover;
  }

  function pin(p, i) {
    var card = el("article", "pin");
    card.appendChild(media(p, i));
    var body = el("div", "pin-body");
    var top = el("div", "pin-top");
    top.appendChild(el("span", "", String(i + 1).padStart(2, "0")));
    var s = status(p); if (s) top.appendChild(s);
    // A drawn cover already shows the name large, so its title is kept for screen readers only.
    body.append(top, el("h3", p.image ? "" : "visually-hidden", tr(p.name)), el("p", "pin-desc", tr(p.desc)), el("p", "tools", p.tools));
    var l = links(p); if (l) body.appendChild(l);
    body.appendChild(tagList(p));
    // One button stretched over the whole pin opens the focus view;
    // links inside the pin sit above it and stay clickable.
    var opener = el("button", "pin-open");
    opener.type = "button";
    opener.setAttribute("aria-label", T.open + " : " + tr(p.name));
    opener.setAttribute("aria-haspopup", "dialog");
    opener.addEventListener("click", function () { openFocus(i, opener); });
    card.append(body, opener);
    return card;
  }

  /* Focus view: the project opened large, in a modal dialog. */
  var dialog = el("dialog", "focus");
  dialog.setAttribute("aria-labelledby", "focus-title");
  var focusStage = el("div", "focus-stage");
  var focusInfo = el("div", "focus-info");
  var closeBtn = el("button", "focus-close", "×");
  closeBtn.type = "button";
  closeBtn.setAttribute("aria-label", T.close);
  var prevBtn = el("button", "focus-nav focus-prev", "←");
  prevBtn.type = "button";
  prevBtn.setAttribute("aria-label", T.prev);
  var nextBtn = el("button", "focus-nav focus-next", "→");
  nextBtn.type = "button";
  nextBtn.setAttribute("aria-label", T.next);
  var focusCard = el("div", "focus-card");
  focusCard.append(focusStage, focusInfo);
  dialog.append(focusCard, closeBtn, prevBtn, nextBtn);
  document.body.appendChild(dialog);

  var shownIdx = [];
  var focusAt = -1;
  var returnTo = null;
  function fillFocus() {
    var i = shownIdx[focusAt], p = data[i];
    var m = media(p, i);
    m.classList.add("focus-media");
    if (m.tagName === "FIGURE") m.querySelector("img").loading = "eager";
    focusStage.replaceChildren(m);
    var top = el("div", "pin-top");
    top.appendChild(el("span", "", String(i + 1).padStart(2, "0") + " / " + String(data.length).padStart(2, "0")));
    var s = status(p); if (s) top.appendChild(s);
    var title = el("h3", "", tr(p.name));
    title.id = "focus-title";
    focusInfo.replaceChildren(top, title, el("p", "focus-desc", tr(p.desc)), el("p", "tools", p.tools));
    var l = links(p); if (l) focusInfo.appendChild(l);
    focusInfo.appendChild(tagList(p));
    var many = shownIdx.length > 1;
    prevBtn.hidden = nextBtn.hidden = !many;
    focusCard.classList.remove("swap");
    void focusCard.offsetWidth;
    focusCard.classList.add("swap");
  }
  function openFocus(i, from) {
    focusAt = shownIdx.indexOf(i);
    if (focusAt === -1) return;
    returnTo = from;
    fillFocus();
    if (dialog.showModal) dialog.showModal(); else dialog.setAttribute("open", "");
    document.documentElement.classList.add("has-focus");
    closeBtn.focus();
  }
  function step(d) {
    focusAt = (focusAt + d + shownIdx.length) % shownIdx.length;
    fillFocus();
  }
  function closeFocus() { if (dialog.open) dialog.close(); }
  dialog.addEventListener("close", function () {
    document.documentElement.classList.remove("has-focus");
    if (returnTo && document.contains(returnTo)) returnTo.focus();
  });
  closeBtn.addEventListener("click", closeFocus);
  prevBtn.addEventListener("click", function () { step(-1); });
  nextBtn.addEventListener("click", function () { step(1); });
  // A click on the dimmed backdrop (outside the card and buttons) closes it.
  dialog.addEventListener("click", function (e) { if (e.target === dialog) closeFocus(); });
  dialog.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft" && shownIdx.length > 1) { e.preventDefault(); step(-1); }
    if (e.key === "ArrowRight" && shownIdx.length > 1) { e.preventDefault(); step(1); }
  });

  function columnCount() {
    var w = wall.clientWidth || mount.clientWidth;
    return w >= 960 ? 3 : w >= 600 ? 2 : 1;
  }

  // Place each pin in the shortest column, Pinterest style, keeping the
  // reading order left to right on the first row.
  var cards = [];
  var cols = 0;
  function layout() {
    cols = columnCount();
    var columns = [];
    for (var c = 0; c < cols; c++) columns.push(el("div", "wall-col"));
    wall.replaceChildren.apply(wall, columns);
    cards.forEach(function (card, idx) {
      var target = columns[0];
      if (idx < cols) target = columns[idx];
      else columns.forEach(function (col) { if (col.offsetHeight < target.offsetHeight) target = col; });
      target.appendChild(card);
    });
  }

  function render() {
    var items = data.map(function (p, i) { return { p: p, i: i }; });
    var matching = items.filter(function (it) { return !state.filter || it.p.tags.indexOf(state.filter) !== -1; });
    var shown = state.all ? matching : matching.slice(0, LIMIT);

    filtersEl.replaceChildren(pressButton("f:all", "chip", T.all, !state.filter, function () { state.filter = null; render(); }, el("small", "", String(data.length))));
    (window.FILTERS || []).forEach(function (k) {
      var n = data.filter(function (p) { return p.tags.indexOf(k) !== -1; }).length;
      if (!n) return;
      filtersEl.appendChild(pressButton("f:" + k, "chip", tagLabel(k), state.filter === k, function () { state.filter = k; render(); }, el("small", "", String(n))));
    });
    if (countEl) countEl.textContent = T.count(matching.length, state.filter ? tagLabel(state.filter) : "");

    shownIdx = shown.map(function (it) { return it.i; });
    cards = shown.map(function (it) { return pin(it.p, it.i); });
    if (nextLink) {
      var nextPin = nextLink.cloneNode(true);
      nextPin.className = "pin pin-next";
      cards.push(nextPin);
    }
    layout();

    moreBtn.hidden = matching.length <= LIMIT;
    moreBtn.textContent = state.all ? T.less : T.more(matching.length);
    if (focusKey) {
      var f = filtersEl.querySelector('[data-key="' + focusKey + '"]');
      if (f) f.focus();
      focusKey = null;
    }
  }

  if (nextLink) nextLink.remove();
  render();
  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { if (columnCount() !== cols) layout(); }, 120);
  });
})();
