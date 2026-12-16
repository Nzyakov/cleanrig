/* ==================== CLEANRIG PC SERVIS — MAIN SCRIPT ==================== */

const BUSINESS_PHONE = '420776387743';
const GOOGLE_REVIEW_URL = 'https://g.page/r/CY7PiD9KY2zvEBI/review';

const GOOGLE_PLACES_CONFIG = {
  apiKey: 'AIzaSyDMfx1SPmzeO0VHlUhr5K7SlGv9u3y3UNk',
  placeId: 'ChIJi19sRADjE0cRUkDwzh5SmpI'
};

const REVIEWS_CACHE_KEY = 'cleanrig-google-reviews-v1';
const REVIEWS_CACHE_TTL_MS = 6 * 60 * 60 * 1000;

const SERVICE_PRICES = {
  build: { now: 800, old: 1200, isFrom: true },
  clean: { now: 450, old: 600, isFrom: true },
  system: { now: 350, old: 500, isFrom: true },
  diag: { now: 150, old: 300, isFrom: false },
  electronics: { now: 250, old: 400, isFrom: true }
};

/* ==================== 1. TRANSLATIONS (CZ / UK / RU) ==================== */
const translations = {
  cs: {
    banner_title: 'Vánoční & novoroční akce:',
    banner_text: 'Slevy až 35 % na skládání PC pod stromeček, čištění notebooků a výměnu pasty!',
    banner_link: 'Zobrazit ceník →',

    nav_services: 'Ceník služeb',
    nav_standards: 'Standardy práce',
    nav_process: 'Postup',
    nav_reviews: 'Recenze',
    nav_faq: 'FAQ',
    nav_contact: 'Kontakt',
    nav_cta: 'Napsat',

    hero_badge: 'Ostrava • Hotovo zpravidla do 1–2 dnů',
    hero_festive_badge: 'Vánoční ceník platí právě teď',
    hero_title: 'Skládání PC pod stromeček, čištění notebooků a servis elektroniky',
    hero_subtitle: 'Pečlivý cable management, hloubkové čištění chlazení a diagnostika v Ostravě. Z průběhu práce posílám fotodokumentaci „před a po“ a komponenty objednáváte přímo na své jméno s plnou zárukou.',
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

    srv_2_old_price: '600 Kč',
    srv_2_price: 'od 450 Kč',
    srv_2_title: 'Čištění PC / notebooku a pasta',
    srv_2_desc: 'Kompletní odstranění prachu z chladičů a ventilátorů PC (od 450 Kč) nebo notebooku (od 550 Kč), očištění čipů izopropanolem a aplikace kvalitní teplovodivé pasty.',

    srv_3_old_price: '500 Kč',
    srv_3_price: 'od 350 Kč',
    srv_3_title: 'Instalace a vyčištění systému',
    srv_3_desc: 'Čistá instalace Windows 10/11 a ovladačů, odvirování a softwarové zrychlení zpomaleného PC či notebooku, nastavení křivek ventilátorů a záloha dat.',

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

    srv_detail_link: 'Více o službě →',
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

    sec_rev_tag: 'Google Business Profile',
    sec_rev_title: 'Recenze z Google Map',
    rev_btn_profile: 'Profil na Google Mapách →',
    rev_opening_badge: 'Nově otevřená pobočka • Ostrava',
    rev_opening_title: 'Žádné vymyšlené recenze — jen skuteční klienti na Googlu',
    rev_opening_desc: 'Servisní bod CleanRig PC Servis je na Google Mapách nově otevřený, proto zde neuvádím žádné fiktivní hodnocení. Pokud jste už využili mé služby, budu moc rád za první poctivou recenzi přímo na Googlu.',
    rev_btn_write_google: '★ Napsat recenzi na Googlu',

    faq_tag: 'Časté dotazy • Ostrava',
    faq_title: 'Časté dotazy a servis po celé Ostravě',
    faq_note: 'Přijímáme zařízení ze všech částí Ostravy — Poruba, Moravská Ostrava a Přívoz, Ostrava-Jih, Mariánské Hory i Slezská Ostrava.',
    faq_q1: 'Jak dlouho trvá čištění notebooku a výměna teplovodivé pasty?',
    faq_a1: 'Většinu zakázek dokončíme do 1 až 2 dnů. Přesnou cenu i termín předání potvrdíme předem před zahájením práce.',
    faq_q2: 'Dostanu fotodokumentaci z průběhu čištění nebo montáže?',
    faq_a2: 'Ano, ke každému servisu automaticky posíláme fotky stavu před a po na WhatsApp nebo Telegram, včetně výsledků zátěžových testů OCCT.',
    faq_q3: 'Jak poznám, že notebook potřebuje vyčistit a přepastovat?',
    faq_a3: 'Hlavními příznaky jsou hlasitý ventilátor i při běžné práci, horká klávesnice, pokles FPS ve hrách nebo náhlé vypínání v zátěži.',
    faq_q4: 'Zůstanou při servisu nebo zrychlení PC moje data v bezpečí?',
    faq_a4: 'Při hardwarovém čištění se disk nemaže. Při čisté instalaci Windows nebo výměně disku za SSD vaše dokumenty a fotky předem zálohujeme.',
    faq_q5: 'Pomůžete vybrat komponenty pro stavbu nového PC?',
    faq_a5: 'Ano, zdarma navrhneme sestavu podle vašeho rozpočtu, ověříme kompatibilitu a díly objednáte přímo na své jméno s plnou 2letou zárukou.',
    faq_q6: 'Kde v Ostravě mohu zařízení předat?',
    faq_a6: 'Přijímáme techniku z celé Ostravy (Poruba, Ostrava-Jih, centrum, Mariánské Hory i Slezská Ostrava). Předání probíhá dle předchozí domluvy na telefonu +420 776 387 743.',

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
    calc_step_2: '2. Model zařízení nebo stručný popis (nepovinné):',
    calc_placeholder: 'Např. Lenovo Legion 5, přehřívá se při hraní...',
    calc_est_label: 'Vánoční cena práce:',
    calc_preview_label: 'Náhled zprávy k odeslání:',
    calc_btn_wa: 'Odeslat do WhatsApp',
    calc_btn_tg: 'Zkopírovat pro Telegram',

    msg_greeting: 'Dobrý den, mám zájem o servis v Ostravě:',
    msg_no_service: 'konzultaci / servis PC nebo notebooku',
    msg_model_prefix: 'Zařízení / popis:',
    msg_est_prefix: 'Orientační vánoční cena:',
    msg_from: 'od',
    toast_copied: 'Zpráva zkopírována! Nyní ji vložte do Telegramu.',

    footer_clean: 'Čištění notebooků Ostrava',
    footer_build: 'Skládání PC na míru',
    footer_os: 'Instalace Windows a opravy',

    sub_back: '← Zpět na hlavní stránku',
    sub_cta_calc: 'Spočítat cenu a objednat →',

    clean_bc: 'Čištění notebooků a PC',
    clean_h1: 'Čištění notebooků a výměna teplovodivé pasty v Ostravě',
    clean_lead: 'Hlučný ventilátor, přehřívání při hraní nebo zpomalování systému? Kompletně vyčistíme chlazení, odstraníme zaschlou pastu, naneseme špičkový teplovodivý materiál a pošleme fotodokumentaci před a po.',
    clean_c1_title: 'Co zahrnuje servis chlazení',
    clean_c1_li1: 'Šetrné rozebrání šasi notebooku nebo PC skříně',
    clean_c1_li2: 'Hloubkové vyčištění žeber pasivního chladiče a lopatek ventilátoru',
    clean_c1_li3: 'Očištění čipů CPU a GPU 99,9% izopropylalkoholem',
    clean_c1_li4: 'Aplikace pasty Arctic MX-6 nebo fázové podložky Honeywell PTM7950',
    clean_c1_li5: 'Kontrola teplovodivých podložek na VRM a pamětech GPU',
    clean_c2_title: 'Kdy je čas na přepastování',
    clean_c2_li1: 'Notebook hučí na maximum i při prohlížení internetu',
    clean_c2_li2: 'Klávesnice nebo spodní kryt pálí na dotek',
    clean_c2_li3: 'Vysoké teploty (90–100 °C) a propady FPS (thermal throttling)',
    clean_c2_li4: 'Od posledního čištění uběhlo více než 1,5 roku',
    clean_c3_title: 'Ceník a lokalita Ostrava',
    clean_c3_p1: 'Stolní PC: od 450 Kč (původně 600 Kč).',
    clean_c3_p2: 'Kancelářské a herní notebooky: od 550 Kč včetně fotoreportu.',
    clean_c3_p3: 'Přijímáme zakázky z celé Ostravy — Poruba, Ostrava-Jih, Moravská Ostrava, Mariánské Hory i Slezská Ostrava. Hotovo obvykle do 1–2 dnů.',

    build_bc: 'Skládání PC na míru',
    build_h1: 'Skládání PC na míru a upgrade počítače v Ostravě',
    build_lead: 'Sestavím herní nebo pracovní počítač přesně podle vašeho rozpočtu. Díly objednáte přímo na své jméno s plnou zárukou prodejce a ode mě dostanete čistý cable management, vyladěný BIOS a otestovaný systém.',
    build_c1_title: 'Co zahrnuje kompletní montáž',
    build_c1_li1: 'Bezplatný návrh seznamu komponent a kontrola kompatibility',
    build_c1_li2: 'Precizní montáž základní desky, CPU, chladiče, RAM a GPU',
    build_c1_li3: 'Úhledné vedení kabelů (cable management) pro optimální airflow',
    build_c1_li4: 'Aktualizace BIOSu, aktivace XMP/EXPO a nastavení křivek ventilátorů',
    build_c1_li5: 'Instalace Windows + zátěžový test stability OCCT',
    build_c2_title: 'Upgrade stávajícího PC i notebooku',
    build_c2_li1: 'Výměna pomalého HDD za rychlý NVMe / SATA SSD disk',
    build_c2_li2: 'Rozšíření operační paměti RAM pro plynulý multitasking',
    build_c2_li3: 'Výměna grafické karty, zdroje nebo přestavba do nové skříně',
    build_c2_li4: 'Přenos stávajícího systému a dat bez ztráty souborů',
    build_c3_title: 'Transparentní nákup a cena',
    build_c3_p1: 'Vánoční cena montáže: od 800 Kč (původně 1 200 Kč).',
    build_c3_p2: 'Komponenty kupujete sami (např. na Alza.cz nebo Datart.cz) — faktura i záruka jsou psané přímo na vás.',
    build_c3_p3: 'Předání v Ostravě (Poruba, Ostrava-Jih, centrum a okolí) obvykle do 1–2 dnů od doručení dílů.',

    os_bc: 'Instalace Windows a opravy',
    os_h1: 'Instalace Windows, optimalizace systému a oprava drobné elektroniky',
    os_lead: 'Čistá instalace Windows 10/11 bez zbytečného balastu, záloha vašich dat, odvirování i oprava napájecích konektorů, nabíječek, sluchátek či ovladačů v Ostravě.',
    os_c1_title: 'Windows a zrychlení systému',
    os_c1_li1: 'Čistá instalace Windows 10 nebo Windows 11 + aktuální ovladače',
    os_c1_li2: 'Záloha fotek, dokumentů a důležitých souborů před reinstalací',
    os_c1_li3: 'Odstranění virů, reklamního softwaru a zbytečných procesů po startu',
    os_c1_li4: 'Optimalizace výkonu pro starší notebooky i herní sestavy',
    os_c2_title: 'Oprava drobné elektroniky',
    os_c2_li1: 'Diagnostika napájení multimetrem a výměna konektorů',
    os_c2_li2: 'Oprava kabelů, nabíjecích adaptérů a napájecích zdrojů',
    os_c2_li3: 'Oprava herních sluchátek, reproduktorů a ovladačů',
    os_c2_li4: 'Výměna poškozených kláves, baterií a ventilátorů v noteboocích',
    os_c3_title: 'Orientační ceny v Ostravě',
    os_c3_p1: 'Instalace a vyčištění systému: od 350 Kč (původně 500 Kč).',
    os_c3_p2: 'Oprava drobné elektroniky: od 250 Kč (diagnostika při opravě zdarma).',
    os_c3_p3: 'Rychlé vyřízení v Ostravě (Poruba, Ostrava-Jih, centrum a okolí) zpravidla do 24–48 hodin.'
  },

  uk: {
    banner_title: 'Різдвяна та новорічна акція:',
    banner_text: 'Знижки до 35 % на збірку ПК під ялинку, чищення ноутбуків і заміну термопасти!',
    banner_link: 'Дивитись прайс →',

    nav_services: 'Прайс послуг',
    nav_standards: 'Стандарти роботи',
    nav_process: 'Етапи',
    nav_reviews: 'Відгуки',
    nav_faq: 'FAQ',
    nav_contact: 'Контакти',
    nav_cta: 'Написати',

    hero_badge: 'Острава • Готово зазвичай за 1–2 дні',
    hero_festive_badge: 'Святковий прайс діє прямо зараз',
    hero_title: 'Збірка ПК під ялинку, чищення ноутбуків та ремонт електроніки',
    hero_subtitle: 'Акуратний кабель-менеджмент, глибоке чищення охолодження та діагностика в Остраві. Під час роботи надсилаю фотозвіт «до і після», а комплектуючі ви замовляєте напряму на своє ім’я з повною гарантією.',
    hero_btn_wa: 'Написати у WhatsApp / Telegram',
    hero_btn_price: 'Святковий прайс послуг',

    fact_1_title: 'Фотодокументація',
    fact_1_desc: 'Фото стану «до і після» + стрес-тести',
    fact_2_title: 'Швидкість 1–2 дні',
    fact_2_desc: 'Без тижневого очікування в черзі',
    fact_3_title: 'Діагностика 0 Kč',
    fact_3_desc: 'При виконанні подальшого ремонту',

    tel_temp_lbl: 'Зниження температур після чищення',
    tel_temp_sub: 'Arctic MX-6 / PTM7950 + чищення радіатора',
    tel_test_lbl: 'Стрес-тест стабільності',
    tel_test_sub: 'OCCT CPU + GPU + перевірка XMP/EXPO',
    tel_m1_k: 'Графік роботи',
    tel_m2_k: 'Мови',

    sec_services_tag: 'Святковий прайс і послуги',
    sec_services_title: 'Святкові знижки без прихованих доплат',
    sec_services_note: 'Точну вартість підтверджу заздалегідь після уточнення моделі пристрою або обсягу робіт.',

    srv_1_old_price: '1 200 Kč',
    srv_1_price: 'від 800 Kč',
    srv_1_title: 'Збірка ПК під ялинку',
    srv_1_desc: 'Повна збірка з ваших комплектуючих, охайний кабель-менеджмент, оновлення BIOS, активація профілів XMP/EXPO, встановлення ОС та стрес-тести стабільності.',

    srv_2_old_price: '600 Kč',
    srv_2_price: 'від 450 Kč',
    srv_2_title: 'Чищення ПК / ноутбука та термопаста',
    srv_2_desc: 'Повне видалення пилу з радіаторів і вентиляторів ПК (від 450 Kč) або ноутбука (від 550 Kč), очищення чипів ізопропанолом і нанесення якісної термопасти.',

    srv_3_old_price: '500 Kč',
    srv_3_price: 'від 350 Kč',
    srv_3_title: 'Встановлення та очищення системи',
    srv_3_desc: 'Чисте встановлення Windows 10/11 і драйверів, видалення вірусів та програмне прискорення повільного ПК чи ноутбука, налаштування вентиляторів і резервна копія даних.',

    srv_4_old_price: '300 Kč',
    srv_4_price: '150 Kč / 0 Kč',
    srv_4_title: 'Діагностика несправності',
    srv_4_desc: 'Точне визначення несправного компонента за допомогою тестового обладнання та стрес-тестів. При подальшому ремонті діагностика безкоштовна (150 Kč лише при відмові).',
    srv_4_meta: 'При ремонті БЕЗКОШТОВНО',

    srv_5_old_price: 'від 400 Kč',
    srv_5_price: 'від 250 Kč',
    srv_5_title: 'Ремонт дрібної електроніки та техніки',
    srv_5_desc: 'Діагностика мультиметром і ремонт дрібної домашньої та персональної техніки — роз’єми живлення, зарядні пристрої, кабелі, навушники, колонки, геймпади та інша електроніка.',
    srv_5_meta: 'Роз’єми, зарядки, навушники, геймпади',

    srv_detail_link: 'Детальніше →',
    srv_select_btn: 'Обрати →',

    sec_std_tag: 'Стандарти CleanRig',
    sec_std_title: 'Чому варто довірити техніку саме мені',
    std_1_title: 'Фотозвіт у процесі роботи',
    std_1_desc: 'Ви завжди бачите, за що платите. Під час сервісу надсилаю фото забитого охолодження, старої висохлої пасти, чистої збірки та графіки температур зі стрес-тестів OCCT.',
    std_2_title: 'Купівля деталей на ваше ім’я',
    std_2_desc: 'Не перепродую комплектуючі з націнкою. Ви замовляєте деталі напряму в перевіреному магазині (Alza, Datart) — повна 2-річна гарантія та чек залишаються у вас.',
    std_3_title: 'Інженерна акуратність',
    std_3_desc: 'Використовую лише перевірені термоматеріали (Arctic MX-6, Honeywell PTM7950), антистатичний захист, діагностику мультиметром і дбаю про тиху роботу системи.',

    sec_proc_tag: 'Етапи співпраці',
    sec_proc_title: 'Як проходить сервіс у 4 кроки',
    step_1_title: 'Консультація в чаті',
    step_1_desc: 'Описуєте проблему або надсилаєте модель ноутбука. Одразу орієнтую по ціні, термінах і домовляємось про передачу в Остраві.',
    step_2_title: 'Прийом і перевірка',
    step_2_desc: 'Під час передачі перевіряємо стан пристрою, узгоджуємо остаточний обсяг робіт і максимальну ціну.',
    step_3_title: 'Сервіс із фотозвітом',
    step_3_desc: 'Виконую збірку, чищення або ремонт. У процесі надсилаю фотографії внутрішнього стану та нової термопасти.',
    step_4_title: 'Стрес-тест і видача',
    step_4_desc: 'Перевіряю температури та стабільність під навантаженням, показую результати тестів і передаю готовий ПК або ноутбук.',

    sec_rev_tag: 'Google Business Profile',
    sec_rev_title: 'Відгуки з Google Карт',
    rev_btn_profile: 'Профіль на Google Картах →',
    rev_opening_badge: 'Нещодавно відкрита точка • Острава',
    rev_opening_title: 'Жодних вигаданих відгуків — лише реальні клієнти в Google',
    rev_opening_desc: 'Сервісна точка CleanRig PC Servis нещодавно відкрилася на Google Картах, тому тут немає жодних фейкових оцінок. Якщо ви вже скористалися моїми послугами, буду дуже вдячний за перший чесний відгук прямо в Google.',
    rev_btn_write_google: '★ Написати відгук у Google',

    faq_tag: 'Часті запитання • Острава',
    faq_title: 'Часті запитання та сервіс по всій Остраві',
    faq_note: 'Приймаємо пристрої з усіх районів Острави — Poruba, Moravská Ostrava a Přívoz, Ostrava-Jih, Mariánské Hory та Slezská Ostrava.',
    faq_q1: 'Скільки часу займає чищення ноутбука та заміна термопасти?',
    faq_a1: 'Більшість замовлень виконуємо за 1–2 дні. Точну вартість і час видачі узгоджуємо заздалегідь до початку роботи.',
    faq_q2: 'Чи отримаю я фотозвіт у процесі чищення або збірки?',
    faq_a2: 'Так, до кожного обслуговування автоматично надсилаємо фото стану «до і після» у WhatsApp або Telegram, включно з результатами стрес-тестів OCCT.',
    faq_q3: 'Як зрозуміти, що ноутбуку пора на чищення та заміну термопасти?',
    faq_a3: 'Основні ознаки — гучний вентилятор навіть без навантаження, гаряча клавіатура, просідання FPS в іграх або раптове вимкнення під навантаженням.',
    faq_q4: 'Чи залишаться мої дані в безпеці під час сервісу або прискорення ПК?',
    faq_a4: 'Під час апаратного чищення диск не форматується. При чистому встановленні Windows або заміні диска на SSD ми заздалегідь робимо резервну копію ваших файлів.',
    faq_q5: 'Чи допоможете підібрати комплектуючі для збірки нового ПК?',
    faq_a5: 'Так, безкоштовно підберемо конфігурацію під ваш бюджет, перевіримо сумісність, а деталі ви замовите напряму на своє ім’я з повною 2-річною гарантією.',
    faq_q6: 'Де в Остраві можна передати пристрій?',
    faq_a6: 'Приймаємо техніку з усієї Острави (Poruba, Ostrava-Jih, центр, Mariánské Hory та Slezská Ostrava). Зустріч за попередньою домовленістю за номером +420 776 387 743.',

    sec_cnt_tag: 'Контакти та локація',
    sec_cnt_title: 'Напишіть, домовимось про час',
    sec_cnt_desc: 'Спілкуюся чеською, українською та російською. Найшвидше відповідаю у WhatsApp або Telegram.',
    cnt_phone_label: 'Телефон / WhatsApp / Telegram',
    cnt_loc_label: 'Район обслуговування',
    cnt_loc_value: 'Острава та околиці',
    cnt_loc_note: 'Передача техніки за попередньою домовленістю',
    cnt_hours_label: 'Графік роботи',
    cnt_hours_value: 'Пн – Нд (щодня): 07:00 – 18:00',

    calc_title: 'Швидке формування повідомлення',
    calc_badge: '🎄 Святкові ціни',
    calc_subtitle: 'Оберіть потрібні послуги зі святковою знижкою, за бажанням вкажіть модель і надішліть повідомлення в один клік.',
    calc_step_1: '1. Оберіть послуги:',
    chip_build: 'Збірка ПК',
    chip_build_p: 'від 800 Kč',
    chip_clean: 'Чищення + паста',
    chip_clean_p: 'від 450 Kč',
    chip_system: 'Встановлення / чищення системи',
    chip_system_p: 'від 350 Kč',
    chip_diag: 'Діагностика',
    chip_diag_p: '150 Kč / 0 Kč',
    chip_electronics: 'Дрібна електроніка',
    chip_electronics_p: 'від 250 Kč',
    calc_step_2: '2. Модель пристрою або короткий опис (необов’язково):',
    calc_placeholder: 'Напр. Lenovo Legion 5, гріється під час ігор...',
    calc_est_label: 'Святкова вартість роботи:',
    calc_preview_label: 'Попередній перегляд повідомлення:',
    calc_btn_wa: 'Надіслати у WhatsApp',
    calc_btn_tg: 'Скопіювати для Telegram',

    msg_greeting: 'Добрий день, цікавить сервіс в Остраві:',
    msg_no_service: 'консультація / сервіс ПК або ноутбука',
    msg_model_prefix: 'Пристрій / опис:',
    msg_est_prefix: 'Орієнтовна святкова ціна:',
    msg_from: 'від',
    toast_copied: 'Повідомлення скопійовано! Тепер вставте його в Telegram.',

    footer_clean: 'Чищення ноутбуків Острава',
    footer_build: 'Збірка ПК на замовлення',
    footer_os: 'Встановлення Windows і ремонт',

    sub_back: '← На головну сторінку',
    sub_cta_calc: 'Розрахувати ціну та замовити →',

    clean_bc: 'Чищення ноутбуків і ПК',
    clean_h1: 'Чищення ноутбуків та заміна термопасти в Остраві',
    clean_lead: 'Шумить вентилятор, гріється корпус в іграх або падає швидкість роботи? Повністю очистимо систему охолодження, замінимо висохлу пасту на якісний термоінтерфейс і надішлемо фотозвіт «до і після».',
    clean_c1_title: 'Що входить у сервіс охолодження',
    clean_c1_li1: 'Акуратне розбирання корпусу ноутбука або системного блока',
    clean_c1_li2: 'Глибоке очищення ребер радіатора та лопатей вентилятора від пилу',
    clean_c1_li3: 'Очищення кристалів CPU та GPU 99,9% ізопропанолом',
    clean_c1_li4: 'Нанесення пасти Arctic MX-6 або фазової прокладки Honeywell PTM7950',
    clean_c1_li5: 'Перевірка та заміна термопрокладок на VRM і пам’яті відеокарти',
    clean_c2_title: 'Коли пора міняти термопасту',
    clean_c2_li1: 'Ноутбук гуде навіть при відкритті браузера',
    clean_c2_li2: 'Клавіатура або нижня кришка сильно нагріваються',
    clean_c2_li3: 'Температури піднімаються до 90–100 °C і падає FPS (тротлінг)',
    clean_c2_li4: 'З моменту останнього чищення минуло понад 1,5 року',
    clean_c3_title: 'Ціни та район роботи в Остраві',
    clean_c3_p1: 'Стаціонарний ПК: від 450 Kč (замість 600 Kč).',
    clean_c3_p2: 'Офісні та ігрові ноутбуки: від 550 Kč включно з фотозвітом.',
    clean_c3_p3: 'Працюємо по всій Остраві — Poruba, Ostrava-Jih, Moravská Ostrava, Mariánské Hory та Slezská Ostrava. Термін виконання зазвичай 1–2 дні.',

    build_bc: 'Збірка ПК на замовлення',
    build_h1: 'Збірка ПК на замовлення та апгрейд комп’ютера в Остраві',
    build_lead: 'Зберу ігровий або робочий комп’ютер точно під ваш бюджет. Комплектуючі ви замовляєте самі на своє ім’я з повною гарантією магазину, а від мене отримуєте акуратний кабель-менеджмент, налаштований BIOS і перевірену систему.',
    build_c1_title: 'Що входить у повну збірку',
    build_c1_li1: 'Безкоштовний підбір конфігурації та перевірка сумісності деталей',
    build_c1_li2: 'Акуратний монтаж материнської плати, CPU, кулера, ОЗП і відеокарти',
    build_c1_li3: 'Охайне укладання кабелів (cable management) для кращого продуву',
    build_c1_li4: 'Оновлення BIOS, активація XMP/EXPO та налаштування кривих вентиляторів',
    build_c1_li5: 'Встановлення Windows + стрес-тест стабільності OCCT',
    build_c2_title: 'Апгрейд старого ПК або ноутбука',
    build_c2_li1: 'Заміна повільного HDD на швидкий NVMe / SATA SSD накопичувач',
    build_c2_li2: 'Збільшення обсягу оперативної пам’яті RAM',
    build_c2_li3: 'Заміна відеокарти, блока живлення або перенесення в новий корпус',
    build_c2_li4: 'Перенесення системи та особистих файлів без втрати даних',
    build_c3_title: 'Прозора купівля та вартість',
    build_c3_p1: 'Святкова ціна збірки: від 800 Kč (замість 1 200 Kč).',
    build_c3_p2: 'Комплектуючі ви купуєте напряму (наприклад, в Alza.cz або Datart.cz) — чек і гарантия оформлені на вас.',
    build_c3_p3: 'Видача в Остраві (Poruba, Ostrava-Jih, центр та околиці) зазвичай за 1–2 дні після отримання деталей.',

    os_bc: 'Встановлення Windows і ремонт',
    os_h1: 'Встановлення Windows, оптимізація системи та ремонт дрібної електроніки',
    os_lead: 'Чисте встановлення Windows 10/11 без зайвих програм, резервне копіювання даних, видалення вірусів, а також ремонт роз’ємів живлення, зарядок, навушників та геймпадів в Остраві.',
    os_c1_title: 'Windows і прискорення системи',
    os_c1_li1: 'Чисте встановлення Windows 10 або Windows 11 + свіжі драйвери',
    os_c1_li2: 'Резервна копія фото, документів і важливих файлів перед перевстановленням',
    os_c1_li3: 'Видалення вірусів, рекламного ПЗ та зайвих фонових процесів',
    os_c1_li4: 'Оптимізація швидкодії для старих ноутбуків та ігрових ПК',
    os_c2_title: 'Ремонт дрібної електроніки',
    os_c2_li1: 'Діагностика живлення мультиметром і заміна роз’ємів',
    os_c2_li2: 'Ремонт кабелів, зарядних пристроїв і блоків живлення',
    os_c2_li3: 'Ремонт ігрових навушників, колонок і геймпадів',
    os_c2_li4: 'Заміна пошкоджених клавіш, акумуляторів і вентиляторів у ноутбуках',
    os_c3_title: 'Орієнтовні ціни в Остраві',
    os_c3_p1: 'Встановлення та чищення системи: від 350 Kč (замість 500 Kč).',
    os_c3_p2: 'Ремонт дрібної електроніки: від 250 Kč (діагностика при ремонті безкоштовна).',
    os_c3_p3: 'Швидке виконання в Остраві (Poruba, Ostrava-Jih, центр та околиці) зазвичай за 24–48 годин.'
  },

  ru: {
    banner_title: 'Рождественская и новогодняя акция:',
    banner_text: 'Скидки до 35 % на сборку ПК под ёлку, чистку ноутбуков и замену термопасты!',
    banner_link: 'Смотреть прайс →',

    nav_services: 'Прайс услуг',
    nav_standards: 'Стандарты работы',
    nav_process: 'Этапы',
    nav_reviews: 'Отзывы',
    nav_faq: 'FAQ',
    nav_contact: 'Контакты',
    nav_cta: 'Написать',

    hero_badge: 'Острава • Готово обычно за 1–2 дня',
    hero_festive_badge: 'Праздничный прайс действует прямо сейчас',
    hero_title: 'Сборка ПК под ёлку, чистка ноутбуков и ремонт электроники',
    hero_subtitle: 'Аккуратный кабель-менеджмент, глубокая чистка охлаждения и диагностика в Остраве. В процессе работы отправляю фотоотчёт «до и после», а комплектующие вы заказываете напрямую на своё имя с полной гарантией.',
    hero_btn_wa: 'Написать в WhatsApp / Telegram',
    hero_btn_price: 'Праздничный прайс услуг',

    fact_1_title: 'Фотодокументация',
    fact_1_desc: 'Фото состояния «до и после» + стресс-тесты',
    fact_2_title: 'Скорость 1–2 дня',
    fact_2_desc: 'Без недельного ожидания в очереди',
    fact_3_title: 'Диагностика 0 Kč',
    fact_3_desc: 'При выполнении последующего ремонта',

    tel_temp_lbl: 'Снижение температур после чистки',
    tel_temp_sub: 'Arctic MX-6 / PTM7950 + чистка радиатора',
    tel_test_lbl: 'Стресс-тест стабильности',
    tel_test_sub: 'OCCT CPU + GPU + проверка XMP/EXPO',
    tel_m1_k: 'График работы',
    tel_m2_k: 'Языки',

    sec_services_tag: 'Праздничный прайс и услуги',
    sec_services_title: 'Праздничные скидки без скрытых доплат',
    sec_services_note: 'Точную стоимость подтверждаю заранее после уточнения модели устройства или объёма работ.',

    srv_1_old_price: '1 200 Kč',
    srv_1_price: 'от 800 Kč',
    srv_1_title: 'Сборка ПК под ёлку',
    srv_1_desc: 'Полная сборка из ваших комплектующих, опрятный кабель-менеджмент, обновление BIOS, активация профилей XMP/EXPO, установка ОС и стресс-тесты стабильности.',

    srv_2_old_price: '600 Kč',
    srv_2_price: 'от 450 Kč',
    srv_2_title: 'Чистка ПК / ноутбука и термопаста',
    srv_2_desc: 'Полное удаление пыли из радиаторов и вентиляторов ПК (от 450 Kč) или ноутбука (от 550 Kč), очистка чипов изопропанолом и нанесение качественной термопасты.',

    srv_3_old_price: '500 Kč',
    srv_3_price: 'от 350 Kč',
    srv_3_title: 'Установка и очистка системы',
    srv_3_desc: 'Чистая установка Windows 10/11 и драйверов, удаление вирусов и программное ускорение медленного ПК или ноутбука, настройка вентиляторов и резервная копия данных.',

    srv_4_old_price: '300 Kč',
    srv_4_price: '150 Kč / 0 Kč',
    srv_4_title: 'Диагностика неисправности',
    srv_4_desc: 'Точное определение неисправного компонента с помощью тестового оборудования и стресс-тестов. При последующем ремонте диагностика бесплатна (150 Kč только при отказе).',
    srv_4_meta: 'При ремонте БЕСПЛАТНО',

    srv_5_old_price: 'от 400 Kč',
    srv_5_price: 'от 250 Kč',
    srv_5_title: 'Ремонт мелкой электроники и техники',
    srv_5_desc: 'Диагностика мультиметром и ремонт мелкой домашней и персональной техники — разъёмы питания, зарядные устройства, кабели, наушники, колонки, геймпады и другая электроника.',
    srv_5_meta: 'Разъёмы, зарядки, наушники, геймпады',

    srv_detail_link: 'Подробнее →',
    srv_select_btn: 'Выбрать →',

    sec_std_tag: 'Стандарты CleanRig',
    sec_std_title: 'Почему стоит доверить технику именно мне',
    std_1_title: 'Фотоотчёт в процессе работы',
    std_1_desc: 'Вы всегда видите, за что платите. Во время сервиса отправляю фото забитого охлаждения, старой высохшей пасты, чистой сборки и графики температур со стресс-тестов OCCT.',
    std_2_title: 'Покупка деталей на ваше имя',
    std_2_desc: 'Не перепродаю комплектующие с наценкой. Вы заказываете детали напрямую в проверенном магазине (Alza, Datart) — полная 2-летняя гарантия и чек остаются у вас.',
    std_3_title: 'Инженерная аккуратность',
    std_3_desc: 'Использую только проверенные термоматериалы (Arctic MX-6, Honeywell PTM7950), антистатическую защиту, диагностику мультиметром и слежу за тихой работой системы.',

    sec_proc_tag: 'Этапы сотрудничества',
    sec_proc_title: 'Как проходит сервис в 4 шага',
    step_1_title: 'Консультация в чате',
    step_1_desc: 'Описываете проблему или присылаете модель ноутбука. Сразу ориентирую по цене, срокам и договариваемся о передаче в Остраве.',
    step_2_title: 'Приём и проверка',
    step_2_desc: 'При передаче проверяем состояние устройства, согласовываем окончательный объём работ и максимальную цену.',
    step_3_title: 'Сервис с фотоотчётом',
    step_3_desc: 'Выполняю сборку, чистку или ремонт. В процессе отправляю фотографии внутреннего состояния и новой термопасты.',
    step_4_title: 'Стресс-тест и выдача',
    step_4_desc: 'Проверяю температуры и стабильность под нагрузкой, показываю результаты тестов и передаю готовый ПК или ноутбук.',

    sec_rev_tag: 'Google Business Profile',
    sec_rev_title: 'Отзывы с Google Карт',
    rev_btn_profile: 'Профиль на Google Картах →',
    rev_opening_badge: 'Недавно открытая точка • Острава',
    rev_opening_title: 'Никаких выдуманных отзывов — только реальные клиенты в Google',
    rev_opening_desc: 'Сервисная точка CleanRig PC Servis недавно открылась на Google Картах, поэтому здесь нет ни одной фейковой оценки. Если вы уже воспользовались моими услугами, буду очень рад первому честному отзыву прямо в Google.',
    rev_btn_write_google: '★ Написать отзыв в Google',

    faq_tag: 'Частые вопросы • Острава',
    faq_title: 'Частые вопросы и сервис по всей Остраве',
    faq_note: 'Принимаем устройства из всех районов Остравы — Poruba, Moravská Ostrava a Přívoz, Ostrava-Jih, Mariánské Hory и Slezská Ostrava.',
    faq_q1: 'Сколько времени занимает чистка ноутбука и замена термопасты?',
    faq_a1: 'Большинство заказов выполняем за 1–2 дня. Точную стоимость и время выдачи согласуем заранее до начала работы.',
    faq_q2: 'Получу ли я фотоотчёт в процессе чистки или сборки?',
    faq_a2: 'Да, к каждому обслуживанию автоматически отправляем фото состояния «до и после» в WhatsApp или Telegram, включая результаты стресс-тестов OCCT.',
    faq_q3: 'Как понять, что ноутбуку пора на чищення и замену термопасты?',
    faq_a3: 'Основные признаки — шумный вентилятор даже без нагрузки, горячая клавиатура, просадки FPS в играх или внезапное выключение под нагрузкой.',
    faq_q4: 'Останутся ли мои данные в безопасности при сервисе или ускорении ПК?',
    faq_a4: 'При аппаратной чистке диск не форматируется. При чистой установке Windows или замене диска на SSD мы заранее делаем резервную копию ваших файлов.',
    faq_q5: 'Поможете подобрать комплектующие для сборки нового ПК?',
    faq_a5: 'Да, бесплатно подберём конфигурацию под ваш бюджет, проверим совместимость, а детали вы закажете напрямую на своё имя с полной 2-летней гарантией.',
    faq_q6: 'Где в Остраве можно передать устройство?',
    faq_a6: 'Принимаем технику со всей Остравы (Poruba, Ostrava-Jih, центр, Mariánské Hory и Slezská Ostrava). Встреча по предварительной договорённости по номеру +420 776 387 743.',

    sec_cnt_tag: 'Контакты и локация',
    sec_cnt_title: 'Напишите, договоримся о времени',
    sec_cnt_desc: 'Общаюсь на чешском, украинском и русском. Быстрее всего отвечаю в WhatsApp или Telegram.',
    cnt_phone_label: 'Телефон / WhatsApp / Telegram',
    cnt_loc_label: 'Район обслуживания',
    cnt_loc_value: 'Острава и окрестности',
    cnt_loc_note: 'Передача техники по предварительной договорённости',
    cnt_hours_label: 'График работы',
    cnt_hours_value: 'Пн – Вс (ежедневно): 07:00 – 18:00',

    calc_title: 'Быстрое составление сообщения',
    calc_badge: '🎄 Праздничные цены',
    calc_subtitle: 'Выберите нужные услуги с праздничной скидкой, при желании укажите модель и отправьте сообщение в один клик.',
    calc_step_1: '1. Выберите услуги:',
    chip_build: 'Сборка ПК',
    chip_build_p: 'от 800 Kč',
    chip_clean: 'Чистка + паста',
    chip_clean_p: 'от 450 Kč',
    chip_system: 'Установка / чистка системы',
    chip_system_p: 'от 350 Kč',
    chip_diag: 'Диагностика',
    chip_diag_p: '150 Kč / 0 Kč',
    chip_electronics: 'Мелкая электроника',
    chip_electronics_p: 'от 250 Kč',
    calc_step_2: '2. Модель устройства или краткое описание (необязательно):',
    calc_placeholder: 'Напр. Lenovo Legion 5, греется в играх...',
    calc_est_label: 'Праздничная стоимость работы:',
    calc_preview_label: 'Предпросмотр сообщения:',
    calc_btn_wa: 'Отправить в WhatsApp',
    calc_btn_tg: 'Скопировать для Telegram',

    msg_greeting: 'Здравствуйте, интересует сервис в Остраве:',
    msg_no_service: 'консультация / сервис ПК или ноутбука',
    msg_model_prefix: 'Устройство / описание:',
    msg_est_prefix: 'Ориентировочная праздничная цена:',
    msg_from: 'от',
    toast_copied: 'Сообщение скопировано! Теперь вставьте его в Telegram.',

    footer_clean: 'Чистка ноутбуков Острава',
    footer_build: 'Сборка ПК на заказ',
    footer_os: 'Установка Windows и ремонт',

    sub_back: '← На главную страницу',
    sub_cta_calc: 'Рассчитать цену и заказать →',

    clean_bc: 'Чистка ноутбуков и ПК',
    clean_h1: 'Чистка ноутбуков и замена термопасты в Остраве',
    clean_lead: 'Шумит вентилятор, греется корпус в играх или падает скорость работы? Полностью очистим систему охлаждения, заменим высохшую пасту на качественный термоинтерфейс и пришлём фотоотчёт «до и после».',
    clean_c1_title: 'Что входит в сервис охлаждения',
    clean_c1_li1: 'Аккуратная разборка корпуса ноутбука или системного блока',
    clean_c1_li2: 'Глубокая очистка рёбер радиатора и лопастей вентилятора от пыли',
    clean_c1_li3: 'Очистка кристаллов CPU и GPU 99,9% изопропанолом',
    clean_c1_li4: 'Нанесение пасты Arctic MX-6 или фазовой прокладки Honeywell PTM7950',
    clean_c1_li5: 'Проверка и замена термопрокладок на VRM и памяти видеокарты',
    clean_c2_title: 'Когда пора менять термопасту',
    clean_c2_li1: 'Ноутбук гудит даже при открытии браузера',
    clean_c2_li2: 'Клавиатура или нижняя крышка сильно нагреваются',
    clean_c2_li3: 'Температуры поднимаются до 90–100 °C и падает FPS (троттлинг)',
    clean_c2_li4: 'С момента последней чистки прошло более 1,5 лет',
    clean_c3_title: 'Цены и район работы в Остраве',
    clean_c3_p1: 'Стационарный ПК: от 450 Kč (вместо 600 Kč).',
    clean_c3_p2: 'Офисные и игровые ноутбуки: от 550 Kč включая фотоотчёт.',
    clean_c3_p3: 'Работаем по всей Остраве — Poruba, Ostrava-Jih, Moravská Ostrava, Mariánské Hory и Slezská Ostrava. Срок выполнения обычно 1–2 дня.',

    build_bc: 'Сборка ПК на заказ',
    build_h1: 'Сборка ПК на заказ и апгрейд компьютера в Остраве',
    build_lead: 'Соберу игровой или рабочий компьютер точно под ваш бюджет. Комплектующие вы заказываете сами на своё имя с полной гарантией магазина, а от меня получаете аккуратный кабель-менеджмент, настроенный BIOS и проверенную систему.',
    build_c1_title: 'Что входит в полную сборку',
    build_c1_li1: 'Бесплатный подбор конфигурации и проверка совместимости деталей',
    build_c1_li2: 'Аккуратный монтаж материнской платы, CPU, кулера, ОЗУ и видеокарты',
    build_c1_li3: 'Опрятная укладка кабелей (cable management) для лучшего продува',
    build_c1_li4: 'Обновление BIOS, активация XMP/EXPO и настройка кривых вентиляторов',
    build_c1_li5: 'Установка Windows + стресс-тест стабильности OCCT',
    build_c2_title: 'Апгрейд старого ПК или ноутбука',
    build_c2_li1: 'Замена медленного HDD на быстрый NVMe / SATA SSD накопитель',
    build_c2_li2: 'Увеличение объёма оперативной памяти RAM',
    build_c2_li3: 'Замена видеокарты, блока питания или перенос в новый корпус',
    build_c2_li4: 'Перенос системы и личных файлов без потери данных',
    build_c3_title: 'Прозрачная покупка и стоимость',
    build_c3_p1: 'Праздничная цена сборки: от 800 Kč (вместо 1 200 Kč).',
    build_c3_p2: 'Комплектующие вы покупаете напрямую (например, в Alza.cz или Datart.cz) — чек и гарантия оформлені на вас.',
    build_c3_p3: 'Выдача в Остраве (Poruba, Ostrava-Jih, центр и окрестности) обычно за 1–2 дня после получения деталей.',

    os_bc: 'Установка Windows и ремонт',
    os_h1: 'Установка Windows, оптимизация системы и ремонт мелкой электроники',
    os_lead: 'Чистая установка Windows 10/11 без лишних программ, резервное копирование данных, удаление вирусов, а также ремонт разъёмов питания, зарядок, наушников и геймпадов в Остраве.',
    os_c1_title: 'Windows и ускорение системы',
    os_c1_li1: 'Чистая установка Windows 10 или Windows 11 + свежие драйверы',
    os_c1_li2: 'Резервная копия фото, документов и важных файлов перед переустановкой',
    os_c1_li3: 'Удаление вирусов, рекламного ПО и лишних фоновых процессов',
    os_c1_li4: 'Оптимизация быстродействия для старых ноутбуков и игровых ПК',
    os_c2_title: 'Ремонт мелкой электроники',
    os_c2_li1: 'Диагностика питания мультиметром и замена разъёмов',
    os_c2_li2: 'Ремонт кабелей, зарядных устройств и блоков питания',
    os_c2_li3: 'Ремонт игровых наушников, колонок и геймпадов',
    os_c2_li4: 'Замена повреждённых клавиш, аккумуляторов и вентиляторов в ноутбуках',
    os_c3_title: 'Ориентировочные цены в Остраве',
    os_c3_p1: 'Установка и чистка системы: от 350 Kč (вместо 500 Kč).',
    os_c3_p2: 'Ремонт мелкой электроники: от 250 Kč (диагностика при ремонте бесплатна).',
    os_c3_p3: 'Быстрое выполнение в Остраве (Poruba, Ostrava-Jih, центр и окрестности) обычно за 24–48 часов.'
  }
};

