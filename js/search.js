(function () {
  "use strict";
  var PG = window.PhpGuide = window.PhpGuide || {};
  function match(hay, q) {
    var h = (hay || "").toLowerCase();
    if (h === q) return 100;
    if (h.indexOf(q) === 0) return 80;
    return h.indexOf(q) !== -1 ? 50 : 0;
  }
  function searchAll(raw) {
    var q = (raw || "").trim().toLowerCase();
    if (!q) return { refs: [], lessons: [] };
    var refs = (PG.refs || []).map(function (r) {
      return { item: r, s: Math.max(match(r.name, q), match(r.desc, q), match(r.category, q)) };
    }).filter(function (x) { return x.s > 0; }).sort(function (a, b) { return b.s - a.s; }).slice(0, 8).map(function (x) { return x.item; });
    var lessons = (PG.lessons || []).map(function (l) {
      return { item: l, s: Math.max(match(l.title, q), match(l.track, q), match(l.sectionTitle, q)) };
    }).filter(function (x) { return x.s > 0; }).sort(function (a, b) { return b.s - a.s; }).slice(0, 5).map(function (x) { return x.item; });
    return { refs: refs, lessons: lessons };
  }
  function mountPalette(opts) {
    var input = document.getElementById("search-modal-input");
    var results = document.getElementById("search-modal-results");
    if (!input || !results) return null;
    function render() {
      results.textContent = "";
      var q = input.value.trim();
      if (!q) {
        var hint = document.createElement("div"); hint.className = "xs muted"; hint.style.marginBottom = "8px";
        hint.textContent = "Populyar axtarışlar:"; results.appendChild(hint);
        var row = document.createElement("div"); row.className = "row-wrap";
        ["echo", "foreach", "match", "PDO", "prepare", "password_hash", "json_encode", "session"].forEach(function (term) {
          var b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.textContent = term;
          b.addEventListener("click", function () { input.value = term; render(); input.focus(); });
          row.appendChild(b);
        });
        results.appendChild(row); return;
      }
      var res = searchAll(q);
      if (!res.refs.length && !res.lessons.length) {
        var em = document.createElement("p"); em.className = "small muted";
        em.textContent = "Nəticə tapılmadı. Nümunə: echo, foreach, match, PDO, htmlspecialchars.";
        results.appendChild(em); return;
      }
      res.refs.forEach(function (r) {
        var row = document.createElement("div"); row.className = "row-wrap";
        row.style.cssText = "justify-content:space-between;padding:8px 10px;border-radius:8px;border:1px solid var(--border);margin-bottom:6px;background:var(--surface-2);";
        var b = document.createElement("button"); b.type = "button"; b.className = "btn btn--ghost btn--sm";
        b.style.cssText = "flex:1;justify-content:flex-start;text-align:left;";
        b.textContent = r.name + " [" + r.category.toUpperCase() + "] — " + r.desc;
        b.addEventListener("click", function () { opts.onClose(); window.location.hash = "#arayis"; if (opts.onSelectRef) opts.onSelectRef(r); });
        var cp = document.createElement("button"); cp.type = "button"; cp.className = "btn btn--primary btn--sm"; cp.textContent = "Kopyala";
        cp.addEventListener("click", function () { opts.onCopy(r.syntax, cp); });
        row.appendChild(b); row.appendChild(cp); results.appendChild(row);
      });
      res.lessons.forEach(function (l) {
        var btn = document.createElement("button"); btn.type = "button"; btn.className = "btn btn--secondary btn--block btn--sm";
        btn.style.cssText = "justify-content:flex-start;margin-bottom:6px;";
        btn.textContent = "Dərs " + l.id + " (" + l.track + "): " + l.title;
        btn.addEventListener("click", function () { opts.onClose(); window.location.hash = "#ders-" + l.id; });
        results.appendChild(btn);
      });
    }
    input.addEventListener("input", render);
    return { render: render, focus: function () { input.focus(); input.select(); } };
  }
  PG.search = { searchAll: searchAll, mountPalette: mountPalette };
})();
