(function () {
  "use strict";
  var PG = window.PhpGuide = window.PhpGuide || { sections: [], lessons: [], quizzes: {}, refs: [] };
  var root = document.documentElement;
  var main = document.getElementById("main-content");
  var header = document.getElementById("app-header");
  var themeBtn = document.getElementById("btn-theme-toggle");
  var themeLabel = document.getElementById("theme-label");
  var themeIcon = document.getElementById("theme-icon");
  var focusBtn = document.getElementById("btn-focus-mode");
  var progressFill = document.getElementById("reading-progress-fill");
  var toastRegion = document.getElementById("toast-region");
  var backdrop = document.getElementById("backdrop");
  var tocSheet = document.getElementById("toc-sheet");
  var tocSheetLinks = document.getElementById("toc-sheet-links");
  var searchModal = document.getElementById("search-modal");
  var resetModal = document.getElementById("reset-modal");
  var shortcutsModal = document.getElementById("shortcuts-modal");
  var activeOverlay = null, lastFocused = null, selectedRefId = null, currentLessonId = null;

  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { if (k === "class") n.className = attrs[k]; else n.setAttribute(k, attrs[k]); });
    if (typeof text === "string") n.textContent = text;
    return n;
  }
  function iconSvg(id, small) {
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", small ? "icon icon-sm" : "icon"); svg.setAttribute("aria-hidden", "true");
    var u = document.createElementNS("http://www.w3.org/2000/svg", "use"); u.setAttribute("href", "#" + id);
    svg.appendChild(u); return svg;
  }
  function showToast(msg, type) {
    var t = el("div", { class: "toast " + (type === "error" ? "toast--error" : "toast--success"), role: "status" }, msg);
    toastRegion.appendChild(t);
    setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 2800);
  }
  function copyText(text, btn) {
    function ok() {
      showToast("Kod kopyalandı", "success");
      if (btn) {
        btn.classList.add("is-copied"); btn.textContent = "Kopyalandı ✓";
        setTimeout(function () { btn.classList.remove("is-copied"); btn.textContent = ""; btn.appendChild(iconSvg("i-copy", true)); btn.appendChild(document.createTextNode("Kopyala")); }, 1400);
      }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, function () { showToast("Kopyalama alınmadı", "error"); });
    else showToast("Kopyalama dəstəklənmir", "error");
  }
  function buildCodeBlock(lang, codeText) {
    var block = el("div", { class: "code-block" });
    var head = el("div", { class: "code-block__head" });
    head.appendChild(el("span", { class: "code-block__lang" }, lang));
    var acts = el("div", { class: "row-wrap" });
    var wb = el("button", { type: "button", class: "btn btn--ghost btn--sm" }, "Sətri bük");
    wb.addEventListener("click", function () { var on = block.classList.toggle("is-wrapped"); wb.textContent = on ? "Sətri aç" : "Sətri bük"; });
    var cb = el("button", { type: "button", class: "btn btn--ghost btn--sm" });
    cb.appendChild(iconSvg("i-copy", true)); cb.appendChild(document.createTextNode("Kopyala"));
    cb.addEventListener("click", function () { copyText(codeText, cb); });
    acts.appendChild(wb); acts.appendChild(cb); head.appendChild(acts); block.appendChild(head);
    var pre = el("pre", { class: "code-block__pre" }); pre.appendChild(el("code", null, codeText)); block.appendChild(pre);
    return block;
  }

  function applyTheme(t) {
    var s = t === "light" ? "light" : "dark";
    root.setAttribute("data-theme", s);
    var u = themeIcon.querySelector("use");
    themeLabel.textContent = s === "dark" ? "İşıqlı" : "Tünd";
    if (u) u.setAttribute("href", s === "dark" ? "#i-sun" : "#i-moon");
  }
  var st = PG.progress.getTheme();
  applyTheme((st === "dark" || st === "light") ? st : (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"));
  themeBtn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next); PG.progress.setTheme(next);
  });
  focusBtn.addEventListener("click", function () {
    var on = document.body.classList.toggle("is-focus-mode");
    focusBtn.setAttribute("aria-pressed", on ? "true" : "false");
    focusBtn.textContent = on ? "Panelləri aç" : "Fokus";
  });

  function openOverlay(node, onReady) {
    if (activeOverlay && activeOverlay !== node) closeOverlay();
    lastFocused = document.activeElement; activeOverlay = node;
    backdrop.hidden = false; node.hidden = false;
    requestAnimationFrame(function () {
      backdrop.classList.add("is-open"); node.classList.add("is-open");
      if (onReady) onReady(); else { var f = node.querySelector("input,button,a"); if (f) f.focus(); }
    });
  }
  function closeOverlay() {
    if (!activeOverlay) return;
    var n = activeOverlay; activeOverlay = null;
    backdrop.classList.remove("is-open"); n.classList.remove("is-open");
    setTimeout(function () { n.hidden = true; backdrop.hidden = true; if (lastFocused && lastFocused.focus) lastFocused.focus(); }, 200);
  }

  var palette = PG.search.mountPalette({ onClose: closeOverlay, onCopy: copyText, onSelectRef: function (r) { selectedRefId = r.id; } });
  function openSearch() { openOverlay(searchModal, function () { if (palette) { palette.render(); palette.focus(); } }); }

  document.getElementById("btn-open-toc-sheet").addEventListener("click", function () { openOverlay(tocSheet); });
  document.getElementById("btn-open-search").addEventListener("click", openSearch);
  document.getElementById("btn-bottom-search").addEventListener("click", openSearch);
  backdrop.addEventListener("click", closeOverlay);
  document.querySelectorAll("[data-close-overlay]").forEach(function (b) { b.addEventListener("click", closeOverlay); });
  document.getElementById("btn-confirm-reset").addEventListener("click", function () {
    PG.progress.resetAll(); closeOverlay(); showToast("İrəliləyiş sıfırlandı", "success"); dispatch();
  });

  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); return; }
    if (e.key === "Escape" && activeOverlay) { closeOverlay(); return; }
    var tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || activeOverlay) return;
    if (e.key === "/") { e.preventDefault(); openSearch(); }
    else if (e.key === "s") window.location.hash = "#simulator";
    else if (e.key === "?") openOverlay(shortcutsModal);
    else if (e.key === "[" && currentLessonId && currentLessonId > 1) window.location.hash = "#ders-" + (currentLessonId - 1);
    else if (e.key === "]" && currentLessonId && currentLessonId < PG.lessons.length) window.location.hash = "#ders-" + (currentLessonId + 1);
  });

  var lastY = window.scrollY;
  var topBtn = document.getElementById("btn-back-to-top");
  if (topBtn) topBtn.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  window.addEventListener("scroll", function () {
    var y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 8);
    if (y > 90 && y > lastY + 4 && !activeOverlay) header.classList.add("is-hidden");
    else if (y < lastY - 4 || y <= 40) header.classList.remove("is-hidden");
    if (topBtn) topBtn.classList.toggle("is-visible", y > 360);
    lastY = y;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    progressFill.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + "%";
  }, { passive: true });

  function fillDefaultMenu() {
    tocSheetLinks.textContent = "";
    [["Ana səhifə", "#home"], ["Dərslər (1–28)", "#ders-" + PG.progress.getLastLesson()], ["Arayış (54 qeyd)", "#arayis"], ["PHP Simulyatoru", "#simulator"], ["İrəliləyişim", "#irelileyis"], ["Dizayn sistemi", "#komponentler"]].forEach(function (p) {
      var a = el("a", { href: p[1], class: "btn btn--secondary btn--block" }, p[0]); a.addEventListener("click", closeOverlay); tocSheetLinks.appendChild(a);
    });
    var tb = el("button", { type: "button", class: "btn btn--ghost btn--block" }, root.getAttribute("data-theme") === "dark" ? "Tema: İşıqlı rejimə keç" : "Tema: Tünd rejimə keç");
    tb.addEventListener("click", function () {
      var n = root.getAttribute("data-theme") === "dark" ? "light" : "dark"; applyTheme(n); PG.progress.setTheme(n);
      tb.textContent = n === "dark" ? "Tema: İşıqlı rejimə keç" : "Tema: Tünd rejimə keç";
    });
    tocSheetLinks.appendChild(tb);
  }
  function setActiveNav(name) {
    document.querySelectorAll(".bottom-nav__item[data-nav]").forEach(function (i) { i.classList.toggle("is-active", i.getAttribute("data-nav") === name); });
    var map = { lesson: "#ders-1", reference: "#arayis", simulator: "#simulator", progress: "#irelileyis" };
    document.querySelectorAll(".header-nav a").forEach(function (a) { a.classList.toggle("is-active", map[name] === a.getAttribute("href")); });
  }
  function trackBadgeClass(t) { return t === "Core" ? "badge--core" : (t === "Web" ? "badge--web" : "badge--db"); }

  function renderHome() {
    currentLessonId = null; main.textContent = ""; fillDefaultMenu(); setActiveNav("home");
    document.title = "PHP Zero to Hero — İnteraktiv Dərslik";
    var total = PG.lessons.length, done = PG.progress.getCompletedCount(), pct = total ? Math.round((done / total) * 100) : 0;
    var last = PG.lessons.find(function (l) { return l.id === PG.progress.getLastLesson(); }) || PG.lessons[0];

    var hero = el("section", { class: "section-block card hero-interactive" });
    var hg = el("div", { class: "grid grid--2", style: "align-items:center;" });
    var hl = el("div", { class: "stack" });
    hl.appendChild(el("span", { class: "badge badge--accent" }, "Zero to Hero · PHP 8 · 28 dərs · 140 test · Simulyator"));
    hl.appendChild(el("h1", null, "PHP-ni sıfırdan peşəkar səviyyəyə öyrən"));
    hl.appendChild(el("p", { class: "muted", style: "margin:0;" }, "Server məntiqi, formalar, təhlükəsizlik (XSS/SQLi), OOP, PDO/MySQL və Auth — sadə lüğət, vizual sxemlər və interaktiv simulyatorla."));
    var cta = el("div", { class: "row-wrap" });
    cta.appendChild(el("a", { href: "#ders-" + (done > 0 ? last.id : 1), class: "btn btn--primary" }, done > 0 ? "Davam et: Dərs " + last.id : "Öyrənməyə başla (Dərs 1)"));
    cta.appendChild(el("a", { href: "#simulator", class: "btn btn--secondary" }, "PHP Simulyatoru"));
    cta.appendChild(el("a", { href: "#arayis", class: "btn btn--ghost" }, "Arayış"));
    hl.appendChild(cta);
    var hr = el("div", { style: "text-align:center;" });
    hr.appendChild(el("img", { src: "assets/hero-php.svg", alt: "PHP kod pəncərəsi illüstrasiyası", class: "hero-art" }));
    hg.appendChild(hl); hg.appendChild(hr); hero.appendChild(hg); main.appendChild(hero);

    var pCard = el("section", { class: "section-block card" });
    var pr = el("div", { class: "row-wrap", style: "justify-content:space-between;margin-bottom:8px;" });
    pr.appendChild(el("strong", null, done > 0 ? "Ümumi irəliləyiş: " + done + " / " + total + " (" + pct + "%)" : "İlk dərsdən başla — hələ irəliləyiş yoxdur"));
    pr.appendChild(el("a", { href: "#irelileyis", class: "btn btn--ghost btn--sm" }, "Ətraflı →"));
    pCard.appendChild(pr);
    var pb = el("div", { class: "progress-bar" }); var pf = el("div", { class: "progress-bar__fill" }); pf.style.width = pct + "%"; pb.appendChild(pf);
    pCard.appendChild(pb); main.appendChild(pCard);

    var strip = el("section", { class: "section-block stat-strip", "aria-label": "Dərslik göstəriciləri" });
    [[String(total), "Addım-addım dərs"], ["140", "Qarışdırılan test"], [String(PG.refs.length), "Arayış qeydi"], ["6", "Simulyator şablon"]].forEach(function (p) {
      var stt = el("div", { class: "stat-tile" });
      stt.appendChild(el("span", { class: "stat-tile__val" }, p[0]));
      stt.appendChild(el("span", { class: "stat-tile__lbl" }, p[1]));
      strip.appendChild(stt);
    });
    main.appendChild(strip);

    var sh = el("div", { class: "section-head" });
    sh.appendChild(el("h2", null, "Yol xəritəsi — 7 bölmə (0-dan Hero-ya)"));
    sh.appendChild(el("span", { class: "xs muted" }, "Ctrl+K axtarış · s Simulyator · ? qısayollar"));
    main.appendChild(sh);

    var activeTag = "all";
    var bar = el("div", { class: "chip-bar", style: "margin-bottom:16px;" });
    var grid = el("div", { class: "grid grid--2 grid--3 grid--4" });
    function renderRoadmap() {
      bar.textContent = "";
      [["all", "Hamısı (7)"], ["Core", "PHP Core (12)"], ["Web", "Web & OOP (8)"], ["DB", "DB, Auth & Deploy (8)"]].forEach(function (fd) {
        var b = el("button", { type: "button", class: "chip" + (activeTag === fd[0] ? " is-active" : "") }, fd[1]);
        b.addEventListener("click", function () { activeTag = fd[0]; renderRoadmap(); });
        bar.appendChild(b);
      });
      grid.textContent = "";
      PG.sections.slice().sort(function (a, b) { return a.order - b.order; }).filter(function (s) { return activeTag === "all" || s.tag === activeTag; }).forEach(function (sec) {
        var list = PG.lessons.filter(function (l) { return l.sectionId === sec.id; });
        var sd = list.filter(function (l) { return PG.progress.isLessonDone(l.id); }).length;
        var card = el("article", { class: "lesson-card" + (sd === list.length && list.length ? " is-done" : ""), "data-track": sec.tag });
        var meta = el("div", { class: "lesson-card__meta" });
        meta.appendChild(el("span", { class: "badge " + trackBadgeClass(sec.tag) }, sec.tag));
        meta.appendChild(el("span", { class: "badge badge--neutral" }, sd + " / " + list.length));
        card.appendChild(meta);
        card.appendChild(el("h3", { style: "margin:0;" }, sec.title));
        card.appendChild(el("p", { class: "small muted", style: "margin:0;" }, sec.description));
        if (list.length) {
          var sb = el("div", { class: "progress-bar", style: "height:6px;" }); var sf = el("div", { class: "progress-bar__fill" }); sf.style.width = Math.round((sd / list.length) * 100) + "%"; sb.appendChild(sf); card.appendChild(sb);
          card.appendChild(el("a", { href: "#ders-" + list[0].id, class: "btn btn--secondary btn--sm" }, "Bölməni aç →"));
        }
        grid.appendChild(card);
      });
    }
    main.appendChild(bar); main.appendChild(grid); renderRoadmap();
  }

  function renderLesson(id) {
    var lesson = PG.lessons.find(function (l) { return l.id === id; });
    main.textContent = ""; tocSheetLinks.textContent = ""; setActiveNav("lesson");
    if (!lesson) { renderHome(); return; }
    currentLessonId = lesson.id; PG.progress.setLastLesson(lesson.id);
    document.title = "Dərs " + lesson.id + ": " + lesson.title + " — PHP Zero to Hero";

    var shell = el("div", { class: "lesson-shell" });
    var sidebar = el("aside", { class: "lesson-sidebar", "aria-label": "Dərs siyahısı" });
    PG.sections.slice().sort(function (a, b) { return a.order - b.order; }).forEach(function (sec) {
      var list = PG.lessons.filter(function (l) { return l.sectionId === sec.id; });
      var det = el("details", { style: "margin-bottom:8px;" });
      if (sec.id === lesson.sectionId) det.setAttribute("open", "");
      det.appendChild(el("summary", { class: "lesson-toc__title", style: "cursor:pointer;" }, sec.title + " (" + list.length + ")"));
      list.forEach(function (it) {
        var a = el("a", { href: "#ders-" + it.id, class: "lesson-sidebar__link" + (it.id === lesson.id ? " is-active" : "") });
        a.appendChild(el("span", null, it.id + ". " + it.title));
        if (PG.progress.isLessonDone(it.id)) a.appendChild(el("span", { class: "badge badge--success" }, "✓"));
        det.appendChild(a);
      });
      sidebar.appendChild(det);
    });
    shell.appendChild(sidebar);

    var article = el("article", { class: "lesson-main" });
    var tocItems = [["s-meqsed", "Məqsədlər"], ["s-izah", "Sadə izah"], ["s-vizual", "Vizual sxem"], ["s-sintaksis", "Sintaksis"], ["s-cedvel", "Açar sözlər"], ["s-numune", "Nümunə"], ["s-tapsiriq", "Tapşırıq"], ["s-test", "Mini test"], ["s-yekun", "Yekun"]];

    var hd = el("header", { class: "lesson-section" });
    var bc = el("nav", { class: "breadcrumb", "aria-label": "Yol göstərici" });
    bc.appendChild(el("a", { href: "#home" }, "Ana səhifə")); bc.appendChild(el("span", { "aria-hidden": "true" }, "/"));
    bc.appendChild(el("span", null, lesson.sectionTitle)); bc.appendChild(el("span", { "aria-hidden": "true" }, "/"));
    bc.appendChild(el("span", null, "Dərs " + lesson.id)); hd.appendChild(bc);
    var mt = el("div", { class: "row-wrap", style: "margin-bottom:8px;" });
    mt.appendChild(el("span", { class: "badge " + trackBadgeClass(lesson.track) }, lesson.track));
    mt.appendChild(el("span", { class: "badge badge--neutral" }, "Dərs " + lesson.id + " / " + PG.lessons.length));
    mt.appendChild(el("span", { class: "badge badge--accent" }, lesson.readTime + " · " + lesson.difficulty));
    hd.appendChild(mt); hd.appendChild(el("h1", null, lesson.title)); article.appendChild(hd);

    var gs = el("section", { class: "lesson-section card", id: "s-meqsed" });
    gs.appendChild(el("h2", null, "Bu dərsdən sonra nə edə biləcəksən"));
    var gu = el("ul", { class: "small", style: "margin:0;padding-left:20px;" });
    lesson.goals.forEach(function (g) { gu.appendChild(el("li", { style: "margin-bottom:6px;" }, g)); });
    gs.appendChild(gu); article.appendChild(gs);

    var es = el("section", { class: "lesson-section", id: "s-izah" });
    es.appendChild(el("h2", null, "Sadə izah"));
    lesson.explanation.forEach(function (p) { es.appendChild(el("p", null, p)); });
    var an = el("div", { class: "callout callout--tip" }); an.appendChild(iconSvg("i-tip", false));
    var ab = el("div"); ab.appendChild(el("div", { class: "callout__title" }, lesson.analogy.title)); ab.appendChild(el("p", { class: "callout__body" }, lesson.analogy.body));
    an.appendChild(ab); es.appendChild(an);
    if (lesson.glossary && lesson.glossary.length) {
      var gl = el("div", { class: "card stack", style: "margin-top:16px;" });
      gl.appendChild(el("strong", { class: "small" }, "Yeni terminlər (sadə lüğət)"));
      var gg = el("div", { class: "grid grid--2", style: "gap:8px;" });
      lesson.glossary.forEach(function (g) {
        var gi = el("div", { class: "glossary-item" });
        gi.appendChild(el("strong", { class: "xs", style: "color:var(--accent);" }, g.term));
        gi.appendChild(el("div", { class: "xs muted" }, g.def));
        gg.appendChild(gi);
      });
      gl.appendChild(gg); es.appendChild(gl);
    }
    article.appendChild(es);

    var vs = el("section", { class: "lesson-section", id: "s-vizual" });
    vs.appendChild(el("h2", null, "Vizual sxem"));
    var vp = el("div", { class: "anim-player" }); var vh = el("div"); vp.appendChild(vh); vs.appendChild(vp); article.appendChild(vs);
    PG.animations.mountDiagram(vh, lesson.track);

    var sys = el("section", { class: "lesson-section stack", id: "s-sintaksis" });
    sys.appendChild(el("h2", null, "Sintaksis"));
    sys.appendChild(buildCodeBlock("php", lesson.syntax));
    article.appendChild(sys);

    var fs = el("section", { class: "lesson-section", id: "s-cedvel" });
    fs.appendChild(el("h2", null, "Əsas açar sözlər"));
    var fc = el("div", { class: "card flag-table-wrap" }); var tb = el("table", { class: "flag-table" });
    var th = el("thead"); var hr = el("tr"); ["Açar söz", "Mənası", "Nümunə"].forEach(function (h) { hr.appendChild(el("th", null, h)); }); th.appendChild(hr);
    var tbd = el("tbody");
    lesson.flags.forEach(function (f) {
      var tr = el("tr");
      var c1 = el("td", { "data-label": "Açar söz" }); c1.appendChild(el("code", null, f.flag));
      var c2 = el("td", { "data-label": "Mənası" }, f.desc);
      var c3 = el("td", { "data-label": "Nümunə" }); c3.appendChild(el("code", null, f.example));
      tr.appendChild(c1); tr.appendChild(c2); tr.appendChild(c3); tbd.appendChild(tr);
    });
    tb.appendChild(th); tb.appendChild(tbd); fc.appendChild(tb); fs.appendChild(fc); article.appendChild(fs);

    var exs = el("section", { class: "lesson-section stack", id: "s-numune" });
    exs.appendChild(el("h2", null, "Nümunə və ümumi səhvlər"));
    lesson.examples.forEach(function (ex) {
      var ec = el("div", { class: "card stack" });
      ec.appendChild(el("h3", { style: "margin:0;" }, ex.title));
      ec.appendChild(buildCodeBlock("php", ex.code));
      ec.appendChild(el("p", { class: "xs muted", style: "margin:0;" }, ex.note));
      exs.appendChild(ec);
    });
    lesson.mistakes.forEach(function (m) {
      var mc = el("div", { class: "callout callout--warning" }); mc.appendChild(iconSvg("i-alert", false));
      var mb = el("div"); mb.appendChild(el("div", { class: "callout__title" }, m.problem)); mb.appendChild(el("p", { class: "callout__body" }, "Həlli: " + m.solution));
      mc.appendChild(mb); exs.appendChild(mc);
    });
    article.appendChild(exs);

    var ts = el("section", { class: "lesson-section", id: "s-tapsiriq" });
    ts.appendChild(el("h2", null, lesson.task.title));
    var tc = el("div", { class: "card stack" });
    tc.appendChild(el("p", { style: "margin:0;" }, lesson.task.prompt));
    var hb = el("div", { class: "callout callout--note", hidden: "" }); hb.appendChild(el("p", { class: "callout__body" }, lesson.task.hint));
    var abox = el("div", { hidden: "" }); abox.appendChild(buildCodeBlock("cavab", lesson.task.answer));
    var tbr = el("div", { class: "row-wrap" });
    var hbtn = el("button", { type: "button", class: "btn btn--secondary btn--sm" }, "İpucunu göstər");
    hbtn.addEventListener("click", function () { hb.hidden = !hb.hidden; hbtn.textContent = hb.hidden ? "İpucunu göstər" : "İpucunu gizlət"; });
    var abtn = el("button", { type: "button", class: "btn btn--ghost btn--sm" }, "Cavabı göstər");
    abtn.addEventListener("click", function () { abox.hidden = !abox.hidden; abtn.textContent = abox.hidden ? "Cavabı göstər" : "Cavabı gizlət"; });
    var dbtn = el("button", { type: "button", class: "btn btn--primary btn--sm" }, PG.progress.isTaskDone(lesson.id) ? "Tamamlandı ✓" : "Tapşırığı işarələ");
    dbtn.addEventListener("click", function () { var nx = !PG.progress.isTaskDone(lesson.id); PG.progress.setTaskDone(lesson.id, nx); dbtn.textContent = nx ? "Tamamlandı ✓" : "Tapşırığı işarələ"; });
    tbr.appendChild(hbtn); tbr.appendChild(abtn); tbr.appendChild(dbtn); tbr.appendChild(el("a", { href: "#simulator", class: "btn btn--ghost btn--sm" }, "Simulyatorda sına →"));
    tc.appendChild(tbr); tc.appendChild(hb); tc.appendChild(abox); ts.appendChild(tc); article.appendChild(ts);

    var qs = el("section", { class: "lesson-section", id: "s-test" });
    qs.appendChild(el("h2", null, "Mini test (5 sual)"));
    var qm = el("div"); qs.appendChild(qm); article.appendChild(qs);
    PG.quiz.mountQuiz(qm, lesson.id, PG.quizzes[lesson.id] || [], function (sc, tot) {
      if (sc >= 3) PG.progress.setLessonDone(lesson.id, true);
      showToast("Nəticə: " + sc + "/" + tot, "success");
    });

    var sums = el("section", { class: "lesson-section card", id: "s-yekun" });
    sums.appendChild(el("h2", null, "Qısa yekun"));
    var su = el("ul", { class: "small", style: "margin:0;padding-left:20px;" });
    lesson.summary.forEach(function (s) { su.appendChild(el("li", null, s)); });
    sums.appendChild(su); article.appendChild(sums);

    var nb = el("div", { class: "lesson-nav-bottom" });
    nb.appendChild(lesson.id > 1 ? el("a", { href: "#ders-" + (lesson.id - 1), class: "btn btn--secondary btn--block" }, "← Əvvəlki dərs") : el("a", { href: "#home", class: "btn btn--secondary btn--block" }, "← Ana səhifə"));
    nb.appendChild(lesson.id < PG.lessons.length ? el("a", { href: "#ders-" + (lesson.id + 1), class: "btn btn--primary btn--block" }, "Növbəti dərs →") : el("a", { href: "#simulator", class: "btn btn--primary btn--block" }, "Simulyatora keç →"));
    article.appendChild(nb); shell.appendChild(article);

    var toc = el("aside", { class: "lesson-toc", "aria-label": "Bu səhifədə" });
    toc.appendChild(el("div", { class: "lesson-toc__title" }, "Bu səhifədə"));
    var tul = el("ul", { class: "lesson-toc__list" }); var links = [];
    tocItems.forEach(function (p, i) {
      var li = el("li"); var a = el("a", { href: "#" + p[0], class: "lesson-toc__link" + (i === 0 ? " is-active" : ""), "data-toc-target": p[0] }, p[1]);
      a.addEventListener("click", function (ev) { ev.preventDefault(); var t = document.getElementById(p[0]); if (t) t.scrollIntoView({ behavior: "smooth" }); });
      li.appendChild(a); tul.appendChild(li); links.push(a);
      var mb = el("button", { type: "button", class: "btn btn--secondary btn--block" }, p[1]);
      mb.addEventListener("click", function () { closeOverlay(); var t = document.getElementById(p[0]); if (t) setTimeout(function () { t.scrollIntoView({ behavior: "smooth" }); }, 140); });
      tocSheetLinks.appendChild(mb);
    });
    toc.appendChild(tul); shell.appendChild(toc); main.appendChild(shell);
    PG.router.setupScrollSpy(links, tocItems.map(function (p) { return document.getElementById(p[0]); }).filter(Boolean));
    window.scrollTo(0, 0);
  }

  function renderReference() {
    currentLessonId = null; main.textContent = ""; fillDefaultMenu(); setActiveNav("reference");
    document.title = "PHP Arayışı — Zero to Hero";
    var cat = "all", query = "";
    var sh = el("div", { class: "section-head" }); sh.appendChild(el("h1", { style: "margin:0;" }, "PHP Arayışı")); sh.appendChild(el("span", { class: "xs muted" }, PG.refs.length + " qeyd")); main.appendChild(sh);
    var sw = el("div", { class: "search-box section-block", style: "margin-bottom:12px;" });
    var si = iconSvg("i-search", false); si.classList.add("search-box__icon"); sw.appendChild(si);
    var inp = el("input", { type: "search", class: "search-box__input", placeholder: "Funksiya və ya açar söz yaz (məs: PDO, match, foreach)..." }); sw.appendChild(inp); main.appendChild(sw);
    var cb = el("div", { class: "chip-bar", style: "margin-bottom:16px;" }); main.appendChild(cb);
    var lay = el("div", { class: "grid grid--2", style: "align-items:start;" });
    var list = el("div", { class: "stack" }); var det = el("div", { class: "card stack", style: "position:sticky;top:calc(var(--header-h) + 16px);" });
    lay.appendChild(list); lay.appendChild(det); main.appendChild(lay);

    function rChips() {
      cb.textContent = "";
      [["all", "Hamısı (" + PG.refs.length + ")"], ["core", "Core (18)"], ["web", "Web & OOP (18)"], ["db", "DB & Auth (18)"]].forEach(function (c) {
        var b = el("button", { type: "button", class: "chip" + (cat === c[0] ? " is-active" : "") }, c[1]);
        b.addEventListener("click", function () { cat = c[0]; rChips(); rList(); }); cb.appendChild(b);
      });
    }
    function rList() {
      list.textContent = ""; var q = query.trim().toLowerCase();
      var filt = PG.refs.filter(function (r) { if (cat !== "all" && r.category !== cat) return false; return !q || r.name.toLowerCase().indexOf(q) !== -1 || r.desc.toLowerCase().indexOf(q) !== -1; });
      if (!filt.length) { list.appendChild(el("p", { class: "small muted" }, "Nəticə tapılmadı.")); det.textContent = ""; return; }
      var sel = filt.find(function (r) { return r.id === selectedRefId; }) || filt[0]; selectedRefId = sel.id;
      filt.forEach(function (r) {
        var c = el("div", { class: "card", style: "padding:12px;cursor:pointer;" + (r.id === sel.id ? "border-color:var(--primary);" : "") });
        var t = el("div", { class: "row-wrap", style: "justify-content:space-between;" });
        t.appendChild(el("strong", { class: "mono small" }, r.name));
        t.appendChild(el("span", { class: "badge badge--neutral" }, r.category.toUpperCase()));
        c.appendChild(t); c.appendChild(el("div", { class: "xs muted", style: "margin-top:4px;" }, r.desc));
        c.addEventListener("click", function () { selectedRefId = r.id; rList(); }); list.appendChild(c);
      });
      det.textContent = "";
      det.appendChild(el("span", { class: "badge badge--primary" }, sel.category.toUpperCase()));
      det.appendChild(el("h2", { style: "margin:0;" }, sel.name));
      det.appendChild(el("p", { class: "small", style: "margin:0;" }, sel.desc));
      det.appendChild(buildCodeBlock("php", sel.syntax));
      det.appendChild(el("a", { href: "#ders-" + sel.lessonId, class: "btn btn--secondary btn--sm" }, "Əlaqəli dərs (#" + sel.lessonId + ")"));
    }
    inp.addEventListener("input", function () { query = inp.value; rList(); });
    rChips(); rList();
  }

  function renderSimulatorView() {
    currentLessonId = null; main.textContent = ""; fillDefaultMenu(); setActiveNav("simulator");
    document.title = "PHP Simulyatoru — Zero to Hero";
    var sh = el("div", { class: "section-head" }); sh.appendChild(el("h1", { style: "margin:0;" }, "PHP Çıxış Simulyatoru")); sh.appendChild(el("span", { class: "xs muted" }, "Real PHP serveri icra etmir")); main.appendChild(sh);
    var host = el("div"); main.appendChild(host); PG.simulator.mountSimulator(host);
  }

  function renderProgressView() {
    currentLessonId = null; main.textContent = ""; fillDefaultMenu(); setActiveNav("progress");
    document.title = "İrəliləyişim — PHP Zero to Hero";
    var total = PG.lessons.length, done = PG.progress.getCompletedCount(), pct = total ? Math.round((done / total) * 100) : 0;
    var sh = el("div", { class: "section-head" }); sh.appendChild(el("h1", { style: "margin:0;" }, "İrəliləyişim"));
    var rb = el("button", { type: "button", class: "btn btn--danger btn--sm" }, "İrəliləyişi sıfırla"); rb.addEventListener("click", function () { openOverlay(resetModal); });
    sh.appendChild(rb); main.appendChild(sh);
    var sc = el("div", { class: "card row-wrap section-block", style: "gap:24px;" });
    var ring = el("div", { class: "progress-ring", role: "progressbar", "aria-valuenow": String(pct), "aria-valuemin": "0", "aria-valuemax": "100" });
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); svg.setAttribute("viewBox", "0 0 100 100");
    var c1 = document.createElementNS("http://www.w3.org/2000/svg", "circle"); c1.setAttribute("cx", "50"); c1.setAttribute("cy", "50"); c1.setAttribute("r", "42"); c1.setAttribute("fill", "none"); c1.setAttribute("stroke", "var(--surface-2)"); c1.setAttribute("stroke-width", "10");
    var c2 = document.createElementNS("http://www.w3.org/2000/svg", "circle"); c2.setAttribute("cx", "50"); c2.setAttribute("cy", "50"); c2.setAttribute("r", "42"); c2.setAttribute("fill", "none"); c2.setAttribute("stroke", "var(--primary)"); c2.setAttribute("stroke-width", "10"); c2.setAttribute("stroke-dasharray", "264"); c2.setAttribute("stroke-dashoffset", String(Math.round(264 - (264 * pct / 100))));
    svg.appendChild(c1); svg.appendChild(c2); ring.appendChild(svg); ring.appendChild(el("span", { class: "progress-ring__label" }, pct + "%"));
    sc.appendChild(ring);
    var st = el("div", { class: "stack", style: "gap:6px;" });
    st.appendChild(el("strong", null, done + " / " + total + " dərs tamamlanıb"));
    st.appendChild(el("span", { class: "small muted" }, "Tamamlanan tapşırıqlar: " + PG.progress.getTasksDoneCount()));
    st.appendChild(el("span", { class: "small muted" }, "Test verilən dərslər: " + Object.keys(PG.progress.getAllQuizScores()).length));
    sc.appendChild(st); main.appendChild(sc);
  }

  function renderComponentsView() {
    currentLessonId = null; main.textContent = ""; fillDefaultMenu(); setActiveNav("");
    var card = el("section", { class: "card stack" });
    card.appendChild(el("h1", null, "Dizayn Sistemi Tokenləri"));
    var grid = el("div", { class: "swatch-grid" }); var cs = getComputedStyle(root);
    [["--bg", "Səhifə fonu"], ["--surface", "Kart"], ["--surface-2", "İkinci səviyyə"], ["--border", "Sərhəd"], ["--text", "Əsas mətn"], ["--text-muted", "Köməkçi mətn"], ["--primary", "Primary"], ["--accent", "Vurğu"], ["--success", "Uğur"], ["--warning", "Xəbərdarlıq"], ["--danger", "Təhlükə"], ["--terminal-bg", "Kod fonu"]].forEach(function (p) {
      var val = cs.getPropertyValue(p[0]).trim();
      var sw = el("div", { class: "swatch" }); var c = el("div", { class: "swatch__color" }); c.style.backgroundColor = val;
      var i = el("div", { class: "swatch__info" }); i.appendChild(el("div", { style: "font-weight:700;" }, p[1])); i.appendChild(el("code", null, p[0] + ": " + val));
      sw.appendChild(c); sw.appendChild(i); grid.appendChild(sw);
    });
    card.appendChild(grid); card.appendChild(el("a", { href: "#home", class: "btn btn--primary" }, "Ana səhifə")); main.appendChild(card);
  }

  function dispatch() {
    var r = PG.router.parseRoute();
    if (r.name === "home") renderHome();
    else if (r.name === "lesson") renderLesson(r.id);
    else if (r.name === "reference") renderReference();
    else if (r.name === "simulator") renderSimulatorView();
    else if (r.name === "progress") renderProgressView();
    else if (r.name === "components") renderComponentsView();
    else renderHome();
  }
  window.addEventListener("hashchange", dispatch);
  dispatch();
})();
