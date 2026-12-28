/* ZERO TO HERO PHP Mini Testlər — Dərs 1–28 (140 sual, qarışdırılır) */
window.PhpGuide = window.PhpGuide || { sections: [], lessons: [], quizzes: {}, refs: [] };
(function () {
  var Q = window.PhpGuide.quizzes;
  function q(t, o, a, e) { return { q: t, options: o, answer: a, explanation: e }; }

  Q[1] = [
    q("PHP kodu harada icra olunur?", ["Serverdə", "Yalnız CSS-də", "Brauzerin tarixçəsində", "Monitor kabelində"], 0, "PHP server-side dildir, brauzerə yalnız HTML/JSON gedir."),
    q("Brauzer PHP mənbə kodunu (parolları) görür?", ["Xeyr, yalnız nəticəni", "Bəli, həmişə", "Yalnız Ctrl+U ilə", "Yalnız mobildə"], 0, "Kod serverdə icra olunur və gizli qalır."),
    q("PHP daxili test serverini hansı əmr başladır?", ["php -S localhost:8000", "php --run-web", "echo server", "start php web"], 0, "Yerli inkişaf üçün əla daxili serverdir."),
    q("PHP kod bloku nə ilə başlayır?", ["<?php", "<script>", "<css>", "<!php>"], 0, "Standart PHP açılış teqi <?php-dir."),
    q("PHP nəticəni brauzerə nə kimi qaytara bilir?", ["HTML və ya JSON", "Yalnız MP3", "Yalnız ZIP", "Yalnız BMP"], 0, "Həm səhifə (HTML), həm API (JSON) qaytarır.")
  ];
  Q[2] = [
    q("Hər PHP əmrinin sonunda nə qoyulur?", ["; (nöqtəli vergül)", ". (nöqtə)", ": (iki nöqtə)", ", (vergül)"], 0, "; ifadəni bitirir."),
    q("Dəyişənin tipini və dəyərini göstərən debug funksiyası?", ["var_dump()", "echo_all()", "show_type()", "print_css()"], 0, "var_dump() tam tip və ölçü göstərir."),
    q("HTML içində qısa echo teqi hansıdır?", ["<?=", "<??", "<?!", "<?%"], 0, "<?= $ad ?> qısa formadır."),
    q("PHP tək sətirli şərhi hansıdır?", ["// şərh", "<!-- şərh -->", "%% şərh", "** şərh"], 0, "// və # tək sətirli şərhdir."),
    q("Sırf PHP faylında sondakı ?> teqini nə etmək tövsiyə olunur?", ["Yazmamaq", "3 dəfə yazmaq", "Boşluqla əhatə", "Hər sətirdə yazmaq"], 0, "Boşluq/header xətalarının qarşısını alır.")
  ];
  Q[3] = [
    q("PHP-də bütün dəyişənlər hansı simvolla başlayır?", ["$", "@", "%", "&"], 0, "$ad, $yas, $bal."),
    q("19.99 ədədi PHP-də hansı tipdir?", ["float", "int", "bool", "null"], 0, "Kəsr ədədlər float adlanır."),
    q("Dəyişənin təyin edilib-edilmədiyini nə yoxlayır?", ["isset()", "has()", "check()", "is_var()"], 0, "isset($ad) true/false qaytarır."),
    q("Heç bir dəyərin olmaması hansı tipdir?", ["null", "true", "42", "'ok'"], 0, "null boşluq mənasını verir."),
    q("Dəyişənin tip adını qaytaran funksiya?", ["gettype()", "type_of()", "class_is()", "kind()"], 0, "gettype(42) → 'integer'.")
  ];
  Q[4] = [
    q("PHP-də iki stringi birləşdirən operator hansıdır?", [". (nöqtə)", "+ (plus)", "& (ampersand)", ": (iki nöqtə)"], 0, "'A' . 'B' = 'AB'."),
    q("Dəyişən hansı dırnaq içində avtomatik dəyərinə çevrilir?", ["Cüt dırnaq \"...\"", "Tək dırnaq '...'", "Heç biri", "Yalnız mötərizədə"], 0, "\"Salam, $ad!\"."),
    q("Dəyişən null/yoxdursa defolt dəyər verən operator?", ["??", "&&", "=>", "->"], 0, "$_GET['q'] ?? ''."),
    q("PHP 8-də sətrdə sözün varlığını nə yoxlayır?", ["str_contains()", "str_has()", "find_word()", "has_text()"], 0, "Boolean qaytarır."),
    q("Dəyər və tipi birlikdə yoxlayan müqayisə?", ["===", "==", "=", "=>"], 0, "5 === '5' → false.")
  ];
  Q[5] = [
    q("if-dən sonra ikinci şərt necə yazılır?", ["elseif", "elif", "otherwise", "when"], 0, "PHP-də elseif işlədilir."),
    q("if ($a = 5) yazmaq nə edir?", ["Mənimsətmə edir", "Müqayisə edir", "Silir", "Döngü açır"], 0, "Müqayisə üçün === yaz."),
    q("Qısa ternary şərt operatoru hansıdır?", ["? :", "??", "::", "=>"], 0, "$ok ? 'Bəli' : 'Xeyr'."),
    q("Hər iki şərtin doğru olmasını nə yoxlayır?", ["&&", "||", "!", "=="], 0, "Məntiqi VƏ operatorudur."),
    q("0, '', null, [] şərt içində nə sayılır?", ["false (falsy)", "true (truthy)", "Error", "float"], 0, "Boş dəyərlər falsy-dir.")
  ];
  Q[6] = [
    q("PHP 8-də switch-in müasir və sərt əvəzi?", ["match", "select", "case", "pick"], 0, "match === ilə müqayisə edir."),
    q("match ifadəsində break yazmaq lazımdır?", ["Xeyr", "Bəli, həmişə", "Yalnız 2 halda", "Yalnız stringdə"], 0, "Hər budaq dərhal dəyər qaytarır."),
    q("Heç bir hal uyğun gəlməyəndə hansı budaq işləyir?", ["default", "else", "other", "none"], 0, "default yazılmasa UnhandledMatchError çıxır."),
    q("match hansı müqayisədən istifadə edir?", ["=== (sərt)", "== (zəif)", "LIKE", "regex"], 0, "Tip fərqlərini də yoxlayır."),
    q("match ifadəsinin sonunda nə qoyulur?", ["; (nöqtəli vergül)", ": (iki nöqtə)", "}", "."], 0, "İfadə olduğu üçün ; lazımdır.")
  ];
  Q[7] = [
    q("Massiv üzərində gəzmək üçün ən rahat PHP döngüsü?", ["foreach", "switch", "match", "try"], 0, "foreach ($arr as $k => $v)."),
    q("Döngüdən dərhal çıxan açar söz?", ["break", "stop", "quit", "end"], 0, "Döngünü dayandırır."),
    q("Cari addımı ötürən açar söz?", ["continue", "skip", "pass", "next"], 0, "Növbəti iterasiyaya keçir."),
    q("foreach ($bal as $ad => $x) yazılışında $ad nədir?", ["Açar (key)", "Ümumi cəm", "Uzunluq", "Tip adı"], 0, "Key => value oxuyur."),
    q("while şərti həmişə true qalarsa nə olur?", ["Sonsuz döngü", "Avtomatik bitir", "Massiv yaranır", "Null qaytarır"], 0, "Sayğacı yenilə.")
  ];
  Q[8] = [
    q("Element sayını hansı funksiya qaytarır?", ["count()", "size()", "len()", "total()"], 0, "count($arr)."),
    q("Massivin sonuna element necə əlavə olunur?", ["$arr[] = $val;", "$arr.add($val);", "push $arr;", "$arr += $val;"], 0, "Ən qısa PHP üsuludur."),
    q("in_array() sərt müqayisə etsin deyə 3-cü parametr?", ["true", "false", "0", "'ok'"], 0, "in_array($x, $arr, true)."),
    q("['ad' => 'Nadir'] hansı massiv növüdür?", ["Assosiativ", "İndeksli", "Boş", "Boolean"], 0, "Açar-dəyər massividir."),
    q("Müasir qısa massiv sintaksisi?", ["[1, 2, 3]", "{1, 2, 3}", "<1, 2, 3>", "(1, 2, 3)"], 0, "[...] standartdır.")
  ];
  Q[9] = [
    q("Hər elementi çevirən massiv funksiyası?", ["array_map()", "array_sum()", "array_pop()", "sort()"], 0, "Yeni çevrilmiş massiv verir."),
    q("Şərtə uyanları süzən funksiya?", ["array_filter()", "array_keys()", "count()", "implode()"], 0, "Açarları qoruduğu üçün array_values faydalıdır."),
    q("Filterdən sonra indeksləri 0,1,2... edən funksiya?", ["array_values()", "array_flip()", "array_rand()", "reset()"], 0, "JSON massivi üçün vacibdir."),
    q("Spread ilə iki massivi birləşdirmə?", ["[...$a, ...$b]", "$a + $b only", "join($a,$b)", "concat()"], 0, "PHP 7.4+ sintaksisidir."),
    q("array_merge() nə edir?", ["Massivləri birləşdirir", "Sətri bölür", "Massivi silir", "Tipi dəyişir"], 0, "Birləşmiş yeni massiv qaytarır.")
  ];
  Q[10] = [
    q("Sərt tip yoxlamasını faylda nə aktiv edir?", ["declare(strict_types=1);", "use strict;", "type safe;", "mode strict;"], 0, "<?php-dən dərhal sonra yazılır."),
    q("Qısa arrow function hansı açar sözlə yazılır?", ["fn($x) => ...", "def $x:", "lambda:", "fun =>"], 0, "PHP 7.4+ qısa funksiya."),
    q("PHP 8 named argument nümunəsi?", ["topla(b: 5, a: 3)", "topla(b=5, a=3)", "topla(b->5)", "topla(b::5)"], 0, "Sıra qarışmadan aydın çağırış."),
    q("strict_types=1 harada yazılmalıdır?", ["Ən birinci sətirdə", "Faylın sonunda", "Funksiya içində", "HTML içində"], 0, "<?php-dən sonra ilk bəyanat."),
    q("Funksiyadan dəyər qaytaran açar söz?", ["return", "send", "out", "yield_end"], 0, "return $a + $b;")
  ];
  Q[11] = [
    q("Vacib fayl tapılmasa işi dayandıran əmr?", ["require_once", "include", "echo", "load"], 0, "Fatal error verərək səhvi dərhal göstərir."),
    q("Cari faylın qovluq yolunu verən sabit?", ["__DIR__", "__CSS__", "__URL__", "__APP__"], 0, "__DIR__ . '/config.php'."),
    q("Eyni faylın 2 dəfə qoşulmasının qarşısını nə alır?", ["require_once", "include", "eval", "copy"], 0, "Təkrar funksiya xətasını önləyir."),
    q("Optional şablon hissəsi üçün hansı uyğundur?", ["include", "require_once", "die", "exit"], 0, "Tapılmasa yalnız warning verir."),
    q("Nisbi yol əvəzinə niyə __DIR__ seçilir?", ["Etibarlı tam yol", "Daha rənglidir", "CSS sürətlənir", "SQL qoruyur"], 0, "İstənilən qovluqdan işləyir.")
  ];
  Q[12] = [
    q("Dəyişməz sabit hansı açar sözlə yaradılır?", ["const", "var", "$const", "let"], 0, "const APP_NAME = 'Demo';"),
    q("PHP sabit adlarında $ işarəsi yazılır?", ["Xeyr", "Bəli", "Yalnız rəqəmdə", "Yalnız arrayda"], 0, "APP_NAME kimi yazılır."),
    q("Funksiya içindəki dəyişən xaricdə görünür?", ["Xeyr (lokal scope)", "Bəli, həmişə", "Yalnız string", "Yalnız int"], 0, "Dəyəri return və ya parametr ilə ötür."),
    q("global $x yerinə daha təmiz üsul?", ["Parametr kimi ötürmək", "100 global yazmaq", "eval işlətmək", "cookie yazmaq"], 0, "Funksiyanı proqnozlaşdırılan edir."),
    q("Sabit adları adətən necə yazılır?", ["BÖYÜK_HƏRFLƏ", "kiçik", "rəqəmlə", "$ilə"], 0, "MAX_LIMIT, SITE_LANG.")
  ];
  Q[13] = [
    q("Parol və login forması hansı HTTP metodu ilə göndərilməlidir?", ["POST", "GET", "HEAD", "TRACE"], 0, "GET məlumatı URL-də açıq göstərir."),
    q("URL-dəki ?q=php parametrini PHP necə oxuyur?", ["$_GET['q']", "$_POST['q']", "$_FILE['q']", "$_ENV['q']"], 0, "?? '' ilə təhlükəsiz oxu."),
    q("POST forma məlumatı hansı massivdə olur?", ["$_POST", "$_GET", "$_COOKIE", "$_PATH"], 0, "Sorğu gövdəsində gəlir."),
    q("Sorğu metodunu (GET/POST) haradan yoxlayırıq?", ["$_SERVER['REQUEST_METHOD']", "$_GET['method']", "$_POST['type']", "count()"], 0, "=== 'POST'."),
    q("Axtarış filtri üçün hansı metod uyğundur?", ["GET", "DELETE", "PATCH", "TRACE"], 0, "Linki paylaşmaq rahatdır.")
  ];
  Q[14] = [
    q("XSS hücumuna qarşı HTML çıxışını qoruyan funksiya?", ["htmlspecialchars()", "trim()", "md5()", "count()"], 0, "ENT_QUOTES, 'UTF-8' ilə yaz."),
    q("E-poçt formatını yoxlayan hazır PHP funksiyası?", ["filter_var()", "email_ok()", "is_mail()", "str_email()"], 0, "FILTER_VALIDATE_EMAIL."),
    q("XSS nədir?", ["Zərərli JS yeridilməsi", "Yavaş CSS", "Şəkil kəsilməsi", "Port dolması"], 0, "Cross-Site Scripting."),
    q("echo $_GET['msg'] niyə təhlükəlidir?", ["XSS riski yaradır", "Çox sürətlidir", "UTF-8 pozur", "RAM boşaldır"], 0, "Həmişə escape et."),
    q("htmlspecialchars-ın 2-ci və 3-cü arqumenti?", ["ENT_QUOTES, 'UTF-8'", "0, 'ASCII'", "true, false", "1, 'LATIN'"], 0, "Həm tək, həm cüt dırnaqları qoruyur.")
  ];
  Q[15] = [
    q("Session məlumatları harada saxlanır?", ["Serverdə", "URL-də", "CSS faylında", "Şəkil içində"], 0, "Cookie yalnız ID nömrəni saxlayır."),
    q("session_start() nə vaxt çağırılmalıdır?", ["HTML çıxışından əvvəl", "<footer> içində", "echo-dan sonra", "Fayl sonunda"], 0, "Headers already sent xətasını önləyir."),
    q("JS-in cookie oxumasını bloklayan bayraq?", ["httponly", "readable", "visible", "public"], 0, "XSS riskini azaldır."),
    q("Login sonrası session fixation-a qarşı nə çağırılır?", ["session_regenerate_id(true)", "session_pause()", "cookie_clear()", "reset()"], 0, "Yeni sessiya ID yaradır."),
    q("Logout zamanı hansı funksiya sessiyanı bağlayır?", ["session_destroy()", "session_stop()", "exit_user()", "logout()"], 0, "Əvvəl $_SESSION = []; et.")
  ];
  Q[16] = [
    q("Fayl məzmununu bir sətirdə oxuyan funksiya?", ["file_get_contents()", "read_all()", "open_text()", "get_doc()"], 0, "Sadə oxuma üçün ideal."),
    q("Faylı silmədən sonuna əlavə edən bayraq?", ["FILE_APPEND", "FILE_RESET", "FILE_NEW", "FILE_CUT"], 0, "LOCK_EX ilə birləşdir."),
    q("Oxumazdan əvvəl faylın varlığını nə yoxlayır?", ["file_exists()", "has_file()", "is_ok()", "dir_has()"], 0, "Warning-in qarşısını alır."),
    q("Paralel yazışda fayl pozulmasın deyə hansı bayraq?", ["LOCK_EX", "NO_LOCK", "FAST_IO", "SYNC_OFF"], 0, "Yazma zamanı kilidləyir."),
    q("İstifadəçi inputunu fayl yoluna birbaşa qoşmaq?", ["Path traversal riskidir", "Ən təhlükəsiz yoldur", "CSS-i sürətləndirir", "Tələb olunur"], 0, "basename() və whitelist işlət.")
  ];
  Q[17] = [
    q("PHP massivini JSON mətninə çevirən funksiya?", ["json_encode()", "json_parse()", "to_json()", "arr_json()"], 0, "JSON_UNESCAPED_UNICODE əlavə et."),
    q("JSON-u assosiativ PHP massivinə çevirmək üçün 2-ci arqument?", ["true", "false", "0", "'obj'"], 0, "json_decode($raw, true)."),
    q("Azərbaycan hərfləri \\u0259 çıxmasın deyə hansı bayraq?", ["JSON_UNESCAPED_UNICODE", "JSON_PRETTY", "JSON_RAW", "JSON_AZ"], 0, "Oxunaqlı UTF-8 JSON verir."),
    q("API cavabında hansı Content-Type göndərilir?", ["application/json", "text/css", "image/png", "audio/mp3"], 0, "Brauzer/client JSON olduğunu bilir."),
    q("HTTP status kodunu təyin edən funksiya?", ["http_response_code()", "set_status()", "code_http()", "reply_code()"], 0, "200, 201, 404, 500.")
  ];
  Q[18] = [
    q("Tarixi dəyişəndə orijinalı qoruyan müasir sinif?", ["DateTimeImmutable", "OldDate", "TimeText", "Clock"], 0, "Yan təsir (side-effect) yaratmır."),
    q("Azərbaycan vaxt zonası adı?", ["Asia/Baku", "Europe/AZ", "GMT/Baku", "UTC/AZ"], 0, "new DateTimeZone('Asia/Baku')."),
    q("Tarixi '28.12.2026' kimi çap edən format?", ["d.m.Y", "Y-d-m", "H:i:s", "M/Y"], 0, "$now->format('d.m.Y')."),
    q("+7 days metodu DateTimeImmutable-da orijinalı dəyişir?", ["Xeyr, yeni obyekt verir", "Bəli, dəyişir", "Silir", "Null edir"], 0, "Təhlükəsizdir."),
    q("Timezone yazılmasa nə baş verə bilər?", ["Saat fərqi xətası", "PHP açılmır", "CSS itir", "SQL silinir"], 0, "Server defolt UTC ola bilər.")
  ];
  Q[19] = [
    q("PHP-də obyektin metodunu hansı simvolla çağırırıq?", ["-> (ox)", ". (nöqtə)", ":: (qoşa)", "=> (qalın ox)"], 0, "$u->greet()."),
    q("Obyekt yarananda avtomatik işləyən metod?", ["__construct", "__start", "__init", "__open"], 0, "Constructor property promotion ilə qısadır."),
    q("Yalnız bir dəfə təyin olunan sahə açar sözü?", ["readonly", "static", "global", "open"], 0, "PHP 8.1+ readonly."),
    q("Yalnız sinfin özündə görünən giriş səviyyəsi?", ["private", "public", "free", "shared"], 0, "Encapsulation verir."),
    q("Yeni obyekt yaratmaq üçün açar söz?", ["new", "make", "create", "build"], 0, "$u = new User(...).")
  ];
  Q[20] = [
    q("Başqa sinifdən miras almaq üçün açar söz?", ["extends", "uses", "copies", "links"], 0, "class Admin extends User."),
    q("Interface müqaviləsini yerinə yetirən açar söz?", ["implements", "extends", "imports", "calls"], 0, "class Email implements Notifier."),
    q("Interface daxilində metod gövdəsi ({ ... }) yazılır?", ["Xeyr, yalnız imza", "Bəli, həmişə", "Yalnız static", "Yalnız 1 metod"], 0, "Metod imzası ; ilə bitir."),
    q("Interface-in əsas faydası nədir?", ["Asan əvəz və test", "Daha yavaş kod", "Rəng artırır", "HTML silir"], 0, "Polimorfizm təmin edir."),
    q("Bir sinif neçə interface implement edə bilər?", ["Bir neçə (vergüllə)", "Yalnız 1", "Heç bir", "Yalnız 2"], 0, "PHP çoxlu interface dəstəkləyir.")
  ];
  Q[21] = [
    q("PHP paket menecerinin adı nədir?", ["Composer", "npm", "pip", "cargo"], 0, "composer.json və vendor/."),
    q("Sinif adı toqquşmasını nə həll edir?", ["namespace", "echo", "cookie", "trim"], 0, "namespace App\\Models;."),
    q("Hansı qovluq Git-ə commit edilməməlidir?", ["vendor/", "src/", "public/", "tests/"], 0, "composer install ilə bərpa olunur."),
    q("Composer autoload faylı?", ["vendor/autoload.php", "node_modules.php", "index.css", "boot.ini"], 0, "require_once __DIR__ . '/vendor/autoload.php'."),
    q("Başqa namespace sinfini import edən açar söz?", ["use", "import", "from", "take"], 0, "use App\\Models\\User;")
  ];
  Q[22] = [
    q("Həm Error, həm Exception tutan interfeys?", ["Throwable", "Object", "Array", "String"], 0, "catch (Throwable $e)."),
    q("Production-da xəta detalını haraya yazmaq düzgündür?", ["error_log() (loqa)", "echo ilə ekrana", "URL-ə", "Title teqinə"], 0, "Təhlükəsizlik sızmasının qarşısını alır."),
    q("Xətanı qəsdən qaldıran açar söz?", ["throw", "drop", "break", "stop"], 0, "throw new RuntimeException('...');"),
    q("DB xətası üçün konkret exception sinfi?", ["PDOException", "CssError", "HtmlWarn", "JsonStop"], 0, "Spesifik tutmaq yaxşı praktikadır."),
    q("Xəta çıxanda istifadəçiyə nə göstərilməlidir?", ["Aydın təhlükəsiz mesaj", "Stack trace + parol", "Boş ağ ekran", "SQL kodu"], 0, "Yaxşı UX + təhlükəsizlik.")
  ];
  Q[23] = [
    q("MySQL/PostgreSQL üçün müasir PHP database sinfi?", ["PDO", "mysql_old", "fopen", "curl"], 0, "Vahid və təhlükəsiz interfeysdir."),
    q("Tam Azərbaycan hərfləri və emoji üçün charset?", ["utf8mb4", "latin1", "ascii", "cp1251"], 0, "DSN-də charset=utf8mb4."),
    q("SQL xətalarında Exception atan PDO ayarı?", ["ERRMODE_EXCEPTION", "ERRMODE_SILENT", "FETCH_NUM", "AUTOCOMMIT"], 0, "Bug-ları dərhal tutur."),
    q("Database parolunu haradan oxumaq düzgündür?", ["ENV / .env (getenv)", "Açıq koda yazmaq", "HTML kommentə", "URL-ə"], 0, "Parol Git-ə düşməməlidir."),
    q("Sətirləri açar-dəyər massivi qaytaran fetch modu?", ["FETCH_ASSOC", "FETCH_CSS", "FETCH_IMG", "FETCH_NONE"], 0, "$row['name'] kimi oxunur.")
  ];
  Q[24] = [
    q("SQL Injection hücumunu tam önləyən üsul?", ["prepare() + execute()", "String yapışdırmaq", "trim()", "echo"], 0, "SQL kodu ilə data ayrılır."),
    q("Named placeholder nümunəsi?", [":email", "$email", "@email", "#email"], 0, "WHERE email = :email."),
    q("WHERE id = '$id' birbaşa yazmaq niyə təhlükəlidir?", ["SQL Injection riski", "Sürəti azaldır", "Charset pozur", "Port bağlanır"], 0, "Hücumçu sorğunu dəyişə bilər."),
    q("execute(['email' => $e]) nə edir?", ["Parametri təhlükəsiz bağlayır", "Cədvəli silir", "JSON çap edir", "Session açır"], 0, "Placeholder dəyərini ötürür."),
    q("Tək nəticə sətrini alan PDO metodu?", ["fetch()", "getOne()", "read()", "pop()"], 0, "Çoxlu sətir üçün fetchAll().")
  ];
  Q[25] = [
    q("UPDATE və DELETE zamanı nəyi unutmaq olmaz?", ["WHERE şərti", "ORDER BY", "LIMIT 0", "echo"], 0, "WHERE olmasa bütün cədvəl dəyişər/silinər."),
    q("Bütün sətirləri massiv kimi qaytaran metod?", ["fetchAll()", "fetchOne()", "list()", "all()"], 0, "$stmt->fetchAll()."),
    q("CRUD-da 'C' və 'D' nədir?", ["Create və Delete", "Copy və Drop", "CSS və DOM", "Class və Data"], 0, "Create, Read, Update, Delete."),
    q("Təsir edilən sətir sayını nə verir?", ["rowCount()", "countAll()", "affected()", "size()"], 0, "DELETE/UPDATE yoxlaması üçün."),
    q("Yeni sətir əlavə edən SQL komandası?", ["INSERT INTO", "SELECT FROM", "DROP TABLE", "SHOW KEYS"], 0, "Prepared statement ilə yaz.")
  ];
  Q[26] = [
    q("Parolu təhlükəsiz hash-ləyən PHP funksiyası?", ["password_hash()", "md5()", "sha1()", "base64_encode()"], 0, "PASSWORD_DEFAULT (bcrypt)."),
    q("Girişdə parolu hash ilə yoxlayan funksiya?", ["password_verify()", "password_eq()", "md5_check()", "==="], 0, "Təhlükəsiz müqayisə aparır."),
    q("md5($password) niyə qətiyyən olmaz?", ["Sürətlə qırılır", "Yalnız rəqəm alır", "PHP 8-də yoxdur", "Fayl böyüdür"], 0, "Yalnız password_hash işlət."),
    q("Uğurlu login-dən sonra nə yenilənməlidir?", ["session_regenerate_id(true)", "CSS faylı", "DNS cache", "Title"], 0, "Session fixation-u bloklayır."),
    q("Parol hash-i geri açıq mətnə çevrilir?", ["Xeyr, birtərəflidir", "Bəli, decode ilə", "Yalnız GET ilə", "Yalnız root-a"], 0, "Ona görə password_verify işlədilir.")
  ];
  Q[27] = [
    q("Nginx .php sorğusunu hara ötürür?", ["fastcgi_pass php:9000", "localhost:80", "db:3306", "redis:6379"], 0, "PHP-FPM servisinə."),
    q("Production php.ini-də display_errors necə olmalıdır?", ["Off", "On", "All", "Debug"], 0, "Xətalar yalnız loga yazılmalıdır."),
    q("PDO MySQL genişlənməsini Dockerfile-da nə qurur?", ["docker-php-ext-install pdo_mysql", "npm install mysql", "apt remove php", "pip add sql"], 0, "Rəsmi PHP image helper-idir."),
    q("Yaxşı stack-də xarici dünyaya hansı port açılır?", ["Yalnız Nginx", "MySQL 3306", "PHP 9000", "Hamısı"], 0, "DB və PHP daxili şəbəkədə qalır."),
    q("PHP-FPM hansı veb serverlə birlikdə klassik stack qurur?", ["Nginx", "Notepad", "Excel", "Git"], 0, "Nginx + PHP-FPM + MySQL.")
  ];
  Q[28] = [
    q("Ən populyar müasir PHP web framework-ü?", ["Laravel", "jQuery", "Bootstrap", "Tailwind"], 0, "Təmiz PHP-dən sonra Laravel çox rahat gəlir."),
    q("Rəsmi PHP sənədlərinin ünvanı?", ["php.net", "w3c.zip", "local.txt", "only-pdf.com"], 0, "https://www.php.net/docs.php."),
    q("Framework-ə keçməzdən əvvəl nə vacibdir?", ["Təmiz PHP + PDO + təhlükəsizlik", "Heç nə", "Yalnız rəng seçimi", "50 plugin"], 0, "Güclü təməl hər framework-ü asanlaşdırır."),
    q("Öyrənməni möhkəmləndirən ən güclü addım?", ["Real mini layihə qurmaq", "Yalnız video izləmək", "Kod köçürmək", "Testsiz keçmək"], 0, "Praktika əsasdır."),
    q("Layihələri paylaşıb portfolio qurmaq üçün?", ["Git / GitHub", "USB fləş", "SMS", "PDF"], 0, "İşəgötürənlər real repoya baxır.")
  ];
  Q[29] = [
    q("XAMPP olmadan lokal PHP serverini nə başladır?", ["php -S localhost:8000 -t public", "php -r server start", "php --run-web 8000", "open index.php"], 0, "PHP-nin daxili inkişaf serveri öyrənmək üçün kifayətdir."),
    q("Faylı icra etmədən sintaksis xətasını hansı komanda yoxlayır?", ["php -l app.php", "php -v app.php", "php -m app.php", "php -s app.php"], 0, "-l (lint) flag-ı yalnız sintaksisi yoxlayır."),
    q("php -S zamanı -t public nəyi təyin edir?", ["Document root qovluğunu", "Terminal şriftini", "MySQL parolunu", "Test müddətini"], 0, "İnternetə yalnız public/ qovluğu açılmalıdır."),
    q("Aktiv PHP genişlənmələrini hansı komanda göstərir?", ["php -m", "php -x", "php -e", "php -t"], 0, "pdo_mysql, curl və mbstring kimi modulları göstərir."),
    q("php -S serverini real production saytda işlətmək düzgündürmü?", ["Xeyr, Nginx + PHP-FPM lazımdır", "Bəli, milyon istifadəçi tutur", "Yalnız HTTPS ilə bəli", "Yalnız Windows-da bəli"], 0, "Daxili server yalnız inkişaf və test üçündür.")
  ];
  Q[30] = [
    q("Fayl yükləyən HTML formasında hansı enctype məcburidir?", ["multipart/form-data", "application/json", "text/plain", "application/xml"], 0, "Bu olmadan $_FILES boş massiv qalır."),
    q("Faylın uzantısına yox, real məzmun tipinə baxan PHP sinfi?", ["finfo (FILEINFO_MIME_TYPE)", "basename()", "strlen()", "trim()"], 0, "finfo fayl baytlarını oxuyub real MIME tipini verir."),
    q("Yüklənmiş faylı təhlükəsiz köçürən funksiya?", ["move_uploaded_file()", "rename_any_file()", "copy_user_file()", "file_put_contents()"], 0, "Yalnız real HTTP upload olunmuş müvəqqəti faylı köçürür."),
    q("Yükləmənin xətasız tamamlandığını hansı sabit bildirir?", ["UPLOAD_ERR_OK", "UPLOAD_SUCCESS", "FILE_READY", "ERR_NONE"], 0, "Dəyəri 0-dır və ilk yoxlamadır."),
    q("İstifadəçinin göndərdiyi fayl adını birbaşa saxlamaq niyə risklidir?", ["Yol və zərərli skript riski yaradır", "Faylı kiçildir", "CSS-i pozur", "RAM-ı doldurur"], 0, "bin2hex(random_bytes(16)) ilə yeni ad verilməlidir.")
  ];
  Q[31] = [
    q("CSRF tokenlərini serverdə hansı funksiya ilə müqayisə etmək düzgündür?", ["hash_equals()", "strcmp()", "=== operatoru", "strpos()"], 0, "Timing hücumlarına qarşı sabit vaxtda müqayisə edir."),
    q("Kriptoqrafik güclü təsadüfi token nə ilə yaradılır?", ["bin2hex(random_bytes(32))", "rand(1, 9999)", "time()", "uniqid()"], 0, "rand() və time() təxmin edilə bilər."),
    q("DB parolu kimi sirlər harada saxlanmalıdır?", [".env faylında (Git-dən kənarda)", "index.php-nin başında", "JavaScript faylında", "README.md-də"], 0, ".env faylı .gitignore siyahısında olmalıdır."),
    q("Git-ə parolsuz şablon kimi hansı fayl əlavə olunur?", [".env.example", ".env.prod", ".env.secret", "passwords.txt"], 0, "Başqa developerlər üçün lazım olan açar adlarını göstərir."),
    q("CSRF yoxlaması uğursuz olduqda hansı HTTP kodu qaytarılır?", ["403 Forbidden", "200 OK", "301 Redirect", "201 Created"], 0, "İcazəsiz sorğu rədd edilir.")
  ];
  Q[32] = [
    q("Səhv string statusların yerinə PHP 8.1+ hansı konstruksiyanı verir?", ["enum", "goto", "global", "eval"], 0, "Enum yalnız icazəli dəyərləri qəbul edir."),
    q("Bir neçə sinifdə ortaq metodları təkrar yazmadan paylaşmaq üçün?", ["trait", "namespace", "const", "return"], 0, "use TraitName; ilə sinfə əlavə olunur."),
    q("Abstract sinifdən birbaşa new ilə obyekt yaratmaq olarmı?", ["Xeyr, yalnız extends edən sinifdən", "Bəli, həmişə olar", "Yalnız static metod varsa", "Yalnız PHP 7-də"], 0, "Abstract sinif yalnız baza şablonudur."),
    q("Backed Enum nümunəsi hansıdır?", ["enum Role: string { ... }", "enum Role = [];", "string enum Role()", "define('Role', enum)"], 0, "Dəyərini ->value ilə oxumaq olur."),
    q("Enum-la birlikdə bütün halları səliqəli yoxlayan ifadə?", ["match ($status)", "while ($status)", "foreach ($status)", "include ($status)"], 0, "match sərt müqayisə və tamlıq yoxlaması verir.")
  ];
  Q[33] = [
    q("Müasir PHP tətbiqlərində bütün sorğular hansı tək fayla düşür?", ["public/index.php", "src/db.php", "views/footer.php", ".env"], 0, "Bu yanaşma Front Controller adlanır."),
    q("MVC-də SQL sorğuları və biznes məntiqi harada olmalıdır?", ["Model / Repository qatında", "HTML View faylında", "CSS faylında", "JavaScript alert-də"], 0, "View yalnız hazır datanı göstərməlidir."),
    q("URL-dən query string olmadan təmiz path çıxaran funksiya?", ["parse_url($uri, PHP_URL_PATH)", "explode(' ', $uri)", "strip_tags($uri)", "basename($uri)"], 0, "/users?page=2 sətrindən /users qaytarır."),
    q("Tapılmayan route üçün hansı HTTP statusu göndərilir?", ["404", "200", "204", "302"], 0, "http_response_code(404); istifadə olunur."),
    q(".env və src/ qovluqları public/ qovluğundan harada qalmalıdır?", ["Kənarda (üst qovluqda)", "public/images içində", "public/css içində", "public/index.html-də"], 0, "İstifadəçilər mənbə kodu birbaşa aça bilməməlidir.")
  ];
  Q[34] = [
    q("Birdən çox SQL yazmasını bölünməz (ya hamısı, ya heç biri) edən mexanizm?", ["PDO Transaction", "HTML Form", "Cookie", "Session"], 0, "beginTransaction(), commit() və rollBack() ilə idarə olunur."),
    q("Transaction zamanı xəta baş verəndə nə çağırılmalıdır?", ["$pdo->rollBack()", "$pdo->commit()", "$pdo->drop()", "$pdo->reset()"], 0, "Yarımçıq dəyişiklikləri geri qaytarır."),
    q("foreach içində hər element üçün ayrı SELECT atmaq nə adlanır?", ["N+1 sorğu problemi", "XSS hücumu", "CSRF xətası", "PSR-12"], 0, "JOIN ilə bir sorğuda həll edilir."),
    q("LIMIT və OFFSET dəyərləri prepared sorğuda necə bağlanmalıdır?", ["PDO::PARAM_INT ilə", "PDO::PARAM_BOOL ilə", "SQL sətrinə yapışdıraraq", "Base64 ilə"], 0, "Bəzi sürücülər string LIMIT-də xəta verir."),
    q("$page = 3 və $limit = 10 olduqda OFFSET neçədir?", ["20", "30", "10", "3"], 0, "($page - 1) * $limit = 2 * 10 = 20.")
  ];
  Q[35] = [
    q("cURL cavabını ekrana yazmaq əvəzinə dəyişənə qaytarmaq üçün?", ["CURLOPT_RETURNTRANSFER => true", "CURLOPT_PRINT => false", "CURLOPT_ECHO => false", "CURLOPT_CACHE => true"], 0, "Əks halda curl_exec() nəticəni birbaşa çap edir."),
    q("Xarici API ilişdikdə saytın donmaması üçün nə təyin olunur?", ["CURLOPT_TIMEOUT", "CURLOPT_COLOR", "CURLOPT_COOKIE", "CURLOPT_SIZE"], 0, "Məsələn, 5 saniyəlik maksimum gözləmə."),
    q("HTTP cavab status kodunu (200, 404, 500) almaq üçün?", ["curl_getinfo($ch, CURLINFO_HTTP_CODE)", "curl_status($ch)", "http_get_code($ch)", "curl_code()"], 0, "200–299 aralığı uğurlu sayılır."),
    q("CURLOPT_SSL_VERIFYPEER => false yazmaq niyə təhlükəlidir?", ["MITM hücumuna yol açır", "Faylı silir", "JSON-u pozur", "RAM-ı azaldır"], 0, "SSL sertifikat yoxlaması həmişə açıq qalmalıdır."),
    q("Authorization başlığında göndərilən API açarı adətən nə adlanır?", ["Bearer Token", "GET Param", "CSS Variable", "DSN"], 0, "Authorization: Bearer <token> formatında gedir.")
  ];
  Q[36] = [
    q("PHPUnit-də həm dəyəri, həm tipi (===) yoxlayan metod?", ["assertSame()", "assertLike()", "assertMaybe()", "assertRough()"], 0, "'5' və 5 fərqli tip sayılır."),
    q("PHPUnit-i yalnız inkişaf üçün Composer ilə necə qururuq?", ["composer require --dev phpunit/phpunit", "composer install --prod phpunit", "php -S phpunit", "npm i phpunit"], 0, "--dev production paketlərini yüngül saxlayır."),
    q("PHP-FIG tərəfindən qəbul edilən rəsmi kod üslubu standartı?", ["PSR-12", "HTML5", "SQL99", "CSS3"], 0, "4 boşluq indentasiya və vahid formatlama verir."),
    q("İnkişaf mühitində bütün xəbərdarlıqları göstərmək üçün?", ["error_reporting(E_ALL)", "error_reporting(0)", "display_errors(false)", "ignore_errors(true)"], 0, "Gizli bug-ları erkən tapmağa kömək edir."),
    q("PHPUnit test metodlarının adı adətən nə ilə başlamalıdır?", ["test", "run", "check", "do"], 0, "Məsələn, public function testSum(): void.")
  ];
})();
