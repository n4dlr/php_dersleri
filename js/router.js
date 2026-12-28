(function () {
  "use strict";
  var PG = window.PhpGuide = window.PhpGuide || {};
  var obs = null;
  function parseRoute() {
    var raw = (window.location.hash || "").replace(/^#/, "").trim();
    if (!raw || raw === "home") return { name: "home" };
    if (raw === "arayis") return { name: "reference" };
    if (raw === "simulator") return { name: "simulator" };
    if (raw === "irelileyis") return { name: "progress" };
    if (raw === "komponentler") return { name: "components" };
    var m = raw.match(/^ders-(\d+)$/);
    if (m) return { name: "lesson", id: Number(m[1]) };
    return { name: "home" };
  }
  function setupScrollSpy(links, sections) {
    if (obs) { obs.disconnect(); obs = null; }
    if (!("IntersectionObserver" in window) || !links.length) return;
    obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (!e.isIntersecting) return; links.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("data-toc-target") === e.target.id); }); });
    }, { rootMargin: "-20% 0px -65% 0px", threshold: 0.01 });
    sections.forEach(function (s) { obs.observe(s); });
  }
  PG.router = { parseRoute: parseRoute, setupScrollSpy: setupScrollSpy };
})();
