'use strict';

/* ==========================================================================
   CleanRig PC Servis — Interactive Logic, Trilingual CZ/UA/RU & 60 FPS Effects
   ========================================================================== */

// Вставьте сюда прямую ссылку на форму отзыва из Google Business Profile (например: 'https://g.page/r/ВАШ_КОД/review')
var GOOGLE_MAPS_REVIEW_URL = 'https://www.google.com/maps/search/?api=1&query=CleanRig+PC+Servis+Ostrava';

var currentLang = 'cs';
var selectedRating = 5;
var snowEnabled = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

var oldServicePrices = {
  build: 1200,
  clean: 600,
  system: 500,
  diag: 300,
  electronics: 400
};

var defaultReviews = [
  {
    author: 'Marek D.',
    rating: 5,
    service: 'clean',
    date: '12/2026',
    text: 'Rychlé vyčištění herního notebooku a výměna pasty. Teploty v zátěži klesly o skoro 20 °C, navíc jsem dostal fotky před a po. Doporučuji.'
  },
  {
    author: 'Алексей В.',
    rating: 5,
    service: 'build',
    date: '12/2026',
    text: 'Собирали новый ПК с нуля. Всё аккуратно уложено, BIOS обновлён, XMP включён, прогнали стресс-тесты. Сделано за один день.'
  },
  {
    author: 'Petra N.',
    rating: 5,
    service: 'system',
    date: '11/2026',
    text: 'Čistá instalace Windows a vyčištění staršího notebooku. Zase běží potichu a svižně. Skvělá domluva v Ostravě.'
  }
];