let currentLang = 'cs';

/* ==================== 2. LANGUAGE SWITCHER ==================== */
function setLanguage(lang) {
  if (!translations[lang]) lang = 'cs';
  currentLang = lang;
  document.documentElement.lang = lang;

  try {
    localStorage.setItem('cleanrig-lang', lang);
  } catch (e) {}

  ['cs', 'uk', 'ru'].forEach((code) => {
    const btn = document.getElementById(`btn-lang-${code}`);
    if (btn) btn.classList.toggle('active', code === lang);
  });

  const dict = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  const modelInput = document.getElementById('device-model');
  if (modelInput && dict.calc_placeholder) {
    modelInput.placeholder = dict.calc_placeholder;
  }

  updateMessagePreview();
}

/* ==================== 3. THEME SWITCHER ==================== */
function applyThemeUI(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const sunIcon = document.getElementById('icon-sun');
  const moonIcon = document.getElementById('icon-moon');
  if (sunIcon && moonIcon) {
    sunIcon.classList.toggle('hidden', theme === 'light');
    moonIcon.classList.toggle('hidden', theme !== 'light');
  }

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', theme === 'light' ? '#F8FAFC' : '#090B0E');
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  applyThemeUI(next);
  try {
    localStorage.setItem('cleanrig-theme', next);
  } catch (e) {}
}

