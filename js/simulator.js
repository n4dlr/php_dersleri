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
      id: "concat",
      label: "Nöqtə (.) & Şərt",
      code: "<?php\n$bal = 85;\n$status = \"Keçdi\";\necho \"Nəticə: \" . $status . \"\\n\";\necho \"Bal: $bal\";"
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

  function escapeHtmlDemo(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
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

    function evalExpr(expr) {
      expr = (expr || "").trim().replace(/;$/, "");
      var mHtml = expr.match(/^htmlspecialchars\(\s*\$([a-zA-Z_]\w*)/);
      if (mHtml) return escapeHtmlDemo(vars[mHtml[1]] !== undefined ? vars[mHtml[1]] : "");
      if (/^password_hash\(/.test(expr)) return "$2y$10$simHashDemoValueForLearningOnly92xK";
      var mJson = expr.match(/^json_encode\(\s*\[(.+)\]/);
      if (mJson) {
        var obj = {};
        mJson[1].split(",").forEach(function (pair) {
          var kv = pair.split("=>");
          if (kv.length === 2) {
            var k = kv[0].trim().replace(/^['"]|['"]$/g, "");
            var vRaw = kv[1].trim();
            var v = vRaw.startsWith("$") ? (vars[vRaw.slice(1)] !== undefined ? vars[vRaw.slice(1)] : null) : vRaw.replace(/^['"]|['"]$/g, "");
            obj[k] = v;
          }
        });
        return JSON.stringify(obj);
      }
      if (expr.indexOf(".") !== -1 && !/^\d+\.\d+$/.test(expr)) {
        return expr.split(".").map(function (part) {
          var p = part.trim();
          if (/^"[\s\S]*"$/.test(p)) return interp(p.slice(1, -1));
          if (/^'[\s\S]*'$/.test(p)) return p.slice(1, -1).replace(/\\n/g, "\n");
          if (/^\$[a-zA-Z_]\w*$/.test(p)) return vars[p.slice(1)] !== undefined ? String(vars[p.slice(1)]) : "";
          return p;
        }).join("");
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

    lines.forEach(function (ln) {
      var line = ln.trim();
      if (!line || line === "<?php" || line === "?>" || line.startsWith("//") || line.startsWith("/*")) return;

      var mHdr = line.match(/^header\(\s*['"](.+?)['"]\s*\)/);
      if (mHdr) { headers.push(mHdr[1]); return; }

      var mPrep = line.match(/prepare\(\s*['"](.+?)['"]\s*\)/);
      if (mPrep) {
        out.push("[PDO] Şablon hazırlandı: " + mPrep[1] + "\n");
        return;
      }
      var mExec = line.match(/execute\(\s*\[(.+?)\]\s*\)/);
      if (mExec) {
        out.push("[PDO] Parametrlər təhlükəsiz bağlandı (SQLi bloklandı): " + interp(mExec[1]) + "\n");
        return;
      }

      var mAssign = line.match(/^\$([a-zA-Z_]\w*)\s*=\s*(.+?);?$/);
      if (mAssign) {
        vars[mAssign[1]] = evalExpr(mAssign[2]);
        return;
      }

      var mEcho = line.match(/^echo\s+(.+?);?$/);
      if (mEcho) {
        out.push(String(evalExpr(mEcho[1])));
        return;
      }

      var mDump = line.match(/^var_dump\(\s*(.+?)\s*\);?$/);
      if (mDump) {
        var val = evalExpr(mDump[1]);
        var t = typeof val;
        if (t === "string") out.push("string(" + val.length + ") \"" + val + "\"\n");
        else if (t === "number") out.push((Number.isInteger(val) ? "int(" : "float(") + val + ")\n");
        else if (t === "boolean") out.push("bool(" + (val ? "true" : "false") + ")\n");
        else if (val === null) out.push("NULL\n");
        else out.push(String(val) + "\n");
      }
    });

    var text = "";
    if (headers.length) text += "HTTP Headers:\n  " + headers.join("\n  ") + "\n\n";
    text += out.length ? out.join("") : "(Çıxış yoxdur — echo və ya var_dump əlavə edin)";
    return text;
  }

  function mountSimulator(host) {
    host.textContent = "";
    var active = TEMPLATES[0];

    var notice = document.createElement("div"); notice.className = "callout callout--note section-block";
    var np = document.createElement("p"); np.className = "callout__body";
    np.textContent = "Bu brauzerdaxili PHP simulyatorudur — real PHP serveri icra etmir. Dəyişən, echo, var_dump, (.) birləşdirmə, json_encode, htmlspecialchars, password_hash və PDO prepare/execute sınaqlarını dəstəkləyir.";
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

    var right = document.createElement("div"); right.className = "stack"; right.style.gap = "0";
    var chrome = document.createElement("div"); chrome.className = "preview-chrome";
    var dots = document.createElement("div"); dots.className = "window-dots"; dots.setAttribute("aria-hidden", "true");
    dots.appendChild(document.createElement("span")); dots.appendChild(document.createElement("span")); dots.appendChild(document.createElement("span"));
    var title = document.createElement("span"); title.className = "xs muted mono"; title.textContent = "php-output (simulyasiya)";
    chrome.appendChild(dots); chrome.appendChild(title);
    var outEl = document.createElement("div"); outEl.className = "sim-output"; outEl.setAttribute("aria-live", "polite");
    right.appendChild(chrome); right.appendChild(outEl);

    function run() { outEl.textContent = simulatePhp(ta.value); }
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

  PG.simulator = { simulatePhp: simulatePhp, mountSimulator: mountSimulator };
})();