var translations = {
  cs: {
    banner_title: 'Vánoční & novoroční akce:',
    banner_text: 'Slevy až 35 % na skládání PC pod stromeček, čištění notebooků a výměnu pasty!',
    banner_link: 'Zobrazit ceník →',

    nav_services: 'Ceník služeb',
    nav_standards: 'Standardy práce',
    nav_process: 'Postup',
    nav_reviews: 'Recenze',
    nav_contact: 'Kontakt',
    nav_cta: 'Napsat',

    hero_badge: 'Ostrava • Hotovo zpravidla do 1–2 dnů',
    hero_festive_badge: 'Vánoční ceník platí právě teď',
    hero_title: 'Skládání PC pod stromeček, čištění notebooků a servis elektroniky',
    hero_subtitle: 'Pečlivý cable management, hloubkové čištění chlazení a diagnostika multimetrem v Ostravě. Z průběhu práce posílám fotodokumentaci „před a po“ a komponenty objednáváte přímo na své jméno s plnou zárukou.',
    hero_btn_wa: 'Napsat na WhatsApp / Telegram',
    hero_btn_price: 'Vánoční ceník služeb',

    fact_1_title: 'Fotodokumentace',
    fact_1_desc: 'Fotky stavu před a po + stress testy',
    fact_2_title: 'Rychlost 1–2 dny',
    fact_2_desc: 'Bez týdenního čekání ve frontě',
    fact_3_title: 'Diagnostika 0 Kč',
    fact_3_desc: 'Při realizaci následné opravy',

    tel_temp_lbl: 'Pokles teplot po čištění',
    tel_temp_sub: 'Arctic MX-6 / PTM7950 + čištění chladiče',
    tel_test_lbl: 'Zátěžový test stability',
    tel_test_sub: 'OCCT CPU + GPU + kontrola XMP/EXPO',
    tel_m1_k: 'Otevírací doba',
    tel_m2_k: 'Jazyky',

    sec_services_tag: 'Vánoční ceník a služby',
    sec_services_title: 'Sváteční slevy bez skrytých poplatků',
    sec_services_note: 'Přesnou cenu potvrdím předem po upřesnění modelu zařízení nebo rozsahu práce.',

    srv_1_old_price: '1 200 Kč',
    srv_1_price: 'od 800 Kč',
    srv_1_title: 'Sestavení PC pod stromeček',
    srv_1_desc: 'Kompletní montáž z vašich komponent, precizní cable management, aktualizace BIOSu, aktivace XMP/EXPO profilů, instalace OS a zátěžové testy stability.',
    srv_1_meta: 'PC skříně ATX / mATX / ITX',

    srv_2_old_price: '600 Kč',
    srv_2_price: 'od 450 Kč',
    srv_2_title: 'Čištění PC / notebooku a pasta',
    srv_2_desc: 'Kompletní odstranění prachu z chladičů a ventilátorů PC (od 450 Kč) nebo notebooku (od 550 Kč), očištění čipů izopropanolem a aplikace kvalitní teplovodivé pasty.',
    srv_2_meta: 'Arctic MX-6 / Honeywell PTM7950',

    srv_3_old_price: '500 Kč',
    srv_3_price: 'od 350 Kč',
    srv_3_title: 'Instalace a vyčištění systému',
    srv_3_desc: 'Čistá instalace Windows 10/11 a ovladačů, odvirování a softwarové zrychlení zpomaleného PC či notebooku, nastavení křivek ventilátorů a záloha dat.',
    srv_3_meta: 'Windows 10 / 11 + optimalizace',

    srv_4_old_price: '300 Kč',
    srv_4_price: '150 Kč / 0 Kč',
    srv_4_title: 'Diagnostika závady',
    srv_4_desc: 'Přesné určení vadné komponenty pomocí testovacího hardwaru a zátěžových testů. Pokud se domluvíme na opravě, je diagnostika zcela zdarma (150 Kč jen při odmítnutí).',
    srv_4_meta: 'Při opravě ZDARMA',

    srv_5_old_price: 'od 400 Kč',
    srv_5_price: 'od 250 Kč',
    srv_5_title: 'Oprava drobné elektroniky a techniky',
    srv_5_desc: 'Diagnostika multimetrem a oprava drobné domácí i osobní techniky — napájecí konektory, nabíječky, kabely, sluchátka, reproduktory, ovladače a další elektronika.',
    srv_5_meta: 'Konektory, nabíječky, sluchátka, ovladače',

    srv_select_btn: 'Vybrat →',

    sec_std_tag: 'Standardy CleanRig',
    sec_std_title: 'Proč svěřit techniku právě mně',

    std_1_title: 'Fotodokumentace z průběhu',
    std_1_desc: 'Vždy vidíte, za co platíte. Během servisu posílám fotky zaneseného chlazení, původní vyschlé pasty, čisté montáže i grafy teplot ze zátěžových testů OCCT.',

    std_2_title: 'Nákup dílů na vaše jméno',
    std_2_desc: 'Nepřeprodávám hardware s marží. Komponenty si objednáte přímo v ověřeném obchodě (Alza, Datart) — plná 2letá záruka prodejce i faktura zůstávají přímo vám.',

    std_3_title: 'Inženýrská pečlivost',
    std_3_desc: 'Používám pouze ověřené teplovodivé materiály (Arctic MX-6, Honeywell PTM7950), antistatickou ochranu, diagnostiku multimetrem a dbám na tichý chod sestavy.',

    sec_proc_tag: 'Postup spolupráce',
    sec_proc_title: 'Jak probíhá servis ve 4 krocích',

    step_1_title: 'Konzultace ve zprávě',
    step_1_desc: 'Popíšete problém nebo pošlete model notebooku. Obratem odhadnu cenu, termín a domluvíme předání v Ostravě.',

    step_2_title: 'Převzetí a kontrola',
    step_2_desc: 'Při převzetí zkontrolujeme stav zařízení, potvrdíme finální rozsah prací a maximální cenu.',

    step_3_title: 'Servis s fotoreportem',
    step_3_desc: 'Provedu montáž, čištění nebo opravu. Během práce vám pošlu fotografie vnitřního stavu a nové pasty.',

    step_4_title: 'Stress test a předání',
    step_4_desc: 'Ověřím teploty a stabilitu v zátěži, ukážu výsledky testů a předám hotový PC nebo notebook.',

    sec_rev_tag: 'Zkušenosti klientů',
    sec_rev_title: 'Recenze a hodnocení',
    rev_form_title: 'Napsat recenzi',
    rev_form_desc: 'Recenze se ihned zobrazí na webu a zároveň se zkopíruje pro snadné vložení na náš profil v Google Mapách.',
    rev_lbl_name: 'Vaše jméno:',
    rev_lbl_rating: 'Hodnocení:',
    rev_lbl_service: 'Služba:',
    rev_lbl_text: 'Text recenze:',
    rev_name_ph: 'Např. Jan K.',
    rev_text_ph: 'Popište svou zkušenost se servisem...',
    rev_btn_submit: 'Zveřejnit & otevřít Google Mapy',

    sec_cnt_tag: 'Kontakt a lokalita',
    sec_cnt_title: 'Ozvěte se, domluvíme termín',
    sec_cnt_desc: 'Komunikuji česky, ukrajinsky i rusky. Nejrychleji reaguji na WhatsAppu nebo Telegramu.',

    cnt_phone_label: 'Telefon / WhatsApp / Telegram',
    cnt_loc_label: 'Obsluhovaná oblast',
    cnt_loc_value: 'Ostrava a okolí',
    cnt_loc_note: 'Předání techniky dle předchozí domluvy',
    cnt_hours_label: 'Pracovní doba',
    cnt_hours_value: 'Po – Ne (každý den): 07:00 – 18:00',

    calc_title: 'Rychlé sestavení zprávy',
    calc_badge: '🎄 Vánoční ceny',
    calc_subtitle: 'Vyberte požadované služby se sváteční slevou, volitelně dopište model a odešlete zprávu jedním kliknutím.',
    calc_step_1: '1. Vyberte služby:',
    calc_step_2: '2. Model zařízení nebo stručný popis (nepovinné):',
    calc_placeholder: 'Např. Lenovo Legion 5, přehřívá se při hraní...',
    calc_est_label: 'Vánoční cena práce:',
    calc_preview_label: 'Náhled zprávy k odeslání:',
    calc_btn_wa: 'Odeslat do WhatsApp',
    calc_btn_tg: 'Zkopírovat pro Telegram',

    chip_build: 'Sestavení PC',
    chip_build_p: 'od 800 Kč',
    chip_clean: 'Čištění + pasta',
    chip_clean_p: 'od 450 Kč',
    chip_system: 'Instalace / čištění systému',
    chip_system_p: 'od 350 Kč',
    chip_diag: 'Diagnostika',
    chip_diag_p: '150 Kč / 0 Kč',
    chip_electronics: 'Drobná elektronika',
    chip_electronics_p: 'od 250 Kč',

    toast_copied: 'Zpráva zkopírována (+420 776 387 743)',
    toast_review: 'Recenze přidána a text zkopírován pro Google Mapy!'
  },
  uk: {
    banner_title: 'Новорічна акція:',
    banner_text: 'Знижки до 35% на збірку ПК під ялинку, чищення ноутбуків та заміну термопасти!',
    banner_link: 'Дивитися ціни →',

    nav_services: 'Прайс-лист',
    nav_standards: 'Стандарти роботи',
    nav_process: 'Етапи',
    nav_reviews: 'Відгуки',
    nav_contact: 'Контакти',
    nav_cta: 'Написати',

    hero_badge: 'Ostrava • Термін зазвичай 1–2 дні',
    hero_festive_badge: 'Новорічні знижки вже діють',
    hero_title: 'Збірка ПК під ялинку, чищення ноутбуків та ремонт електроніки',
    hero_subtitle: 'Акуратний кабель-менеджмент, глибоке чищення охолодження та діагностика мультиметром в Остраві. У процесі роботи надсилаю фотозвіт «до і після», а комплектуючі ви замовляєте напряму на своє ім’я з повною гарантією.',
    hero_btn_wa: 'Написати у WhatsApp / Telegram',
    hero_btn_price: 'Новорічний прайс-лист',

    fact_1_title: 'Фотозвіт «до/після»',
    fact_1_desc: 'Фото стану всередині + стрес-тести',
    fact_2_title: 'Термін 1–2 дні',
    fact_2_desc: 'Без тижневого очікування в черзі',
    fact_3_title: 'Діагностика 0 Kč',
    fact_3_desc: 'Безкоштовно при подальшому ремонті',

    tel_temp_lbl: 'Зниження температур після чищення',
    tel_temp_sub: 'Arctic MX-6 / PTM7950 + чищення радіатора',
    tel_test_lbl: 'Стрес-тест стабільності',
    tel_test_sub: 'OCCT CPU + GPU + перевірка XMP/EXPO',
    tel_m1_k: 'Графік роботи',
    tel_m2_k: 'Мови',

    sec_services_tag: 'Новорічний прайс і послуги',
    sec_services_title: 'Святкові знижки без прихованих доплат',
    sec_services_note: 'Точну вартість підтверджую заздалегідь після уточнення моделі пристрою або обсягу робіт.',

    srv_1_old_price: '1 200 Kč',
    srv_1_price: 'від 800 Kč',
    srv_1_title: 'Збірка ПК під ялинку «під ключ»',
    srv_1_desc: 'Повна збірка з ваших комплектуючих, акуратний кабель-менеджмент, оновлення BIOS, налаштування XMP/EXPO, встановлення ОС та стрес-тести стабільності.',
    srv_1_meta: 'Корпуси ATX / mATX / ITX',

    srv_2_old_price: '600 Kč',
    srv_2_price: 'від 450 Kč',
    srv_2_title: 'Чищення ПК / ноутбука та термопаста',
    srv_2_desc: 'Повне видалення пилу з радіаторів і вентиляторів ПК (від 450 Kč) або ноутбука (від 550 Kč), очищення чипів ізопропанолом та нанесення свіжої пасти.',
    srv_2_meta: 'Arctic MX-6 / Honeywell PTM7950',

    srv_3_old_price: '500 Kč',
    srv_3_price: 'від 350 Kč',
    srv_3_title: 'Встановлення та чищення системи',
    srv_3_desc: 'Чисте встановлення Windows 10/11 і драйверів, видалення вірусів та програмного сміття, прискорення роботи системи, налаштування кривих вентиляторів і перенесення даних.',
    srv_3_meta: 'Windows 10 / 11 + оптимізація',

    srv_4_old_price: '300 Kč',
    srv_4_price: '150 Kč / 0 Kč',
    srv_4_title: 'Діагностика несправності',
    srv_4_desc: 'Точне визначення несправного вузла за допомогою тестового стенда та стрес-тестів. Якщо погоджуєтесь на ремонт — діагностика безкоштовна (150 Kč лише при відмові).',
    srv_4_meta: 'При ремонті БЕЗКОШТОВНО',

    srv_5_old_price: 'від 400 Kč',
    srv_5_price: 'від 250 Kč',
    srv_5_title: 'Ремонт дрібної техніки та електроніки',
    srv_5_desc: 'Діагностика мультиметром і ремонт дрібної домашньої та особистої техніки — роз’єми живлення, зарядні пристрої, кабелі, навушники, колонки, геймпади та інша електроніка.',
    srv_5_meta: 'Роз’єми, зарядки, навушники, техніка',

    srv_select_btn: 'Обрати →',

    sec_std_tag: 'Стандарти CleanRig',
    sec_std_title: 'Чому техніку довіряють мені',

    std_1_title: 'Фото- та відеозвіт на кожному етапі',
    std_1_desc: 'Ви завжди бачите, за що платите. У процесі надсилаю фото забитого радіатора, старої висохлої пасти, акуратної збірки та графіки температур у стрес-тесті OCCT.',

    std_2_title: 'Купівля деталей на ваше ім’я',
    std_2_desc: 'Не перепродаю залізо з націнкою. Ви замовляєте комплектуючі самі в перевіреному магазині (Alza, Datart) — повна 2-річна гарантія та чек залишаються у вас.',

    std_3_title: 'Інженерний підхід та акуратність',
    std_3_desc: 'Використовую лише перевірені термоінтерфейси (Arctic MX-6, Honeywell PTM7950), антистатичний захист, мультиметр і налаштовую тиху роботу охолодження.',

    sec_proc_tag: 'Порядок роботи',
    sec_proc_title: 'Як проходить сервіс у 4 кроки',

    step_1_title: 'Консультація в месенджері',
    step_1_desc: 'Описуєте задачу або надсилаєте модель пристрою. Одразу називаю орієнтир за ціною, термінами та домовляємося про зустріч в Остраві.',

    step_2_title: 'Прийом і фіксація стану',
    step_2_desc: 'Під час прийому перевіряємо зовнішній вигляд пристрою, фіксуємо комплектацію та підтверджуємо максимальну вартість робіт.',

    step_3_title: 'Робота з фотозвітом',
    step_3_desc: 'Виконую збірку, чищення або ремонт. Під час роботи надсилаю фотографії стану всередині та свіжої термопасти.',

    step_4_title: 'Стрес-тест і видача',
    step_4_desc: 'Перевіряю температури та стабільність під навантаженням, показую результати тестів і передаю готовий ПК або ноутбук.',

    sec_rev_tag: 'Досвід клієнтів',
    sec_rev_title: 'Відгуки та оцінки',
    rev_form_title: 'Залишити відгук',
    rev_form_desc: 'Відгук одразу з’явиться на сайті, а його текст скопіюється в буфер, щоб ви могли в один клік вставити його в Google Карти.',
    rev_lbl_name: 'Ваше ім’я:',
    rev_lbl_rating: 'Оцінка:',
    rev_lbl_service: 'Послуга:',
    rev_lbl_text: 'Текст відгуку:',
    rev_name_ph: 'Наприклад: Іван К.',
    rev_text_ph: 'Опишіть ваші враження від роботи...',
    rev_btn_submit: 'Опублікувати та відкрити Google Карти',

    sec_cnt_tag: 'Контакти та локація',
    sec_cnt_title: 'Напишіть, домовимося про час',
    sec_cnt_desc: 'Спілкуюся українською, чеською та російською. Найшвидше відповідаю у WhatsApp або Telegram.',

    cnt_phone_label: 'Телефон / WhatsApp / Telegram',
    cnt_loc_label: 'Район роботи',
    cnt_loc_value: 'Острава та околиці',
    cnt_loc_note: 'Прийом і видача техніки за попередньою домовленістю',
    cnt_hours_label: 'Графік роботи',
    cnt_hours_value: 'Пн – Нд (щодня): 07:00 – 18:00',

    calc_title: 'Швидкий конструктор заявки',
    calc_badge: '🎄 Новорічні ціни',
    calc_subtitle: 'Позначте потрібні послуги зі знижкою, за бажанням вкажіть модель і надішліть готове повідомлення в один клік.',
    calc_step_1: '1. Оберіть послуги:',
    calc_step_2: '2. Модель пристрою або короткий опис (необов’язково):',
    calc_placeholder: 'Наприклад: Lenovo Legion 5, гріється та шумить в іграх...',
    calc_est_label: 'Новорічна вартість:',
    calc_preview_label: 'Текст повідомлення для відправки:',
    calc_btn_wa: 'Надіслати у WhatsApp',
    calc_btn_tg: 'Скопіювати для Telegram',

    chip_build: 'Збірка ПК',
    chip_build_p: 'від 800 Kč',
    chip_clean: 'Чищення + термопаста',
    chip_clean_p: 'від 450 Kč',
    chip_system: 'Встановлення / чищення системи',
    chip_system_p: 'від 350 Kč',
    chip_diag: 'Діагностика',
    chip_diag_p: '150 Kč / 0 Kč',
    chip_electronics: 'Дрібна електроніка',
    chip_electronics_p: 'від 250 Kč',

    toast_copied: 'Текст скопійовано (+420 776 387 743)',
    toast_review: 'Відгук додано на сайт і скопійовано для Google Карт!'
  },
  ru: {
    banner_title: 'Новогодняя акция:',
    banner_text: 'Скидки до 35% на сборку ПК под ёлку, чистку ноутбуков и замену термопасты!',
    banner_link: 'Смотреть цены →',

    nav_services: 'Прайс-лист',
    nav_standards: 'Стандарты работы',
    nav_process: 'Этапы',
    nav_reviews: 'Отзывы',
    nav_contact: 'Контакты',
    nav_cta: 'Написать',

    hero_badge: 'Ostrava • Срок обычно 1–2 дня',
    hero_festive_badge: 'Новогодние скидки уже действуют',
    hero_title: 'Сборка ПК под ёлку, чистка ноутбуков и ремонт электроники',
    hero_subtitle: 'Аккуратный кабель-менеджмент, глубокая чистка охлаждения и диагностика мультиметром в Остраве. В процессе работы присылаю фотоотчёт «до и после», а комплектующие вы покупаете напрямую на своё имя с полной гарантией.',
    hero_btn_wa: 'Написать в WhatsApp / Telegram',
    hero_btn_price: 'Новогодний прайс-лист',

    fact_1_title: 'Фотоотчёт «до/после»',
    fact_1_desc: 'Фото состояния внутри + стресс-тесты',
    fact_2_title: 'Срок 1–2 дня',
    fact_2_desc: 'Без недельного ожидания в очереди',
    fact_3_title: 'Диагностика 0 Kč',
    fact_3_desc: 'Бесплатно при дальнейшем ремонте',

    tel_temp_lbl: 'Снижение температур после чистки',
    tel_temp_sub: 'Arctic MX-6 / PTM7950 + чистка радиатора',
    tel_test_lbl: 'Стресс-тест стабильности',
    tel_test_sub: 'OCCT CPU + GPU + проверка XMP/EXPO',
    tel_m1_k: 'Часы работы',
    tel_m2_k: 'Языки',

    sec_services_tag: 'Новогодний прайс и услуги',
    sec_services_title: 'Праздничные скидки без скрытых доплат',
    sec_services_note: 'Точную стоимость подтверждаю заранее после уточнения модели устройства или объёма работ.',

    srv_1_old_price: '1 200 Kč',
    srv_1_price: 'от 800 Kč',
    srv_1_title: 'Сборка ПК под ёлку «под ключ»',
    srv_1_desc: 'Полная сборка из ваших комплектующих, аккуратный кабель-менеджмент, обновление BIOS, настройка XMP/EXPO, установка ОС и стресс-тесты стабильности.',
    srv_1_meta: 'Корпуса ATX / mATX / ITX',

    srv_2_old_price: '600 Kč',
    srv_2_price: 'от 450 Kč',
    srv_2_title: 'Чистка ПК / ноутбука и термопаста',
    srv_2_desc: 'Полное удаление пыли из радиаторов и вентиляторов ПК (от 450 Kč) или ноутбука (от 550 Kč), очистка чипов изопропанолом и нанесение свежей пасты.',
    srv_2_meta: 'Arctic MX-6 / Honeywell PTM7950',

    srv_3_old_price: '500 Kč',
    srv_3_price: 'от 350 Kč',
    srv_3_title: 'Установка и чистка системы',
    srv_3_desc: 'Чистая установка Windows 10/11 и драйверов, удаление вирусов и программного мусора, ускорение работы системы, настройка кривых вентиляторов и перенос данных.',
    srv_3_meta: 'Windows 10 / 11 + оптимизация',

    srv_4_old_price: '300 Kč',
    srv_4_price: '150 Kč / 0 Kč',
    srv_4_title: 'Диагностика неисправности',
    srv_4_desc: 'Точное определение сбойного узла с помощью тестового стенда и стресс-тестов. Если соглашаетесь на ремонт — диагностика бесплатна (150 Kč только при отказе).',
    srv_4_meta: 'При ремонте БЕСПЛАТНО',

    srv_5_old_price: 'от 400 Kč',
    srv_5_price: 'от 250 Kč',
    srv_5_title: 'Ремонт мелкой техники и электроники',
    srv_5_desc: 'Диагностика мультиметром и ремонт мелкой домашней и личной техники — разъёмы питания, зарядные устройства, кабели, наушники, колонки, геймпады и другая электроника.',
    srv_5_meta: 'Разъёмы, зарядки, наушники, техника',

    srv_select_btn: 'Выбрать →',

    sec_std_tag: 'Стандарты CleanRig',
    sec_std_title: 'Почему технику доверяют мне',

    std_1_title: 'Фото- и видеоотчёт на каждом этапе',
    std_1_desc: 'Вы всегда видите, за что платите. В процессе присылаю фото забитого радиатора, старой высохшей пасты, аккуратной сборки и графики температур в стресс-тесте OCCT.',

    std_2_title: 'Покупка деталей на ваше имя',
    std_2_desc: 'Не перепродаю железо с наценкой. Вы заказываете комплектующие сами в проверенном магазине (Alza, Datart) — полная 2-летняя гарантия и чек остаются у вас.',

    std_3_title: 'Инженерный подход и аккуратность',
    std_3_desc: 'Использую только проверенные термоинтерфейсы (Arctic MX-6, Honeywell PTM7950), антистатическую защиту, мультиметр и настраиваю тихую работу охлаждения.',

    sec_proc_tag: 'Порядок работы',
    sec_proc_title: 'Как проходит сервис в 4 шага',

    step_1_title: 'Консультация в мессенджере',
    step_1_desc: 'Описываете задачу или присылаете модель устройства. Сразу называю ориентир по цене, срокам и договариваемся о встрече в Остраве.',

    step_2_title: 'Приём и фиксация состояния',
    step_2_desc: 'При приёме проверяем внешний вид устройства, фиксируем комплектацию и подтверждаем предельную стоимость работ.',

    step_3_title: 'Работа с фотоотчётом',
    step_3_desc: 'Выполняю сборку, чистку или ремонт. По ходу работы отправляю фотографии состояния внутри и свежей термопасты.',

    step_4_title: 'Стресс-тест и выдача',
    step_4_desc: 'Проверяю температуры и стабильность под нагрузкой, показываю результаты тестов и передаю готовый ПК или ноутбук.',

    sec_rev_tag: 'Опыт клиентов',
    sec_rev_title: 'Отзывы и оценки',
    rev_form_title: 'Оставить отзыв',
    rev_form_desc: 'Отзыв сразу появится на сайте, а его текст скопируется в буфер, чтобы вы могли в один клик вставить его в Google Карты.',
    rev_lbl_name: 'Ваше имя:',
    rev_lbl_rating: 'Оценка:',
    rev_lbl_service: 'Услуга:',
    rev_lbl_text: 'Текст отзыва:',
    rev_name_ph: 'Например: Иван К.',
    rev_text_ph: 'Опишите ваши впечатления от работы...',
    rev_btn_submit: 'Опубликовать и открыть Google Карты',

    sec_cnt_tag: 'Контакты и локация',
    sec_cnt_title: 'Напишите, договоримся о времени',
    sec_cnt_desc: 'Общаюсь на украинском, русском и чешском. Быстрее всего отвечаю в WhatsApp или Telegram.',

    cnt_phone_label: 'Телефон / WhatsApp / Telegram',
    cnt_loc_label: 'Район работы',
    cnt_loc_value: 'Острава и окрестности',
    cnt_loc_note: 'Приём и выдача техники по предварительной договорённости',
    cnt_hours_label: 'Часы работы',
    cnt_hours_value: 'Пн – Вс (ежедневно): 07:00 – 18:00',

    calc_title: 'Быстрый конструктор заявки',
    calc_badge: '🎄 Новогодние цены',
    calc_subtitle: 'Отметьте нужные услуги со скидкой, при желании укажите модель и отправьте готовое сообщение в один клик.',
    calc_step_1: '1. Выберите услуги:',
    calc_step_2: '2. Модель устройства или краткое описание (необязательно):',
    calc_placeholder: 'Например: Lenovo Legion 5, греется и шумит в играх...',
    calc_est_label: 'Новогодняя стоимость:',
    calc_preview_label: 'Текст сообщения для отправки:',
    calc_btn_wa: 'Отправить в WhatsApp',
    calc_btn_tg: 'Скопировать для Telegram',

    chip_build: 'Сборка ПК',
    chip_build_p: 'от 800 Kč',
    chip_clean: 'Чистка + термопаста',
    chip_clean_p: 'от 450 Kč',
    chip_system: 'Установка / чистка системы',
    chip_system_p: 'от 350 Kč',
    chip_diag: 'Диагностика',
    chip_diag_p: '150 Kč / 0 Kč',
    chip_electronics: 'Мелкая электроника',
    chip_electronics_p: 'от 250 Kč',

    toast_copied: 'Текст скопирован (+420 776 387 743)',
    toast_review: 'Отзыв добавлен на сайт и скопирован для Google Карт!'
  }
};

