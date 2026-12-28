/* ZERO TO HERO PHP — Core (Dərs 1–12) */
window.PhpGuide = window.PhpGuide || { sections: [], lessons: [], quizzes: {}, refs: [] };

window.PhpGuide.sections.push(
  { id: "start", title: "0. Sıfırdan Başlanğıc", order: 1, tag: "Core", description: "PHP nədir, serverdə necə işləyir, <?php, echo və ilk skript." },
  { id: "basics", title: "1. Dəyişənlər və Məntiq", order: 2, tag: "Core", description: "Tiplər, stringlər, operatorlar, if/else, match və döngülər." },
  { id: "arrays-fn", title: "2. Massivlər və Funksiyalar", order: 3, tag: "Core", description: "Massivlər, köməkçi funksiyalar, tipli funksiyalar və include/require." }
);

(function () {
  var L = window.PhpGuide.lessons;
  function add(o) { o.track = "Core"; L.push(o); }

  add({
    id: 1, sectionId: "start", sectionTitle: "0. Sıfırdan Başlanğıc", title: "PHP nədir və serverdə necə işləyir?", readTime: "6 dəq", difficulty: "0-dan",
    goals: ["Frontend (brauzer) ilə Backend (server/PHP) fərqini izah edə biləcəksən.", "PHP-nin HTML və ya JSON qaytararaq necə işlədiyini anlayacaqsan.", "php -v və php -S localhost:8000 əmrlərini biləcəksən."],
    explanation: ["HTML, CSS və JavaScript istifadəçinin brauzerində işləyir. PHP isə SERVERDƏ işləyən proqramlaşdırma dilidir — istifadəçi səhifəni açanda PHP kodu serverdə icra olunur, məlumat bazası ilə danışır və brauzerə hazır HTML və ya JSON göndərir.", "Brauzer heç vaxt sənin PHP kodunu (və ya parollarını) görmür — yalnız PHP-nin qaytardığı son nəticəni görür. Buna görə PHP saytların login, forma, ödəniş və database işləri üçün idealdır."],
    analogy: { title: "Həyatdan bənzətmə: Restoran mətbəxi", body: "HTML/CSS ofisiantın gətirdiyi hazır boşqabdır; PHP isə arxadakı mətbəxdə yeməyi bişirən aşpazdır. Müştəri mətbəxdəki resepti görmür." },
    glossary: [{ term: "Backend", def: "Server tərəfində işləyən məntiq, API və database kodu." }, { term: "PHP CLI", def: "Terminalda php -S localhost:8000 kimi daxili test serverini işlədən alət." }],
    syntax: "<?php\necho \"Salam, PHP!\";\n?>",
    flags: [{ flag: "<?php", desc: "PHP kod blokunun başlanğıcı.", example: "<?php echo 'Hi'; ?>" }, { flag: "echo", desc: "Nəticəni ekrana/brauzerə çap edir.", example: "echo \"Salam\";" }, { flag: "php -S", desc: "Daxili inkişaf serverini başladır.", example: "php -S localhost:8000" }],
    examples: [{ title: "1. İlk PHP skripti", code: "<?php\necho \"Salam, Dünya!\";", note: "Sırf PHP fayllarında sondakı ?> teqini yazmamaq tövsiyə olunur." }],
    mistakes: [{ problem: "PHP faylını file:// ilə brauzerdə açmaq", solution: "PHP yalnız serverdə işləyir! Terminalda php -S localhost:8000 yaz və http://localhost:8000 aç." }],
    task: { title: "Tapşırıq: İlk çıxış", prompt: "Öz adını 'Salam, <ad>!' kimi çap edən PHP kodu yaz.", hint: "echo \"Salam, ...\";", answer: "<?php\necho \"Salam, Nadir!\";" },
    summary: ["PHP serverdə işləyir, brauzerə hazır HTML/JSON göndərir.", "Yerli test üçün php -S localhost:8000 kifayətdir."]
  });

  add({
    id: 2, sectionId: "start", sectionTitle: "0. Sıfırdan Başlanğıc", title: "Sintaksis, şərhlər və echo", readTime: "5 dəq", difficulty: "0-dan",
    goals: ["Hər PHP sətrinin ; ilə bitməli olduğunu biləcəksən.", "Tək (//) və çoxsətirli (/* */) şərhləri işlədəcəksən.", "echo və var_dump() fərqini anlayacaqsan."],
    explanation: ["PHP-də hər əmr nöqtəli vergül (;) ilə bitir. echo sürətli mətn çıxışı üçündür; var_dump() isə debug zamanı dəyişənin tipini və ölçüsünü tam göstərir."],
    analogy: { title: "Həyatdan bənzətmə: Nöqtə və lupa", body: "Nöqtəli vergül (;) cümlənin sonundakı nöqtədir. var_dump() isə kodu böyüdüb göstərən lupadır." },
    glossary: [{ term: "var_dump()", def: "Dəyişənin tipini, uzunluğunu və dəyərini göstərən debug funksiyası." }],
    syntax: "<?php\n// Tək sətirli şərh\n/* Çoxsətirli şərh */\necho \"Salam\";\nvar_dump(42);",
    flags: [{ flag: ";", desc: "Hər PHP ifadəsini bitirir.", example: "echo 123;" }, { flag: "var_dump()", desc: "Tip və dəyəri tam göstərir.", example: "var_dump('salam');" }, { flag: "<?=", desc: "HTML içində qısa echo teqi.", example: "<?= $ad ?>" }],
    examples: [{ title: "1. HTML içində qısa echo", code: "<h1><?= htmlspecialchars($basliq) ?></h1>", note: "İstifadəçi datası üçün həmişə htmlspecialchars işlət." }],
    mistakes: [{ problem: "Sətrin sonunda ; unutmaq (Parse error)", solution: "Hər ifadəni ; ilə bitir." }],
    task: { title: "Tapşırıq: İki sətir çap", prompt: "İki echo yaz və araya PHP_EOL və ya <br> qoy.", hint: "echo \"A\" . PHP_EOL;", answer: "<?php\necho \"Birinci\" . PHP_EOL;\necho \"İkinci\";" },
    summary: ["Hər əmr ; ilə bitir.", "Debug üçün var_dump() işlət."]
  });

  add({
    id: 3, sectionId: "basics", sectionTitle: "1. Dəyişənlər və Məntiq", title: "Dəyişənlər və data tipləri", readTime: "6 dəq", difficulty: "0-dan",
    goals: ["$ işarəsi ilə dəyişən elan edəcəksən.", "string, int, float, bool, array və null tiplərini tanıyacaqsan."],
    explanation: ["PHP-də bütün dəyişənlər $ işarəsi ilə başlayır: $ad, $yas, $qiymet. PHP dinamik tiplidir, amma müasir PHP 8-də aydın tiplər yazmaq kodu çox etibarlı edir."],
    analogy: { title: "Həyatdan bənzətmə: Valyuta nişanı", body: "PHP-də $ işarəsi \"bu adlı qutudur (dəyişəndir)\" deməkdir." },
    glossary: [{ term: "int / float", def: "Tam ədəd (25) və kəsr ədəd (19.99)." }, { term: "null", def: "Heç bir dəyərin olmaması (boşluq)." }],
    syntax: "<?php\n$ad = \"Aysel\";\n$yas = 22;\n$qiymet = 14.5;\n$aktiv = true;\n$bos = null;",
    flags: [{ flag: "$ad", desc: "Dəyişən adı ($ ilə başlamalıdır).", example: "$bal = 100;" }, { flag: "gettype()", desc: "Dəyişənin tip adını qaytarır.", example: "gettype($yas);" }, { flag: "isset()", desc: "Dəyişənin təyin edilib-edilmədiyini yoxlayır.", example: "isset($ad)" }],
    examples: [{ title: "1. Tip yoxlaması", code: "<?php\n$x = 42;\nvar_dump($x); // int(42)", note: "Debug zamanı tip fərqlərini dərhal görürsən." }],
    mistakes: [{ problem: "$ işarəsini unutmaq", solution: "PHP-də ad = 'Əli' sintaksis xətasıdır; $ad = 'Əli' yaz." }],
    task: { title: "Tapşırıq: 3 dəyişən", prompt: "$ad (string), $bal (int), $kecdi (bool) yaradıb çap et.", hint: "echo \"$ad: $bal\";", answer: "<?php\n$ad = \"Nadir\";\n$bal = 95;\n$kecdi = true;\necho \"$ad: $bal\";" },
    summary: ["PHP dəyişənləri $ ilə başlayır.", "Əsas tiplər: string, int, float, bool, array, null."]
  });

  add({
    id: 4, sectionId: "basics", sectionTitle: "1. Dəyişənlər və Məntiq", title: "Stringlər və operatorlar", readTime: "6 dəq", difficulty: "Başlanğıc",
    goals: ["Tək dırnaq ('') ilə cüt dırnaq (\"\") fərqini biləcəksən.", "Nöqtə (.) ilə birləşdirmə və === sərt müqayisəsini tətbiq edəcəksən."],
    explanation: ["PHP-də mətnləri birləşdirmək üçün + yox, nöqtə (.) işlədilir! Cüt dırnaq daxilində $dəyişən avtomatik dəyərinə çevrilir; tək dırnaq isə olduğu kimi mətn kimi qalır. Müqayisədə həmişə === seç."],
    analogy: { title: "Həyatdan bənzətmə: Nöqtə = yapışqan", body: "JS-də mətni + yapışdırır, PHP-də isə nöqtə (.) yapışdırır." },
    glossary: [{ term: "Concatenation", def: "İki mətn parçasını (.) ilə bir-birinə birləşdirmək." }, { term: "Null coalescing (??)", def: "Dəyişən null/yoxdursa defolt dəyər verir." }],
    syntax: "<?php\n$ad = \"Əli\";\necho \"Salam, $ad!\";\necho 'Salam, ' . $ad . '!';\n$rol = $_GET['rol'] ?? 'qonaq';",
    flags: [{ flag: ".", desc: "String birləşdirmə operatoru.", example: "'A' . 'B'" }, { flag: "===", desc: "Dəyər və tip üzrə sərt bərabərlik.", example: "5 === '5' // false" }, { flag: "??", desc: "Null/undefined olduqda defolt dəyər.", example: "$x ?? 'defolt'" }],
    examples: [{ title: "1. Faydalı PHP 8 string funksiyaları", code: "<?php\nstr_contains('Salam PHP', 'PHP'); // true\nstr_starts_with('index.php', 'index'); // true\ntrim('  salam  '); // 'salam'", note: "Çox oxunaqlı və sürətlidir." }],
    mistakes: [{ problem: "Stringləri + ilə birləşdirmək", solution: "PHP-də + riyazi toplamadır; mətn üçün . istifadə et." }],
    task: { title: "Tapşırıq: Tam ad", prompt: "$ad və $soyad-ı nöqtə (.) ilə birləşdirib çap et.", hint: "$ad . ' ' . $soyad", answer: "<?php\n$ad = \"Aysel\";\n$soyad = \"Əliyeva\";\necho $ad . ' ' . $soyad;" },
    summary: ["Mətn birləşdirmə = nöqtə (.).", "Müqayisə = ===, defolt dəyər = ??."]
  });

  add({
    id: 5, sectionId: "basics", sectionTitle: "1. Dəyişənlər və Məntiq", title: "Şərtlər: if / elseif / else", readTime: "5 dəq", difficulty: "Başlanğıc",
    goals: ["if, elseif və else bloklarını düzgün quracaqsan.", "Ternary (? :) və məntiqi operatorları (&&, ||, !) yazacaqsan."],
    explanation: ["Proqramın qərar verməsi üçün şərt blokları işlədilir: əgər bal >= 90-dırsa 'A', deyilsə və >= 50-dirsə 'Keçdi', əks halda 'Təkrar et'."],
    analogy: { title: "Həyatdan bənzətmə: Yol ayrıcı", body: "Hər yol nişanı (if) müəyyən şərt ödənəndə səni doğru istiqamətə yönəldir." },
    glossary: [{ term: "Truthy / Falsy", def: "Şərt içində doğru (1, 'ok') və yanlış (0, '', null, []) sayılan dəyərlər." }],
    syntax: "<?php\n$bal = 82;\nif ($bal >= 90) {\n  echo \"A\";\n} elseif ($bal >= 50) {\n  echo \"Keçdi\";\n} else {\n  echo \"Təkrar et\";\n}",
    flags: [{ flag: "if / elseif", desc: "Şərt ardıcıllığı.", example: "if ($x > 0) { ... }" }, { flag: "&& / ||", desc: "Məntiqi VƏ / VƏ YA.", example: "$a && $b" }, { flag: "? :", desc: "Qısa ternary şərt.", example: "$ok ? 'Bəli' : 'Xeyr'" }],
    examples: [{ title: "1. Qısa ternary", code: "<?php\n$yas = 19;\necho $yas >= 18 ? 'Böyük' : 'Kiçik';", note: "Tək sətirli sadə şərtlər üçün idealdır." }],
    mistakes: [{ problem: "if ($a = 5) yazıb müqayisə əvəzinə mənimsətmə etmək", solution: "Həmişə if ($a === 5) yaz." }],
    task: { title: "Tapşırıq: Cüt ya tək?", prompt: "if/else ilə $n ədədinin cüt və ya tək olduğunu çap et.", hint: "$n % 2 === 0", answer: "<?php\n$n = 8;\necho $n % 2 === 0 ? 'Cüt' : 'Tək';" },
    summary: ["Müqayisədə həmişə === yaz.", "Sadə iki variantlı seçim üçün ternary əladır."]
  });

  add({
    id: 6, sectionId: "basics", sectionTitle: "1. Dəyişənlər və Məntiq", title: "PHP 8 match ifadəsi", readTime: "5 dəq", difficulty: "Orta",
    goals: ["match ifadəsi ilə təmiz və sərt (===) seçim yazacaqsan.", "Köhnə switch-dən niyə üstün olduğunu biləcəksən."],
    explanation: ["PHP 8-də gələn match ifadəsi köhnə switch-in müasir və təhlükəsiz əvəzidir: break yazmaq lazım deyil, === sərt müqayisə edir və birbaşa dəyər qaytarır."],
    analogy: { title: "Həyatdan bənzətmə: Lift düymələri", body: "Hər düymə (1, 2, 3) səni konkret bir mərtəbəyə (dəyərə) aparır." },
    glossary: [{ term: "match", def: "PHP 8-in dəyər qaytaran sərt seçim ifadəsi." }],
    syntax: "<?php\n$kod = 200;\n$mesaj = match ($kod) {\n  200 => 'Uğurlu',\n  404 => 'Tapılmadı',\n  500 => 'Server xətası',\n  default => 'Naməlum',\n};",
    flags: [{ flag: "match", desc: "Sərt (===) dəyər qaytaran seçim.", example: "match ($x) { ... }" }, { flag: "default", desc: "Heç biri uyğun gəlməyəndə.", example: "default => 'Naməlum'" }],
    examples: [{ title: "1. Həftə günü", code: "<?php\n$gun = 1;\necho match ($gun) { 1 => 'B.e', 2 => 'Ç.a', default => 'Digər' };", note: "Sonda nöqtəli vergül (;) unutma." }],
    mistakes: [{ problem: "default yazmayıb uyğunsuz dəyərdə UnhandledMatchError almaq", solution: "Həmişə default budağını əlavə et." }],
    task: { title: "Tapşırıq: Rol adı", prompt: "match ilə 'admin' => 'İdarəçi', 'user' => 'İstifadəçi', default => 'Qonaq' yaz.", hint: "match ($rol) { ... };", answer: "<?php\n$rol = 'admin';\necho match ($rol) { 'admin' => 'İdarəçi', 'user' => 'İstifadəçi', default => 'Qonaq' };" },
    summary: ["match switch-dən daha qısa, sərt (===) və təhlükəsizdir."]
  });

  add({
    id: 7, sectionId: "basics", sectionTitle: "1. Dəyişənlər və Məntiq", title: "Döngülər: for, foreach, while", readTime: "6 dəq", difficulty: "Başlanğıc",
    goals: ["foreach ilə massiv üzərində rahat gəzəcəksən.", "for, while, break və continue işlədəcəksən."],
    explanation: ["PHP-də massivlər üzərində işləmək üçün ən sevilən döngü foreach-dir: həm dəyəri, həm də açarı ($k => $v) rahat oxuyursan."],
    analogy: { title: "Həyatdan bənzətmə: Siyahı yoxlama", body: "Müəllim jurnaldan hər adı tək-tək oxuyub qarşısına bal yazır — bu foreach-dir." },
    glossary: [{ term: "foreach", def: "Massiv və obyekt elementləri üzərində gəzən PHP döngüsü." }],
    syntax: "<?php\n$diller = ['PHP', 'JS', 'SQL'];\nforeach ($diller as $dil) {\n  echo $dil . PHP_EOL;\n}",
    flags: [{ flag: "foreach", desc: "Massiv elementlərini oxuyur.", example: "foreach ($arr as $k => $v)" }, { flag: "break", desc: "Döngüdən dərhal çıxır.", example: "break;" }, { flag: "continue", desc: "Cari addımı ötürür.", example: "continue;" }],
    examples: [{ title: "1. Açar və dəyər", code: "<?php\n$bal = ['Əli' => 90, 'Aysel' => 95];\nforeach ($bal as $ad => $x) echo \"$ad: $x\" . PHP_EOL;", note: "Associative massivlər üçün əvəzsizdir." }],
    mistakes: [{ problem: "while şərtini dəyişməyib sonsuz döngü yaratmaq", solution: "Sayğacı döngü içində yenilə." }],
    task: { title: "Tapşırıq: Cəm", prompt: "foreach ilə [2, 4, 6, 8] cəmini hesabla.", hint: "$cem = 0;", answer: "<?php\n$cem = 0;\nforeach ([2,4,6,8] as $n) $cem += $n;\necho $cem;" },
    summary: ["Massivlər üçün həmişə foreach seç."]
  });

  add({
    id: 8, sectionId: "arrays-fn", sectionTitle: "2. Massivlər və Funksiyalar", title: "Massivlər (Indexed & Associative)", readTime: "6 dəq", difficulty: "Başlanğıc",
    goals: ["İndeksli ([0, 1]) və assosiativ (['ad' => 'Əli']) massivlər quracaqsan.", "count() və [] ilə element əlavə etməyi bacaracaqsan."],
    explanation: ["PHP-də massiv həm adi siyahı, həm də açar-dəyər (lüğət) ola bilər. Qısa [...] sintaksisi müasir standartdır."],
    analogy: { title: "Həyatdan bənzətmə: Nömrəli rəf vs adlı qovluq", body: "İndeksli massiv 0, 1, 2 nömrəli rəfdir; assosiativ massiv isə 'ad', 'email' etiketli qovluqdur." },
    glossary: [{ term: "Associative array", def: "Rəqəm yerinə adlandırılmış açarlarla (key => value) massiv." }],
    syntax: "<?php\n$user = ['ad' => 'Nadir', 'rol' => 'dev'];\n$user['seher'] = 'Bakı';\necho $user['ad'];",
    flags: [{ flag: "count()", desc: "Element sayını qaytarır.", example: "count($arr)" }, { flag: "$arr[] =", desc: "Massivin sonuna əlavə edir.", example: "$arr[] = 'yeni';" }, { flag: "in_array()", desc: "Elementin olub-olmadığını yoxlayır.", example: "in_array('PHP', $diller, true)" }],
    examples: [{ title: "1. JSON-a hazır istifadəçi siyahısı", code: "<?php\n$users = [['ad' => 'Əli'], ['ad' => 'Vəli']];\necho count($users);", note: "Real layihələrdə database nəticəsi belə gəlir." }],
    mistakes: [{ problem: "in_array-də 3-cü parametr (true) yazmamaq", solution: "Sərt müqayisə üçün həmişə in_array($x, $arr, true) yaz." }],
    task: { title: "Tapşırıq: Kitab massivi", prompt: "ad, muellif, il açarlı assosiativ massiv yarat və adını çap et.", hint: "['ad' => ..., 'muellif' => ..., 'il' => ...]", answer: "<?php\n$kitab = ['ad' => 'PHP', 'muellif' => 'Nadir', 'il' => 2026];\necho $kitab['ad'];" },
    summary: ["PHP massivi həm siyahı, həm lüğət kimi işləyir."]
  });

  add({
    id: 9, sectionId: "arrays-fn", sectionTitle: "2. Massivlər və Funksiyalar", title: "Massiv funksiyaları (map, filter)", readTime: "6 dəq", difficulty: "Orta",
    goals: ["array_map, array_filter və array_values işlədəcəksən.", "array_merge və spread (...$arr) istifadə edəcəksən."],
    explanation: ["Döngü yazmadan massivləri təmiz emal etmək üçün PHP-nin hazır funksiyaları var: array_map çevirir, array_filter süzür."],
    analogy: { title: "Həyatdan bənzətmə: Zavod konveyeri", body: "Süzgəc (filter) uyğunları seçir, rəngləyici (map) hər birini yeniləyir." },
    glossary: [{ term: "array_values()", def: "Filterdən sonra açarları 0, 1, 2... kimi yenidən düzür." }],
    syntax: "<?php\n$n = [1, 2, 3, 4];\n$cut = array_filter($n, fn($x) => $x % 2 === 0);\n$iki = array_map(fn($x) => $x * 2, array_values($cut));",
    flags: [{ flag: "array_map", desc: "Hər elementi çevirir.", example: "array_map($fn, $arr)" }, { flag: "array_filter", desc: "Şərtə uyanları saxlayır.", example: "array_filter($arr, $fn)" }, { flag: "array_merge", desc: "Massivləri birləşdirir.", example: "array_merge($a, $b)" }],
    examples: [{ title: "1. Spread ilə birləşdirmə", code: "<?php\n$c = [...$a, ...$b];", note: "PHP 7.4+ qısa və oxunaqlı." }],
    mistakes: [{ problem: "array_filter-dən sonra JSON-da massiv əvəzinə obyekt çıxması", solution: "array_values() ilə indeksləri sıfırla." }],
    task: { title: "Tapşırıq: Böyük ədədlər", prompt: "[2, 8, 15, 3] massivindən > 5 olanları süz.", hint: "array_filter($a, fn($x) => $x > 5)", answer: "<?php\n$r = array_values(array_filter([2,8,15,3], fn($x) => $x > 5));\nvar_dump($r);" },
    summary: ["array_filter + array_values JSON üçün təmiz massiv verir."]
  });

  add({
    id: 10, sectionId: "arrays-fn", sectionTitle: "2. Massivlər və Funksiyalar", title: "Funksiyalar və PHP 8 tipləri", readTime: "6 dəq", difficulty: "Orta",
    goals: ["Parametr və return tipi olan funksiyalar yazacaqsan.", "strict_types=1 və arrow function (fn) tətbiq edəcəksən."],
    explanation: ["declare(strict_types=1); PHP-də gizli tip çevirmələrini dayandırır və bug-ları dərhal tutur. PHP 8-də union type (int|float) və named argument də var."],
    analogy: { title: "Həyatdan bənzətmə: Ölçülü giriş qapısı", body: "Tip yazmaq funksiyaya yalnız gözlənilən növ məlumatın (məs. int) daxil olmasına zəmanət verir." },
    glossary: [{ term: "strict_types", def: "Gizli tip çevirməsini söndürən sərt rejim." }],
    syntax: "<?php\ndeclare(strict_types=1);\nfunction topla(int $a, int $b = 0): int {\n  return $a + $b;\n}",
    flags: [{ flag: "strict_types=1", desc: "Faylın başında sərt tip yoxlaması.", example: "declare(strict_types=1);" }, { flag: "fn($x) =>", desc: "Qısa arrow function.", example: "fn($x) => $x * 2" }],
    examples: [{ title: "1. Named argument (PHP 8)", code: "<?php\necho topla(b: 5, a: 3); // 8", note: "Sıra qarışmadan aydın çağırış." }],
    mistakes: [{ problem: "declare(strict_types=1)-i faylın ortasında yazmaq", solution: "O, <?php-dən dərhal sonra ən birinci sətirdə olmalıdır." }],
    task: { title: "Tapşırıq: Tipli salam", prompt: "string $ad qəbul edib string qaytaran salam() yaz.", hint: "function salam(string $ad): string", answer: "<?php\nfunction salam(string $ad): string { return \"Salam, $ad!\"; }" },
    summary: ["Tip göstərişləri PHP kodunu daha etibarlı edir."]
  });

  add({
    id: 11, sectionId: "arrays-fn", sectionTitle: "2. Massivlər və Funksiyalar", title: "Daxili fayllar: require & include", readTime: "5 dəq", difficulty: "Başlanğıc",
    goals: ["require_once ilə include fərqini izah edəcəksən.", "__DIR__ ilə təhlükəsiz fayl yolu yazacaqsan."],
    explanation: ["Layihə böyüdükdə header, config və funksiyaları ayrı fayllara bölürük. Vacib fayl üçün require_once (tapılmasa dayanır), optional hissə üçün include işlədilir."],
    analogy: { title: "Həyatdan bənzətmə: Ehtiyat hissə", body: "require mühərrikdir (olmasa maşın getmir); include isə dekorativ aksessuardır." },
    glossary: [{ term: "__DIR__", def: "Cari PHP faylının yerləşdiyi qovluğun tam yolu." }],
    syntax: "<?php\nrequire_once __DIR__ . '/config.php';\ninclude __DIR__ . '/header.php';",
    flags: [{ flag: "require_once", desc: "Faylı 1 dəfə qoşur; yoxdursa fatal error.", example: "require_once __DIR__ . '/db.php';" }, { flag: "include", desc: "Yoxdursa yalnız warning verir.", example: "include 'nav.php';" }],
    examples: [{ title: "1. Konfiqurasiya qoşmaq", code: "<?php\n$cfg = require __DIR__ . '/config.php';", note: "config.php return [...] qaytara bilər." }],
    mistakes: [{ problem: "Nisbi yol ('../db.php') ilə xəta almaq", solution: "Həmişə __DIR__ . '/yol' işlət." }],
    task: { title: "Tapşırıq: Təhlükəsiz qoşma", prompt: "helpers.php faylını __DIR__ və require_once ilə qoş.", hint: "require_once __DIR__ . '/helpers.php';", answer: "<?php\nrequire_once __DIR__ . '/helpers.php';" },
    summary: ["Vacib fayllar üçün həmişə require_once __DIR__ . '/...' seç."]
  });

  add({
    id: 12, sectionId: "arrays-fn", sectionTitle: "2. Massivlər və Funksiyalar", title: "Scope və sabitlər (const)", readTime: "5 dəq", difficulty: "Başlanğıc",
    goals: ["Lokal və qlobal dəyişən sahəsini (scope) biləcəksən.", "const ilə dəyişməz dəyər elan edəcəksən."],
    explanation: ["Funksiya daxilində yaradılan dəyişən xaricdə görünmür. Dəyişməyəcək dəyərlər (APP_NAME, MAX_LIMIT) üçün const işlədilir."],
    analogy: { title: "Həyatdan bənzətmə: Bağlı otaq", body: "Otaqdakı (funksiya) qeyd dəhlizdən (global) görünmür — ona yalnız parametr kimi ötürüləndə çatılır." },
    glossary: [{ term: "Scope", def: "Dəyişənin əlçatan olduğu kod sahəsi." }],
    syntax: "<?php\nconst APP_NAME = 'PHP Dərsliyi';\nfunction show(string $name): string {\n  return $name;\n}",
    flags: [{ flag: "const", desc: "Dəyişməz sabit elanı ($ işarəsi yoxdur).", example: "const VERSION = '1.0';" }],
    examples: [{ title: "1. Sabit istifadəsi", code: "<?php\nconst TAX = 0.18;\necho 100 * TAX;", note: "Sabit adları adətən BÖYÜK_HƏRFLƏ yazılır." }],
    mistakes: [{ problem: "Hər yerdə global $x işlətmək", solution: "Dəyərləri funksiyaya parametr kimi ötür." }],
    task: { title: "Tapşırıq: Sabit", prompt: "SITE_LANG = 'az' sabiti yaradıb çap et.", hint: "const SITE_LANG = 'az';", answer: "<?php\nconst SITE_LANG = 'az';\necho SITE_LANG;" },
    summary: ["Sabitlər $ işarəsiz const ilə yazılır.", "global yerinə funksiya parametri seç."]
  });
})();