/* ==================== 4. SNOWFALL ANIMATION ==================== */
let snowEnabled = true;
let snowAnimId = null;

function initSnow() {
  const canvas = document.getElementById('snow-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  try {
    const saved = localStorage.getItem('cleanrig-snow');
    if (saved === 'off') snowEnabled = false;
  } catch (e) {}

  const btn = document.getElementById('btn-snow');
  if (btn) btn.classList.toggle('is-active', snowEnabled);

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const count = Math.min(75, Math.floor(width / 20));
  const flakes = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.2 + 0.8,
    speedY: Math.random() * 0.7 + 0.25,
    speedX: Math.random() * 0.4 - 0.2,
    alpha: Math.random() * 0.45 + 0.15
  }));

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  function render() {
    ctx.clearRect(0, 0, width, height);
    if (!snowEnabled) {
      snowAnimId = null;
      return;
    }

    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    ctx.fillStyle = isLight ? 'rgba(58, 125, 124, 0.35)' : 'rgba(255, 255, 255, 0.65)';

    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      ctx.globalAlpha = f.alpha;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();

      f.y += f.speedY;
      f.x += f.speedX + Math.sin(f.y * 0.015) * 0.15;

      if (f.y > height + 5) {
        f.y = -5;
        f.x = Math.random() * width;
      }
      if (f.x > width + 5) f.x = -5;
      if (f.x < -5) f.x = width + 5;
    }

    ctx.globalAlpha = 1;
    snowAnimId = requestAnimationFrame(render);
  }

  if (snowEnabled) {
    render();
  }

  window._startSnowLoop = function () {
    if (!snowAnimId && snowEnabled) render();
  };
}