var serviceMessageLabels = {
  cs: {
    build: 'Sestavení PC na míru (vánoční cena)',
    clean: 'Čištění + výměna teplovodivé pasty (vánoční cena)',
    system: 'Instalace / vyčištění systému',
    diag: 'Diagnostika závady',
    electronics: 'Oprava drobné elektroniky a techniky'
  },
  uk: {
    build: 'Збірка ПК «під ключ» (новорічна ціна)',
    clean: 'Чищення + заміна термопасти (новорічна ціна)',
    system: 'Встановлення / чищення системи',
    diag: 'Діагностика несправності',
    electronics: 'Ремонт дрібної техніки та електроніки'
  },
  ru: {
    build: 'Сборка ПК «под ключ» (новогодняя цена)',
    clean: 'Чистка + замена термопасты (новогодняя цена)',
    system: 'Установка / чистка системы',
    diag: 'Диагностика неисправности',
    electronics: 'Ремонт мелкой техники и электроники'
  }
};

/* ==================== 1. THEME SWITCHER ==================== */
function updateThemeIcons(theme) {
  var sunIcon = document.getElementById('icon-sun');
  var moonIcon = document.getElementById('icon-moon');
  var metaTheme = document.querySelector('meta[name="theme-color"]');
  if (!sunIcon || !moonIcon) return;

  if (theme === 'light') {
    sunIcon.classList.add('hidden');
    moonIcon.classList.remove('hidden');
    if (metaTheme) metaTheme.setAttribute('content', '#F4F7FB');
  } else {
    sunIcon.classList.remove('hidden');
    moonIcon.classList.add('hidden');
    if (metaTheme) metaTheme.setAttribute('content', '#090B0E');
  }
}

