/* PHP Arayışı — 54 əsas funksiya və konstruksiya */
window.PhpGuide = window.PhpGuide || { sections: [], lessons: [], quizzes: {}, refs: [] };
(function () {
  function r(name, cat, desc, syntax, lesson) {
    return { id: (cat + "-" + name).replace(/[^a-z0-9]/gi, "-").toLowerCase(), name: name, category: cat, desc: desc, syntax: syntax, lessonId: lesson };
  }
  window.PhpGuide.refs = [
    /* Core (18) */
    r("<?php / ?>", "core", "PHP kod blokunun başlanğıcı.", "<?php echo 'Salam';", 1),
    r("echo", "core", "Mətni çıxışa göndərir.", "echo 'Salam PHP';", 2),
    r("var_dump()", "core", "Dəyişənin tipini və dəyərini göstərir.", "var_dump($x);", 2),
    r("gettype()", "core", "Tip adını qaytarır.", "gettype($x);", 3),
    r("isset()", "core", "Dəyişənin təyin olunduğunu yoxlayır.", "isset($ad)", 3),
    r("str_contains()", "core", "Alt sətrin varlığını yoxlayır (PHP 8).", "str_contains($s, 'PHP')", 4),
    r("str_starts_with()", "core", "Sətrin başlanğıcını yoxlayır.", "str_starts_with($s, 'Hi')", 4),
    r("trim()", "core", "Baş və son boşluqları silir.", "trim($s)", 4),
    r("?? (null coalesce)", "core", "Null olduqda defolt dəyər verir.", "$x ?? 'defolt'", 4),
    r("match", "core", "PHP 8 sərt (===) dəyər qaytaran seçim.", "match ($x) { 1 => 'A', default => 'B' };", 6),
    r("foreach", "core", "Massiv elementləri üzərində gəzir.", "foreach ($arr as $k => $v) {}", 7),
    r("count()", "core", "Massiv uzunluğunu qaytarır.", "count($arr)", 8),
    r("in_array()", "core", "Elementin massivdə olduğunu yoxlayır.", "in_array($x, $arr, true)", 8),
    r("array_map()", "core", "Hər elementi çevirir.", "array_map(fn($x) => $x * 2, $a)", 9),
    r("array_filter()", "core", "Şərtə uyanları süzür.", "array_filter($a, fn($x) => $x > 0)", 9),
    r("array_values()", "core", "Açarları 0..n kimi yenidən düzür.", "array_values($a)", 9),
    r("strict_types=1", "core", "Sərt tip yoxlamasını aktiv edir.", "declare(strict_types=1);", 10),
    r("require_once", "core", "Vacib faylı 1 dəfə qoşur.", "require_once __DIR__ . '/db.php';", 11),

    /* Web & OOP (18) */
    r("$_GET", "web", "URL sorğu parametrləri massivi.", "$q = $_GET['q'] ?? '';", 13),
    r("$_POST", "web", "POST forma məlumatları massivi.", "$e = $_POST['email'] ?? '';", 13),
    r("$_SERVER", "web", "Sorğu və server məlumatları.", "$_SERVER['REQUEST_METHOD']", 13),
    r("htmlspecialchars()", "web", "XSS hücumuna qarşı escape edir.", "htmlspecialchars($s, ENT_QUOTES, 'UTF-8')", 14),
    r("filter_var()", "web", "Email/URL/int doğrulaması.", "filter_var($e, FILTER_VALIDATE_EMAIL)", 14),
    r("session_start()", "web", "Server sessiyasını başladır.", "session_start();", 15),
    r("$_SESSION", "web", "İstifadəçi sessiya datası.", "$_SESSION['uid'] = 1;", 15),
    r("session_regenerate_id()", "web", "Login zamanı session ID yeniləyir.", "session_regenerate_id(true);", 15),
    r("setcookie()", "web", "Təhlükəsiz HttpOnly cookie yazır.", "setcookie('t','1',['httponly'=>true]);", 15),
    r("file_get_contents()", "web", "Fayl məzmununu oxuyur.", "file_get_contents($path)", 16),
    r("file_put_contents()", "web", "Fayla yazır (FILE_APPEND).", "file_put_contents($p, $d, FILE_APPEND)", 16),
    r("file_exists()", "web", "Faylın varlığını yoxlayır.", "file_exists($path)", 16),
    r("json_encode()", "web", "Massivi JSON-a çevirir.", "json_encode($a, JSON_UNESCAPED_UNICODE)", 17),
    r("json_decode()", "web", "JSON-u PHP massivinə çevirir.", "json_decode($raw, true)", 17),
    r("header()", "web", "HTTP başlığı göndərir.", "header('Content-Type: application/json');", 17),
    r("DateTimeImmutable", "web", "Dəyişməz müasir tarix obyekti.", "new DateTimeImmutable('now')", 18),
    r("class / readonly", "web", "OOP sinif və dəyişməz sahə.", "public readonly string $id", 19),
    r("interface", "web", "Sinif müqaviləsi (contract).", "interface Notifier {}", 20),

    /* DB & Security (18) */
    r("namespace", "db", "Ad toqquşmasının qarşısını alır.", "namespace App\\Models;", 21),
    r("use", "db", "Başqa namespace sinfini qoşur.", "use App\\Models\\User;", 21),
    r("composer require", "db", "Paket quraşdırır.", "composer require vendor/pkg", 21),
    r("try / catch", "db", "Exception tutub idarə edir.", "try { ... } catch (Throwable $e) {}", 22),
    r("throw", "db", "Yeni Exception qaldırır.", "throw new RuntimeException('Xəta');", 22),
    r("error_log()", "db", "Xətanı server loquna yazır.", "error_log($e->getMessage());", 22),
    r("new PDO()", "db", "Database bağlantısı yaradır.", "new PDO($dsn, $u, $p, $opts)", 23),
    r("ERRMODE_EXCEPTION", "db", "SQL xətalarını Exception edir.", "PDO::ERRMODE_EXCEPTION", 23),
    r("FETCH_ASSOC", "db", "Sətirləri açar-dəyər massivi qaytarır.", "PDO::FETCH_ASSOC", 23),
    r("utf8mb4", "db", "Tam Unicode və emoji charset.", "charset=utf8mb4", 23),
    r("getenv()", "db", "Parolu ENV-dən oxuyur.", "getenv('DB_PASS')", 23),
    r("$pdo->prepare()", "db", "SQLi-dən qoruyan şablon.", "$pdo->prepare('SELECT ... WHERE id = ?')", 24),
    r("$stmt->execute()", "db", "Parametrləri təhlükəsiz bağlayır.", "$stmt->execute([$id])", 24),
    r("$stmt->fetch()", "db", "Tək nəticə sətrini qaytarır.", "$stmt->fetch()", 24),
    r("$stmt->fetchAll()", "db", "Bütün nəticələri qaytarır.", "$stmt->fetchAll()", 25),
    r("password_hash()", "db", "Güclü bcrypt parol hash-i.", "password_hash($p, PASSWORD_DEFAULT)", 26),
    r("password_verify()", "db", "Parolu hash ilə yoxlayır.", "password_verify($p, $hash)", 26),
    r("display_errors=Off", "db", "Production-da xətanı gizlədir.", "display_errors = Off", 27),

    /* Hero & Production (18) */
    r("php -S", "db", "Daxili lokal inkişaf serverini açır.", "php -S localhost:8000 -t public", 29),
    r("php -l", "db", "Faylda sintaksis xətasını yoxlayır.", "php -l index.php", 29),
    r("php -m", "db", "Aktiv PHP genişlənmələrini göstərir.", "php -m", 29),
    r("$_FILES", "web", "Yüklənmiş faylların məlumat massivi.", "$_FILES['avatar']['tmp_name']", 30),
    r("finfo", "web", "Faylın real MIME tipini oxuyur.", "(new finfo(FILEINFO_MIME_TYPE))->file($p)", 30),
    r("move_uploaded_file()", "web", "Yüklənmiş faylı təhlükəsiz köçürür.", "move_uploaded_file($tmp, $dest)", 30),
    r("random_bytes()", "web", "Kriptoqrafik təsadüfi baytlar yaradır.", "bin2hex(random_bytes(32))", 31),
    r("hash_equals()", "web", "Timing attack-a qarşı sətir müqayisəsi.", "hash_equals($a, $b)", 31),
    r("enum", "core", "PHP 8.1+ sabit dəyər siyahısı.", "enum Role: string { case Admin = 'admin'; }", 32),
    r("trait", "core", "Ortaq metodları siniflərdə paylaşır.", "trait HasSlug {}", 32),
    r("abstract class", "core", "Birbaşa new edilməyən baza sinfi.", "abstract class Controller {}", 32),
    r("parse_url()", "web", "URL-dən təmiz path hissəsini ayırır.", "parse_url($uri, PHP_URL_PATH)", 33),
    r("http_response_code()", "web", "HTTP status kodunu təyin edir.", "http_response_code(404);", 33),
    r("beginTransaction()", "db", "PDO atomik əməliyyatı başladır.", "$pdo->beginTransaction();", 34),
    r("commit() / rollBack()", "db", "Transaction-u təsdiqləyir və ya geri alır.", "$pdo->rollBack();", 34),
    r("PDO::PARAM_INT", "db", "LIMIT/OFFSET-i int kimi bağlayır.", "$s->bindValue(':l', 10, PDO::PARAM_INT)", 34),
    r("curl_init()", "web", "Xarici API HTTP sorğusu başladır.", "$ch = curl_init($url);", 35),
    r("assertSame()", "core", "PHPUnit-də sərt (===) yoxlama.", "$this->assertSame(4, 2 + 2);", 36)
  ];
})();
