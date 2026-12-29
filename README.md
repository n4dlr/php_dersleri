<div align="center">
  <img src="assets/hero-php.svg" alt="PHP 8 Zero to Hero kod pəncərəsi" width="300">

  <h1>🐘 Sıfırdan PHP 8 — Təhlükəsiz Backend Qur!</h1>
  <p><strong>Heç bir server qurmadan brauzerdə (<code>file://</code>) aç, müasir PHP 8-i öyrən, 9 şablonu canlı sına və real təhlükəsizlik vərdişləri qazan.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/D%C9%99rs-36-8B5CF6?style=for-the-badge" alt="36 dərs">
    <img src="https://img.shields.io/badge/Test-180-38BDF8?style=for-the-badge" alt="180 test">
    <img src="https://img.shields.io/badge/Aray%C4%B1%C5%9F-72-34D399?style=for-the-badge" alt="72 arayış">
    <img src="https://img.shields.io/badge/%C5%9Eablon-9-F59E0B?style=for-the-badge" alt="9 şablon">
    <img src="https://img.shields.io/badge/Oflayn-100%25-0F172A?style=for-the-badge" alt="100% Oflayn">
  </p>

  <p>
    <em>PHP 8.x · SQLi/XSS/CSRF qorunması · PDO · MVC · PHPUnit · 100% Azərbaycan dilində</em>
  </p>
</div>

---

## 🎯 Bir baxışda: Nə yazmağı öyrənəcəksən?

```php
<?php
// Təhlükəsiz, müasir PHP 8 — SQL Injection və XSS-ə yer yoxdur!
if (!hash_equals($_SESSION['csrf'] ?? '', $_POST['csrf'] ?? '')) {
    http_response_code(403);
    exit('CSRF xətası');
}

$stmt = $pdo->prepare('SELECT id, name FROM users WHERE email = :email');
$stmt->execute(['email' => trim($_POST['email'] ?? '')]);
$user = $stmt->fetch();

echo htmlspecialchars($user['name'] ?? 'Qonaq', ENT_QUOTES, 'UTF-8');
```

> **"Əvvəl təməl və təhlükəsizlik, sonra Laravel."** — Bu dərsliyi bitirdikdə təmiz PHP 8, OOP, `enum`/`trait`, MVC/Router, PDO Transaction/`JOIN`, `$_FILES` MIME yoxlaması, cURL və PHPUnit artıq sənə doğma gələcək.

---

## ⚡ Niyə oxumaq maraqlıdır?

| İmkan | Təsvir |
|---|---|
| 🧪 **Lexer əsaslı PHP Simulyatoru** | Real `tokenizePhp` lexer — dəyişən, riyazi hesab (`+ - * / %`), **nested `if`/`elseif`/`else` və `foreach`**, string funksiyaları, `json_encode`, `htmlspecialchars`, `password_hash`, PDO `prepare`/`execute` — **9 hazır şablon** və **5 avtomatik tapşırıq** |
| 📖 **Sadə lüğət (Glossary)** | Çətin terminlər (*Superglobal, XSS, CSRF, DSN, SQL Injection, CRUD, Backed Enum, Front Controller, PHP-FPM*) gündəlik bənzətmələrlə izah edilir |
| 🧠 **180 qarışdırılan test** | 36 × 5 sual, hər cəhddə variantlar qarışdırılır, klaviaturada `1–4` işləyir |
| 🔎 **72 arayış qeydi (`Ctrl+K`)** | Axtar, oxu, 1 kliklə kopyala |
| 💾 **Export / Import Yaddaş** | Versiyalanmış `localStorage` (`SCHEMA_VERSION = 2`) + təhlükəsiz JSON yedəkləmə |

---

## 🔒 Təhlükəsiz Backend Axını

```mermaid
flowchart TD
    Req["HTTP POST Sorğusu"] --> CSRF["CSRF yoxlaması (hash_equals)"]
    CSRF --> Val["filter_var / trim / finfo MIME"]
    Val --> Prep["PDO prepare() — SQL ayrı"]
    Prep --> Exec["PDO execute() — Data ayrı (SQLi bloklanır)"]
    Exec --> Auth["password_verify() + session_regenerate_id(true)"]
    Auth --> Esc["htmlspecialchars() (XSS bloklanır)"]
```

<details>
<summary><strong>📚 Tam tədris proqramını aç (8 bölmə, 36 dərs)</strong></summary>

| Bölmə | Dərslər | Əsas mövzular |
|---|---|---|
| 0. Sıfırdan Başlanğıc | 1–2 | Serverdə PHP, sintaksis, `echo`, `var_dump` |
| 1. Dəyişənlər və Məntiq | 3–7 | Tiplər, string/operatorlar, `if`, PHP 8 `match`, döngülər |
| 2. Massivlər və Funksiyalar | 8–12 | Associative massivlər, `map`/`filter`, `strict_types`, `require`, scope |
| 3. Veb, Formalar & Təhlükəsizlik | 13–18 | `$_GET`/`$_POST`, XSS/Validation, Session/Cookie, Fayllar, JSON API, `DateTimeImmutable` |
| 4. Obyekt Yönümlü PHP (OOP) | 19–20 | Class/Object, `readonly`, Inheritance, Interface |
| 5. Database (PDO) & Auth | 21–26 | Namespace/Composer, `try`/`catch`, PDO, Prepared Statements, CRUD, `password_hash` |
| 6. Təcrübə və Hero Yolu | 27–28 | PHP-FPM + Nginx + Docker Deploy, Laravel yolu |
| 7. Hero Səviyyəsi (Real Tətbiq) | 29–36 | `php -S`, `$_FILES`/`finfo`, CSRF/`.env`, `enum`/`trait`/`abstract`, Router & MVC, Transaction/`JOIN`/Pagination, cURL, PSR-12 & PHPUnit |

</details>

---

## 🚀 2 addımda başla

```bash
git clone https://github.com/n4dlr/php_dersleri.git
cd php_dersleri
```

**`index.html`** faylını istənilən brauzerdə aç!

## ✅ Keyfiyyət və Yoxlama (Phase 2)

```bash
node scripts/validate.js
```

- **PHP Lexer/Parser testləri:** `12 / 12 PASS` (nested `if`/`foreach`, string/comment daxilində `{`/`}`, escape olunmuş dırnaq, çoxsətirli string)
- **Quiz & statik validator (`validation-report.json`):** `36` dərs, `180` sual, `0` xəta
- **Playwright Chromium:** `320px → 1920px`, `0` console xətası, `0` overflow
- **Sənədlər:** [AUDIT_REPORT.md](AUDIT_REPORT.md) · [TESTING.md](TESTING.md) · [SECURITY.md](SECURITY.md) · [ARCHITECTURE.md](ARCHITECTURE.md) · [CHANGELOG.md](CHANGELOG.md)

> **Qeyd:** Brauzer simulyatoru real PHP serveri icra etmir (`eval` yoxdur). Real MySQL, `$_SESSION` və `$_FILES` üçün Dərs 29-da `php -S localhost:8000` izah olunur.

---

## 🔗 Tam Full-Stack & DevOps Dərslik Seriyası

| Sıra | Layihə | Nə öyrənirsən? | Həcmi |
|---|---|---|---|
| 1 | **[linux_dersleri](https://github.com/n4dlr/linux_dersleri)** | Terminal, Bash, Fayl sistemi, Server Admin | 32 dərs · 171 test · 106 arayış |
| 2 | **[html_css_js_dersleri](https://github.com/n4dlr/html_css_js_dersleri)** | HTML5, CSS3, JS ES6+, Canlı Sandbox | 38 dərs · 190 test · 72 arayış |
| 3 | **[php_dersleri](https://github.com/n4dlr/php_dersleri)** | PHP 8, OOP, PDO, Təhlükəsizlik, MVC | 36 dərs · 180 test · 72 arayış |
| 4 | **[Docker-Dersliyi](https://github.com/n4dlr/Docker-Dersliyi)** | Docker, Compose, Swarm, CI/CD, HTTPS | 46 dərs · 230 test · 121 komanda |