function toggleTheme() {
  var htmlEl = document.documentElement;
  var currentTheme = htmlEl.getAttribute('data-theme') || 'dark';
  var nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
  htmlEl.setAttribute('data-theme', nextTheme);
  try { localStorage.setItem('cleanrig-theme', nextTheme); } catch (e) {}
  updateThemeIcons(nextTheme);
}

/* ==================== 2. MOBILE NAVIGATION ==================== */
function toggleMobileMenu() {
  var drawer = document.getElementById('mobile-drawer');
  var btn = document.getElementById('btn-mobile-menu');
  var openIcon = document.getElementById('menu-icon-open');
  var closeIcon = document.getElementById('menu-icon-close');
  if (!drawer) return;

  var isOpen = drawer.classList.toggle('open');
  btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  openIcon.classList.toggle('hidden', isOpen);
  closeIcon.classList.toggle('hidden', !isOpen);
}

function closeMobileMenu() {
  var drawer = document.getElementById('mobile-drawer');
  var btn = document.getElementById('btn-mobile-menu');
  var openIcon = document.getElementById('menu-icon-open');
  var closeIcon = document.getElementById('menu-icon-close');
  if (!drawer || !drawer.classList.contains('open')) return;

  drawer.classList.remove('open');
  btn.setAttribute('aria-expanded', 'false');
  openIcon.classList.remove('hidden');
  closeIcon.classList.add('hidden');
}

