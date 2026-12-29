/* Interactive PHP 8 Output Simulator — Lexer-based (safe client-side, NO real PHP execution, NO eval) */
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

  var KEYWORDS = { "if": 1, "elseif": 1, "else": 1, "foreach": 1, "as": 1, "echo": 1, "while": 1, "for": 1, "switch": 1, "function": 1, "class": 1, "return": 1, "true": 1, "false": 1, "null": 1 };

  function escapeHtmlDemo(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }

  /* Safe character-by-character PHP lexer (ignores braces inside strings/comments) */
  function tokenizePhp(src) {
    var tokens = [];
    var i = 0, n = src.length, line = 1;
    while (i < n) {
      var ch = src[i], next = src[i + 1];
      if (ch === "\n") { line++; i++; continue; }
      if (/\s/.test(ch)) { i++; continue; }
      /* PHP open/close tags */
      if (src.slice(i, i + 5) === "<?php") { i += 5; continue; }
      if (ch === "?" && next === ">") { i += 2; continue; }
      /* Single-line comments */
      if ((ch === "/" && next === "/") || ch === "#") {
        var s = i;
        while (i < n && src[i] !== "\n") i++;
        tokens.push({ type: "comment", value: src.slice(s, i), line: line });
        continue;
      }
      /* Multi-line comments */
      if (ch === "/" && next === "*") {
        var ms = i; i += 2;
        while (i < n && !(src[i] === "*" && src[i + 1] === "/")) {
          if (src[i] === "\n") line++;
          i++;
        }
        i += 2;
        tokens.push({ type: "comment", value: src.slice(ms, i), line: line });
        continue;
      }
      /* Strings (single or double quoted, handles escapes & multiline) */
      if (ch === "'" || ch === "\"") {
        var quote = ch, startLine = line, raw = ch; i++;
        while (i < n) {
          var c = src[i];
          if (c === "\n") line++;
          raw += c;
          if (c === "\\" && i + 1 < n) {
            i++;
            if (src[i] === "\n") line++;
            raw += src[i];
          } else if (c === quote) {
            i++;
            break;
          }
          i++;
        }
        tokens.push({ type: "string", quote: quote, value: raw, line: startLine });
        continue;
      }
      /* Variables */
      if (ch === "$" && /[a-zA-Z_]/.test(next || "")) {
        var vs = i; i++;
        while (i < n && /[a-zA-Z0-9_]/.test(src[i])) i++;
        tokens.push({ type: "variable", value: src.slice(vs, i), line: line });
        continue;
      }
      /* Numbers */
      if (/[0-9]/.test(ch)) {
        var ns = i;
        while (i < n && /[0-9.]/.test(src[i])) i++;
        tokens.push({ type: "number", value: src.slice(ns, i), line: line });
        continue;
      }
      /* Identifiers & Keywords */
      if (/[a-zA-Z_]/.test(ch)) {
        var is = i;
        while (i < n && /[a-zA-Z0-9_]/.test(src[i])) i++;
        var id = src.slice(is, i);
        tokens.push({ type: KEYWORDS[id] ? "keyword" : "identifier", value: id, line: line });
        continue;
      }
      if (ch === "{" || ch === "}") { tokens.push({ type: "brace", value: ch, line: line }); i++; continue; }
      if (ch === "(" || ch === ")") { tokens.push({ type: "paren", value: ch, line: line }); i++; continue; }
      if (ch === "[" || ch === "]") { tokens.push({ type: "bracket", value: ch, line: line }); i++; continue; }
      if (ch === ";") { tokens.push({ type: "semicolon", value: ";", line: line }); i++; continue; }
      /* Multi-char operators */
      var three = src.slice(i, i + 3);
      if (three === "===" || three === "!==") { tokens.push({ type: "operator", value: three, line: line }); i += 3; continue; }
      var two = src.slice(i, i + 2);
      if (two === "==" || two === "!=" || two === ">=" || two === "<=" || two === "=>" || two === "->" || two === "&&" || two === "||") {
        tokens.push({ type: "operator", value: two, line: line }); i += 2; continue;
      }
      tokens.push({ type: "operator", value: ch, line: line });
      i++;
    }
    return tokens;
  }

  /* Match braces using real lexer tokens only (ignores braces in strings/comments) */
  function findMatchingBraceToken(tokens, openIdx) {
    var depth = 0;
    for (var i = openIdx; i < tokens.length; i++) {
      if (tokens[i].type === "brace") {
        if (tokens[i].value === "{") depth++;
        else if (tokens[i].value === "}") {
          depth--;
          if (depth === 0) return i;
        }
      }
    }
    return -1;
  }

  function findMatchingParenToken(tokens, openIdx) {
    var depth = 0;
    for (var i = openIdx; i < tokens.length; i++) {
      if (tokens[i].type === "paren") {
        if (tokens[i].value === "(") depth++;
        else if (tokens[i].value === ")") {
          depth--;
          if (depth === 0) return i;
        }
      }
    }
    return -1;
  }

  function joinTokenValues(tokens, start, end) {
    var parts = [];
    for (var i = start; i < end; i++) {
      parts.push(tokens[i].value);
    }
    return parts.join(" ");
  }

  function safeSplitTop(str, sep) {
    var parts = [], cur = "", q = null, depth = 0;
    for (var i = 0; i < str.length; i++) {
      var ch = str[i];
      if (q) {
        cur += ch;
        if (ch === "\\" && i + 1 < str.length) { cur += str[++i]; continue; }
        if (ch === q) q = null;
      } else if (ch === "\"" || ch === "'") { q = ch; cur += ch; }
      else if (ch === "(" || ch === "[") { depth++; cur += ch; }
      else if (ch === ")" || ch === "]") { depth = Math.max(0, depth - 1); cur += ch; }
      else if (ch === sep && depth === 0) { parts.push(cur); cur = ""; }
      else cur += ch;
    }
    parts.push(cur);
    return parts;
  }

  function unescapeString(raw, quote, vars) {
    var inner = raw.slice(1, -1);
    var res = "";
    for (var i = 0; i < inner.length; i++) {
      var c = inner[i];
      if (c === "\\" && i + 1 < inner.length) {
        var nx = inner[++i];
        if (nx === "n" && quote === "\"") res += "\n";
        else if (nx === "t" && quote === "\"") res += "\t";
        else if (nx === quote || nx === "\\") res += nx;
        else res += "\\" + nx;
      } else {
        res += c;
      }
    }
    if (quote === "\"") {
      res = res.replace(/\$([a-zA-Z_][a-zA-Z0-9_]*)/g, function (_, name) {
        return Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : "";
      });
    }
    return res;
  }

  function simulatePhp(raw) {
    var vars = {};
    var out = [];
    var headers = [];
    var allTokens = tokenizePhp(raw || "").filter(function (t) { return t.type !== "comment"; });

    function evalAtom(expr) {
      expr = (expr || "").trim().replace(/;$/, "");
      while (expr[0] === "(" && expr[expr.length - 1] === ")") {
        var inner = expr.slice(1, -1).trim();
        var d = 0, balanced = true, q = null;
        for (var i = 0; i < inner.length; i++) {
          var ch = inner[i];
          if (q) { if (ch === "\\") { i++; continue; } if (ch === q) q = null; continue; }
          if (ch === "'" || ch === "\"") { q = ch; continue; }
          if (ch === "(") d++;
          else if (ch === ")") { d--; if (d < 0) { balanced = false; break; } }
        }
        if (balanced && d === 0) expr = inner; else break;
      }

      var mHtml = expr.match(/^htmlspecialchars\s*\(\s*([^,)]+)/);
      if (mHtml) return escapeHtmlDemo(evalExpr(mHtml[1]));
      if (/^password_hash\s*\(/.test(expr)) return "$2y$10$simHashDemoValueForLearningOnly92xK";
      var mCount = expr.match(/^count\s*\(\s*([^)]+)\s*\)$/);
      if (mCount) { var cv = evalExpr(mCount[1]); return Array.isArray(cv) ? cv.length : 0; }
      var mLen = expr.match(/^strlen\s*\(\s*([^)]+)\s*\)$/);
      if (mLen) return String(evalExpr(mLen[1])).length;
      var mUp = expr.match(/^strtoupper\s*\(\s*([^)]+)\s*\)$/);
      if (mUp) return String(evalExpr(mUp[1])).toUpperCase();
      var mLo = expr.match(/^strtolower\s*\(\s*([^)]+)\s*\)$/);
      if (mLo) return String(evalExpr(mLo[1])).toLowerCase();
      var mTr = expr.match(/^trim\s*\(\s*([^)]+)\s*\)$/);
      if (mTr) return String(evalExpr(mTr[1])).trim();

      var mJson = expr.match(/^json_encode\s*\(\s*\[([\s\S]+)\]/);
      if (mJson) {
        var obj = {};
        safeSplitTop(mJson[1], ",").forEach(function (pair) {
          var kv = pair.split("=>");
          if (kv.length === 2) {
            var k = String(evalExpr(kv[0].trim()));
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
      if (/^"[\s\S]*"$/.test(expr)) return unescapeString(expr, "\"", vars);
      if (/^'[\s\S]*'$/.test(expr)) return unescapeString(expr, "'", vars);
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

    function execStatementTokens(stmtToks) {
      if (!stmtToks.length) return;
      var line = joinTokenValues(stmtToks, 0, stmtToks.length)
        .replace(/\s*\(\s*/g, "(").replace(/\s*\)\s*/g, ")")
        .replace(/\s*,\s*/g, ", ")
        .replace(/\s*->\s*/g, "->")
        .replace(/\s*=>\s*/g, " => ")
        .replace(/\s*\[\s*/g, "[").replace(/\s*\]\s*/g, "]");

      if (/^header\s*\(/.test(line)) {
        var mh = line.match(/^header\(\s*(['"][\s\S]+['"])\s*\)$/);
        if (mh) headers.push(unescapeString(mh[1], mh[1][0], vars));
        return;
      }
      if (stmtToks.some(function (t) { return t.value === "prepare"; })) {
        var mp = line.match(/prepare\(\s*(['"][\s\S]+['"])\s*\)/);
        if (mp) { out.push("[PDO] Şablon hazırlandı: " + unescapeString(mp[1], mp[1][0], vars) + "\n"); return; }
      }
      if (stmtToks.some(function (t) { return t.value === "execute"; })) {
        var me = line.match(/execute\(\s*\[([\s\S]+)\]\s*\)/);
        if (me) { out.push("[PDO] Parametrlər təhlükəsiz bağlandı (SQLi bloklandı): " + me[1] + "\n"); return; }
      }
      if (stmtToks[0].type === "variable" && stmtToks[1] && stmtToks[1].value === "=") {
        var varName = stmtToks[0].value.slice(1);
        var rhs = joinTokenValues(stmtToks, 2, stmtToks.length);
        vars[varName] = evalExpr(rhs);
        return;
      }
      if (stmtToks[0].type === "keyword" && stmtToks[0].value === "echo") {
        var eExpr = joinTokenValues(stmtToks, 1, stmtToks.length);
        out.push(String(evalExpr(eExpr)));
        return;
      }
      if (stmtToks[0].type === "identifier" && stmtToks[0].value === "var_dump") {
        var innerDump = joinTokenValues(stmtToks, 2, stmtToks.length - 1);
        var val = evalExpr(innerDump), tp = typeof val;
        if (Array.isArray(val)) out.push("array(" + val.length + ") [" + val.join(", ") + "]\n");
        else if (tp === "string") out.push("string(" + val.length + ") \"" + val + "\"\n");
        else if (tp === "number") out.push((Number.isInteger(val) ? "int(" : "float(") + val + ")\n");
        else if (tp === "boolean") out.push("bool(" + (val ? "true" : "false") + ")\n");
        else if (val === null) out.push("NULL\n");
        else out.push(String(val) + "\n");
        return;
      }
      out.push("[Sintaksis xətası / dəstəklənməyən ifadə] Sətir " + stmtToks[0].line + ": " + line + "\n");
    }

    function runTokens(tokens, start, end) {
      var i = start;
      while (i < end) {
        var tok = tokens[i];
        if (tok.type === "semicolon") { i++; continue; }

        /* Unsupported block/statement keywords */
        if (tok.type === "keyword" && /^(while|for|switch|function|class|return)$/.test(tok.value)) {
          out.push("[Simulyator xəbərdarlığı] '" + tok.value + "' konstruksiyası bu yüngül simulyatorda dəstəklənmir (sətir " + tok.line + "). Real icra üçün lokal 'php -S localhost:8000' istifadə et.\n");
          var bIdx = -1;
          for (var s = i + 1; s < end; s++) {
            if (tokens[s].type === "brace" && tokens[s].value === "{") { bIdx = s; break; }
            if (tokens[s].type === "semicolon") { i = s + 1; bIdx = -2; break; }
          }
          if (bIdx >= 0) {
            var skipEnd = findMatchingBraceToken(tokens, bIdx);
            i = skipEnd !== -1 ? skipEnd + 1 : end;
          } else if (bIdx === -1) break;
          continue;
        }

        /* foreach ($arr as $item) { ... } */
        if (tok.type === "keyword" && tok.value === "foreach") {
          var pOpen = i + 1;
          var pClose = tokens[pOpen] && tokens[pOpen].value === "(" ? findMatchingParenToken(tokens, pOpen) : -1;
          var braceOpen = pClose !== -1 ? pClose + 1 : -1;
          var braceClose = (braceOpen !== -1 && tokens[braceOpen] && tokens[braceOpen].value === "{") ? findMatchingBraceToken(tokens, braceOpen) : -1;
          if (pClose === -1 || braceClose === -1) {
            out.push("[Sintaksis xətası] foreach bloku düzgün bağlanmayıb (sətir " + tok.line + ").\n");
            break;
          }
          var arrTok = tokens[pOpen + 1], asTok = tokens[pOpen + 2], itemTok = tokens[pOpen + 3];
          if (!arrTok || arrTok.type !== "variable" || !asTok || asTok.value !== "as" || !itemTok || itemTok.type !== "variable") {
            out.push("[Sintaksis xətası] foreach ($arr as $item) formatı gözlənilir (sətir " + tok.line + ").\n");
            i = braceClose + 1;
            continue;
          }
          var arrVal = Array.isArray(vars[arrTok.value.slice(1)]) ? vars[arrTok.value.slice(1)] : [];
          arrVal.forEach(function (item) {
            vars[itemTok.value.slice(1)] = item;
            runTokens(tokens, braceOpen + 1, braceClose);
          });
          i = braceClose + 1;
          continue;
        }

        /* if (...) { ... } elseif (...) { ... } else { ... } */
        if (tok.type === "keyword" && tok.value === "if") {
          var branches = [], cursor = i, syntaxErr = false;
          while (cursor < end) {
            var kw = tokens[cursor];
            if (kw.value === "if" || kw.value === "elseif") {
              var po = cursor + 1;
              var pc = tokens[po] && tokens[po].value === "(" ? findMatchingParenToken(tokens, po) : -1;
              var bo = pc !== -1 ? pc + 1 : -1;
              var bc = (bo !== -1 && tokens[bo] && tokens[bo].value === "{") ? findMatchingBraceToken(tokens, bo) : -1;
              if (pc === -1 || bc === -1) {
                out.push("[Sintaksis xətası] " + kw.value + " bloku düzgün bağlanmayıb (sətir " + kw.line + ").\n");
                syntaxErr = true;
                break;
              }
              branches.push({ cond: joinTokenValues(tokens, po + 1, pc), s: bo + 1, e: bc });
              cursor = bc + 1;
            } else if (kw.value === "else") {
              var ebo = cursor + 1;
              var ebc = (tokens[ebo] && tokens[ebo].value === "{") ? findMatchingBraceToken(tokens, ebo) : -1;
              if (ebc === -1) {
                out.push("[Sintaksis xətası] else bloku düzgün bağlanmayıb (sətir " + kw.line + ").\n");
                syntaxErr = true;
                break;
              }
              branches.push({ cond: null, s: ebo + 1, e: ebc });
              cursor = ebc + 1;
              break;
            } else break;
          }
          if (syntaxErr) break;
          for (var b = 0; b < branches.length; b++) {
            if (branches[b].cond === null || evalCond(branches[b].cond)) {
              runTokens(tokens, branches[b].s, branches[b].e);
              break;
            }
          }
          i = cursor;
          continue;
        }

        /* Collect statement up to semicolon */
        var stEnd = i;
        while (stEnd < end && tokens[stEnd].type !== "semicolon") {
          if (tokens[stEnd].type === "brace") break;
          stEnd++;
        }
        if (stEnd === i && tokens[i].type === "brace") {
          out.push("[Sintaksis xətası] Gözlənilməyən '" + tokens[i].value + "' (sətir " + tokens[i].line + ").\n");
          i++;
          continue;
        }
        execStatementTokens(tokens.slice(i, stEnd));
        i = stEnd < end && tokens[stEnd].type === "semicolon" ? stEnd + 1 : stEnd;
      }
    }

    runTokens(allTokens, 0, allTokens.length);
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
    np.textContent = "Lexer əsaslı brauzerdaxili PHP simulyatoru — real PHP serveri icra etmir. Dəyişən, riyazi hesab (+ - * / %), if/elseif/else (nested daxil), massiv & foreach, trim/strlen/strtoupper/strtolower/count, echo, var_dump, json_encode, htmlspecialchars, password_hash və PDO prepare/execute dəstəklənir.";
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

  PG.simulator = { simulatePhp: simulatePhp, tokenizePhp: tokenizePhp, mountSimulator: mountSimulator, TEMPLATES: TEMPLATES };
})();
