/* ZERO TO HERO PHP — Web & OOP (Dərs 13–20) */
window.PhpGuide = window.PhpGuide || { sections: [], lessons: [], quizzes: {}, refs: [] };

window.PhpGuide.sections.push(
  { id: "web", title: "3. Veb, Formalar & Təhlükəsizlik", order: 4, tag: "Web", description: "$_GET/$_POST, XSS qorunması, Session/Cookie, Fayllar, JSON API və Tarix." },
  { id: "oop", title: "4. Obyekt Yönümlü PHP (OOP)", order: 5, tag: "Web", description: "Class/Object, constructor property promotion, Inheritance və Interface." }
);

(function () {
  var L = window.PhpGuide.lessons;
  function add(o) { o.track = "Web"; L.push(o); }

  add({
    id: 13, sectionId: "web", sectionTitle: "3. Veb, Formalar & Təhlükəsizlik", title: "Formalar: $_GET və $_POST", readTime: "6 dəq", difficulty: "Başlanğıc",
    goals: ["GET (axtarış/URL) və POST (giriş/yazma) fərqini izah edəcəksən.", "Superglobal $_GET və $_POST dəyərlərini təhlükəsiz oxuyacaqsan."],
    explanation: ["HTML formadan göndərilən məlumat PHP-yə $_GET (URL-də görünür — axtarış/filtr üçün) və ya $_POST (sorğu gövdəsində gizli gedir — login/form yaratma üçün) kimi gəlir."],
    analogy: { title: "Həyatdan bənzətmə: Açıq kartpost və zərf", body: "GET ünvanlı açıq kartpostdur (hər kəs oxuyur); POST bağlı zərfdir (parol və məlumatlar üçün)." },
    glossary: [{ term: "Superglobal", def: "İstənilən yerdə əlçatan hazır PHP massivləri ($_GET, $_POST, $_SESSION)." }],
    syntax: "<?php\n$q = trim($_GET['q'] ?? '');\n$email = trim($_POST['email'] ?? '');",
    flags: [{ flag: "$_GET", desc: "URL sorğu parametrləri (?q=php).", example: "$_GET['q'] ?? ''" }, { flag: "$_POST", desc: "POST forma məlumatları.", example: "$_POST['email'] ?? ''" }],
    examples: [{ title: "1. Metod yoxlaması", code: "<?php\nif ($_SERVER['REQUEST_METHOD'] === 'POST') {\n  $ad = trim($_POST['ad'] ?? '');\n}", note: "Yalnız POST gələndə icra olunur." }],
    mistakes: [{ problem: "Parolu GET metodu ilə göndərmək", solution: "Login və həssas formalarda həmişə POST istifadə et." }],
    task: { title: "Tapşırıq: Təhlükəsiz oxuma", prompt: "$_POST['ad'] dəyərini boşluqsuz və defolt '' ilə oxu.", hint: "trim($_POST['ad'] ?? '')", answer: "<?php\n$ad = trim($_POST['ad'] ?? '');" },
    summary: ["Axtarış = GET, login/yazma = POST.", "Həmişə ?? '' ilə təhlükəsiz oxu."]
  });

  add({
    id: 14, sectionId: "web", sectionTitle: "3. Veb, Formalar & Təhlükəsizlik", title: "XSS qorunması və Validation", readTime: "6 dəq", difficulty: "Orta",
    goals: ["htmlspecialchars() ilə XSS hücumunun qarşısını alacaqsan.", "filter_var() ilə e-poçt və URL yoxlayacaqsan."],
    explanation: ["İstifadəçidən gələn mətni HTML-ə birbaşa echo etsən, hücumçu <script> yeridə bilər (XSS). Çıxış zamanı həmişə htmlspecialchars($text, ENT_QUOTES, 'UTF-8') yaz!"],
    analogy: { title: "Həyatdan bənzətmə: Təhlükəsizlik yoxlaması", body: "htmlspecialchars təhlükəli <script> simvollarını zərərsiz mətnə çevirir." },
    glossary: [{ term: "XSS", def: "Cross-Site Scripting — sayta zərərli JS kodu yeridilməsi." }],
    syntax: "<?php\n$safe = htmlspecialchars($input, ENT_QUOTES, 'UTF-8');\n$ok = filter_var($email, FILTER_VALIDATE_EMAIL);",
    flags: [{ flag: "htmlspecialchars", desc: "HTML xüsusi simvollarını təhlükəsizləşdirir.", example: "htmlspecialchars($s, ENT_QUOTES, 'UTF-8')" }, { flag: "filter_var", desc: "Email/URL/int formatını yoxlayır.", example: "FILTER_VALIDATE_EMAIL" }],
    examples: [{ title: "1. Kiçik escape helper-i", code: "<?php\nfunction e(string $s): string {\n  return htmlspecialchars($s, ENT_QUOTES, 'UTF-8');\n}", note: "Şablonlarda <?= e($ad) ?> yazmaq çox rahatdır." }],
    mistakes: [{ problem: "echo $_GET['msg']; yazmaq", solution: "Həmişə echo e($_GET['msg'] ?? ''); yaz." }],
    task: { title: "Tapşırıq: E-poçt yoxlama", prompt: "filter_var ilə $email-in düzgün olduğunu yoxla.", hint: "FILTER_VALIDATE_EMAIL", answer: "<?php\n$ok = filter_var($email, FILTER_VALIDATE_EMAIL) !== false;" },
    summary: ["HTML-ə çıxan hər istifadəçi mətni escape olunmalıdır."]
  });

  add({
    id: 15, sectionId: "web", sectionTitle: "3. Veb, Formalar & Təhlükəsizlik", title: "Session və Cookie", readTime: "6 dəq", difficulty: "Orta",
    goals: ["session_start() və $_SESSION ilə istifadəçini yadda saxlayacaqsan.", "setcookie() ilə HttpOnly/SameSite təhlükəsiz ayarlarını biləcəksən."],
    explanation: ["HTTP yaddaşsız protokoldur. Session məlumatı serverdə saxlayır (login olmuş istifadəçi ID-si üçün ideal). Cookie isə kiçik ayarı brauzerdə saxlayır."],
    analogy: { title: "Həyatdan bənzətmə: Qarderob nömrəsi", body: "Brauzerdəki cookie yalnız nömrədir; əsl palto (data) serverdəki $_SESSION-dadır." },
    glossary: [{ term: "HttpOnly", def: "JS-in cookie-ni oxumasını bloklayan təhlükəsizlik bayrağı." }],
    syntax: "<?php\nsession_start();\n$_SESSION['user_id'] = 7;\nsetcookie('theme', 'dark', ['httponly' => true, 'samesite' => 'Lax']);",
    flags: [{ flag: "session_start()", desc: "Sessiyanı açır (HTML çıxışından əvvəl!).", example: "session_start();" }, { flag: "session_destroy()", desc: "Çıxış (logout) zamanı sessiyanı silir.", example: "session_destroy();" }],
    examples: [{ title: "1. Login yeniləmə", code: "<?php\nsession_regenerate_id(true);", note: "Session fixation hücumunun qarşısını alır." }],
    mistakes: [{ problem: "echo-dan sonra session_start() çağırmaq", solution: "session_start() həmişə ilk HTML çıxışından əvvəl olmalıdır." }],
    task: { title: "Tapşırıq: Logout", prompt: "$_SESSION-u təmizləyib sessiyanı bağla.", hint: "$_SESSION = []; session_destroy();", answer: "<?php\nsession_start();\n$_SESSION = [];\nsession_destroy();" },
    summary: ["Sessiya = server, Cookie = brauzer.", "Həmişə HttpOnly + SameSite işlət."]
  });

  add({
    id: 16, sectionId: "web", sectionTitle: "3. Veb, Formalar & Təhlükəsizlik", title: "Fayl oxuma və yazma", readTime: "5 dəq", difficulty: "Orta",
    goals: ["file_get_contents və file_put_contents işlədəcəksən.", "file_exists ilə təhlükəsiz yoxlama aparacaqsan."],
    explanation: ["Sadə log və ya JSON faylı oxumaq/yazmaq üçün PHP-nin iki rahat funksiyası yetərlidir: file_get_contents() və file_put_contents()."],
    analogy: { title: "Həyatdan bənzətmə: Qeyd dəftəri", body: "Səhifəni açıb oxuyursan (get_contents) və ya yeni qeyd əlavə edirsən (put_contents)." },
    glossary: [{ term: "FILE_APPEND", def: "Faylı silmədən sonuna əlavə etmə bayrağı." }],
    syntax: "<?php\nfile_put_contents(__DIR__ . '/log.txt', \"Salam\\n\", FILE_APPEND);\n$txt = file_get_contents(__DIR__ . '/log.txt');",
    flags: [{ flag: "FILE_APPEND", desc: "Əvvəlki məzmunu qoruyub sonuna yazır.", example: "FILE_APPEND | LOCK_EX" }, { flag: "file_exists()", desc: "Faylın mövcudluğunu yoxlayır.", example: "file_exists($path)" }],
    examples: [{ title: "1. Təhlükəsiz oxuma", code: "<?php\nif (file_exists($p)) echo file_get_contents($p);", note: "Fayl yoxdursa warning vermir." }],
    mistakes: [{ problem: "İstifadəçi inputunu birbaşa fayl yoluna qoşmaq", solution: "Path traversal riskinə qarşı basename() və whitelist işlət." }],
    task: { title: "Tapşırıq: Log əlavə et", prompt: "app.log sonuna 'OK\\n' əlavə et.", hint: "FILE_APPEND | LOCK_EX", answer: "<?php\nfile_put_contents(__DIR__ . '/app.log', \"OK\\n\", FILE_APPEND | LOCK_EX);" },
    summary: ["Paralel yazışda LOCK_EX əlavə et."]
  });

  add({
    id: 17, sectionId: "web", sectionTitle: "3. Veb, Formalar & Təhlükəsizlik", title: "JSON və sadə REST API", readTime: "6 dəq", difficulty: "Orta",
    goals: ["json_encode və json_decode(..., true) işlədəcəksən.", "Content-Type: application/json header-i ilə API cavabı qaytaracaqsan."],
    explanation: ["Müasir frontend (JS/React/Mobil) serverdən HTML deyil, JSON alır. PHP massivi bir sətirdə JSON-a çevirib status kodu ilə qaytara bilir."],
    analogy: { title: "Həyatdan bənzətmə: Beynəlxalq dil", body: "JSON frontend və backend-in ortaq anlaşma dilidir." },
    glossary: [{ term: "REST API", def: "HTTP üzərindən JSON məlumatı mübadilə edən servis." }],
    syntax: "<?php\nheader('Content-Type: application/json; charset=utf-8');\nhttp_response_code(200);\necho json_encode(['status' => 'ok'], JSON_UNESCAPED_UNICODE);",
    flags: [{ flag: "json_encode", desc: "Massivi JSON mətninə çevirir.", example: "JSON_UNESCAPED_UNICODE" }, { flag: "json_decode", desc: "JSON-u PHP massivinə çevirir.", example: "json_decode($raw, true)" }],
    examples: [{ title: "1. JSON POST oxuma", code: "<?php\n$data = json_decode(file_get_contents('php://input'), true) ?? [];", note: "fetch() ilə gələn JSON body belə oxunur." }],
    mistakes: [{ problem: "Azərbaycan hərfləri \\u0259 kimi çıxması", solution: "JSON_UNESCAPED_UNICODE bayrağını əlavə et." }],
    task: { title: "Tapşırıq: JSON cavab", prompt: "['ok' => true, 'msg' => 'Hazır'] JSON cavabı qaytar.", hint: "JSON_UNESCAPED_UNICODE", answer: "<?php\nheader('Content-Type: application/json');\necho json_encode(['ok' => true, 'msg' => 'Hazır'], JSON_UNESCAPED_UNICODE);" },
    summary: ["Azərbaycan mətni üçün JSON_UNESCAPED_UNICODE yaz."]
  });

  add({
    id: 18, sectionId: "web", sectionTitle: "3. Veb, Formalar & Təhlükəsizlik", title: "Tarix, vaxt və DateTimeImmutable", readTime: "5 dəq", difficulty: "Orta",
    goals: ["DateTimeImmutable ilə təhlükəsiz tarix hesabı aparacaqsan.", "Timezone (Asia/Baku) təyin edəcəksən."],
    explanation: ["Köhnə DateTime obyektini dəyişəndə əvvəlki dəyər də dəyişir. Müasir PHP-də DateTimeImmutable istifadə etmək daha təhlükəsizdir."],
    analogy: { title: "Həyatdan bənzətmə: Dəyişməz qəbz", body: "Yeni tarix hesablayanda köhnə qəbz yerində qalır, yenisi çap olunur." },
    glossary: [{ term: "Timezone", def: "Vaxt zonası (məs. Asia/Baku)." }],
    syntax: "<?php\n$tz = new DateTimeZone('Asia/Baku');\n$now = new DateTimeImmutable('now', $tz);\necho $now->format('Y-m-d H:i');",
    flags: [{ flag: "DateTimeImmutable", desc: "Dəyişməz müasir tarix sinfi.", example: "$now->modify('+7 days')" }],
    examples: [{ title: "1. 7 gün sonra", code: "<?php\n$next = $now->modify('+7 days');", note: "$now dəyişmədi!" }],
    mistakes: [{ problem: "Timezone təyin etməyib UTC ilə saat fərqi almaq", solution: "Asia/Baku seç." }],
    task: { title: "Tapşırıq: Tarix formatı", prompt: "Cari tarixi gün.ay.il kimi çap et.", hint: "format('d.m.Y')", answer: "<?php\necho (new DateTimeImmutable('now', new DateTimeZone('Asia/Baku')))->format('d.m.Y');" },
    summary: ["Həmişə DateTimeImmutable və Asia/Baku seç."]
  });

  add({
    id: 19, sectionId: "oop", sectionTitle: "4. Obyekt Yönümlü PHP (OOP)", title: "Class və Object (PHP 8 OOP)", readTime: "7 dəq", difficulty: "Orta",
    goals: ["class yaradıb new ilə obyekt əldə edəcəksən.", "PHP 8 constructor property promotion yazacaqsan."],
    explanation: ["OOP məlumatı və onunla işləyən funksiyaları (metodları) tək bir qəlibdə (class) birləşdirir. PHP 8-də constructor property promotion sayəsində çox qısa və təmiz yazılır."],
    analogy: { title: "Həyatdan bənzətmə: Layihə və ev", body: "class binanın çertyoju, object (new User()) isə ondan tikilmiş real mənzildir." },
    glossary: [{ term: "Constructor", def: "Obyekt yaranan anda avtomatik işləyən __construct metodu." }],
    syntax: "<?php\nclass User {\n  public function __construct(\n    public readonly string $name,\n    private int $age\n  ) {}\n  public function greet(): string {\n    return \"Salam, {$this->name}!\";\n  }\n}",
    flags: [{ flag: "public / private", desc: "Giriş icazə səviyyələri.", example: "private int $age" }, { flag: "readonly", desc: "Yalnız bir dəfə təyin olunur.", example: "public readonly string $id" }],
    examples: [{ title: "1. Obyekt yaratmaq", code: "<?php\n$u = new User('Nadir', 25);\necho $u->greet();", note: "-> işarəsi obyektin metodunu çağırır." }],
    mistakes: [{ problem: "JS-dəki . əvəzinə PHP-də $u.greet() yazmaq", solution: "PHP obyektlərində -> işlədilir: $u->greet()." }],
    task: { title: "Tapşırıq: Book class", prompt: "public readonly string $title olan Book sinfi yaz.", hint: "__construct(public readonly string $title)", answer: "<?php\nclass Book { public function __construct(public readonly string $title) {} }" },
    summary: ["class = qəlib, new = obyekt.", "Metod çağırışı = ->."]
  });

  add({
    id: 20, sectionId: "oop", sectionTitle: "4. Obyekt Yönümlü PHP (OOP)", title: "Inheritance və Interface", readTime: "6 dəq", difficulty: "İrəli",
    goals: ["extends ilə miras almağı anlayacaqsan.", "interface ilə müqavilə (contract) yazacaqsan."],
    explanation: ["Interface bir sinfin hansı metodlara malik OLMALI olduğunu müəyyən edir (müqavilə). Bu kodu test edilə bilən və asan dəyişdirilən edir."],
    analogy: { title: "Həyatdan bənzətmə: Elektrik rozetkası", body: "Interface rozetkadır — istər lampa, istər televizor qoş, eyni standartla işləyir." },
    glossary: [{ term: "Interface", def: "Metod imzalarını tələb edən müqavilə." }],
    syntax: "<?php\ninterface Notifier {\n  public function send(string $msg): void;\n}\nclass EmailNotifier implements Notifier {\n  public function send(string $msg): void { echo $msg; }\n}",
    flags: [{ flag: "extends", desc: "Başqa sinifdən miras alır.", example: "class Admin extends User" }, { flag: "implements", desc: "Interface müqaviləsini yerinə yetirir.", example: "implements Notifier" }],
    examples: [{ title: "1. Polimorfizm", code: "<?php\nfunction notify(Notifier $n, string $m): void { $n->send($m); }", note: "İstənilən Notifier implementasiyası ilə işləyir." }],
    mistakes: [{ problem: "İnterface içində metod gövdəsi yazmaq", solution: "Interface yalnız imza (;) saxlayır." }],
    task: { title: "Tapşırıq: Interface", prompt: "area(): float metodu tələb edən Shape interface-i yaz.", hint: "interface Shape { ... }", answer: "<?php\ninterface Shape { public function area(): float; }" },
    summary: ["extends = miras, implements = müqavilə."]
  });
})();
