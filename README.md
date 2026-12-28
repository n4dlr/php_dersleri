<div align="center">
  <img src="assets/hero-php.svg" alt="PHP Zero to Hero kod pəncərəsi illüstrasiyası" width="280">

  <h1>🐘 PHP 8 — Zero to Hero İnteraktiv Dərsliyi</h1>
  <p><strong>Sıfırdan başlayanlar üçün Azərbaycan dilində tam oflayn (<code>file://</code>) interaktiv PHP 8 dərsliyi, lüğət, 54 arayış qeydi və brauzerdaxili çıxış simulyatoru.</strong></p>

  <p>
    <strong>7 bölmə</strong> · <strong>28 dərs (0-dan Hero-ya)</strong> · <strong>140 qarışdırılan test</strong> · <strong>54 arayış qeydi</strong> · <strong>PHP Simulyatoru</strong>
  </p>

  <p>
    <em>Framework yoxdur · Backend yoxdur · Build addımı yoxdur · Xarici CDN yoxdur · Orijinal SVG qrafika</em>
  </p>
</div>

---

## ✨ Əsas imkanlar

- **Tam 0-dan başlanğıc:** *"PHP nədir və serverdə necə işləyir?"* dərsindən başlayıb **OOP, PDO/MySQL, SQLi/XSS təhlükəsizliyi, `password_hash` və Docker Deploy**-a qədər aparır.
- **Yeni terminlər (Sadə lüğət):** Hər dərsdə çətin terminlər (*Backend, var_dump, Concatenation, Superglobal, XSS, HttpOnly, REST API, DSN, SQL Injection, CRUD, PHP-FPM*) aydın izah olunur.
- **PHP Çıxış Simulyatoru (`#simulator`):** Təhlükəsiz, brauzerdaxili simulyator (`eval` yoxdur; real PHP serveri icra etmir) — 6 hazır şablon (*Salam & Dəyişən*, *Nöqtə (.) & Şərt*, *JSON API*, *PDO Təhlükəsiz Sorğu*, *XSS Qorunması*, *Parol Hash*).
- **140 qarışdırılan test sualı:** Hər dərsdə 5 sual, variantlar hər cəhddə qarışdırılır, klaviaturada `1–4` işləyir.
- **54 arayış qeydi (`#arayis`):** Core (18), Web & OOP (18), DB & Auth (18) + `Ctrl+K` / `/` axtarış palitrası.
- **Müasir UI/UX:** Ambient grid fonu, glassmorphic sticky header, track rəng zolaqları (**Core**, **Web**, **DB**), breadcrumb, pəncərə çərçivəli simulyator, `320px → 1366px+` sıfır overflow, bütün toxunma sahələri `≥ 48px`, Dark/Light tema.

---

## 🗺️ Öyrənmə yol xəritəsi (7 bölmə, 28 dərs)

```mermaid
flowchart LR
    S0["0. Sıfırdan<br/>(Dərs 1–2)"] --> B1["1. Dəyişən & Məntiq<br/>(Dərs 3–7)"]
    B1 --> B2["2. Massiv & Funksiya<br/>(Dərs 8–12)"]
    B2 --> B3["3. Veb & Təhlükəsizlik<br/>(Dərs 13–18)"]
    B3 --> B4["4. PHP 8 OOP<br/>(Dərs 19–20)"]
    B4 --> B5["5. PDO & Auth<br/>(Dərs 21–26)"]
    B5 --> B6["6. Deploy & Hero Yolu<br/>(Dərs 27–28)"]
```

## 📊 Məzmun paylanması

```mermaid
pie showData
    title "Dərs və Arayış paylanması"
    "Core Dərsləri (12)" : 12
    "Web & OOP Dərsləri (8)" : 8
    "DB, Auth & Deploy (8)" : 8
    "Arayış: Core (18)" : 18
    "Arayış: Web & OOP (18)" : 18
    "Arayış: DB & Auth (18)" : 18
```

## 🔒 Təhlükəsizlik axını (PDO & Auth)

```mermaid
flowchart TD
    Req["HTTP POST Sorğusu"] --> Val["filter_var / trim"]
    Val --> Prep["PDO prepare() — SQL ayrı"]
    Prep --> Exec["PDO execute() — Data ayrı (SQLi bloklanır)"]
    Exec --> Auth["password_verify() + session_regenerate_id(true)"]
    Auth --> Esc["htmlspecialchars() (XSS bloklanır)"]
```

---

## 🚀 Başlatmaq

```bash
git clone https://github.com/n4dlr/php_dersleri.git
cd php_dersleri
```

Sonra **`index.html`** faylını istənilən müasir brauzerdə (`file://`) açın.

## ⌨️ Klaviatura qısayolları

| Qısayol | Fəaliyyət |
|---|---|
| <kbd>Ctrl+K</kbd> / <kbd>/</kbd> | Axtarış palitrası |
| <kbd>[</kbd> / <kbd>]</kbd> | Əvvəlki / Növbəti dərs |
| <kbd>s</kbd> | PHP Çıxış Simulyatoru |
| <kbd>1</kbd>–<kbd>4</kbd> | Mini testdə cavab seçimi |
| <kbd>?</kbd> | Qısayollar siyahısı |
| <kbd>Esc</kbd> | Açıq pəncərəni bağla |