function toggleSnow() {
  snowEnabled = !snowEnabled;
  const btn = document.getElementById('btn-snow');
  if (btn) btn.classList.toggle('is-active', snowEnabled);

  try {
    localStorage.setItem('cleanrig-snow', snowEnabled ? 'on' : 'off');
  } catch (e) {}

  if (snowEnabled && typeof window._startSnowLoop === 'function') {
    window._startSnowLoop();
  }
}

/* ==================== 5. MOBILE MENU & SCROLL EFFECTS ==================== */
function toggleMobileMenu() {
  const drawer = document.getElementById('mobile-drawer');
  const btn = document.getElementById('btn-mobile-menu');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');
  if (!drawer) return;

  const isOpen = drawer.classList.toggle('open');
  drawer.classList.toggle('active', isOpen);
  if (btn) btn.setAttribute('aria-expanded', String(isOpen));
  if (iconOpen && iconClose) {
    iconOpen.classList.toggle('hidden', isOpen);
    iconClose.classList.toggle('hidden', !isOpen);
  }
}

function closeMobileMenu() {
  const drawer = document.getElementById('mobile-drawer');
  const btn = document.getElementById('btn-mobile-menu');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');
  if (!drawer) return;

  drawer.classList.remove('open', 'active');
  if (btn) btn.setAttribute('aria-expanded', 'false');
  if (iconOpen && iconClose) {
    iconOpen.classList.remove('hidden');
    iconClose.classList.add('hidden');
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initScrollEffects() {
  const scrollBtn = document.getElementById('scroll-top-btn');
  const navbar = document.getElementById('navbar');
  const sections = ['services', 'standards', 'process', 'reviews', 'faq', 'contact'];

  function onScroll() {
    const y = window.scrollY || window.pageYOffset;

    if (navbar) {
      navbar.classList.toggle('scrolled', y > 20);
    }

    if (scrollBtn) {
      const visible = y > 420;
      scrollBtn.classList.toggle('visible', visible);
      scrollBtn.classList.toggle('show', visible);
    }

    let currentSection = '';
    const isAtBottom =
    window.innerHeight + Math.ceil(y) >= document.documentElement.scrollHeight - 24;

    if (isAtBottom) {
    currentSection = sections[sections.length - 1];
    } else {
      for (let i = 0; i < sections.length; i++) {
        const sec = document.getElementById(sections[i]);
        if (sec) {
          const top = sec.offsetTop - 160;
          if (y >= top) currentSection = sections[i];
        }
      }
    }

    if (currentSection) {
      document.querySelectorAll('#desktop-nav a[data-nav]').forEach((link) => {
        link.classList.toggle('active', link.getAttribute('data-nav') === currentSection);
      });
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible', 'visible', 'active', 'in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible', 'visible', 'active', 'in-view'));
  }
}

/* ==================== 6. MESSAGE BUILDER & CALCULATOR ==================== */
function formatKč(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' Kč';
}

function toggleService(btn) {
  if (!btn) return;
  btn.classList.toggle('selected');
  updateMessagePreview();
}

function selectServiceAndScroll(serviceKey) {
  const chips = document.querySelectorAll('.service-chip');
  chips.forEach((chip) => {
    chip.classList.toggle('selected', chip.getAttribute('data-service') === serviceKey);
  });
  updateMessagePreview();

  const contactEl = document.getElementById('contact');
  if (contactEl) {
    contactEl.scrollIntoView({ behavior: 'smooth' });
  }
}

function updateMessagePreview() {
  const previewEl = document.getElementById('message-preview');
  const totalEl = document.getElementById('estimated-total');
  const oldTotalEl = document.getElementById('estimated-old-total');
  const waBtn = document.getElementById('whatsapp-send-btn');

  if (!previewEl) return;

  const dict = translations[currentLang] || translations.cs;
  const selectedChips = Array.from(document.querySelectorAll('.service-chip.selected'));

  let totalNow = 0;
  let totalOld = 0;
  let hasFromPrefix = false;
  const serviceNames = [];

  selectedChips.forEach((chip) => {
    const key = chip.getAttribute('data-service');
    const titleEl = chip.querySelector('.chip-title');
    if (titleEl) serviceNames.push(titleEl.textContent.trim());

    if (SERVICE_PRICES[key]) {
      totalNow += SERVICE_PRICES[key].now;
      totalOld += SERVICE_PRICES[key].old;
      if (SERVICE_PRICES[key].isFrom) hasFromPrefix = true;
    }
  });

  if (totalEl && oldTotalEl) {
    if (selectedChips.length === 0) {
      totalEl.textContent = '0 Kč';
      oldTotalEl.textContent = '';
    } else {
      const prefix = hasFromPrefix ? `${dict.msg_from} ` : '';
      totalEl.textContent = `${prefix}${formatKč(totalNow)}`;
      oldTotalEl.textContent = formatKč(totalOld);
    }
  }

  const modelInput = document.getElementById('device-model');
  const modelText = modelInput ? modelInput.value.trim() : '';

  const lines = [dict.msg_greeting];
  if (serviceNames.length > 0) {
    lines.push(`• ${serviceNames.join(', ')}`);
  } else {
    lines.push(`• ${dict.msg_no_service}`);
  }

  if (modelText) {
    lines.push(`${dict.msg_model_prefix} ${modelText}`);
  }

  if (selectedChips.length > 0 && totalEl) {
    lines.push(`${dict.msg_est_prefix} ${totalEl.textContent}`);
  }

  const finalMessage = lines.join('\n');
  previewEl.textContent = finalMessage;

  if (waBtn) {
    waBtn.href = `https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent(finalMessage)}`;
  }
}

function showToast(message) {
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toast-text');
  if (!toast || !toastText) return;

  toastText.textContent = message;
  toast.classList.add('show', 'visible');

  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'visible');
  }, 3200);
}