/* ==================== 3. SCROLL REVEAL & NAVIGATION HIGHLIGHT ==================== */
function initScrollEffects() {
  var revealNodes = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function(entries, observer) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add('is-visible');
          observer.unobserve(entries[i].target);
        }
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

    for (var i = 0; i < revealNodes.length; i++) {
      revealObserver.observe(revealNodes[i]);
    }
  } else {
    for (var j = 0; j < revealNodes.length; j++) {
      revealNodes[j].classList.add('is-visible');
    }
  }

  // Active nav link + Scroll-to-top button
  var scrollTopBtn = document.getElementById('scroll-top-btn');
  var sections = ['services', 'standards', 'process', 'reviews', 'contact'];
  var ticking = false;

  window.addEventListener('scroll', function() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function() {
      var scrollY = window.scrollY || window.pageYOffset;

      if (scrollTopBtn) {
        if (scrollY > 450) {
          scrollTopBtn.classList.add('visible');
        } else {
          scrollTopBtn.classList.remove('visible');
        }
      }

      var currentSec = '';
      for (var k = 0; k < sections.length; k++) {
        var el = document.getElementById(sections[k]);
        if (el && scrollY >= el.offsetTop - 160) {
          currentSec = sections[k];
        }
      }

      var navLinks = document.querySelectorAll('#desktop-nav a[data-nav]');
      for (var m = 0; m < navLinks.length; m++) {
        if (navLinks[m].getAttribute('data-nav') === currentSec) {
          navLinks[m].classList.add('active');
        } else {
          navLinks[m].classList.remove('active');
        }
      }

      ticking = false;
    });
  }, { passive: true });
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ==================== 4. OPTIMIZED 60 FPS SNOWFALL ==================== */
var snowAnimId = null;
var flakes = [];
var snowCanvas, snowCtx, snowW, snowH;

