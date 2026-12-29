# SECURITY — PHP 8 Zero to Hero

## Təhlükəsizlik prinsipləri
- Tam oflayn (`file://`) arxitektura — xarici CDN, backend və `fetch` istifadə edilmir.
- `eval()`, `new Function()` və istifadəçi mətni ilə `.innerHTML =` qəti qadağandır (bütün DOM `textContent` ilə yaradılır).
- Simulyatorlar (`js/simulator.js`) host əməliyyat sisteminə, fayl sisteminə və ya şəbəkəyə heç bir sorğu/əmr göndərmir.
- `js/progress.js` JSON import zamanı `__proto__`, `constructor` və `prototype` açarlarını süzür (prototype-pollution qoruması).

## Təhlükəsizlik boşluğu bildirmək
Problemi GitHub Issues bölməsində gizli açar/parol paylaşmadan bildirin.
