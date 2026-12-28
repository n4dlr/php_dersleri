(function () {
  "use strict";
  var PG = window.PhpGuide = window.PhpGuide || {};
  var KEY = "php-guide-progress-v1";
  var THEME_KEY = "php-guide-theme";
  function defaults() { return { completedLessons: {}, completedTasks: {}, quizScores: {}, lastLessonId: 1 }; }
  var state = defaults();
  try { var raw = localStorage.getItem(KEY); if (raw) { var p = JSON.parse(raw); if (p && typeof p === "object") state = Object.assign(defaults(), p); } } catch (e) {}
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
    resetAll: function () { state = defaults(); return save(); }
  };
})();