function copyTelegramMessage() {
  const previewEl = document.getElementById('message-preview');
  if (!previewEl) return;

  const text = previewEl.textContent;
  const dict = translations[currentLang] || translations.cs;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => showToast(dict.toast_copied))
      .catch(() => fallbackCopy(text, dict.toast_copied));
  } else {
    fallbackCopy(text, dict.toast_copied);
  }
}

function fallbackCopy(text, successMsg) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast(successMsg);
  } catch (e) {}
  document.body.removeChild(ta);
}

/* ==================== 7. GOOGLE PLACES API REVIEWS ==================== */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderGoogleReviews(data) {
  const openingState = document.getElementById('google-opening-state');
  const liveList = document.getElementById('google-reviews-live-list');
  const ratingPill = document.getElementById('google-rating-pill');
  const avgValEl = document.getElementById('avg-rating-value');
  const avgCountEl = document.getElementById('avg-rating-count');

  if (!liveList || !data) return;

  const reviews = Array.isArray(data.reviews) ? data.reviews : [];
  if (reviews.length === 0) return;

  if (ratingPill && avgValEl && avgCountEl && typeof data.rating === 'number') {
    avgValEl.textContent = data.rating.toFixed(1);
    avgCountEl.textContent = `(${data.userRatingCount || reviews.length})`;
    ratingPill.classList.remove('hidden');
  }

  liveList.innerHTML = reviews
    .slice(0, 6)
    .map((rev) => {
      const author = rev.authorAttribution?.displayName || 'Google User';
      const photo = rev.authorAttribution?.photoUri || '';
      const starsCount = Math.max(1, Math.min(5, Math.round(rev.rating || 5)));
      const stars = '★'.repeat(starsCount) + '☆'.repeat(5 - starsCount);
      const relTime = rev.relativePublishTimeDescription || '';
      const text = rev.text?.text || rev.originalText?.text || '';
      const avatarHtml = photo
        ? `<img src="${escapeHtml(photo)}" alt="${escapeHtml(author)}" loading="lazy" />`
        : escapeHtml(author.charAt(0).toUpperCase());

      return `
        <article class="card review-card">
          <div class="review-head" style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px;">
            <div style="display:flex;align-items:center;gap:10px;">
              <div class="review-avatar" style="width:36px;height:36px;border-radius:50%;background:var(--accent-soft);color:var(--accent-bright);display:flex;align-items:center;justify-content:center;font-weight:700;overflow:hidden;">
                ${avatarHtml}
              </div>
              <div>
                <div style="font-weight:600;font-size:14px;">${escapeHtml(author)}</div>
                <div class="mono" style="font-size:11px;color:var(--text-muted);">${escapeHtml(relTime)}</div>
              </div>
            </div>
            <div class="star-gold mono" style="font-size:14px;">${stars}</div>
          </div>
          <p style="font-size:14px;color:var(--text-muted);line-height:1.6;">${escapeHtml(text)}</p>
        </article>
      `;
    })
    .join('');

  if (openingState) openingState.classList.add('hidden');
  liveList.classList.remove('hidden');
}

