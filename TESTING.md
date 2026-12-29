# TESTING — PHP 8 Zero to Hero

## Avtomatik validator
```bash
node scripts/validate.js
```
Yoxlayır:
1. `data/*.js` və `js/*.js` sintaksisi (`node --check`).
2. `index.html` lokal `src`/`href` linkləri və təkrarlanan `id` atributları.
3. Təhlükəli JS şablonları (`eval(`, `new Function`, `.innerHTML =`).
4. Bütün dərslərin quiz örtüyü, boş sual, düzgün cavab indeksi və təkrarlanan suallar.
5. `js/quiz.js` qarışdırma (`prepareQuestions`) düzgünlüyü.

## GitHub Actions CI
`.github/workflows/ci.yml` hər `push` və `pull_request` zamanı `node scripts/validate.js` icra edir.

## Son icra nəticələri (2026-12-29)
- `node scripts/validate.js`: PASS (`sections=8, lessons=36, refs=72, quizzes=180, errors=0`)
- Playwright Chromium 7 viewport (320/375/430/768/1024/1366/1920px): PASS (`errors=0, overflows=0`)
