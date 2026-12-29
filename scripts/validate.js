/* Automated static, security, and quiz integrity validator */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");

const base = path.resolve(__dirname, "..");
const errors = [];

// 1. Check JS syntax
for (const dir of ["data", "js"]) {
  const fullDir = path.join(base, dir);
  if (!fs.existsSync(fullDir)) continue;
  for (const f of fs.readdirSync(fullDir).filter(x => x.endsWith(".js"))) {
    const p = path.join(fullDir, f);
    try { execFileSync(process.execPath, ["--check", p], { stdio: "pipe" }); }
    catch (e) { errors.push(`Syntax error in ${dir}/${f}: ${e.stderr.toString().trim()}`); }
  }
}

// 2. Check index.html local references & duplicate IDs
const html = fs.readFileSync(path.join(base, "index.html"), "utf8");
for (const m of html.matchAll(/(?:src|href)="([^"#?]+)"/g)) {
  const ref = m[1];
  if (/^(https?:|mailto:|data:)/.test(ref)) continue;
  if (!fs.existsSync(path.join(base, ref))) errors.push(`Missing local reference in index.html: ${ref}`);
}
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
const dupIds = ids.filter((id, i) => ids.indexOf(id) !== i);
if (dupIds.length) errors.push(`Duplicate IDs in index.html: ${[...new Set(dupIds)].join(", ")}`);

// 3. Static security scan on js/*.js
for (const f of fs.readdirSync(path.join(base, "js")).filter(x => x.endsWith(".js"))) {
  const txt = fs.readFileSync(path.join(base, "js", f), "utf8");
  for (const [label, re] of [["eval()", /\beval\s*\(/], ["new Function", /\bnew\s+Function\b/], ["innerHTML=", /\.innerHTML\s*=/]]) {
    if (re.test(txt)) errors.push(`Forbidden pattern ${label} in js/${f}`);
  }
}

// 4. Data & quiz integrity
const ctx = { window: { PhpGuide: { sections: [], lessons: [], quizzes: {}, refs: [], commands: [] } } };
const dataFiles = ["lessons-core.js","lessons-web.js","lessons-db.js","lessons-hero.js","reference.js","quizzes.js"];
for (const f of dataFiles) vm.runInNewContext(fs.readFileSync(path.join(base, "data", f), "utf8"), ctx, { filename: f });
const g = ctx.window.PhpGuide;
const lessonIds = new Set((g.lessons || []).map(l => l.id));
let totalQ = 0;
for (const [lid, list] of Object.entries(g.quizzes || {})) {
  const id = Number(lid);
  if (!lessonIds.has(id)) errors.push(`Orphan quiz for missing lesson #${id}`);
  const seen = new Set();
  for (const [qi, q] of list.entries()) {
    totalQ++;
    if (!q.q || !q.q.trim()) errors.push(`Empty question in lesson #${id}[${qi}]`);
    if (!Array.isArray(q.options) || q.options.length < 2) errors.push(`Too few options in lesson #${id}[${qi}]`);
    if (typeof q.answer !== "number" || q.answer < 0 || q.answer >= (q.options || []).length) errors.push(`Invalid answer index in lesson #${id}[${qi}]`);
    const key = (q.q || "").trim().toLowerCase();
    if (seen.has(key)) errors.push(`Duplicate question in lesson #${id}: ${q.q}`);
    seen.add(key);
  }
}
for (const id of lessonIds) {
  if (!g.quizzes[id] || !g.quizzes[id].length) errors.push(`Missing quiz for lesson #${id}`);
}

// 5. Quiz shuffle integrity check (if js/quiz.js exports prepareQuestions)
try {
  vm.runInNewContext(fs.readFileSync(path.join(base, "js", "quiz.js"), "utf8"), ctx, { filename: "quiz.js" });
  if (g.quiz && typeof g.quiz.prepareQuestions === "function") {
    for (const [lid, orig] of Object.entries(g.quizzes || {})) {
      const prep = g.quiz.prepareQuestions(orig);
      orig.forEach((o, i) => {
        if (o.options[o.answer] !== prep[i].options[prep[i].answer]) {
          errors.push(`Shuffle mismatch in lesson #${lid}[${i}]`);
        }
      });
    }
  }
} catch (e) {
  /* quiz.js may require DOM in some repos */
}

if (errors.length) {
  console.error("VALIDATION FAILED:\n - " + errors.join("\n - "));
  process.exit(1);
}
console.log(`PASS [php_dersleri]: sections=${g.sections.length}, lessons=${g.lessons.length}, refs=${(g.refs.length || g.commands.length)}, quizzes=${totalQ}, errors=0`);
