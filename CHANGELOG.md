# CHANGELOG — PHP 8 Zero to Hero

## [audit/hardening] — 2026-12-29
### Fixed & Added
- Nested `foreach` / `if` / `elseif` / `else` blokları üçün dərinlik sayğaclı (`findMatchingBrace`) parser düzəlişi.
- Dəstəklənməyən PHP konstruksiyaları (`while`, `for`, `switch`, `function`, `class`) üçün açıq xəbərdarlıq mesajı.
- Quiz bitdikdən sonra (`done === true`) klik və klaviatura (`1–4`) ilə cavab dəyişdirmə kilidləndi (`js/quiz.js`).
- Versiyalanmış `localStorage` (`SCHEMA_VERSION = 2`), `exportData()` / `importData()`, prototype-pollution qoruması (`__proto__`, `constructor`, `prototype`) və yaddaşdaxili fallback (`js/progress.js`).
- Avtomatik validator (`scripts/validate.js`) və GitHub Actions CI workflow (`.github/workflows/ci.yml`).
- Əlavə sənədlər: `AUDIT_REPORT.md`, `TESTING.md`, `SECURITY.md`, `ARCHITECTURE.md`.

## [phase2/engineering] — 2026-12-29
- Lexer əsaslı PHP parser (`tokenizePhp`, `findMatchingBraceToken`), 12/12 parser testi, strict `validate.js` + `validation-report.json`.