function toggleSnow() {
  snowEnabled = !snowEnabled;
  var canvas = document.getElementById('snow-canvas');
  var btn = document.getElementById('btn-snow');
  if (snowEnabled) {
    canvas.classList.remove('hidden');
    btn.classList.add('is-active');
    startSnowLoop();
  } else {
    canvas.classList.add('hidden');
    btn.classList.remove('is-active');
    if (snowAnimId) {
      cancelAnimationFrame(snowAnimId);
      snowAnimId = null;
    }
  }
}

function initSnowfall() {
  snowCanvas = document.getElementById('snow-canvas');
  if (!snowCanvas) return;
  snowCtx = snowCanvas.getContext('2d');
  resizeSnow();

  window.addEventListener('resize', resizeSnow, { passive: true });
  document.addEventListener('visibilitychange', function() {
    if (document.hidden && snowAnimId) {
      cancelAnimationFrame(snowAnimId);
      snowAnimId = null;
    } else if (!document.hidden && snowEnabled && !snowAnimId) {
      startSnowLoop();
    }
  });

  var count = snowW < 640 ? 24 : 44;
  flakes = [];
  for (var i = 0; i < count; i++) {
    flakes.push({
      x: Math.random() * snowW,
      y: Math.random() * snowH,
      r: Math.random() * 2 + 0.9,
      vy: Math.random() * 0.55 + 0.25,
      vx: Math.random() * 0.3 - 0.15
    });
  }

  if (snowEnabled) {
    startSnowLoop();
  } else {
    snowCanvas.classList.add('hidden');
    var btn = document.getElementById('btn-snow');
    if (btn) btn.classList.remove('is-active');
  }
}