async function loadGoogleReviews() {
  const liveList = document.getElementById('google-reviews-live-list');
  if (!liveList || !GOOGLE_PLACES_CONFIG.apiKey || !GOOGLE_PLACES_CONFIG.placeId) {
    return;
  }

  try {
    const cachedRaw = localStorage.getItem(REVIEWS_CACHE_KEY);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw);
      if (cached && Date.now() - cached.timestamp < REVIEWS_CACHE_TTL_MS && cached.data) {
        renderGoogleReviews(cached.data);
        return;
      }
    }
  } catch (e) {}

  try {
    const endpoint = `https://places.googleapis.com/v1/places/${encodeURIComponent(GOOGLE_PLACES_CONFIG.placeId)}`;
    const response = await fetch(endpoint, {
      headers: {
        'X-Goog-Api-Key': GOOGLE_PLACES_CONFIG.apiKey,
        'X-Goog-FieldMask': 'rating,userRatingCount,reviews,googleMapsUri'
      }
    });

    if (!response.ok) return;
    const data = await response.json();

    try {
      localStorage.setItem(
        REVIEWS_CACHE_KEY,
        JSON.stringify({ timestamp: Date.now(), data })
      );
    } catch (e) {}

    renderGoogleReviews(data);
  } catch (err) {}
}

/* ==================== 8. INITIALIZATION ==================== */
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const savedTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  applyThemeUI(savedTheme);

  let savedLang = 'cs';
  try {
    const stored = localStorage.getItem('cleanrig-lang');
    if (stored && translations[stored]) savedLang = stored;
  } catch (e) {}
  setLanguage(savedLang);

  const urlParams = new URLSearchParams(window.location.search);
  const preselectedService = urlParams.get('service');
  if (preselectedService && SERVICE_PRICES[preselectedService]) {
    const chips = document.querySelectorAll('.service-chip');
    chips.forEach((chip) => {
      chip.classList.toggle('selected', chip.getAttribute('data-service') === preselectedService);
    });
    updateMessagePreview();
  }

  initSnow();
  initScrollEffects();
  loadGoogleReviews();

  // Плавный скролл по якорям без добавления #hash в адресную строку
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Очистка /index.html, #hash и ?service=... из адресной строки
  if (
    window.location.pathname.endsWith('/index.html') ||
    window.location.hash ||
    window.location.search
  ) {
    history.replaceState(null, '', '/');
  }
});
