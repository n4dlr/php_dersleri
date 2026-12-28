(function () {
  "use strict";
  var PG = window.PhpGuide = window.PhpGuide || {};
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function frames(track) {
    if (track === "DB") {
      return { title: "Təhlükəsiz PHP → PDO → MySQL axını", frames: [
        { cap: "İstifadəçi sorğusu gəlir", boxes: [{ t: "HTTP POST", b: "email=ad@misal.az", s: "Qəbul edildi", st: "active" }, { t: "PDO prepare()", b: "WHERE email = :email", s: "Gözləyir" }, { t: "MySQL / DB", b: "users cədvəli", s: "Hazır" }] },
        { cap: "SQL və Data ayrılır", boxes: [{ t: "HTTP POST", b: "Input təmizləndi", s: "OK ✓", st: "ok" }, { t: "PDO execute()", b: "['email' => $e]", s: "SQLi bloklandı", st: "warn" }, { t: "MySQL / DB", b: "İndeksli axtarış", s: "Sorğu", st: "active" }] },
        { cap: "Cavab qayıdır", boxes: [{ t: "Cavab (JSON/HTML)", b: "password_verify() ✓", s: "Təhlükəsiz", st: "ok" }, { t: "Session", b: "regenerate_id(true)", s: "Aktiv ✓", st: "ok" }, { t: "MySQL / DB", b: "Sətir tapıldı", s: "Hazır ✓", st: "ok" }] }
      ]};
    }
    return { title: "HTTP Sorğu → PHP Server → Brauzer", frames: [
      { cap: "Brauzer sorğu göndərir", boxes: [{ t: "Brauzer", b: "GET /index.php", s: "Göndərildi", st: "active" }, { t: "PHP Engine", b: "index.php oxunur", s: "Gözləyir" }, { t: "Cavab", b: "Hələ yoxdur", s: "Gözləyir" }] },
      { cap: "PHP serverdə icra olunur", boxes: [{ t: "Brauzer", b: "Gözləyir...", s: "Yüklənir", st: "warn" }, { t: "PHP Engine", b: "echo, foreach, class", s: "İcra olunur", st: "active" }, { t: "Təhlükəsizlik", b: "htmlspecialchars()", s: "Aktiv", st: "ok" }] },
      { cap: "Hazır HTML/JSON qayıdır", boxes: [{ t: "Brauzer", b: "Kod görünmür, nəticə açılır", s: "Tamamlandı ✓", st: "ok" }, { t: "PHP Engine", b: "Cavabı bitirdi", s: "Hazır ✓", st: "ok" }, { t: "Cavab", b: "HTTP 200 OK", s: "Uğurlu ✓", st: "ok" }] }
    ]};
  }
  function mountDiagram(container, track) {
    var cfg = frames(track), step = reduced ? 2 : 0, timer = null;
    container.textContent = "";
    var head = document.createElement("div"); head.className = "row-wrap"; head.style.justifyContent = "space-between"; head.style.marginBottom = "10px";
    var t = document.createElement("strong"); t.className = "small"; t.textContent = cfg.title;
    var lbl = document.createElement("span"); lbl.className = "xs muted";
    head.appendChild(t); head.appendChild(lbl); container.appendChild(head);
    var stage = document.createElement("div"); stage.className = "anim-stage";
    var sc = document.createElement("div"); sc.className = "dg-scene dg-scene--3";
    var bar = document.createElement("div"); bar.className = "pull-progress"; bar.style.marginTop = "12px";
    var fill = document.createElement("div"); fill.className = "pull-progress__fill";
    bar.appendChild(fill); stage.appendChild(sc); stage.appendChild(bar); container.appendChild(stage);
    var ctrl = document.createElement("div"); ctrl.className = "row-wrap";
    var pBtn = document.createElement("button"); pBtn.type = "button"; pBtn.className = "btn btn--primary btn--sm"; pBtn.textContent = "Başlat";
    var nBtn = document.createElement("button"); nBtn.type = "button"; nBtn.className = "btn btn--secondary btn--sm"; nBtn.textContent = "Addım";
    var rBtn = document.createElement("button"); rBtn.type = "button"; rBtn.className = "btn btn--ghost btn--sm"; rBtn.textContent = "Sıfırla";
    ctrl.appendChild(pBtn); ctrl.appendChild(nBtn); ctrl.appendChild(rBtn); container.appendChild(ctrl);
    function render() {
      var f = cfg.frames[step]; lbl.textContent = "Addım " + (step + 1) + " / 3 — " + f.cap;
      fill.style.width = Math.round(((step + 1) / 3) * 100) + "%"; sc.textContent = "";
      f.boxes.forEach(function (b) {
        var bx = document.createElement("div"); bx.className = "dg-box" + (b.st ? " is-" + b.st : "");
        var h = document.createElement("div"); h.className = "dg-box__head"; h.textContent = b.t;
        var bd = document.createElement("div"); bd.className = "dg-box__body"; bd.textContent = b.b;
        var st = document.createElement("span"); st.className = "dg-box__status";
        var d = document.createElement("span"); d.className = "dg-dot"; st.appendChild(d); st.appendChild(document.createTextNode(b.s));
        bx.appendChild(h); bx.appendChild(bd); bx.appendChild(st); sc.appendChild(bx);
      });
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } pBtn.textContent = "Başlat"; }
    pBtn.addEventListener("click", function () { if (timer) { stop(); return; } if (reduced) { step = 2; render(); return; } if (step >= 2) step = 0; pBtn.textContent = "Fasilə"; timer = setInterval(function () { if (step < 2) { step++; render(); } else stop(); }, 1100); });
    nBtn.addEventListener("click", function () { stop(); step = (step + 1) % 3; render(); });
    rBtn.addEventListener("click", function () { stop(); step = 0; render(); });
    render();
  }
  PG.animations = { mountDiagram: mountDiagram };
})();
