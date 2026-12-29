/* Phase 2 Strict Static, Security & Quiz Validator (outputs validation-report.json) */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");

const base = path.resolve(__dirname, "..");
const errors = [];
const report = {
  repository: "php_dersleri",
  totalLessons: 0,
  totalQuizGroups: 0,
  totalQuestions: 0,
  invalidQuestions: 0,
  duplicateIds: 0,
  duplicateQuestions: 0,
  duplicateOptions: 0,
  missingAnswers: 0,
  invalidCorrectAnswers: 0,
  status: "FAIL"
};

// 1. JS syntax checks
for (const dir of ["data", "js", "scripts"]) {
  const fullDir = path.join(base, dir);
  if (!fs.existsSync(fullDir)) continue;
  for (const f of fs.readdirSync(fullDir).filter(x => x.endsWith(".js"))) {
    const p = path.join(fullDir, f);
    try { execFileSync(process.execPath, ["--check", p], { stdio: "pipe" }); }
    catch (e) { errors.push(`Syntax error in ${dir}/${f}: ${e.stderr.toString().trim()}`); }
  }
}

// 2. HTML local refs & duplicate IDs
const html = fs.readFileSync(path.join(base, "index.html"), "utf8");
for (const m of html.matchAll(/(?:src|href)="([^"#?]+)"/g)) {
  const ref = m[1];
  if (/^(https?:|mailto:|data:)/.test(ref)) continue;
  if (!fs.existsSync(path.join(base, ref))) errors.push(`Missing local reference in index.html: ${ref}`);
}
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
const dupIds = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
report.duplicateIds = dupIds.length;
if (dupIds.length) errors.push(`Duplicate IDs in index.html: ${dupIds.join(", ")}`);

// 3. Static security scan on js/*.js
for (const f of fs.readdirSync(path.join(base, "js")).filter(x => x.endsWith(".js"))) {
  const txt = fs.readFileSync(path.join(base, "js", f), "utf8");
  for (const [label, re] of [["eval()", /\beval\s*\(/], ["new Function", /\bnew\s+Function\b/], ["innerHTML=", /\.innerHTML\s*=/]]) {
    if (re.test(txt)) errors.push(`Forbidden pattern ${label} in js/${f}`);
  }
}

// 4. Strict Data & Quiz Integrity
const ctx = { window: { PhpGuide: { sections: [], lessons: [], quizzes: {}, refs: [], commands: [] } } };
const dataFiles = ["lessons-core.js","lessons-web.js","lessons-db.js","lessons-hero.js","reference.js","quizzes.js"];
for (const f of dataFiles) vm.runInNewContext(fs.readFileSync(path.join(base, "data", f), "utf8"), ctx, { filename: f });
const g = ctx.window.PhpGuide;
const lessonIds = new Set((g.lessons || []).map(l => l.id));
report.totalLessons = lessonIds.size;
const quizEntries = Object.entries(g.quizzes || {});
report.totalQuizGroups = quizEntries.length;

for (const [lid, list] of quizEntries) {
  const id = Number(lid);
  if (!lessonIds.has(id)) errors.push(`Orphan quiz for missing lesson #${id}`);
  const seenQ = new Set();
  for (const [qi, q] of list.entries()) {
    report.totalQuestions++;
    let invalid = false;
    if (!q.q || !q.q.trim()) { errors.push(`Empty question #${id}[${qi}]`); invalid = true; }
    if (!Array.isArray(q.options) || q.options.length < 2) { errors.push(`Too few options #${id}[${qi}]`); invalid = true; }
    else {
      const optNorm = q.options.map(o => String(o || "").trim());
      if (new Set(optNorm).size !== optNorm.length) { report.duplicateOptions++; errors.push(`Duplicate option in #${id}[${qi}]`); invalid = true; }
    }
    if (typeof q.answer !== "number") { report.missingAnswers++; errors.push(`Missing answer #${id}[${qi}]`); invalid = true; }
    else if (q.answer < 0 || q.answer >= (q.options || []).length || !String((q.options || [])[q.answer] || "").trim()) {
      report.invalidCorrectAnswers++; errors.push(`Invalid correct answer #${id}[${qi}]`); invalid = true;
    }
    const qKey = (q.q || "").trim().toLowerCase();
    if (seenQ.has(qKey)) { report.duplicateQuestions++; errors.push(`Duplicate question #${id}: ${q.q}`); invalid = true; }
    seenQ.add(qKey);
    if (invalid) report.invalidQuestions++;
  }
}
for (const id of lessonIds) {
  if (!g.quizzes[id] || !g.quizzes[id].length) errors.push(`Missing quiz for lesson #${id}`);
}

// 5. Quiz shuffle integrity (must NOT swallow errors silently)
vm.runInNewContext(fs.readFileSync(path.join(base, "js", "quiz.js"), "utf8"), ctx, { filename: "quiz.js" });
if (g.quiz && typeof g.quiz.prepareQuestions === "function") {
  for (const [lid, orig] of quizEntries) {
    const prep = g.quiz.prepareQuestions(orig);
    orig.forEach((o, i) => {
      if (o.options[o.answer] !== prep[i].options[prep[i].answer]) {
        errors.push(`Shuffle mismatch #${lid}[${i}]`);
      }
    });
  }
}

report.status = errors.length === 0 ? "PASS" : "FAIL";
fs.writeFileSync(path.join(base, "validation-report.json"), JSON.stringify(report, null, 2) + "\n");

if (errors.length) {
  console.error("VALIDATION FAILED:\n - " + errors.join("\n - "));
  process.exit(1);
}
console.log("PASS [php_dersleri]: " + JSON.stringify(report));