function resizeSnow() {
  if (!snowCanvas) return;
  // Cap DPR at 1.5 so high-density mobile screens stay locked at 60 FPS
  var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  snowW = window.innerWidth;
  snowH = window.innerHeight;
  snowCanvas.width = Math.floor(snowW * dpr);
  snowCanvas.height = Math.floor(snowH * dpr);
  if (snowCtx) snowCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function startSnowLoop() {
  if (snowAnimId) return;
  function step() {
    if (!snowEnabled || document.hidden) {
      snowAnimId = null;
      return;
    }
    snowCtx.clearRect(0, 0, snowW, snowH);
    var isLight = document.documentElement.getAttribute('data-theme') === 'light';
    snowCtx.fillStyle = isLight ? 'rgba(40, 102, 101, 0.28)' : 'rgba(243, 245, 248, 0.34)';
    snowCtx.beginPath();
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      snowCtx.moveTo(f.x + f.r, f.y);
      snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      f.y += f.vy;
      f.x += f.vx;
      if (f.y > snowH + 4) { f.y = -4; f.x = Math.random() * snowW; }
      if (f.x > snowW + 4) f.x = -4;
      if (f.x < -4) f.x = snowW + 4;
    }
    snowCtx.fill();
    snowAnimId = requestAnimationFrame(step);
  }
  snowAnimId = requestAnimationFrame(step);
}

/* ==================== 5. LANGUAGE SWITCHER (CZ / UA / RU) ==================== */
function setLanguage(lang) {
  if (!translations[lang]) lang = 'cs';
  currentLang = lang;
  document.documentElement.lang = lang;
  try { localStorage.setItem('cleanrig-lang', lang); } catch (e) {}

  var langs = ['cs', 'uk', 'ru'];
  for (var b = 0; b < langs.length; b++) {
    var btn = document.getElementById('btn-lang-' + langs[b]);
    if (btn) btn.classList.toggle('active', langs[b] === lang);
  }

  var dict = translations[lang];
  var nodes = document.querySelectorAll('[data-i18n]');
  for (var i = 0; i < nodes.length; i++) {
    var key = nodes[i].getAttribute('data-i18n');
    if (dict[key]) {
      nodes[i].textContent = dict[key];
    }
  }

  var modelInput = document.getElementById('device-model');
  if (modelInput && dict.calc_placeholder) modelInput.placeholder = dict.calc_placeholder;

  var revAuthor = document.getElementById('rev-author');
  if (revAuthor && dict.rev_name_ph) revAuthor.placeholder = dict.rev_name_ph;

  var revText = document.getElementById('rev-text');
  if (revText && dict.rev_text_ph) revText.placeholder = dict.rev_text_ph;

  renderReviews(false);
  updateMessagePreview();
}

