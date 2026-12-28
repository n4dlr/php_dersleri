/* ZERO TO HERO PHP — Hero Səviyyəsi (Dərs 29–36) */
window.PhpGuide = window.PhpGuide || { sections: [], lessons: [], quizzes: {}, refs: [] };

window.PhpGuide.sections.push(
  { id: "hero", title: "7. Hero Səviyyəsi (Real Tətbiq)", order: 8, tag: "DB", description: "Lokal server, fayl yükləmə, CSRF, .env, Enum/Trait/Abstract, Router/MVC, PDO Transaction/JOIN, cURL və PHPUnit." }
);

(function () {
  var L = window.PhpGuide.lessons;
  function add(o) { o.track = "DB"; L.push(o); }

  add({
    id: 29, sectionId: "hero", sectionTitle: "7. Hero Səviyyəsi (Real Tətbiq)", title: "Lokal Mühit: PHP Quraşdırma və php -S", readTime: "6 dəq", difficulty: "Başlanğıc",
    goals: [
      "Windows, macOS və Linux-da PHP 8-i quraşdırıb versiyanı yoxlayacaqsan.",
      "XAMPP olmadan PHP-nin daxili serverini (php -S) işə salacaqsan.",
      "php.ini-də əsas inkişaf ayarlarını tanıyacaqsan."
    ],
    explanation: [
      "Brauzer .php faylını birbaşa file:// ilə açanda PHP kodunu icra etmir — onu sadəcə mətn kimi göstərir. Kodu real icra etmək üçün lokalda PHP CLI və ya daxili veb server lazımdır.",
      "Öyrənmək üçün ağır proqramlar quraşdırmaq məcburi deyil: php -S localhost:8000 -t public komandası bir saniyəyə lokal server açır. Bu server yalnız öyrənmə və test üçündür, production üçün Nginx + PHP-FPM istifadə olunur."
    ],
    analogy: { title: "Həyatdan bənzətmə: Məşq zalı", body: "php -S evdəki mini məşq zalıdır — sürətli başlayırsan. Production-dakı Nginx + PHP-FPM isə böyük stadiondur." },
    glossary: [
      { term: "PHP CLI", def: "Terminaldan PHP skriptlərini icra edən komanda aləti." },
      { term: "Document Root (-t)", def: "Veb serverin internetə açdığı qovluq (məsələn, public/)." }
    ],
    syntax: "php -v\nphp -S localhost:8000 -t public",
    flags: [
      { flag: "php -v", desc: "Quraşdırılmış PHP versiyasını göstərir.", example: "PHP 8.3.x (cli)" },
      { flag: "-S host:port", desc: "Daxili inkişaf serverini başladır.", example: "php -S localhost:8000" },
      { flag: "-t dir", desc: "Document root qovluğunu təyin edir.", example: "-t public" },
      { flag: "php -l file.php", desc: "Faylı icra etmədən sintaksis xətasını yoxlayır.", example: "php -l index.php" }
    ],
    examples: [
      { title: "1. İlk real PHP serveri", code: "mkdir my-php && cd my-php\nmkdir public\necho '<?php echo \"Salam, lokal PHP!\";' > public/index.php\nphp -S localhost:8000 -t public", note: "Brauzerdə http://localhost:8000 ünvanını aç." },
      { title: "2. Aktiv php.ini yerini tapmaq", code: "php --ini\nphp -m", note: "php -m yüklənmiş genişlənmələri (pdo_mysql, curl, mbstring) göstərir." }
    ],
    mistakes: [
      { problem: "index.php-ni iki dəfə klikləyib file:// ilə açmaq", solution: "Həmişə php -S localhost:8000 işlədib http://localhost:8000 aç." },
      { problem: "php -S-i production-da istifadə etmək", solution: "O tək axınlı inkişaf serveridir; real saytda Nginx + PHP-FPM qur." }
    ],
    task: { title: "Tapşırıq: Sintaksis yoxlama", prompt: "app.php faylını icra etmədən sintaksis xətasını yoxlayan komandanı yaz.", hint: "-l (lint) flag-ı", answer: "php -l app.php" },
    summary: ["PHP kodu serverdə icra olunur, file:// ilə yox.", "Öyrənmək üçün php -S localhost:8000 -t public kifayətdir."]
  });

  add({
    id: 30, sectionId: "hero", sectionTitle: "7. Hero Səviyyəsi (Real Tətbiq)", title: "Fayl Yükləmə ($_FILES) və Təhlükəsizlik", readTime: "7 dəq", difficulty: "Orta",
    goals: [
      "enctype='multipart/form-data' formasından faylı $_FILES ilə qəbul edəcəksən.",
      "Ölçü limiti, real MIME tipi (finfo) və təsadüfi fayl adı ilə hücumları bloklayacaqsan."
    ],
    explanation: [
      "Fayl yükləmə ən tez-tez səhv edilən sahədir. İstifadəçinin göndərdiyi fayl adına və uzantısına (.jpg kimi) heç vaxt etibar etmə — zərərli .php skriptini şəkil kimi gizlədə bilərlər.",
      "Düzgün qayda: (1) UPLOAD_ERR_OK yoxla, (2) fayl ölçüsünü limitlə, (3) finfo ilə real MIME tipini təsdiqlə, (4) random_bytes() ilə yeni ad ver və move_uploaded_file() ilə təhlükəsiz qovluğa köçür."
    ],
    analogy: { title: "Həyatdan bənzətmə: Hava limanı yoxlaması", body: "Üzərində 'su' yazılmış qaba inanmırsan — skanerdən keçirib (finfo) sonra içəri buraxırsan." },
    glossary: [
      { term: "MIME tipi", def: "Faylın real məzmun növü (məsələn, image/png, image/jpeg)." },
      { term: "finfo", def: "PHP-də faylın uzantısına yox, baytlarına baxan alət." }
    ],
    syntax: "<?php\n$finfo = new finfo(FILEINFO_MIME_TYPE);\n$mime = $finfo->file($_FILES['avatar']['tmp_name']);",
    flags: [
      { flag: "multipart/form-data", desc: "Fayl göndərən HTML forması üçün məcburidir.", example: "<form method='post' enctype='multipart/form-data'>" },
      { flag: "UPLOAD_ERR_OK", desc: "Yükləmənin xətasız (0) tamamlandığını göstərir.", example: "$_FILES['f']['error'] === UPLOAD_ERR_OK" },
      { flag: "move_uploaded_file()", desc: "Yalnız real yüklənmiş müvəqqəti faylı köçürür.", example: "move_uploaded_file($tmp, $dest)" }
    ],
    examples: [
      { title: "1. Təhlükəsiz şəkil yükləmə", code: "<?php\n$file = $_FILES['avatar'] ?? null;\nif ($file && $file['error'] === UPLOAD_ERR_OK && $file['size'] <= 2_000_000) {\n  $finfo = new finfo(FILEINFO_MIME_TYPE);\n  $mime = $finfo->file($file['tmp_name']);\n  $allowed = ['image/jpeg' => 'jpg', 'image/png' => 'png'];\n  if (isset($allowed[$mime])) {\n    $name = bin2hex(random_bytes(16)) . '.' . $allowed[$mime];\n    move_uploaded_file($file['tmp_name'], __DIR__ . '/uploads/' . $name);\n  }\n}", note: "Həm ölçü, həm MIME, həm də yeni təsadüfi ad yoxlanır." },
      { title: "2. HTML forması", code: "<form method=\"post\" enctype=\"multipart/form-data\">\n  <input type=\"file\" name=\"avatar\" accept=\"image/png,image/jpeg\">\n  <button type=\"submit\">Yüklə</button>\n</form>", note: "accept yalnız rahatlıq üçündür — server yoxlaması yenə məcburidir." }
    ],
    mistakes: [
      { problem: "İstifadəçinin $_FILES['f']['name'] adını birbaşa saxlamaq", solution: "Yol hücumunu (../) və shell.php riskini kəsmək üçün bin2hex(random_bytes(16)) ilə yeni ad ver." },
      { problem: "enctype='multipart/form-data' unutmaq", solution: "Olmayanda $_FILES həmişə boş massiv qalır." }
    ],
    task: { title: "Tapşırıq: MIME yoxlaması", prompt: "Yalnız image/png və image/webp qəbul edən $allowed massivini yaz.", hint: "['image/png' => 'png', ...]", answer: "<?php\n$allowed = ['image/png' => 'png', 'image/webp' => 'webp'];" },
    summary: ["Fayl uzantısına yox, finfo MIME tipinə inan.", "Həmişə yeni təsadüfi ad ver və move_uploaded_file() işlət."]
  });

  add({
    id: 31, sectionId: "hero", sectionTitle: "7. Hero Səviyyəsi (Real Tətbiq)", title: "CSRF Qorunması və .env Konfiqurasiya", readTime: "6 dəq", difficulty: "Orta",
    goals: [
      "CSRF hücumunun necə işlədiyini və hash_equals() ilə token yoxlamasını öyrənəcəksən.",
      "Gizli açarları (DB parolu, API key) koddan çıxarıb .env faylında saxlayacaqsan."
    ],
    explanation: [
      "CSRF (Cross-Site Request Forgery) zamanı istifadəçi başqa bir zərərli sayta girir və həmin sayt gizlicə sənin saytına POST sorğusu (məsələn, 'parolu dəyiş' və ya 'pul göndər') atır. Brauzer sessiya cookie-sini avtomatik əlavə etdiyi üçün sayt bunun real istifadəçi olduğunu düşünür.",
      "Həll: hər POST formasında sessiyada saxlanan təsadüfi gizli token göndər və serverdə hash_equals() ilə müqayisə et. Eyni zamanda DB parolu kimi sirləri heç vaxt Git-ə commit etmə — onları .env faylında saxla."
    ],
    analogy: { title: "Həyatdan bənzətmə: Gizli parol sözü", body: "CSRF tokeni bankın səndən tələb etdiyi birdəfəlik SMS koduna bənzəyir; kənar sayt bu kodu bilmir." },
    glossary: [
      { term: "CSRF Token", def: "Sorğunun həqiqətən öz formamızdan gəldiyini sübut edən gizli sətir." },
      { term: ".env faylı", def: "Mühit dəyişənlərini saxlayan, Git-ə əlavə edilməyən konfiq faylı." }
    ],
    syntax: "<?php\n$_SESSION['csrf'] ??= bin2hex(random_bytes(32));\n$ok = hash_equals($_SESSION['csrf'], $_POST['csrf'] ?? '');",
    flags: [
      { flag: "random_bytes(32)", desc: "Kriptoqrafik güclü təsadüfi baytlar yaradır.", example: "bin2hex(random_bytes(32))" },
      { flag: "hash_equals()", desc: "Timing attack-a qarşı təhlükəsiz müqayisə.", example: "hash_equals($expected, $given)" },
      { flag: ".gitignore (.env)", desc: "Gizli açarların GitHub-a sızmasının qarşısını alır.", example: ".env\nvendor/" }
    ],
    examples: [
      { title: "1. Formada CSRF token", code: "<input type=\"hidden\" name=\"csrf\" value=\"<?= htmlspecialchars($_SESSION['csrf'], ENT_QUOTES, 'UTF-8') ?>\">", note: "Serverdə POST zamanı hash_equals() ilə yoxla; uyğun deyilsə 403 qaytar." },
      { title: "2. Sadə .env.example şablonu", code: "DB_HOST=127.0.0.1\nDB_NAME=app\nDB_USER=root\nDB_PASS=", note: ".env.example Git-ə gedir (parolsuz), real .env isə .gitignore-da qalır." }
    ],
    mistakes: [
      { problem: "Tokeni === ilə müqayisə etmək", solution: "Timing hücumunun qarşısı üçün hash_equals() işlət." },
      { problem: ".env faylını GitHub-a push etmək", solution: "İlk gündən .gitignore-a .env əlavə et; sızsa dərhal açarları yenilə." }
    ],
    task: { title: "Tapşırıq: CSRF yoxlaması", prompt: "Token uyğun gəlməyəndə 403 kodu verib skripti dayandıran yoxlamanı yaz.", hint: "http_response_code(403); exit;", answer: "<?php\nif (!hash_equals($_SESSION['csrf'] ?? '', $_POST['csrf'] ?? '')) {\n  http_response_code(403);\n  exit('CSRF xətası');\n}" },
    summary: ["Hər state-dəyişən POST formasına CSRF token əlavə et.", "DB parolu və API açarları yalnız .env-də qalsın."]
  });

  add({
    id: 32, sectionId: "hero", sectionTitle: "7. Hero Səviyyəsi (Real Tətbiq)", title: "PHP 8.1+ Enum, Trait və Abstract Class", readTime: "6 dəq", difficulty: "Orta",
    goals: [
      "Səhv string statusların yerinə Enum (Backed Enum) işlədəcəksən.",
      "Trait ilə ortaq kodu təkrar yazmadan bir neçə sinifdə paylaşacaqsan.",
      "Abstract class ilə interface arasındakı fərqi dəqiq biləcəksən."
    ],
    explanation: [
      "Əvvəllər sifariş statusunu 'pending', 'pendng', 'PAID' kimi stringlərlə saxlayanda səhvlər qaçılmaz idi. PHP 8.1 Enum bu dəyərləri sərt tiplə məhdudlaşdırır.",
      "Abstract class həm hazır metod, həm də uşaq sinfinin yazmalı olduğu abstract metod saxlayır. Trait isə PHP-nin tək irsiyyət məhdudiyyətini aşaraq ortaq metodları istənilən sinfə əlavə edir."
    ],
    analogy: { title: "Həyatdan bənzətmə: Svetofor və alət dəsti", body: "Enum svetoforun yalnız 3 icazəli rəngidir. Trait isə bir neçə ustaya verilən eyni alət qutusudur." },
    glossary: [
      { term: "Backed Enum", def: "Arxasında string və ya int dəyər daşıyan Enum (enum Status: string)." },
      { term: "Trait", def: "Bir neçə sinifdə 'use TraitName;' ilə təkrar istifadə olunan metod bloku." }
    ],
    syntax: "<?php\nenum OrderStatus: string {\n  case Pending = 'pending';\n  case Paid = 'paid';\n}",
    flags: [
      { flag: "enum Name: string", desc: "Sabit dəyər siyahısı yaradır (PHP 8.1+).", example: "OrderStatus::Paid->value" },
      { flag: "trait", desc: "Horizontal kod paylaşımı üçün blok.", example: "use HasTimestamps;" },
      { flag: "abstract class", desc: "Birbaşa new edilməyən baza sinfi.", example: "abstract public function handle(): void;" }
    ],
    examples: [
      { title: "1. Enum-u funksiyada istifadə", code: "<?php\nfunction badge(OrderStatus $s): string {\n  return match ($s) {\n    OrderStatus::Pending => 'Gözləyir',\n    OrderStatus::Paid => 'Ödənildi',\n  };\n}", note: "match ilə Enum-un bütün halları yoxlanır — səhv yazmaq mümkün deyil." },
      { title: "2. Trait nümunəsi", code: "<?php\ntrait HasSlug {\n  public function slug(string $t): string {\n    return strtolower(trim(str_replace(' ', '-', $t)));\n  }\n}\nclass Post { use HasSlug; }", note: "İstənilən sinifdə təkrar yazmadan istifadə olunur." }
    ],
    mistakes: [
      { problem: "Abstract sinifdən obyekt yaratmaq (new Base())", solution: "Yalnız onu extends edən konkret sinifdən new et." },
      { problem: "Hər şeyi bir Trait-ə doldurmaq", solution: "Trait kiçik və fokuslu olmalıdır (məsələn, Timestamp, Logger)." }
    ],
    task: { title: "Tapşırıq: Role Enum", prompt: "Admin ('admin') və User ('user') halları olan Role string enum-u yaz.", hint: "enum Role: string { ... }", answer: "<?php\nenum Role: string {\n  case Admin = 'admin';\n  case User = 'user';\n}" },
    summary: ["Sabit status/rol siyahıları üçün string əvəzinə Enum işlət.", "Trait ortaq köməkçi metodları paylaşır."]
  });

  add({
    id: 33, sectionId: "hero", sectionTitle: "7. Hero Səviyyəsi (Real Tətbiq)", title: "Sadə Router və MVC Arxitekturası", readTime: "7 dəq", difficulty: "İrəli",
    goals: [
      "Tək giriş nöqtəsi (public/index.php) və sadə Router məntiqini quracaqsan.",
      "Model, View və Controller rollarını ayırmağı öyrənəcəksən."
    ],
    explanation: [
      "Böyük layihədə 50 dənə ayrı about.php, contact.php, users.php faylı saxlamaq çətindir. Müasir PHP (Laravel, Symfony) bütün sorğuları public/index.php-yə yönləndirir (Front Controller), Router isə URL-ə görə uyğun Controller metodunu çağırır.",
      "MVC ayırımı: Model database və biznes məntiqinə baxır, Controller sorğunu qəbul edib Model-i çağırır, View isə yalnız HTML çıxışını göstərir."
    ],
    analogy: { title: "Həyatdan bənzətmə: Restoran", body: "Ofisiant (Controller) sifarişi alır, aşpaz (Model) yeməyi bişirir, boşqab təqdimatı (View) isə müştəriyə gedir." },
    glossary: [
      { term: "Front Controller", def: "Bütün HTTP sorğularını qəbul edən tək public/index.php faylı." },
      { term: "MVC", def: "Model–View–Controller: məlumat, görünüş və idarəetmənin ayrılması." }
    ],
    syntax: "<?php\n$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);\n$method = $_SERVER['REQUEST_METHOD'];",
    flags: [
      { flag: "parse_url(..., PHP_URL_PATH)", desc: "Query string olmadan təmiz URL yolunu verir.", example: "/users?page=2 -> /users" },
      { flag: "http_response_code(404)", desc: "Tapılmayan səhifə üçün düzgün HTTP statusu.", example: "http_response_code(404);" }
    ],
    examples: [
      { title: "1. 10 sətirlik PHP 8 Router", code: "<?php\n$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);\nmatch ($path) {\n  '/' => require __DIR__ . '/../views/home.php',\n  '/about' => require __DIR__ . '/../views/about.php',\n  default => (function () {\n    http_response_code(404);\n    echo 'Səhifə tapılmadı';\n  })(),\n};", note: "Laravel-dəki Route::get() məntiqinin ən sadə forması budur." },
      { title: "2. Tövsiyə edilən qovluq strukturu", code: "public/index.php   # yeganə açıq giriş\nsrc/Controllers/\nsrc/Models/\nviews/\n.env               # public-dən kənarda!", note: "Kod və .env public/ qovluğundan kənarda qaldıqda birbaşa açıla bilmir." }
    ],
    mistakes: [
      { problem: "HTML şablonunun içində SQL sorğusu yazmaq", solution: "SQL-i Model/Repository-də saxla, View-a yalnız hazır massiv ötür." },
      { problem: "public/ əvəzinə bütün layihəni web root etmək", solution: "İstifadəçilər .env və src/ fayllarını görməməlidir." }
    ],
    task: { title: "Tapşırıq: URL yolu", prompt: "'/api/posts?limit=10' sətrindən yalnız '/api/posts' hissəsini çıxaran PHP ifadəsini yaz.", hint: "parse_url + PHP_URL_PATH", answer: "parse_url('/api/posts?limit=10', PHP_URL_PATH)" },
    summary: ["Tək public/index.php girişi + Router + MVC layihəni səliqəli saxlayır.", "Laravel-i anlamağın ən qısa yolu budur."]
  });

  add({
    id: 34, sectionId: "hero", sectionTitle: "7. Hero Səviyyəsi (Real Tətbiq)", title: "PDO Transaction, JOIN və Pagination", readTime: "7 dəq", difficulty: "İrəli",
    goals: [
      "Birdən çox SQL yazmasını transaction (commit / rollBack) ilə atomik edəcəksən.",
      "JOIN ilə əlaqəli cədvəlləri bir sorğuda oxuyacaqsan.",
      "LIMIT / OFFSET ilə təhlükəsiz səhifələmə (pagination) yazacaqsan."
    ],
    explanation: [
      "Pul köçürməsi və ya sifariş yaradılması zamanı 2–3 SQL sorğusu icra olunur. Əgər ortada xəta baş versə, yarımçıq data qalmamalıdır — beginTransaction(), commit() və catch daxilində rollBack() buna zəmanət verir.",
      "Pagination zamanı LIMIT və OFFSET rəqəmlərini (int) ilə təmizlə və prepare() ilə int kimi bağla (PDO::PARAM_INT)."
    ],
    analogy: { title: "Həyatdan bənzətmə: Ya hamısı, ya heç biri", body: "Transaction zamanı ya hesabdan çıxıb qarşı tərəfə çatır, ya da əməliyyat tam geri qaytarılır." },
    glossary: [
      { term: "Transaction", def: "Bir qrup SQL sorğusunun vahid bölünməz əməliyyat kimi icrası." },
      { term: "Pagination", def: "Böyük siyahını səhifələrə (LIMIT / OFFSET) bölmək." }
    ],
    syntax: "<?php\n$pdo->beginTransaction();\ntry {\n  // INSERT / UPDATE\n  $pdo->commit();\n} catch (Throwable $e) {\n  $pdo->rollBack();\n  throw $e;\n}",
    flags: [
      { flag: "beginTransaction()", desc: "Atomik əməliyyatı başladır.", example: "$pdo->beginTransaction();" },
      { flag: "commit() / rollBack()", desc: "Təsdiqləyir və ya hamısını geri qaytarır.", example: "$pdo->rollBack();" },
      { flag: "PDO::PARAM_INT", desc: "LIMIT/OFFSET dəyərini tam ədəd kimi bağlayır.", example: "$s->bindValue(':l', 10, PDO::PARAM_INT)" }
    ],
    examples: [
      { title: "1. JOIN ilə yazar adını almaq", code: "<?php\n$sql = 'SELECT p.id, p.title, u.name AS author\n        FROM posts p\n        INNER JOIN users u ON u.id = p.user_id\n        ORDER BY p.id DESC LIMIT :limit OFFSET :offset';\n$stmt = $pdo->prepare($sql);\n$stmt->bindValue(':limit', 10, PDO::PARAM_INT);\n$stmt->bindValue(':offset', ($page - 1) * 10, PDO::PARAM_INT);\n$stmt->execute();\n$posts = $stmt->fetchAll();", note: "Hər post üçün ayrı SELECT (N+1 problemi) etməkdən qat-qat sürətlidir." }
    ],
    mistakes: [
      { problem: "N+1 sorğu problemi (foreach içində SELECT)", solution: "JOIN ilə hamısını bir sorğuda gətir." },
      { problem: "catch içində rollBack() unutmaq", solution: "Yarımçıq dəyişikliklər bazanı pozar; $pdo->inTransaction() yoxlayıb geri qaytar." }
    ],
    task: { title: "Tapşırıq: OFFSET hesabı", prompt: "Səhifə $page = 3, limit = 10 olduqda OFFSET neçə olmalıdır?", hint: "($page - 1) * $limit", answer: "20" },
    summary: ["Çoxaddımlı yazma = Transaction.", "Əlaqəli data = JOIN + LIMIT/OFFSET pagination."]
  });

  add({
    id: 35, sectionId: "hero", sectionTitle: "7. Hero Səviyyəsi (Real Tətbiq)", title: "cURL ilə Xarici API Sorğuları", readTime: "6 dəq", difficulty: "İrəli",
    goals: [
      "PHP-dən başqa bir REST API-yə GET/POST sorğusu göndərəcəksən.",
      "Timeout, HTTP status kodu və JSON xəta yoxlaması yazacaqsan."
    ],
    explanation: [
      "Real saytlar ödəniş sistemi, SMS xidməti, hava proqnozu və Telegram botları ilə HTTP API vasitəsilə danışır. PHP-nin cURL genişlənməsi bu sorğulara timeout, başlıq (Bearer token) və POST body əlavə etməyə imkan verir."
    ],
    analogy: { title: "Həyatdan bənzətmə: Telefon zəngi", body: "Xarici API cavab verməsə sonsuz gözləməmək üçün həmişə timeout qoyursan." },
    glossary: [
      { term: "CURLOPT_TIMEOUT", def: "Sorğunun maksimum gözləmə müddəti (saniyə)." },
      { term: "Bearer Token", def: "Authorization başlığında göndərilən API açarı." }
    ],
    syntax: "<?php\n$ch = curl_init('https://api.example.com/status');\ncurl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 5]);\n$body = curl_exec($ch);\n$code = curl_getinfo($ch, CURLINFO_HTTP_CODE);",
    flags: [
      { flag: "CURLOPT_RETURNTRANSFER", desc: "Cavabı ekrana yazmaq əvəzinə dəyişənə qaytarır.", example: "true" },
      { flag: "CURLOPT_TIMEOUT", desc: "Maksimum gözləmə vaxtı (saniyə).", example: "5" },
      { flag: "CURLINFO_HTTP_CODE", desc: "HTTP cavab status kodu (200, 404, 500).", example: "curl_getinfo($ch, CURLINFO_HTTP_CODE)" }
    ],
    examples: [
      { title: "1. JSON POST sorğusu", code: "<?php\n$ch = curl_init('https://api.example.com/items');\ncurl_setopt_array($ch, [\n  CURLOPT_POST => true,\n  CURLOPT_RETURNTRANSFER => true,\n  CURLOPT_TIMEOUT => 5,\n  CURLOPT_HTTPHEADER => ['Content-Type: application/json'],\n  CURLOPT_POSTFIELDS => json_encode(['title' => 'Yeni']),\n]);\n$res = curl_exec($ch);\nif ($res === false) { error_log(curl_error($ch)); }", note: "PHP 8-də curl_close() avtomatik idarə olunur (CurlHandle)." }
    ],
    mistakes: [
      { problem: "CURLOPT_TIMEOUT təyin etməmək", solution: "Xarici API ilişsə, bütün PHP proseslərin kilidlənər." },
      { problem: "CURLOPT_SSL_VERIFYPEER => false yazmaq", solution: "SSL yoxlamasını heç vaxt söndürmə — MITM hücumuna yol açır." }
    ],
    task: { title: "Tapşırıq: Status kodu", prompt: "cURL sorğusunun HTTP status kodunu almaq üçün hansı funksiya və sabit işlədilir?", hint: "curl_getinfo + CURLINFO_HTTP_CODE", answer: "curl_getinfo($ch, CURLINFO_HTTP_CODE)" },
    summary: ["Xarici API-yə sorğu atanda həmişə timeout + status kodu yoxla."]
  });

  add({
    id: 36, sectionId: "hero", sectionTitle: "7. Hero Səviyyəsi (Real Tətbiq)", title: "Debugging, PSR-12 və PHPUnit Testləri", readTime: "6 dəq", difficulty: "İrəli",
    goals: [
      "PSR-12 kod standartının əsas qaydalarını tətbiq edəcəksən.",
      "PHPUnit ilə ilk avtomatik unit testini yazacaqsan.",
      "Məntiq xətalarını Xdebug / error_log ilə tapmağı biləcəksən."
    ],
    explanation: [
      "Kod yalnız işləməli deyil — oxunaqlı, standart və test edilə bilən olmalıdır. PSR-12 bütün PHP komandalarının qəbul etdiyi formatlama standartıdır (4 boşluq, <?php açılışı, açan mötərizə sinif/funksiyada yeni sətirdə).",
      "PHPUnit isə funksiyalarının dəyişikliklərdən sonra da düzgün işlədiyini avtomatik yoxlayır. Bir neçə test yazmaq saatlarla manual yoxlama vaxtını qənaət edir."
    ],
    analogy: { title: "Həyatdan bənzətmə: Avtomobil texniki baxışı", body: "Unit testlər hər dəyişiklikdən sonra əyləc və işıqların işlədiyini avtomatik yoxlayan sistemdir." },
    glossary: [
      { term: "PSR-12", def: "PHP-FIG tərəfindən təsdiqlənmiş rəsmi kod üslubu standartı." },
      { term: "PHPUnit", def: "PHP-nin ən populyar avtomatik test framework-ü." }
    ],
    syntax: "composer require --dev phpunit/phpunit\n./vendor/bin/phpunit",
    flags: [
      { flag: "--dev", desc: "Paketi yalnız inkişaf/test üçün quraşdırır.", example: "composer require --dev phpunit/phpunit" },
      { flag: "assertSame()", desc: "Həm dəyəri, həm tipi (===) yoxlayır.", example: "$this->assertSame(4, add(2, 2));" },
      { flag: "error_reporting(E_ALL)", desc: "İnkişafda bütün xəbərdarlıqları göstərir.", example: "error_reporting(E_ALL);" }
    ],
    examples: [
      { title: "1. İlk PHPUnit testi", code: "<?php\ndeclare(strict_types=1);\nuse PHPUnit\\Framework\\TestCase;\n\nfinal class MathTest extends TestCase\n{\n    public function testSum(): void\n    {\n        $this->assertSame(10, 4 + 6);\n    }\n}", note: "Test metodunun adı test... ilə başlamalıdır." },
      { title: "2. Lokal debug ayarları", code: "<?php\n// YALNIZ inkişaf mühitində:\nini_set('display_errors', '1');\nerror_reporting(E_ALL);", note: "Production-da display_errors='0', log_errors='1' olmalıdır." }
    ],
    mistakes: [
      { problem: "assertEquals() ilə tip fərqini qaçırmaq", solution: "assertSame() işlət ki, '5' və 5 fərqli sayılsın." },
      { problem: "Testləri heç vaxt yazmamaq", solution: "Ən vacib biznes qaydalarından (qiymət, endirim, auth) başla." }
    ],
    task: { title: "Tapşırıq: Sərt yoxlama", prompt: "PHPUnit-də həm tipin, həm dəyərin eyniliyini yoxlayan metodu yaz.", hint: "assertSame", answer: "$this->assertSame($expected, $actual);" },
    summary: ["PSR-12 = oxunaqlı kod.", "PHPUnit + assertSame() = etibarlı kod."]
  });
})();
