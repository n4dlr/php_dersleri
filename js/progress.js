(function () {
  "use strict";
  var PG = window.PhpGuide = window.PhpGuide || {};
  var KEY = "php-guide-progress-v1";
  var THEME_KEY = "php-guide-theme";
  var SCHEMA_VERSION = 2;
  function defaults() { return { version: SCHEMA_VERSION, completedLessons: {}, completedTasks: {}, quizScores: {}, lastLessonId: 1 }; }
  function isSafeKey(k) { return k !== "__proto__" && k !== "constructor" && k !== "prototype"; }
  function sanitizeMap(obj) {
    var out = {};
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return out;
    Object.keys(obj).forEach(function (k) { if (isSafeKey(k)) out[k] = obj[k]; });
    return out;
  }
  function sanitizeState(p) {
    var d = defaults();
    if (!p || typeof p !== "object" || Array.isArray(p)) return d;
    d.completedLessons = sanitizeMap(p.completedLessons);
    d.completedTasks = sanitizeMap(p.completedTasks);
    d.quizScores = sanitizeMap(p.quizScores);
    d.lastLessonId = typeof p.lastLessonId === "number" && p.lastLessonId >= 1 ? Math.floor(p.lastLessonId) : 1;
    d.version = SCHEMA_VERSION;
    return d;
  }
  var state = defaults();
  try { var raw = localStorage.getItem(KEY); if (raw) { state = sanitizeState(JSON.parse(raw)); } } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); return true; } catch (e) { return false; } }
  PG.progress = {
    getTheme: function () { try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; } },
    setTheme: function (t) { try { localStorage.setItem(THEME_KEY, t); } catch (e) {} },
    getLastLesson: function () { return state.lastLessonId || 1; },
    setLastLesson: function (id) { state.lastLessonId = id; save(); },
    isLessonDone: function (id) { return !!state.completedLessons[id]; },
    setLessonDone: function (id, done) { if (done) state.completedLessons[id] = true; else delete state.completedLessons[id]; return save(); },
    isTaskDone: function (id) { return !!state.completedTasks[id]; },
    setTaskDone: function (id, done) { if (done) state.completedTasks[id] = true; else delete state.completedTasks[id]; return save(); },
    getCompletedCount: function () { return Object.keys(state.completedLessons).length; },
    getTasksDoneCount: function () { return Object.keys(state.completedTasks).length; },
    getAllQuizScores: function () { return state.quizScores; },
    setQuizScore: function (id, score, total) { state.quizScores[id] = { score: score, total: total }; return save(); },
    exportData: function () { return JSON.stringify(state, null, 2); },
    importData: function (jsonStr) {
      try {
        var parsed = JSON.parse(jsonStr);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return { ok: false, error: "Yanlış JSON strukturu." };
        state = sanitizeState(parsed); save();
        return { ok: true };
      } catch (e) { return { ok: false, error: "JSON oxuna bilmədi: " + e.message }; }
    },
    resetAll: function () { state = defaults(); return save(); }
  };
})();
