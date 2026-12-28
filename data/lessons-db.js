/* ZERO TO HERO PHP — DB, Auth & Layihələr (Dərs 21–28) */
window.PhpGuide = window.PhpGuide || { sections: [], lessons: [], quizzes: {}, refs: [] };

window.PhpGuide.sections.push(
  { id: "db", title: "5. Database (PDO) & Auth", order: 6, tag: "DB", description: "Namespace/Composer, Exceptions, PDO, SQL Injection qorunması, CRUD və password_hash." },
  { id: "pro", title: "6. Təcrübə və Hero Yolu", order: 7, tag: "DB", description: "PHP + Docker/Deploy və növbəti inkişaf addımları." }
);

(function () {
  var L = window.PhpGuide.lessons;
  function add(o) { o.track = "DB"; L.push(o); }

  add({
    id: 21, sectionId: "db", sectionTitle: "5. Database (PDO) & Auth", title: "Namespace və Composer", readTime: "6 dəq", difficulty: "Orta",
    goals: ["namespace və use ilə sinif toqquşmasının qarşısını alacaqsan.", "Composer autoloading (vendor/autoload.php) məntiqini biləcəksən."],
    explanation: ["Böyük layihələrdə iki fərqli paketdə User sinfi ola bilər. namespace qovluq kimi onları ayırır. Composer isə PHP-nin rəsmi paket meneceridir."],
    analogy: { title: "Həyatdan bənzətmə: Soyad və kitabxana", body: "Namespace sinfin soyadıdır; Composer isə hazır paketləri gətirən kuryerdir." },
    glossary: [{ term: "Composer", def: "PHP üçün paket və autoload idarəedicisi." }],
    syntax: "<?php\nnamespace App\\Services;\nuse App\\Models\\User;\nrequire_once __DIR__ . '/vendor/autoload.php';",
    flags: [{ flag: "namespace", desc: "Sinifləri məntiqi qruplara ayırır.", example: "namespace App\\Models;" }, { flag: "use", desc: "Başqa namespace sinfini import edir.", example: "use App\\Models\\User;" }],
    examples: [{ title: "1. Paket quraşdırmaq", code: "composer require vlucas/phpdotenv", note: "composer.json faylına avtomatik əlavə olunur." }],
    mistakes: [{ problem: "vendor/ qovluğunu Git-ə commit etmək", solution: ".gitignore faylına vendor/ əlavə et." }],
    task: { title: "Tapşırıq: Autoload", prompt: "Composer autoload faylını __DIR__ ilə qoş.", hint: "require_once __DIR__ . '/vendor/autoload.php';", answer: "<?php\nrequire_once __DIR__ . '/vendor/autoload.php';" },
    summary: ["namespace ad toqquşmasını önləyir.", "vendor/ Git-ə əlavə olunmur."]
  });

  add({
    id: 22, sectionId: "db", sectionTitle: "5. Database (PDO) & Auth", title: "Xəta idarəsi: try / catch", readTime: "5 dəq", difficulty: "Orta",
    goals: ["try / catch / finally ilə Exception tutacaqsan.", "İstifadəçiyə texniki stack trace göstərməməyi biləcəksən."],
    explanation: ["Production-da xətanı ekrana çıxarmaq təhlükəsizlik riskidir (parol və fayl yolları sızır). Xətaları loga yaz, istifadəçiyə isə aydın mesaj göstər."],
    analogy: { title: "Həyatdan bənzətmə: Təhlükəsizlik kəməri", body: "try/catch sistemi çökməkdən qoruyur." },
    glossary: [{ term: "Exception", def: "İdarə oluna bilən xəta obyekti." }],
    syntax: "<?php\ntry {\n  throw new RuntimeException('Xəta baş verdi');\n} catch (Throwable $e) {\n  error_log($e->getMessage());\n  echo 'Zəhmət olmasa yenidən yoxlayın.';\n}",
    flags: [{ flag: "Throwable", desc: "Həm Error, həm Exception tutur.", example: "catch (Throwable $e)" }, { flag: "error_log()", desc: "Xətanı server loquna yazır.", example: "error_log($msg);" }],
    examples: [{ title: "1. Təmiz catch", code: "<?php\ntry { /* DB işi */ } catch (PDOException $e) { error_log($e->getMessage()); }", note: "Konkret exception tipi seçmək yaxşıdır." }],
    mistakes: [{ problem: "echo $e->getTraceAsString(); production-da", solution: "Detalları yalnız server loquna yaz." }],
    task: { title: "Tapşırıq: Xəta tut", prompt: "try/catch ilə InvalidArgumentException tut.", hint: "catch (InvalidArgumentException $e)", answer: "<?php\ntry { throw new InvalidArgumentException('Yanlış'); } catch (InvalidArgumentException $e) { echo $e->getMessage(); }" },
    summary: ["Production-da xəta detalını loga yaz, ekrana yox."]
  });

  add({
    id: 23, sectionId: "db", sectionTitle: "5. Database (PDO) & Auth", title: "PDO ilə MySQL-ə qoşulma", readTime: "6 dəq", difficulty: "Orta",
    goals: ["PDO obyektini təhlükəsiz ayarlarla quracaqsan.", "ERRMODE_EXCEPTION və FETCH_ASSOC seçəcəksən."],
    explanation: ["PDO (PHP Data Objects) MySQL, PostgreSQL və SQLite ilə işləmək üçün müasir və vahid interfeysdir. Həmişə ERRMODE_EXCEPTION və utf8mb4 istifadə et."],
    analogy: { title: "Həyatdan bənzətmə: Universal adapter", body: "Eyni PDO kodu ilə MySQL və PostgreSQL-ə qoşulmaq olur." },
    glossary: [{ term: "DSN", def: "Database ünvanı, adı və charset sətri." }],
    syntax: "<?php\n$pdo = new PDO(\n  'mysql:host=db;dbname=app;charset=utf8mb4',\n  'appuser',\n  getenv('DB_PASS'),\n  [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,\n   PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]\n);",
    flags: [{ flag: "charset=utf8mb4", desc: "Azərbaycan hərfləri və emoji dəstəyi.", example: "charset=utf8mb4" }, { flag: "ERRMODE_EXCEPTION", desc: "SQL xətalarında Exception atır.", example: "PDO::ERRMODE_EXCEPTION" }],
    examples: [{ title: "1. Parolu ENV-dən oxumaq", code: "<?php\n$pass = getenv('DB_PASS') ?: '';", note: "Parolu heç vaxt koda yazma." }],
    mistakes: [{ problem: "Parolu Git-ə commit etmək", solution: ".env və ya getenv() istifadə et." }],
    task: { title: "Tapşırıq: DSN yaz", prompt: "host=db, dbname=shop, charset=utf8mb4 üçün DSN sətrini yaz.", hint: "'mysql:host=...;dbname=...;charset=...'", answer: "mysql:host=db;dbname=shop;charset=utf8mb4" },
    summary: ["PDO + utf8mb4 + ERRMODE_EXCEPTION standartdır."]
  });

  add({
    id: 24, sectionId: "db", sectionTitle: "5. Database (PDO) & Auth", title: "Prepared Statements (SQLi yoxdur!)", readTime: "7 dəq", difficulty: "Orta",
    goals: ["SQL Injection hücumunun nə olduğunu anlayacaqsan.", "prepare() + execute() ilə tam qorunan sorğu yazacaqsan."],
    explanation: ["İstifadəçi inputunu SQL sətrinə birbaşa yapışdırmaq (\"WHERE email = '$e'\") ən təhlükəli hücuma — SQL Injection-a yol açır. Həmişə placeholder (? və ya :email) və prepared statement işlət!"],
    analogy: { title: "Həyatdan bənzətmə: Hazır blank", body: "SQL əmri əvvəlcə möhürlənir (prepare), istifadəçi mətni isə yalnız data xanasına yazılır (execute) — əmr kimi icra oluna bilmir." },
    glossary: [{ term: "SQL Injection", def: "Input vasitəsilə database sorğusunu sındırmaq hücumu." }],
    syntax: "<?php\n$stmt = $pdo->prepare('SELECT id, name FROM users WHERE email = :email');\n$stmt->execute(['email' => $email]);\n$user = $stmt->fetch();",
    flags: [{ flag: "prepare()", desc: "SQL şablonunu təhlükəsiz hazırlayır.", example: "$pdo->prepare($sql)" }, { flag: "execute()", desc: "Parametrləri ayrıca bağlayır.", example: "$stmt->execute(['email' => $e])" }],
    examples: [{ title: "1. Təhlükəsiz INSERT", code: "<?php\n$stmt = $pdo->prepare('INSERT INTO notes (title) VALUES (?)');\n$stmt->execute([$title]);", note: "Təhlükəsiz və sürətli." }],
    mistakes: [{ problem: "$pdo->query(\"SELECT * FROM users WHERE id = $id\");", solution: "Həmişə prepare() + execute() yaz." }],
    task: { title: "Tapşırıq: Təhlükəsiz SELECT", prompt: "id ilə posts cədvəlindən sətir alan prepared sorğu yaz.", hint: "WHERE id = :id", answer: "<?php\n$s = $pdo->prepare('SELECT * FROM posts WHERE id = :id');\n$s->execute(['id' => $id]);\n$post = $s->fetch();" },
    summary: ["SQL-də heç vaxt dəyişən yapışdırma — həmişə prepare()!"]
  });

  add({
    id: 25, sectionId: "db", sectionTitle: "5. Database (PDO) & Auth", title: "CRUD Mini Layihəsi", readTime: "7 dəq", difficulty: "Orta",
    goals: ["Create, Read, Update, Delete əməliyyatlarını PDO ilə quracaqsan.", "fetchAll() və rowCount() işlədəcəksən."],
    explanation: ["Hər real tətbiq (bloq, mağaza, CRM) CRUD üzərində qurulur: INSERT (yarat), SELECT (oxu), UPDATE (yenilə), DELETE (sil)."],
    analogy: { title: "Həyatdan bənzətmə: Telefon kontaktları", body: "Yeni nömrə yaz, siyahıya bax, adı dəyiş, sil — bütün tətbiqlər eynidir." },
    glossary: [{ term: "CRUD", def: "Create, Read, Update, Delete." }],
    syntax: "<?php\n// Read\n$rows = $pdo->query('SELECT id, title FROM notes ORDER BY id DESC')->fetchAll();\n// Delete\n$stmt = $pdo->prepare('DELETE FROM notes WHERE id = ?');\n$stmt->execute([$id]);",
    flags: [{ flag: "fetchAll()", desc: "Bütün sətirləri massiv kimi qaytarır.", example: "$stmt->fetchAll()" }, { flag: "rowCount()", desc: "Təsir edilən sətir sayı.", example: "$stmt->rowCount()" }],
    examples: [{ title: "1. UPDATE", code: "<?php\n$s = $pdo->prepare('UPDATE notes SET title = ? WHERE id = ?');\n$s->execute([$title, $id]);", note: "WHERE yazmağı heç vaxt unutma!" }],
    mistakes: [{ problem: "WHERE-siz UPDATE və ya DELETE", solution: "Bütün cədvəli pozmamaq üçün həmişə WHERE id = ? yaz." }],
    task: { title: "Tapşırıq: Silmə", prompt: "notes cədvəlindən id = 5 sətrini prepared DELETE ilə sil.", hint: "DELETE FROM notes WHERE id = ?", answer: "<?php\n$s = $pdo->prepare('DELETE FROM notes WHERE id = ?');\n$s->execute([5]);" },
    summary: ["UPDATE/DELETE zamanı həmişə WHERE yoxla."]
  });

  add({
    id: 26, sectionId: "db", sectionTitle: "5. Database (PDO) & Auth", title: "Login & Parol Təhlükəsizliyi", readTime: "6 dəq", difficulty: "Orta",
    goals: ["password_hash() və password_verify() işlədəcəksən.", "Niyə md5/sha1-in qətiyyən olmazlığını biləcəksən."],
    explanation: ["Parolu bazada açıq mətn və ya md5 ilə saxlamaq böyük təhlükəsizlik cinayətidir. PHP-nin öz password_hash($pass, PASSWORD_DEFAULT) və password_verify() funksiyaları standartdır."],
    analogy: { title: "Həyatdan bənzətmə: Birtərəfli seyf", body: "Hash geri açılmır; girişdə yazılan parol yenidən hash-lənib müqayisə olunur." },
    glossary: [{ term: "PASSWORD_DEFAULT", def: "PHP-nin tövsiyə etdiyi güclü hash alqoritmi (bcrypt)." }],
    syntax: "<?php\n$hash = password_hash($password, PASSWORD_DEFAULT);\n$ok = password_verify($input, $hash);",
    flags: [{ flag: "password_hash", desc: "Təhlükəsiz parol hash-i yaradır.", example: "PASSWORD_DEFAULT" }, { flag: "password_verify", desc: "Parolu hash ilə müqayisə edir.", example: "password_verify($p, $h)" }],
    examples: [{ title: "1. Təhlükəsiz login yoxlaması", code: "<?php\nif ($user && password_verify($pass, $user['password_hash'])) {\n  session_regenerate_id(true);\n  $_SESSION['uid'] = $user['id'];\n}", note: "Uğurlu girişdə session ID yenilənir." }],
    mistakes: [{ problem: "md5($password) istifadə etmək", solution: "Yalnız password_hash / password_verify işlət." }],
    task: { title: "Tapşırıq: Hash yarat", prompt: "'Guclu123!' parolunu password_hash ilə şifrələ.", hint: "PASSWORD_DEFAULT", answer: "<?php\n$h = password_hash('Guclu123!', PASSWORD_DEFAULT);" },
    summary: ["Parol = password_hash + password_verify."]
  });

  add({
    id: 27, sectionId: "pro", sectionTitle: "6. Təcrübə və Hero Yolu", title: "PHP + Nginx + Docker Deploy", readTime: "6 dəq", difficulty: "İrəli",
    goals: ["PHP-FPM container-inin Nginx ilə necə işlədiyini anlayacaqsan.", "Production php.ini (display_errors=Off) ayarını biləcəksən."],
    explanation: ["Production-da Nginx statik faylları və HTTP-ni qəbul edir, .php sorğularını isə fastcgi_pass php:9000 ilə PHP-FPM container-inə ötürür. Xətaları ekranda göstərmək (display_errors) bağlı olmalıdır."],
    analogy: { title: "Həyatdan bənzətmə: Qəbul və mütəxəssis", body: "Nginx resepsiondur, PHP-FPM isə arxadakı mütəxəssisdir." },
    glossary: [{ term: "PHP-FPM", def: "Nginx ilə sürətli işləyən PHP proses meneceri." }],
    syntax: "services:\n  php:\n    image: php:8.3-fpm-alpine\n  nginx:\n    image: nginx:alpine\n    ports: [\"8080:80\"]",
    flags: [{ flag: "display_errors=Off", desc: "Production-da xətanı ekrandan gizlədir.", example: "display_errors = Off" }],
    examples: [{ title: "1. MySQL genişlənməsi", code: "RUN docker-php-ext-install pdo_mysql", note: "PDO ilə MySQL üçün lazımdır." }],
    mistakes: [{ problem: "display_errors=On saxlamaq", solution: "Production-da Off et, loqlara yaz." }],
    task: { title: "Tapşırıq: FastCGI ünvanı", prompt: "Nginx konfiqində PHP servisinə hansı ünvanla müraciət edilir?", hint: "php:9000", answer: "fastcgi_pass php:9000;" },
    summary: ["Nginx → php:9000 (PHP-FPM) → db:3306."]
  });

  add({
    id: 28, sectionId: "pro", sectionTitle: "6. Təcrübə və Hero Yolu", title: "Yekun: Növbəti addımlar (Laravel & API)", readTime: "5 dəq", difficulty: "Hamı üçün",
    goals: ["PHP öyrənmə yol xəritəsini tamamlayacaqsan.", "Laravel/Symfony, PHPUnit və real portfolio layihəsinə necə keçəcəyini biləcəksən."],
    explanation: ["Təbriklər! Təmiz PHP 8, OOP, təhlükəsiz formalar, PDO və Auth əsaslarını bildikdən sonra istənilən PHP framework-ünü (Laravel, Symfony) çox sürətli öyrənəcəksən."],
    analogy: { title: "Həyatdan bənzətmə: Əl aləti → peşəkar emalatxana", body: "Təmiz PHP əsas bacarıqdır; Laravel isə sürətli istehsalat üçün hazır dəzgahdır." },
    glossary: [{ term: "Laravel", def: "Ən populyar müasir PHP web framework-ü." }],
    syntax: "// Növbəti addımlar:\n// 1. Öz PHP + MySQL qeyd/bloq tətbiqini qur\n// 2. GitHub-a yüklə\n// 3. Laravel və REST API-yə keç",
    flags: [{ flag: "php.net", desc: "Rəsmi PHP sənədləri.", example: "https://www.php.net/docs.php" }],
    examples: [{ title: "1. Gündəlik məşq", code: "10 dəq → oxu\n15 dəq → Simulyatorda sına\n5 dəq  → mini test", note: "Davamlılıq açardır." }],
    mistakes: [{ problem: "Təmiz PHP bilmədən birbaşa framework-ə atılmaq", solution: "Bu dərslikdəki təməli möhkəmləndir — sonra Laravel çox asan gələcək." }],
    task: { title: "Son tapşırıq", prompt: "İrəliləyiş səhifəsini aç və tamamladığın dərsləri yoxla!", hint: "Yuxarı menyu → İrəliləyiş.", answer: "Uğurlar, PHP Hero! 🚀" },
    summary: ["Təmiz PHP + Təhlükəsizlik + PDO = güclü backend təməli."]
  });
})();