/* ==================== 6. REVIEWS & GOOGLE MAPS SYNC ==================== */
function getStoredReviews() {
  try {
    var raw = localStorage.getItem('cleanrig-reviews-v1');
    if (raw) {
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.concat(defaultReviews);
    }
  } catch (e) {}
  return defaultReviews.slice();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderReviews(highlightFirst) {
  var listEl = document.getElementById('reviews-list');
  if (!listEl) return;
  var reviews = getStoredReviews();
  var dict = translations[currentLang];
  var serviceMap = {
    build: dict.chip_build,
    clean: dict.chip_clean,
    system: dict.chip_system,
    electronics: dict.chip_electronics,
    diag: dict.chip_diag
  };

  var sum = 0;
  var html = '';
  for (var i = 0; i < reviews.length; i++) {
    var r = reviews[i];
    var initials = escapeHtml((r.author || 'K').trim().slice(0, 2).toUpperCase());
    var starsCount = Math.min(5, Math.max(1, parseInt(r.rating, 10) || 5));
    sum += starsCount;
    var starsStr = '★★★★★'.slice(0, starsCount) + '☆☆☆☆☆'.slice(0, 5 - starsCount);
    var srvLabel = serviceMap[r.service] || dict.chip_clean;
    var extraClass = (highlightFirst && i === 0) ? ' highlight-new' : '';

    html += '<article class="review-card' + extraClass + '">' +
      '<div class="review-header">' +
        '<div class="review-author-wrap">' +
          '<div class="review-avatar mono">' + initials + '</div>' +
          '<div>' +
            '<div class="review-name">' + escapeHtml(r.author) + '</div>' +
            '<div class="review-meta mono">' + escapeHtml(srvLabel) + ' • ' + escapeHtml(r.date || '') + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="review-stars" aria-label="' + starsCount + ' / 5">' + starsStr + '</div>' +
      '</div>' +
      '<p class="review-text">' + escapeHtml(r.text) + '</p>' +
    '</article>';
  }
  listEl.innerHTML = html;

  var avgEl = document.getElementById('avg-rating-value');
  if (avgEl && reviews.length > 0) {
    avgEl.textContent = (sum / reviews.length).toFixed(1);
  }
}

function paintStars(val) {
  var btns = document.querySelectorAll('#star-picker .star-btn');
  for (var i = 0; i < btns.length; i++) {
    var s = parseInt(btns[i].getAttribute('data-star'), 10);
    btns[i].classList.toggle('active', s <= val);
  }
}

function hoverRating(val) {
  paintStars(val);
}

function resetStarHover() {
  paintStars(selectedRating);
}

function setRating(val) {
  selectedRating = val;
  paintStars(val);
}

function submitReview(e) {
  e.preventDefault();
  var author = document.getElementById('rev-author').value.trim();
  var service = document.getElementById('rev-service').value;
  var text = document.getElementById('rev-text').value.trim();
  if (!author || !text) return;

  var now = new Date();
  var dateStr = String(now.getMonth() + 1).padStart(2, '0') + '/' + now.getFullYear();
  var newReview = {
    author: author,
    rating: selectedRating,
    service: service,
    date: dateStr,
    text: text
  };

  try {
    var existing = [];
    var raw = localStorage.getItem('cleanrig-reviews-v1');
    if (raw) {
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    }
    existing.unshift(newReview);
    localStorage.setItem('cleanrig-reviews-v1', JSON.stringify(existing));
  } catch (err) {}

  renderReviews(true);
  copyTextToClipboard(text);
  showToast(translations[currentLang].toast_review);

  document.getElementById('rev-text').value = '';
  window.open(GOOGLE_MAPS_REVIEW_URL, '_blank', 'noopener,noreferrer');
}

/* ==================== 7. CALCULATOR & MESSAGE BUILDER ==================== */
function toggleService(chipElement) {
  chipElement.classList.toggle('selected');
  updateMessagePreview();
}

function selectServiceAndScroll(serviceKey) {
  var chips = document.querySelectorAll('.service-chip');
  for (var i = 0; i < chips.length; i++) {
    if (chips[i].getAttribute('data-service') === serviceKey) {
      chips[i].classList.add('selected');
    }
  }
  updateMessagePreview();
  var contactEl = document.getElementById('contact');
  if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
}

function updateMessagePreview() {
  var selectedChips = Array.prototype.slice.call(document.querySelectorAll('.service-chip.selected'));
  var selectedKeys = selectedChips.map(function(c) { return c.getAttribute('data-service'); });

  var total = 0;
  var oldTotal = 0;

  for (var i = 0; i < selectedChips.length; i++) {
    var chip = selectedChips[i];
    var key = chip.getAttribute('data-service');
    var price = parseInt(chip.getAttribute('data-price'), 10) || 0;
    var oldPrice = oldServicePrices[key] || 0;

    if (key === 'diag' && (
      selectedKeys.indexOf('build') !== -1 ||
      selectedKeys.indexOf('clean') !== -1 ||
      selectedKeys.indexOf('system') !== -1 ||
      selectedKeys.indexOf('electronics') !== -1
    )) {
      price = 0;
    }

    total += price;
    oldTotal += oldPrice;
  }

  var totalEl = document.getElementById('estimated-total');
  var oldTotalEl = document.getElementById('estimated-old-total');
  var formattedTotal = total.toLocaleString('cs-CZ');
  var formattedOldTotal = oldTotal.toLocaleString('cs-CZ');

  if (selectedKeys.length === 0) {
    oldTotalEl.textContent = '';
    if (currentLang === 'cs') {
      totalEl.textContent = 'dle domluvy';
    } else if (currentLang === 'uk') {
      totalEl.textContent = 'за домовленістю';
    } else {
      totalEl.textContent = 'по договорённости';
    }
  } else {
    oldTotalEl.textContent = oldTotal > total ? formattedOldTotal + ' Kč' : '';
    if (currentLang === 'cs') {
      totalEl.textContent = 'od ' + formattedTotal + ' Kč';
    } else if (currentLang === 'uk') {
      totalEl.textContent = 'від ' + formattedTotal + ' Kč';
    } else {
      totalEl.textContent = 'от ' + formattedTotal + ' Kč';
    }
  }

  var deviceModel = document.getElementById('device-model').value.trim();
  var labels = serviceMessageLabels[currentLang];
  var serviceNames = selectedKeys.map(function(k) { return labels[k]; });

  var messageText = '';
  if (currentLang === 'cs') {
    messageText = 'Dobrý den, mám zájem o servis v rámci vánoční akce CleanRig PC Servis (Ostrava).';
    if (serviceNames.length > 0) messageText += ' Služby: ' + serviceNames.join(', ') + '.';
    if (deviceModel) messageText += ' Zařízení / popis: ' + deviceModel + '.';
  } else if (currentLang === 'uk') {
    messageText = 'Добрий день! Хочу звернутися за новорічною акцією до CleanRig PC Servis (Острава).';
    if (serviceNames.length > 0) messageText += ' Послуги: ' + serviceNames.join(', ') + '.';
    if (deviceModel) messageText += ' Пристрій / опис: ' + deviceModel + '.';
  } else {
    messageText = 'Здравствуйте! Хочу обратиться по новогодней акции в CleanRig PC Servis (Острава).';
    if (serviceNames.length > 0) messageText += ' Услуги: ' + serviceNames.join(', ') + '.';
    if (deviceModel) messageText += ' Устройство / описание: ' + deviceModel + '.';
  }

  document.getElementById('message-preview').textContent = messageText;
  document.getElementById('whatsapp-send-btn').href = 'https://wa.me/420776387743?text=' + encodeURIComponent(messageText);
}

function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).catch(function() {});
    return;
  }
  var ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } catch (e) {}
  document.body.removeChild(ta);
}

function copyTelegramMessage() {
  var messageText = document.getElementById('message-preview').textContent;
  copyTextToClipboard(messageText + '\n(Telegram / Tel: +420 776 387 743)');
  showToast(translations[currentLang].toast_copied);
}

var toastTimer;
function showToast(text) {
  var toast = document.getElementById('toast');
  document.getElementById('toast-text').textContent = text;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function() {
    toast.classList.remove('show');
  }, 3400);
}

/* ==================== 8. BOOTSTRAP ==================== */
document.addEventListener('DOMContentLoaded', function() {
  var yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var gmapsBtn = document.getElementById('google-maps-profile-link');
  if (gmapsBtn) gmapsBtn.href = GOOGLE_MAPS_REVIEW_URL;

  var activeTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  updateThemeIcons(activeTheme);

  var savedLang = 'cs';
  try {
    var l = localStorage.getItem('cleanrig-lang');
    if (l && translations[l]) savedLang = l;
  } catch (e) {}
  setLanguage(savedLang);

  initScrollEffects();
  initSnowfall();
});
