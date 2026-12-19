(function () {
  var root = document.documentElement;
  var lang = root.lang === "fr" ? "fr" : "en";
  var T = {
    en: {
      toDark: "Switch to dark mode", toLight: "Switch to light mode",
      all: "All", list: "List", grid: "Grid",
      wip: "In progress",
      count: function (n, f) { return n + (n === 1 ? " project" : " projects") + (f ? " in " + f : ""); },
      more: function (n) { return "Show all " + n + " projects"; }, less: "Show fewer"
    },
    fr: {
      toDark: "Passer en mode sombre", toLight: "Passer en mode clair",
      all: "Tous", list: "Liste", grid: "Grille",
      wip: "En cours",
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

  /* ---------- Waveforms ---------- */
  function wave(node, count, fn) {
    if (!node) return;
    for (var i = 0; i < count; i++) node.appendChild(fn(i));
  }
  wave(document.querySelector(".wave"), 56, function (i) {
    var b = el("i", i >= 22 && i <= 33 ? "hot" : "");
    b.style.height = Math.round(18 + Math.abs(Math.sin(i * 0.42) * Math.cos(i * 0.13)) * 82) + "%";
    b.style.animationDelay = (-(i * 0.09) % 2.6).toFixed(2) + "s";
    return b;
  });
  wave(document.querySelector(".foot-wave"), 120, function (i) {
    var b = el("i");
    b.style.height = Math.round(15 + Math.abs(Math.sin(i * 0.31) * Math.cos(i * 0.07)) * 85) + "%";
    return b;
  });

  /* ---------- Projects ---------- */
  // Image paths in projects.js are relative to this script's folder (assets/).
  var script = document.currentScript;
  var assetsBase = script ? new URL(".", script.src).href : "";
  var mount = document.getElementById("projects");
  var data = window.PROJECTS || [];
  if (!mount || !data.length) return;
  var TAGS = window.TAGS || {};
  var LIMIT = 6;
  var state = { filter: null, view: "list", open: 0, all: false };

  var countEl = document.getElementById("work-count");
  var filtersEl = el("div", "filters");
  filtersEl.setAttribute("role", "group");
  var viewsEl = el("div", "views");
  viewsEl.setAttribute("role", "group");
  var bar = el("div", "work-tools");
  bar.append(filtersEl, viewsEl);
  var body = el("div");
  var moreBtn = el("button", "more-btn");
  moreBtn.type = "button";
  moreBtn.addEventListener("click", function () { state.all = !state.all; render(); });
  var footer = document.querySelector(".work-foot");
  if (footer) footer.prepend(moreBtn);
  mount.replaceChildren(bar, body);

  filtersEl.setAttribute("aria-label", lang === "fr" ? "Filtrer les projets" : "Filter projects");
  viewsEl.setAttribute("aria-label", lang === "fr" ? "Affichage" : "Layout");

  function tagLabel(k) { return tr(TAGS[k]) || k; }
  // Redrawing replaces the buttons, so the clicked one gets focus back by its key.
  var focusKey = null;
  function keyed(b, key, onClick) {
    b.dataset.key = key;
    b.addEventListener("click", function () { focusKey = key; onClick(); });
    return b;
  }
  function pressButton(key, cls, label, pressed, onClick, extra) {
    var b = el("button", cls, label);
    b.type = "button";
    b.setAttribute("aria-pressed", pressed ? "true" : "false");
    if (extra) b.appendChild(extra);
    return keyed(b, key, onClick);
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
  function shot(p, cls) {
    if (!p.image) return null;
    var fig = el("figure", cls);
    var img = el("img");
    img.src = assetsBase + p.image.src;
    img.alt = tr(p.image.alt) || "";
    img.loading = "lazy";
    img.decoding = "async";
    img.width = 1600;
    img.height = 1000;
    fig.appendChild(img);
    return fig;
  }
  function status(p) { return p.status === "wip" ? el("span", "status", T.wip) : null; }

  function render() {
    var items = data.map(function (p, i) { return { p: p, i: i }; });
    var matching = items.filter(function (it) { return !state.filter || it.p.tags.indexOf(state.filter) !== -1; });
    var shown = state.all ? matching : matching.slice(0, LIMIT);

    // Filters: "All" plus each category that has at least one project.
    filtersEl.replaceChildren(pressButton("f:all", "chip", T.all, !state.filter, function () { state.filter = null; state.open = -1; render(); }, el("small", "", String(data.length))));
    (window.FILTERS || []).forEach(function (k) {
      var n = data.filter(function (p) { return p.tags.indexOf(k) !== -1; }).length;
      if (!n) return;
      filtersEl.appendChild(pressButton("f:" + k, "chip", tagLabel(k), state.filter === k, function () { state.filter = k; state.open = -1; render(); }, el("small", "", String(n))));
    });
    viewsEl.replaceChildren(
      pressButton("v:list", "", T.list, state.view === "list", function () { state.view = "list"; render(); }),
      pressButton("v:grid", "", T.grid, state.view === "grid", function () { state.view = "grid"; render(); })
    );
    if (countEl) countEl.textContent = T.count(matching.length, state.filter ? tagLabel(state.filter) : "");

    var listEl;
    if (state.view === "list") {
      listEl = el("ol", "list");
      shown.forEach(function (it) {
        var p = it.p, open = state.open === it.i, id = "project-" + it.i;
        var li = el("li", open ? "open" : "");
        var row = el("button", "row");
        row.type = "button";
        row.setAttribute("aria-expanded", open ? "true" : "false");
        row.setAttribute("aria-controls", id);
        var title = el("span", "title");
        title.appendChild(el("span", "name", tr(p.name)));
        var s = status(p); if (s) title.appendChild(s);
        row.append(el("span", "num", String(it.i + 1).padStart(2, "0")), title, tagList(p), el("span", "sign"));
        row.lastChild.setAttribute("aria-hidden", "true");
        keyed(row, "r:" + it.i, function () { state.open = open ? -1 : it.i; render(); });
        var detail = el("div", "detail");
        detail.id = id;
        detail.hidden = !open;
        var side = el("div", "side");
        side.appendChild(el("p", "tools", p.tools));
        var l = links(p); if (l) side.appendChild(l);
        side.appendChild(el("div", "rule"));
        var f = shot(p, "shot"); if (f) detail.appendChild(f);
        detail.append(el("p", "", tr(p.desc)), side);
        li.append(row, detail);
        listEl.appendChild(li);
      });
    } else {
      listEl = el("ol", "grid");
      shown.forEach(function (it) {
        var p = it.p;
        var card = el("li", "card");
        var top = el("div", "card-top");
        top.appendChild(el("span", "", String(it.i + 1).padStart(2, "0")));
        var s = status(p); if (s) top.appendChild(s);
        var f = shot(p, "shot"); if (f) card.appendChild(f);
        card.append(top, el("h3", "", tr(p.name)), el("p", "", tr(p.desc)), el("p", "tools", p.tools));
        var l = links(p); if (l) card.appendChild(l);
        card.appendChild(tagList(p));
        listEl.appendChild(card);
      });
    }
    body.replaceChildren(listEl);

    moreBtn.hidden = matching.length <= LIMIT;
    moreBtn.textContent = state.all ? T.less : T.more(matching.length);
    if (focusKey) {
      var f = mount.querySelector('[data-key="' + focusKey + '"]');
      if (f) f.focus();
      focusKey = null;
    }
  }
  render();
})();
