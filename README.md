<div align="center">
  <img src="assets/hero-php.svg" alt="PHP 8 Zero to Hero kod pəncərəsi illüstrasiyası" width="280">

  <h1>PHP 8 Zero to Hero — İnteraktiv Dərslik</h1>
  <p><strong>Sıfırdan başlayanlar üçün Azərbaycan dilində tam oflayn (<code>file://</code>) interaktiv PHP 8 dərsliyi: lüğət, 72 arayış qeydi, 180 test və brauzerdaxili çıxış simulyatoru.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/B%C3%B6lm%C9%99-8-8B5CF6?style=flat-square" alt="8 bölmə">
    <img src="https://img.shields.io/badge/D%C9%99rs-36-8B5CF6?style=flat-square" alt="36 dərs">
    <img src="https://img.shields.io/badge/Test-180-38BDF8?style=flat-square" alt="180 test">
    <img src="https://img.shields.io/badge/Aray%C4%B1%C5%9F-72-34D399?style=flat-square" alt="72 arayış">
    <img src="https://img.shields.io/badge/Oflayn-file%3A%2F%2F-0F172A?style=flat-square" alt="Oflayn file://">
    <img src="https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20JS-34D399?style=flat-square" alt="HTML CSS JS">
  </p>

  <p>
    <a href="#-%C9%99sas-imkanlar">İmkanlar</a> ·
    <a href="#-%C3%B6yr%C9%99nm%C9%99-yol-x%C9%99rit%C9%99si">Yol xəritəsi</a> ·
    <a href="#-layih%C9%99-strukturu">Struktur</a> ·
    <a href="#-ba%C5%9Flatmaq">Başlatmaq</a> ·
    <a href="#-klaviatura-q%C4%B1sayollar%C4%B1">Qısayollar</a> ·
    <a href="#-d%C9%99rslik-seriyas%C4%B1">Seriya</a>
  </p>
</div>

---

## ✨ Əsas imkanlar

| İmkan | Təsvir |
|---|---|
| **Tam 0-dan Hero-ya (36 dərs)** | *"PHP nədir və serverdə necə işləyir?"* mövzusundan **OOP, `enum`/`trait`, MVC/Router, PDO Transaction/JOIN, CSRF, `$_FILES`, cURL, PHPUnit və Docker Deploy**-a qədər. |
| **PHP Çıxış Simulyatoru (`#simulator`)** | Təhlükəsiz brauzerdaxili simulyator (`eval` yoxdur) — **9 hazır şablon**: *Salam & Dəyişən*, *Nöqtə (.) & Şərt*, *JSON API*, *PDO Təhlükəsiz Sorğu*, *XSS Qorunması*, *Parol Hash*. |
| **Sadə lüğət (Glossary)** | Hər dərsdə çətin terminlər (*Backend, Superglobal, XSS, CSRF, DSN, SQL Injection, CRUD, Backed Enum, Front Controller, PHP-FPM*) aydın dildə izah olunur. |
| **180 qarışdırılan test** | 36 × 5 sual, variantlar hər göstərişdə qarışdırılır, klaviaturada `1–4` işləyir. |
| **72 arayış qeydi (`#arayis`)** | Core, Web/OOP və DB/Auth kateqoriyaları + `Ctrl+K` / `/` sürətli axtarış palitrası. |
| **Müasir və əlçatan UI/UX** | Dark/Light tema, `320px → 1366px+` sıfır üfüqi overflow, bütün toxunma sahələri `≥ 48px`, `file://` tam oflayn dəstək. |

---

## 🗺️ Öyrənmə yol xəritəsi

```mermaid
flowchart LR
    S0["0. Sıfırdan<br/>(Dərs 1–2)"] --> B1["1. Dəyişən & Məntiq<br/>(Dərs 3–7)"]
    B1 --> B2["2. Massiv & Funksiya<br/>(Dərs 8–12)"]
    B2 --> B3["3. Veb & Təhlükəsizlik<br/>(Dərs 13–18)"]
    B3 --> B4["4. PHP 8 OOP<br/>(Dərs 19–20)"]
    B4 --> B5["5. PDO & Auth<br/>(Dərs 21–26)"]
    B5 --> B6["6. Deploy & Yol<br/>(Dərs 27–28)"]
    B6 --> B7["7. Hero Səviyyəsi<br/>(Dərs 29–36)"]
```

## 📊 Məzmun paylanması

```mermaid
pie showData
    title "PHP 8 Zero to Hero məzmunu"
    "Core dərslər (1–12)" : 12
    "Web & OOP (13–20)" : 8
    "DB, Auth & Deploy (21–28)" : 8
    "Hero dərsləri (29–36)" : 8
    "Arayış qeydləri (72)" : 72
```

## 🔒 Təhlükəsizlik axını (PDO & Auth)

```mermaid
flowchart TD
    Req["HTTP POST Sorğusu"] --> CSRF["CSRF yoxlaması (hash_equals)"]
    CSRF --> Val["filter_var / trim / finfo"]
    Val --> Prep["PDO prepare() — SQL ayrı"]
    Prep --> Exec["PDO execute() — Data ayrı (SQLi bloklanır)"]
    Exec --> Auth["password_verify() + session_regenerate_id(true)"]
    Auth --> Esc["htmlspecialchars() (XSS bloklanır)"]
```

---

## 📚 Tədris proqramı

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

---

## 🗂️ Layihə strukturu

```text
php_dersleri/
├── index.html             # Giriş səhifəsi (file:// ilə birbaşa açılır)
├── assets/
│   └── hero-php.svg       # Orijinal PHP kod pəncərəsi illüstrasiyası
├── css/                   # tokens, base, layout, components, animations, responsive
├── data/
│   ├── lessons-core.js    # Bölmə 0–2 (Dərs 1–12)
│   ├── lessons-web.js     # Bölmə 3–4 (Dərs 13–20)
│   ├── lessons-db.js      # Bölmə 5–6 (Dərs 21–28)
│   ├── lessons-hero.js    # Bölmə 7 (Dərs 29–36)
│   ├── reference.js       # 72 arayış qeydi
│   └── quizzes.js         # 180 test sualı
└── js/                    # app, router, search, simulator, quiz, progress, animations
```

---

## 🚀 Başlatmaq

```bash
git clone https://github.com/n4dlr/php_dersleri.git
cd php_dersleri
```

**`index.html`** faylını birbaşa istənilən müasir brauzerdə (`file://`) açın.

## ⌨️ Klaviatura qısayolları

| Qısayol | Fəaliyyət |
|---|---|
| <kbd>Ctrl+K</kbd> / <kbd>/</kbd> | Axtarış palitrası |
| <kbd>[</kbd> / <kbd>]</kbd> | Əvvəlki / Növbəti dərs |
| <kbd>s</kbd> | PHP Çıxış Simulyatoru |
| <kbd>1</kbd>–<kbd>4</kbd> | Mini testdə cavab seçimi |
| <kbd>?</kbd> | Qısayollar siyahısı |
| <kbd>Esc</kbd> | Açıq pəncərəni bağla |

> **Qeyd:** Simulyator real PHP serveri icra etmir — tədris məqsədli təhlükəsiz brauzerdaxili simulyasiyadır.

---

## ✅ Test, CI və Sənədlər

```bash
node scripts/validate.js
```

- **Avtomatik CI:** `.github/workflows/ci.yml` hər `push` və `pull_request`-də sintaksis, link, təhlükəsizlik (`eval`/`new Function`/`innerHTML`), quiz bütövlüyü və qarışdırma məntiqini yoxlayır.
- **Simulyator təkmilləşdirmələri:** riyazi hesab (`+ - * / %`), nested `if`/`elseif`/`else` və `foreach` (dərinlik sayğaclı parser), `trim`/`strlen`/`strtoupper`/`strtolower`/`count`, **9 şablon**, **5 avtomatik tapşırıq** və dəstəklənməyən konstruksiyalar (`while`/`for`/`switch`/`function`/`class`) üçün xəbərdarlıq.
- **Yaddaş:** `js/progress.js` — `SCHEMA_VERSION = 2`, `exportData()` / `importData()`, prototype-pollution qoruması və in-memory fallback.
- **Əlavə sənədlər:** [AUDIT_REPORT.md](AUDIT_REPORT.md) · [TESTING.md](TESTING.md) · [SECURITY.md](SECURITY.md) · [ARCHITECTURE.md](ARCHITECTURE.md) · [CHANGELOG.md](CHANGELOG.md)

---

## 🔗 Dərslik seriyası

| Layihə | Mövzu | Həcmi |
|---|---|---|
| **[html_css_js_dersleri](https://github.com/n4dlr/html_css_js_dersleri)** | Frontend (HTML5, CSS3, JS ES6+) | 38 dərs · 190 test · 72 arayış |
| **[php_dersleri](https://github.com/n4dlr/php_dersleri)** | Backend (PHP 8, OOP, PDO, Təhlükəsizlik) | 36 dərs · 180 test · 72 arayış |
| **[Docker-Dersliyi](https://github.com/n4dlr/Docker-Dersliyi)** | Konteynerlər (Docker, Compose, CI/CD) | 46 dərs · 230 test · 121 komanda |
| **[linux_dersleri](https://github.com/n4dlr/linux_dersleri)** | Sistem & Terminal (Linux, Bash, Admin) | 32 dərs · 171 test · 106 arayış |
