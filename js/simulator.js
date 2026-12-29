/* Interactive PHP Output Simulator (safe client-side, NO real PHP execution, NO eval) */
(function () {
  "use strict";
  var PG = window.PhpGuide = window.PhpGuide || {};

  var TEMPLATES = [
    {
      id: "hello",
      label: "Salam & Dəyişən",
      code: "<?php\n$ad = \"Nadir\";\n$yas = 22;\necho \"Salam, $ad!\\n\";\necho \"Yaşınız: $yas\\n\";\nvar_dump($ad);\nvar_dump($yas);"
    },
    {
      id: "math",
      label: "Riyazi Hesab",
      code: "<?php\n$a = 15;\n$b = 7;\n$cem = $a + $b;\n$hasil = $a * $b;\necho \"Cəm: \" . $cem . \"\\n\";\necho \"Hasil: $hasil\\n\";"
    },
    {
      id: "if",
      label: "If / Else Bal",
      code: "<?php\n$bal = 85;\nif ($bal >= 90) {\n  echo \"Qiymət: A\\n\";\n} elseif ($bal >= 70) {\n  echo \"Qiymət: B\\n\";\n} else {\n  echo \"Yenidən cəhd et\\n\";\n}"
    },
    {
      id: "foreach",
      label: "Foreach Siyahı",
      code: "<?php\n$diller = ['HTML', 'CSS', 'JS', 'PHP'];\necho \"Say: \" . count($diller) . \"\\n\";\nforeach ($diller as $dil) {\n  echo \"- \" . strtoupper($dil) . \"\\n\";\n}"
    },
    {
      id: "concat",
      label: "Nöqtə (.) & Şərt",
      code: "<?php\n$ad = \"  aysel  \";\n$temiz = trim($ad);\necho \"Ad: \" . strtoupper($temiz) . \"\\n\";\necho \"Uzunluq: \" . strlen($temiz);"
    },
    {
      id: "json",
      label: "JSON API",
      code: "<?php\n$name = \"Aysel\";\n$role = \"developer\";\nheader('Content-Type: application/json');\necho json_encode(['user' => $name, 'role' => $role], JSON_UNESCAPED_UNICODE);"
    },
    {
      id: "pdo",
      label: "PDO Təhlükəsiz Sorğu",
      code: "<?php\n$email = \"nadir@misal.az\";\n$stmt = $pdo->prepare('SELECT id, name FROM users WHERE email = :email');\n$stmt->execute(['email' => $email]);"
    },
    {
      id: "xss",
      label: "XSS Qorunması",
      code: "<?php\n$input = \"<script>alert('XSS')</script>\";\necho htmlspecialchars($input, ENT_QUOTES, 'UTF-8');"
    },
    {
      id: "hash",
      label: "Parol Hash",
      code: "<?php\n$pass = \"Guclu123!\";\n$hash = password_hash($pass, PASSWORD_DEFAULT);\necho \"Hash: $hash\";"
    }
  ];

  var CHALLENGES = [
    { id: "p1", label: "echo ilə ekrana mətn çıxar", test: function (code, out) { return /echo\s+/.test(code) && out.indexOf("Çıxış yoxdur") === -1; } },
    { id: "p2", label: "if / else şərti işlət", test: function (code) { return /if\s*\(/.test(code); } },
    { id: "p3", label: "foreach ilə massiv üzrə gəz", test: function (code) { return /foreach\s*\(/.test(code); } },
    { id: "p4", label: "htmlspecialchars() ilə XSS blokla", test: function (code) { return /htmlspecialchars\s*\(/.test(code); } },
    { id: "p5", label: "PDO prepare() + execute() yaz", test: function (code) { return /prepare\s*\(/.test(code) && /execute\s*\(/.test(code); } }
  ];

  function escapeHtmlDemo(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }

  function safeSplitTop(str, sep) {
    var parts = [], cur = "", q = null, depth = 0;
    for (var i = 0; i < str.length; i++) {
      var ch = str[i];
      if (q) { if (ch === q && str[i - 1] !== "\\") q = null; cur += ch; }
      else if (ch === "\"" || ch === "'") { q = ch; cur += ch; }
      else if (ch === "(" || ch === "[") { depth++; cur += ch; }
      else if (ch === ")" || ch === "]") { depth = Math.max(0, depth - 1); cur += ch; }
      else if (ch === sep && depth === 0) { parts.push(cur); cur = ""; }
      else cur += ch;
    }
    parts.push(cur);
    return parts;
  }

  function simulatePhp(raw) {
    var vars = {};
    var out = [];
    var headers = [];
    var lines = (raw || "").split(/\r?\n/);

    function interp(str) {
      return str.replace(/\$([a-zA-Z_][a-zA-Z0-9_]*)/g, function (_, name) {
        return Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : "";
      }).replace(/\\n/g, "\n");
    }

    function evalAtom(expr) {
      expr = (expr || "").trim().replace(/;$/, "");
      while (expr[0] === "(" && expr[expr.length - 1] === ")") {
        var inner = expr.slice(1, -1).trim();
        var d = 0, balanced = true;
        for (var i = 0; i < inner.length; i++) {
          if (inner[i] === "(") d++;
          else if (inner[i] === ")") { d--; if (d < 0) { balanced = false; break; } }
        }
        if (balanced && d === 0) expr = inner; else break;
      }

      var mHtml = expr.match(/^htmlspecialchars\(\s*([^,)]+)/);
      if (mHtml) return escapeHtmlDemo(evalExpr(mHtml[1]));
      if (/^password_hash\(/.test(expr)) return "$2y$10$simHashDemoValueForLearningOnly92xK";
      var mCount = expr.match(/^count\(\s*([^)]+)\s*\)$/);
      if (mCount) { var cv = evalExpr(mCount[1]); return Array.isArray(cv) ? cv.length : 0; }
      var mLen = expr.match(/^strlen\(\s*([^)]+)\s*\)$/);
      if (mLen) return String(evalExpr(mLen[1])).length;
      var mUp = expr.match(/^strtoupper\(\s*([^)]+)\s*\)$/);
      if (mUp) return String(evalExpr(mUp[1])).toUpperCase();
      var mLo = expr.match(/^strtolower\(\s*([^)]+)\s*\)$/);
      if (mLo) return String(evalExpr(mLo[1])).toLowerCase();
      var mTr = expr.match(/^trim\(\s*([^)]+)\s*\)$/);
      if (mTr) return String(evalExpr(mTr[1])).trim();

      var mJson = expr.match(/^json_encode\(\s*\[(.+)\]/);
      if (mJson) {
        var obj = {};
        safeSplitTop(mJson[1], ",").forEach(function (pair) {
          var kv = pair.split("=>");
          if (kv.length === 2) {
            var k = kv[0].trim().replace(/^['"]|['"]$/g, "");
            obj[k] = evalExpr(kv[1].trim());
          }
        });
        return JSON.stringify(obj);
      }

      if (/^\[[\s\S]*\]$/.test(expr)) {
        var body = expr.slice(1, -1).trim();
        if (!body) return [];
        return safeSplitTop(body, ",").map(function (it) { return evalExpr(it.trim()); });
      }

      if (/^"[\s\S]*"$/.test(expr)) return interp(expr.slice(1, -1));
      if (/^'[\s\S]*'$/.test(expr)) return expr.slice(1, -1).replace(/\\n/g, "\n");
      if (/^-?\d+(\.\d+)?$/.test(expr)) return expr.indexOf(".") !== -1 ? parseFloat(expr) : parseInt(expr, 10);
      if (expr === "true") return true;
      if (expr === "false") return false;
      if (expr === "null") return null;
      if (/^\$[a-zA-Z_]\w*$/.test(expr)) return vars[expr.slice(1)];
      return expr;
    }

    function evalExpr(expr) {
      expr = (expr || "").trim().replace(/;$/, "");
      var concatParts = safeSplitTop(expr, ".");
      if (concatParts.length > 1 && !/^\d+\.\d+$/.test(expr)) {
        return concatParts.map(function (p) { return String(evalExpr(p)); }).join("");
      }
      /* Safe arithmetic (+, -, *, /, %) without eval */
      var addParts = safeSplitTop(expr, "+");
      if (addParts.length > 1) return addParts.reduce(function (s, p) { return s + (Number(evalExpr(p)) || 0); }, 0);
      var subParts = safeSplitTop(expr, "-");
      if (subParts.length > 1 && subParts[0].trim() !== "") {
        return subParts.slice(1).reduce(function (s, p) { return s - (Number(evalExpr(p)) || 0); }, Number(evalExpr(subParts[0])) || 0);
      }
      var mulParts = safeSplitTop(expr, "*");
      if (mulParts.length > 1) return mulParts.reduce(function (s, p) { return s * (Number(evalExpr(p)) || 0); }, 1);
      var divParts = safeSplitTop(expr, "/");
      if (divParts.length > 1 && !/^\/\//.test(expr)) {
        var denom = Number(evalExpr(divParts[1]));
        return denom === 0 ? "INF (0-a bölmə)" : (Number(evalExpr(divParts[0])) || 0) / denom;
      }
      var modParts = safeSplitTop(expr, "%");
      if (modParts.length > 1) return (Number(evalExpr(modParts[0])) || 0) % (Number(evalExpr(modParts[1])) || 1);
      return evalAtom(expr);
    }

    function evalCond(cond) {
      cond = cond.trim();
      var m = cond.match(/^(.+?)\s*(===|!==|==|!=|>=|<=|>|<)\s*(.+)$/);
      if (m) {
        var l = evalExpr(m[1]), r = evalExpr(m[3]), op = m[2];
        if (op === "===") return l === r;
        if (op === "!==") return l !== r;
        if (op === "==") return l == r;
        if (op === "!=") return l != r;
        if (op === ">=") return l >= r;
        if (op === "<=") return l <= r;
        if (op === ">") return l > r;
        if (op === "<") return l < r;
      }
      return Boolean(evalExpr(cond));
    }

    function execLine(line) {
      if (!line || line === "<?php" || line === "?>" || line.startsWith("//") || line.startsWith("/*")) return;
      var mHdr = line.match(/^header\(\s*['"](.+?)['"]\s*\)/);
      if (mHdr) { headers.push(mHdr[1]); return; }
      var mPrep = line.match(/prepare\(\s*['"](.+?)['"]\s*\)/);
      if (mPrep) { out.push("[PDO] Şablon hazırlandı: " + mPrep[1] + "\n"); return; }
      var mExec = line.match(/execute\(\s*\[(.+?)\]\s*\)/);
      if (mExec) { out.push("[PDO] Parametrlər təhlükəsiz bağlandı (SQLi bloklandı): " + interp(mExec[1]) + "\n"); return; }
      var mAssign = line.match(/^\$([a-zA-Z_]\w*)\s*=\s*(.+?);?$/);
      if (mAssign) { vars[mAssign[1]] = evalExpr(mAssign[2]); return; }
      var mEcho = line.match(/^echo\s+(.+?);?$/);
      if (mEcho) { out.push(String(evalExpr(mEcho[1]))); return; }
      var mDump = line.match(/^var_dump\(\s*(.+?)\s*\);?$/);
      if (mDump) {
        var val = evalExpr(mDump[1]), t = typeof val;
        if (Array.isArray(val)) out.push("array(" + val.length + ") [" + val.join(", ") + "]\n");
        else if (t === "string") out.push("string(" + val.length + ") \"" + val + "\"\n");
        else if (t === "number") out.push((Number.isInteger(val) ? "int(" : "float(") + val + ")\n");
        else if (t === "boolean") out.push("bool(" + (val ? "true" : "false") + ")\n");
        else if (val === null) out.push("NULL\n");
        else out.push(String(val) + "\n");
      }
    }

    function findMatchingBrace(startIdx, idxEnd) {
      var depth = 0;
      for (var k = startIdx; k < idxEnd; k++) {
        var t = lines[k].trim();
        var opens = (t.match(/\{/g) || []).length;
        var closes = (t.match(/\}/g) || []).length;
        depth += opens - closes;
        if (depth === 0) return k;
      }
      return -1;
    }

    function runBlock(idxStart, idxEnd) {
      var i = idxStart;
      while (i < idxEnd) {
        var ln = lines[i].trim();
        if (/^(while|for|switch|function|class)\b/.test(ln)) {
          out.push("[Simulyator xəbərdarlığı] '" + ln.split(/[\s(]/)[0] + "' konstruksiyası bu yüngül simulyatorda dəstəklənmir. Real icra üçün lokal 'php -S localhost:8000' istifadə et.\n");
          if (ln.indexOf("{") !== -1) {
            var skipEnd = findMatchingBrace(i, idxEnd);
            i = skipEnd !== -1 ? skipEnd + 1 : idxEnd;
          } else { i++; }
          continue;
        }
        var mFor = ln.match(/^foreach\s*\(\s*\$([a-zA-Z_]\w*)\s+as\s+\$([a-zA-Z_]\w*)\s*\)\s*\{$/);
        if (mFor) {
          var endF = findMatchingBrace(i, idxEnd);
          if (endF === -1) {
            out.push("[Sintaksis xətası] foreach bloku '}' ilə bağlanmayıb.\n");
            break;
          }
          var arr = Array.isArray(vars[mFor[1]]) ? vars[mFor[1]] : [];
          arr.forEach(function (item) {
            vars[mFor[2]] = item;
            runBlock(i + 1, endF);
          });
          i = endF + 1;
          continue;
        }
        var mIf = ln.match(/^if\s*\((.+)\)\s*\{$/);
        if (mIf) {
          var branches = [], curCond = mIf[1], curStart = i + 1, j = i + 1, depth = 1, closed = false;
          while (j < idxEnd) {
            var jl = lines[j].trim();
            if (depth === 1) {
              var mElseIf = jl.match(/^\}\s*elseif\s*\((.+)\)\s*\{$/);
              var mElse = /^\}\s*else\s*\{$/.test(jl);
              if (mElseIf) { branches.push({ cond: curCond, s: curStart, e: j }); curCond = mElseIf[1]; curStart = j + 1; j++; continue; }
              if (mElse) { branches.push({ cond: curCond, s: curStart, e: j }); curCond = null; curStart = j + 1; j++; continue; }
              if (jl === "}") { branches.push({ cond: curCond, s: curStart, e: j }); closed = true; break; }
            }
            depth += (jl.match(/\{/g) || []).length - (jl.match(/\}/g) || []).length;
            j++;
          }
          if (!closed) {
            out.push("[Sintaksis xətası] if bloku '}' ilə bağlanmayıb.\n");
            break;
          }
          for (var b = 0; b < branches.length; b++) {
            if (branches[b].cond === null || evalCond(branches[b].cond)) {
              runBlock(branches[b].s, branches[b].e);
              break;
            }
          }
          i = j + 1;
          continue;
        }
        execLine(ln);
        i++;
      }
    }

    runBlock(0, lines.length);
    var text = "";
    if (headers.length) text += "HTTP Headers:\n  " + headers.join("\n  ") + "\n\n";
    text += out.length ? out.join("") : "(Çıxış yoxdur — echo və ya var_dump əlavə edin)";
    return text;
  }

  function mountSimulator(host) {
    host.textContent = "";
    var active = TEMPLATES[0];
    var doneMap = {};

    var notice = document.createElement("div"); notice.className = "callout callout--note section-block";
    var np = document.createElement("p"); np.className = "callout__body";
    np.textContent = "Təkmilləşdirilmiş brauzerdaxili PHP simulyatoru — real PHP serveri icra etmir. Dəyişən, riyazi hesab (+ - * / %), if/elseif/else, massiv & foreach, trim/strlen/strtoupper/count, echo, var_dump, json_encode, htmlspecialchars, password_hash və PDO prepare/execute dəstəklənir.";
    notice.appendChild(np); host.appendChild(notice);

    var bar = document.createElement("div"); bar.className = "chip-bar"; bar.style.marginBottom = "12px";
    host.appendChild(bar);

    var layout = document.createElement("div"); layout.className = "grid grid--2"; layout.style.alignItems = "start";
    var left = document.createElement("div"); left.className = "stack";
    var lbl = document.createElement("label"); lbl.className = "xs muted"; lbl.style.fontWeight = "700"; lbl.textContent = "PHP kodu (nümunə redaktor)";
    var ta = document.createElement("textarea"); ta.className = "sandbox-editor"; ta.value = active.code; ta.style.minHeight = "240px";
    ta.setAttribute("aria-label", "PHP kodu redaktoru");
    var row = document.createElement("div"); row.className = "row-wrap";
    var runBtn = document.createElement("button"); runBtn.type = "button"; runBtn.className = "btn btn--primary"; runBtn.textContent = "İşə sal ▶";
    var rstBtn = document.createElement("button"); rstBtn.type = "button"; rstBtn.className = "btn btn--secondary"; rstBtn.textContent = "Sıfırla";
    row.appendChild(runBtn); row.appendChild(rstBtn);
    left.appendChild(lbl); left.appendChild(ta); left.appendChild(row);

    var right = document.createElement("div"); right.className = "stack";
    var outWrap = document.createElement("div"); outWrap.className = "stack"; outWrap.style.gap = "0";
    var chrome = document.createElement("div"); chrome.className = "preview-chrome";
    var dots = document.createElement("div"); dots.className = "window-dots"; dots.setAttribute("aria-hidden", "true");
    dots.appendChild(document.createElement("span")); dots.appendChild(document.createElement("span")); dots.appendChild(document.createElement("span"));
    var title = document.createElement("span"); title.className = "xs muted mono"; title.textContent = "php-output (simulyasiya)";
    chrome.appendChild(dots); chrome.appendChild(title);
    var outEl = document.createElement("div"); outEl.className = "sim-output"; outEl.setAttribute("aria-live", "polite");
    outWrap.appendChild(chrome); outWrap.appendChild(outEl);

    var chCard = document.createElement("div"); chCard.className = "card stack"; chCard.style.gap = "8px";
    var chTitle = document.createElement("h3"); chTitle.style.margin = "0";
    var chList = document.createElement("div"); chList.className = "stack"; chList.style.gap = "6px";
    chCard.appendChild(chTitle); chCard.appendChild(chList);
    right.appendChild(outWrap); right.appendChild(chCard);

    function renderChallenges(code, res) {
      var countDone = 0;
      chList.textContent = "";
      CHALLENGES.forEach(function (ch) {
        if (ch.test(code, res)) doneMap[ch.id] = true;
        if (doneMap[ch.id]) countDone++;
        var it = document.createElement("div"); it.className = "small";
        it.style.color = doneMap[ch.id] ? "var(--success)" : "var(--text-muted)";
        it.textContent = (doneMap[ch.id] ? "✓ " : "○ ") + ch.label;
        chList.appendChild(it);
      });
      chTitle.textContent = "Praktik PHP Tapşırıqları (" + countDone + " / " + CHALLENGES.length + ")";
    }

    function run() {
      var res = simulatePhp(ta.value);
      outEl.textContent = res;
      renderChallenges(ta.value, res);
    }
    function renderChips() {
      bar.textContent = "";
      TEMPLATES.forEach(function (tpl) {
        var b = document.createElement("button"); b.type = "button";
        b.className = "chip" + (tpl.id === active.id ? " is-active" : "");
        b.textContent = tpl.label;
        b.addEventListener("click", function () { active = tpl; ta.value = tpl.code; renderChips(); run(); });
        bar.appendChild(b);
      });
    }

    runBtn.addEventListener("click", run);
    rstBtn.addEventListener("click", function () { ta.value = active.code; run(); });
    renderChips();
    run();
    layout.appendChild(left); layout.appendChild(right);
    host.appendChild(layout);
  }

  PG.simulator = { simulatePhp: simulatePhp, mountSimulator: mountSimulator, TEMPLATES: TEMPLATES };
})();
