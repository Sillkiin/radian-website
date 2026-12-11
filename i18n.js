/* ==========================================================================
   Radian v1.2.4 — Commercial Website RU / EN Localization
   Supports ?lang=en / ?lang=ru query params and localStorage persistence
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'radian_site_lang';
  const EN_SCREENSHOTS = new Set([
    '01_search_verified_light.png',
    '02_search_source_drawer_light.png',
    '03_search_ai_stream_light.png',
    '04_dialog_draft_card_light.png',
    '05_cards_tab_dark.png',
    '06_dialog_card_edit_dark.png',
    '10_overview_backup_dark.png',
    '11_compact_window_dark.png'
  ]);

  const DICT = {
    ru: {
      'meta.title': 'Radian v1.2.4 — Локальный ИИ-поисковик по вашим файлам для Windows и macOS',
      'meta.description': 'Radian v1.2.4 для Windows (Setup.exe, ~20 МБ) и macOS Apple Silicon (.dmg, ~26 МБ): 7 дней бесплатно на пробу, полный вариант по ключу активации, интерфейс RU / EN, поиск за ~15 мс со ссылкой на строку. 100% локально.',

      'nav.how': 'Как работает',
      'nav.features': 'Возможности',
      'nav.compare': 'Сравнение',
      'nav.trial': 'Тариф',
      'nav.faq': 'FAQ',

      'header.themeTitle': 'Переключить светлую / тёмную тему',
      'header.langBtn': 'EN',
      'header.langTitle': 'Switch to English',
      'header.cta': '7 дней бесплатно',

      'common.zoomHint': 'Клик — увеличить',
      'lightbox.aria': 'Просмотр скриншота',
      'lightbox.close': 'Закрыть',

      // Hero B1
      'hero.pill': 'Для Windows и macOS · 7 дней бесплатно · 100% локально',
      'hero.h1': 'Думайте свободно.<br><span class="text-gradient">Radian помнит всё.</span>',
      'hero.lead': 'Быстрый локальный поисковик по папкам на Windows и Mac: за ~15 мс находит точную строку в Word, Excel, PowerPoint, PDF и заметках, сохраняет проверенные решения и работает с любой нейросетью — без загрузки файлов в облако.',
      'hero.ctaDownload': 'Скачать · 7 дней бесплатно',
      'hero.ctaDownloadWin': 'Скачать для Windows · 7 дней бесплатно',
      'hero.ctaDownloadMac': 'Скачать для macOS · 7 дней бесплатно',
      'hero.ctaTelegram': 'Telegram @sillkiin',
      'hero.subnoteDesktop': 'Установщик Windows Setup.exe (~20 МБ) и macOS .dmg (~26 МБ) · 7 дней бесплатно, далее по ключу',
      'hero.subnoteWin': 'Установщик Windows Setup.exe (~20 МБ) · 7 дней бесплатно, далее по ключу активации · RU / EN',
      'hero.subnoteMac': 'Образ macOS .dmg (~26 МБ, Apple Silicon, macOS 12+) · 7 дней бесплатно, далее по ключу активации · RU / EN',
      'hero.subnoteMobile': 'Открыли с телефона? Напишите в Telegram @sillkiin или сохраните ссылку для Windows / Mac',
      'hero.chipLeft': 'Регламент.docx · строка 2',
      'hero.chipRight': '0 ₽ облако · 9 форматов',
      'hero.tab1': 'Карточки решений',
      'hero.cap1': 'Вкладка «Карточки»: проверенные решения со счётчиками «Помогло / Не помогло» и контролем устаревания',
      'hero.tab2': 'Поиск за ~15 мс',
      'hero.cap2': 'Мгновенный поиск за 8 мс: быстрые фильтры по форматам, точный источник и кнопки фиксации исхода',
      'hero.tab3': 'Разбор с ИИ',
      'hero.cap3': 'Разбор с ИИ: ответ появляется в реальном времени с кликабельными ссылками [1] на строки документа',
      'hero.tab4': 'Приватность и бэкап',
      'hero.cap4': 'Вкладка «Обзор»: автоиндексация, резервная копия SQLite в 1 клик и автопропуск файлов с паролями',
      'hero.imgAlt': 'Интерфейс Radian v1.2.4 на Windows',

      // KPI Strip
      'kpi.k1Title': 'форматов из коробки',
      'kpi.k1Desc': 'Word, Excel, PowerPoint, PDF, CSV, HTML, Markdown, TXT и логи',
      'kpi.k2Num': '~15 мс',
      'kpi.k2Title': 'среднее время ответа',
      'kpi.k2Desc': 'Сразу с именем файла, номером строки и подсветкой цитаты',
      'kpi.k3Title': 'проверок пройдено',
      'kpi.k3Desc': 'По внутренним тестам — с опорой на файл и контролем правок на диске',
      'kpi.k4Title': 'вызов из любого окна',
      'kpi.k4KeyLabel': 'любая клавиша',
      'kpi.k4Desc': 'Своя комбинация клавиш — или полностью без вызова',

      // Pain & Solution + Roles
      'pain.eyebrow': 'Зачем это нужно прямо сейчас',
      'pain.h2': 'Порядок в документах вместо часов ручного поиска',
      'pain.lead': 'Инструкции, прайсы, регламенты и прошлые решения уже есть на вашем диске — просто в нужный момент их невозможно быстро найти.',
      'pain.badBadge': 'Знакомая боль',
      'pain.badTitle': 'Что тормозит работу каждый день',
      'pain.bad1': '<strong>Файлы разбросаны по десяткам папок:</strong> поиск нужного абзаца в Word, Excel и PDF съедает по 15–30 минут.',
      'pain.bad2': '<strong>Обычные нейросети выдумывают:</strong> чат-боты не видят локальные папки, а при ручной загрузке могут нафантазировать детали.',
      'pain.bad3': '<strong>Риск утечки данных:</strong> загружать договоры, прайсы и клиентские разборы в чужое облако небезопасно и часто запрещено.',
      'pain.bad4': '<strong>Опыт теряется:</strong> одно и то же решение приходится искать заново каждый месяц.',
      'pain.goodBadge': 'Решение Radian',
      'pain.goodTitle': 'Локальный ИИ-поисковик на вашем ПК',
      'pain.good1': '<strong>Указываете папку — готово:</strong> программа сама читает 9 форматов и автоматически подхватывает новые правки.',
      'pain.good2': '<strong>Ответ с точной цитатой:</strong> показывает конкретный файл и номер строки — вы видите источник, а не догадку.',
      'pain.good3': '<strong>Работает даже без интернета:</strong> все документы и индекс остаются строго на вашем диске.',
      'pain.good4': '<strong>Запоминает, что реально помогло:</strong> удачные ответы сохраняются в карточки и сразу всплывают при похожем вопросе.',

      'roles.r1Badge': 'Поддержка и сервис',
      'roles.r1Title': 'Ответ клиенту за секунды',
      'roles.r1Text': 'Вместо перебора инструкций — готовый проверенный шаг и ссылка на регламент за ~15 мс.',
      'roles.r2Badge': 'Продажи, юристы, бухгалтерия',
      'roles.r2Title': 'Прайсы и договоры без утечек',
      'roles.r2Text': 'Поиск по Word, Excel и PDF на своём диске — без загрузки коммерческих файлов в облако.',
      'roles.r3Badge': 'Инженеры, авторы, личная база',
      'roles.r3Title': 'Свобода выбора нейросети',
      'roles.r3Text': 'Работает офлайн или с любой моделью на равных — все прошлые решения и конспекты всегда под рукой.',

      // How It Works
      'how.eyebrow': 'Прозрачные статусы ответа',
      'how.hint': 'Нажмите на любой этап или статус',
      'how.tourPlay': '▶ Показать цикл',
      'how.tourStop': '❚❚ Пауза',
      'how.h2': 'Система чётко отделяет проверенный факт от фрагмента для сверки',
      'how.lead': 'Перед ответом Radian сверяет исходные файлы на диске и честно маркирует результат — вы всегда видите, можно ли сразу действовать.',
      'how.s1Title': 'Ваш вопрос',
      'how.s1Sub': 'Обычными словами или кодом ошибки',
      'how.s2Title': 'Разбор смысла',
      'how.s2Sub': 'Понимает опечатки и контекст',
      'how.s3Title': 'Сверка файлов',
      'how.s3Sub': 'Проверяет свежесть документа',
      'how.o1Badge': 'Проверенный шаг',
      'how.o1Text': 'Точное подтверждённое действие + имя файла, номер строки и дата проверки.',
      'how.o2Badge': 'Нужно уточнение',
      'how.o2Text': 'Если вариантов несколько — задаст 1 короткий вопрос с кнопками вместо угадывания.',
      'how.o3Badge': 'Цитата для сверки',
      'how.o3Text': 'Открывает нужную страницу Word, Excel или PDF и подсвечивает конкретную строку в 1 клик.',
      'how.o4Badge': 'Файл изменился / спор',
      'how.o4Text': 'Заметит любую правку на диске и предупредит до того, как вы примените устаревший совет.',
      flowDetails: {
        query: '<strong>1. Ваш вопрос:</strong> пишите своими словами, вставляйте код ошибки или тему. Поиск проходит на вашем компьютере за доли секунды — интернет не нужен.',
        understand: '<strong>2. Разбор смысла:</strong> система исправляет опечатки, выделяет коды ошибок и не путает текущую проблему с примерами, цитатами или тем, что было вчера.',
        verify: '<strong>3. Сверка файлов:</strong> перед показом ответа программа проверяет исходники на диске — если документ только что правили, вы не получите устаревший совет.',
        verified: '<strong>Проверенный шаг:</strong> найдено точное подтверждённое решение — вы сразу видите первое действие, имя файла, номер строки и дату последней проверки.',
        clarify: '<strong>Нужно уточнение:</strong> если в базе есть несколько похожих моделей или условий, Radian задаст один короткий вопрос с кнопками вместо того, чтобы угадывать.',
        source: '<strong>Цитата для сверки:</strong> найден фрагмент в Word, Excel, PDF или заметке. Вы видите точную строку и сразу понимаете, что это материал для сверки.',
        guard: '<strong>Файл изменился или есть спор:</strong> если исходный документ обновился или два правила противоречат друг другу, система честно предупредит до ошибки.'
      },

      // Feature Blocks
      'feat.eyebrow': 'Реальный интерфейс Windows',
      'feat.h2': 'Всё, что нужно для работы с документами и ИИ',
      'feat.lead': 'Нажмите на любой скриншот, чтобы рассмотреть детали интерфейса в полном размере.',
      'feat.b1Badge': '1 · Поиск по файлам',
      'feat.b1Title': 'Читает 9 форматов документов за ~15 мс',
      'feat.b1Lead': 'Переключайте поиск между Карточками, Word, PDF, Excel и Заметками в 1 клик, возвращайтесь к истории запросов и открывайте точную строку исходника.',
      'feat.fCsv': 'Таблицы',
      'feat.fHtml': 'Веб',
      'feat.fTxt': 'Текст',
      'feat.fLog': 'Логи',
      'feat.b1p1': '<strong>Автообновление папок:</strong> сохранили правку в Word или Excel — Radian сам обновит индекс в фоне.',
      'feat.b1p2': '<strong>Копирование пути в 1 клик:</strong> мгновенно переходите к нужной строке документа.',
      'feat.b1Tab1': 'Мгновенный поиск',
      'feat.b1Cap1': 'Мгновенный поиск: точный ответ за 8 мс, быстрые фильтры по форматам и фиксация результата',
      'feat.b1Tab2': 'Строка в Word',
      'feat.b1Cap2': 'Боковая панель источника: точная подсветка строки 2 в файле Регламент.docx и копирование пути',
      'feat.b1Alt': 'Поиск по документам в Radian',

      'feat.b2Badge': '2 · База решений',
      'feat.b2Title': 'Запоминает, что реально сработало',
      'feat.b2Lead': 'Удачные ответы и рабочие инструкции не тонут в чатах — они хранятся как обычные текстовые файлы прямо в вашей папке.',
      'feat.b2p1': '<strong>Оценка в один клик:</strong> «✓ Помогло», «✕ Не помогло» или «↗ Передано» — статистика копится автоматически.',
      'feat.b2p2': '<strong>Контроль устаревания и возврат карточек:</strong> совет перестал помогать — карточка поднимется наверх; в 1.2.4 повторное подтверждение возвращает отозванную карточку в активное состояние.',
      'feat.b2p3': '<strong>Наглядные правки «было / стало»:</strong> перед сохранением видна точная разница — сломать карточку невозможно.',
      'feat.b2Tab1': 'Список решений',
      'feat.b2Cap1': 'Вкладка «Карточки»: статусы проверки, счётчики исходов и предупреждения об устаревших инструкциях',
      'feat.b2Tab2': 'Правки «было / стало»',
      'feat.b2Cap2': 'Редактирование карточки: наглядное сравнение «было / стало» и заметка для истории версий',
      'feat.b2Alt': 'Карточки проверенных решений в Radian',

      'feat.b3Badge': '3 · Свобода выбора ИИ',
      'feat.b3Title': 'Подключайте любую нейросеть — или работайте вообще без неё',
      'feat.b3Lead': 'ИИ отвечает строго по вашим файлам с кликабельными ссылками [1], [2] и превращает удачный разбор в новую карточку за 1 клик.',
      'feat.groupApi': 'Облачные модели по вашему API-ключу',
      'feat.groupLocal': 'Локальные движки без интернета и ключей',
      'feat.ollama': 'Ollama (локально)',
      'feat.b3p1': '<strong>Без привязки к бренду:</strong> меняйте модель в любой момент или ищите локально без API-ключей.',
      'feat.b3p2': '<strong>Общая память MCP без Python:</strong> встроено прямо в <code class="inline-code">Radian.exe</code> — внешние ИИ-помощники подключаются на равных.',
      'feat.b3Tab1': 'Разбор со ссылками',
      'feat.b3Cap1': 'Разбор с ИИ: ответ в реальном времени со ссылками [1] на конкретные строки Регламент.docx и кнопкой уточнения',
      'feat.b3Tab2': 'В базу за 1 клик',
      'feat.b3Cap2': 'Сохранение разбора в карточку: предпросмотр изменений и обязательное подтверждение пользователя',
      'feat.b3Alt': 'Разбор с ИИ в Radian',

      'feat.b4Badge': '4 · Компактный режим',
      'feat.b4Title': 'Держите Radian сбоку экрана рядом с работой',
      'feat.b4Lead': 'Компактное окно аккуратно встаёт рядом с Word, Excel или браузером — всё читаемо, ничего не обрезается и не мешает.',
      'feat.b4p1': '<strong>Горячая клавиша вызова окна:</strong> назначьте любую комбинацию — включая F-клавиши; при необходимости вызов можно отключить. Окно мгновенно всплывает поверх Word, Excel или браузера.',
      'feat.b4p2': '<strong>Полностью RU / EN, включая ответы поиска:</strong> в 1.2.4 статусы и сообщения движка локализованы; две темы переключаются в 1 клик.',
      'feat.b4p3': '<strong>Отдельные базы для разных проектов:</strong> работа, клиенты и личные заметки не смешиваются.',
      'feat.b4Alt': 'Компактное окно Radian в Windows',
      'feat.b4Cap': 'Компактный режим окна Windows: удобно держать сбоку экрана во время работы',

      // Privacy
      'priv.eyebrow': 'Безопасность по умолчанию',
      'priv.h2': 'Ваши документы принадлежат только вам',
      'priv.lead': 'Подходит для коммерческих прайсов, договоров, внутренних регламентов и личных архивов.',
      'priv.c1Badge': 'Локальный диск',
      'priv.c1Title': 'Файлы не уходят в облако',
      'priv.c1Text': 'Поиск, индекс и история работают на вашем ПК. Вы сами решаете, подключать ли внешнюю модель.',
      'priv.c2Badge': 'Полный контроль',
      'priv.c2Title': 'Никаких скрытых правок',
      'priv.c2Text': 'Программа никогда не меняет ваши документы сама — любое сохранение только после вашего подтверждения.',
      'priv.c3Badge': 'Защита секретов',
      'priv.c3Title': 'Фильтр паролей, DPAPI и Keychain',
      'priv.c3Text': 'Файлы с паролями и токенами автоматически пропускаются, а API-ключи шифруются через Windows DPAPI или macOS Keychain (AES-GCM).',
      'priv.c4Badge': 'Надёжность',
      'priv.c4Title': 'Бэкап и откат в 1 клик',
      'priv.c4Text': 'Сохраняйте целостную копию базы знаний на вкладке «Обзор» и восстанавливайте её в любой момент. В 1.2.4 контроль готовности WebView2 не даёт открыться пустому окну при запуске.',
      'priv.imgAlt': 'Вкладка Обзор: резервная копия и защита секретов',
      'priv.imgCap': 'Вкладка «Обзор»: автоиндексация, бэкап SQLite в 1 клик и автоматический пропуск файла с паролем',

      // Comparison
      'cmp.eyebrow': 'Честное сравнение по факту',
      'cmp.h2': 'Почему Radian, а не облачные ИИ, Hermes или поиск Windows',
      'cmp.mCloud': 'vs Облачные ИИ',
      'cmp.mHermes': 'vs Hermes / агенты',
      'cmp.mWin': 'vs Поиск Windows',
      'cmp.th0': 'Критерий',
      'cmp.th1': 'Radian v1.2.4',
      'cmp.th2': 'Облачные ИИ<br>(ChatGPT, Notion AI)',
      'cmp.th3': 'Hermes и консольные<br>ИИ-агенты',
      'cmp.th4': 'Обычный поиск<br>Windows / папки',
      'cmp.r1c0': 'Запуск и простота',
      'cmp.r1c1': '<span class="cmp-good">✓ Windows .exe и macOS .dmg</span><br>Нативные установщики (~20–26 МБ), работают сразу (RU / EN)',
      'cmp.r1c2': '<span class="cmp-warn">Браузер</span><br>Файлы нужно вручную загружать в облако',
      'cmp.r1c3': '<span class="cmp-warn">Сложно для ПК</span><br>Терминал, окружение и ручные конфиги',
      'cmp.r1c4': '<span class="cmp-good">Встроен</span><br>Но нет карточек решений и разбора вопросов',
      'cmp.r2c0': 'Без интернета и API',
      'cmp.r2c1': '<span class="cmp-good">✓ Полностью офлайн</span><br>Поиск по 9 форматам за ~15 мс без сети и ключей',
      'cmp.r2c2': '<span class="cmp-bad">✕ Только онлайн</span><br>Без интернета и аккаунта не работает',
      'cmp.r2c3': '<span class="cmp-bad">✕ Нужна LLM</span><br>Зависит от API-бюджета или мощного железа',
      'cmp.r2c4': '<span class="cmp-good">✓ Локально</span><br>Ищет только по именам и точным словам',
      'cmp.r3c0': 'Точность и факты',
      'cmp.r3c1': '<span class="cmp-good">✓ 100% опора на файл</span><br>Точная строка, 0 выдумок, контроль правок',
      'cmp.r3c2': '<span class="cmp-bad">Риск галлюцинаций</span><br>Уверенно додумывает детали без строгой сверки',
      'cmp.r3c3': '<span class="cmp-warn">Автономная память</span><br>Агент сам дописывает заметки и может ошибиться',
      'cmp.r3c4': '<span class="cmp-warn">Много шума</span><br>Список файлов без готового ответа',
      'cmp.r4c0': 'Приватность файлов',
      'cmp.r4c1': '<span class="cmp-good">✓ 100% на вашем диске</span><br>Ничего не меняет без вас, скрывает пароли',
      'cmp.r4c2': '<span class="cmp-bad">✕ Чужие серверы</span><br>Рабочие файлы уходят в облако провайдера',
      'cmp.r4c3': '<span class="cmp-warn">Автономно</span><br>Агент может сам править файлы без ограничений',
      'cmp.r4c4': '<span class="cmp-good">Локально</span><br>Но нет бэкапов базы знаний и карточек',
      'cmp.r5c0': 'Условия и выбор ИИ',
      'cmp.r5c1': '<span class="cmp-good">✓ 7 дней бесплатно → бессрочно</span><br>Любые модели на равных, без обязательных подписок',
      'cmp.r5c2': '<span class="cmp-bad">Подписка каждый месяц</span><br>Лимиты загрузки и привязка к одному сервису',
      'cmp.r5c3': '<span class="cmp-warn">Расход токенов</span><br>Фоновые вызовы агента тратят API-баланс',
      'cmp.r5c4': '<span class="cmp-bad">Нет ИИ</span><br>Нельзя разобрать сложный вопрос по документам',
      'cmp.footnote': 'Сравнение носит информационный характер. Упомянутые названия и товарные знаки принадлежат их законным правообладателям.',

      // Offer
      'offer.eyebrow': 'Простой старт без риска',
      'offer.h2': '7 дней бесплатно на пробу',
      'offer.sub': 'Тестируйте все функции Radian v1.2.4 на Windows или macOS без ограничений 7 дней. Для дальнейшей полной работы активируйте программу офлайн-ключом — без облака и обязательных подписок.',
      'offer.p1': 'Полный функционал 7 дней бесплатно на Windows и macOS · без карты',
      'offer.p2': 'Далее полный вариант работает по офлайн-ключу активации (без абонентки)',
      'offer.p3': 'Установщики Windows Setup.exe (~20 МБ) и macOS .dmg (~26 МБ, Apple Silicon)',
      'offer.p4': 'Интерфейс RU / EN, 2 темы, защита ключей DPAPI / Keychain и помощь в Telegram',
      'offer.ctaDownload': 'Скачать Setup.exe (~20 МБ)',
      'offer.ctaDownloadWin': 'Windows · Setup.exe (~20 МБ)',
      'offer.ctaDownloadMac': 'macOS · .dmg (~26 МБ)',
      'offer.ctaTelegram': 'Ключ и вопросы · @sillkiin',
      'offer.stepsTitle': 'Старт за 1 минуту',
      'offer.st1Title': 'Установите Setup.exe',
      'offer.st1Text': 'Обычный установщик ~20 МБ для Windows 10 / 11 без сложных настроек.',
      'offer.st1TitleWin': 'Установите Setup.exe',
      'offer.st1TextWin': 'Обычный установщик ~20 МБ для Windows 10 / 11 без сложных настроек. 7 дней бесплатно, далее активация ключом.',
      'offer.st1TitleMac': 'Откройте .dmg и перенесите в Applications',
      'offer.st1TextMac': 'Нативный образ ~26 МБ для Mac (Apple Silicon, macOS 12+). 7 дней бесплатно, далее полный режим по ключу активации.',
      'offer.st2Title': 'Выберите папку с файлами',
      'offer.st2Text': 'Word, Excel, PowerPoint, PDF или заметки — можно подключить несколько проектов.',
      'offer.st3Title': 'Вызовите Radian своей клавишей',
      'offer.st3Text': 'Назначьте любую комбинацию клавиш в окне Radian или отключите вызов. Окно появится поверх любой программы, а точная строка — за ~15 мс.',

      // FAQ
      'faq.eyebrow': 'Частые вопросы',
      'faq.h2': 'Ответы на главные вопросы перед установкой',
      'faq.q1': 'Точно ли мои документы никуда не отправляются?',
      'faq.a1': 'Да. Индексация, локальный поиск за ~15 мс, карточки решений и резервные копии работают на 100% на вашем диске даже без интернета. Внешняя нейросеть подключается только по вашему желанию (либо можно использовать полностью локальные Ollama / LM Studio).',
      'faq.q2': 'Нужен ли мощный компьютер, видеокарта или знание Python?',
      'faq.a2': 'Нет. Radian ставится обычным установщиком Windows Setup.exe (~20 МБ) или образом macOS .dmg (~26 МБ, Apple Silicon), не требует Python, Docker или мощного GPU и спокойно работает на обычном ноутбуке.',
      'faq.q3': 'Обязательно ли платить за API нейросетей?',
      'faq.a3': 'Необязательно. Быстрый поиск по 9 форматам, подсветка строк и карточки проверенных решений работают вообще без API-ключей и интернета. Если захотите «Разбор с ИИ», вы сможете подключить любого провайдера (Claude, Gemini, DeepSeek, Qwen, OpenAI, OpenRouter) или бесплатную локальную модель.',
      'faq.q4': 'Что будет через 7 дней пробного периода?',
      'faq.a4': 'Никаких скрытых списаний — карта при установке не требуется. И на Windows, и на macOS доступны 7 дней полного пробного периода; далее полная версия работает по офлайн-ключу активации (получается через Telegram @sillkiin). Все ваши документы и карточки всегда остаются в вашей папке в открытом виде.',
      'faq.q5': 'Чем Radian лучше обычного поиска Windows или загрузки PDF в ChatGPT?',
      'faq.a5': 'Поиск Windows ищет только по именам файлов и точным словам, выдавая шумный список без ответа. ChatGPT требует вручную загружать документы в чужое облако и может выдумывать факты. Radian объединяет мгновенный локальный поиск, точную цитату со строкой и память проверенных решений.',
      'faq.q6': 'Я открыл сайт с телефона в Threads — как удобнее попробовать на ПК?',
      'faq.a6': 'Нажмите «Telegram @sillkiin» (переписка и ссылка на установщик сохранятся в вашем Telegram на компьютере) или нажмите «Скачать» и скопируйте ссылку на сайт в 1 клик, чтобы открыть её позже на Windows или Mac.',
      'faq.q7': 'Можно ли назначить свою комбинацию клавиш?',
      'faq.a7': 'Да. В Radian 1.2.4 вызов окна назначается любой комбинацией: подходят F-клавиши, Enter и другие сочетания. Откройте поле «Вызов окна» в интерфейсе, нажмите его и введите свою комбинацию; при необходимости вызов можно отключить. Radian всплывает поверх Word, Excel или браузера.',

      // Footer & Sticky & Download Modal
      'footer.tag': 'Локальный ИИ-поисковик для Windows и macOS',
      'footer.legal': 'Правовая информация и 152-ФЗ',
      'footer.copy': '© 2026 Radian · Не является публичной офертой (ст. 437 ГК РФ)',
      'legal.title': 'Правовая информация и конфиденциальность',
      'legal.p1': '<strong>1. Персональные данные (152-ФЗ):</strong> данный сайт носит исключительно информационный характер и не собирает, не хранит и не передаёт персональные данные посетителей. На сайте отсутствуют формы ввода, регистрация, платёжные шлюзы и рекламные трекеры. Локальное хранилище браузера (<code class="inline-code">localStorage</code>) используется только на вашем устройстве для запоминания темы и языка интерфейса.',
      'legal.p2': '<strong>2. Локальная работа программы:</strong> Radian индексирует файлы и хранит базу знаний на устройстве пользователя без отправки документов разработчику. Подключение сторонних облачных ИИ-моделей по API выполняется пользователем самостоятельно по своему усмотрению и на условиях выбранного провайдера.',
      'legal.p3': '<strong>3. Отказ от публичной оферты (ст. 437 ГК РФ):</strong> сведения на сайте, включая ориентировочные показатели скорости (~15 мс) и результаты внутренних тестов (130 проверочных сценариев), приведены в информационных целях и не являются публичной офертой. Актуальные условия лицензирования уточняются при обращении в Telegram <code class="inline-code">@sillkiin</code>.',
      'legal.p4': '<strong>4. Товарные знаки:</strong> Windows, macOS, Apple, Word, Excel, PowerPoint, PDF, Telegram, ChatGPT, Notion и иные упомянутые названия принадлежат их законным правообладателям и используются исключительно для обозначения совместимости и сравнительного описания.',
      'sticky.title': '7 дней бесплатно',
      'sticky.sub': 'Windows и macOS · далее ключ',
      'sticky.tg': 'Telegram',
      'sticky.dl': 'Скачать',

      'dlModal.title': 'Radian v1.2.4 · Windows и macOS',
      'dlModal.meta': '7 дней бесплатно · далее полный вариант по ключу',
      'dlModal.descDesktop': 'Выберите установочный файл для вашей системы. На обеих ОС доступен 7-дневный пробный период, а полная версия активируется офлайн-ключом.',
      'dlModal.descMobile': 'Radian работает на Windows 10/11 и macOS (Apple Silicon). Напишите в Telegram @sillkiin или скопируйте ссылку, чтобы скачать на компьютер или Mac.',
      'dlModal.btnDirect': 'Скачать Radian-1.2.4-Setup.exe',
      'dlModal.btnWin': 'Windows · Radian-1.2.4-Setup.exe (~20 МБ)',
      'dlModal.btnMac': 'macOS (Apple Silicon) · Radian-1.2.4-macOS.dmg (~26 МБ)',
      'dlModal.btnTg': 'Ключ активации и помощь · @sillkiin',
      'dlModal.btnCopy': 'Скопировать ссылку для ПК / Mac',
      'dlModal.copied': '✓ Ссылка скопирована — откройте её на Windows или Mac',
      'dlModal.copyFail': 'Скопируйте адрес из адресной строки браузера'
    },

    en: {
      'meta.title': 'Radian v1.2.4 — Private Local AI Search for Windows & macOS',
      'meta.description': 'Radian v1.2.4 for Windows (Setup.exe, ~20 MB) and macOS Apple Silicon (.dmg, ~26 MB): 7-day free trial, full mode via offline activation key, RU / EN UI, ~15 ms local search with exact line citations.',

      'nav.how': 'How It Works',
      'nav.features': 'Features',
      'nav.compare': 'Compare',
      'nav.trial': 'Free Trial',
      'nav.faq': 'FAQ',

      'header.themeTitle': 'Switch light / dark theme',
      'header.langBtn': 'RU',
      'header.langTitle': 'Переключить на русский',
      'header.cta': '7-Day Free Trial',

      'common.zoomHint': 'Click to zoom',
      'lightbox.aria': 'Screenshot preview',
      'lightbox.close': 'Close',

      // Hero B1
      'hero.pill': 'For Windows & macOS · 7-Day Free Trial · 100% Local',
      'hero.h1': 'Think freely.<br><span class="text-gradient">Radian remembers everything.</span>',
      'hero.lead': 'Fast local search across your Windows and Mac folders: finds the exact line in Word, Excel, PowerPoint, PDF, and notes in ~15 ms, saves proven solutions, and works with any AI — without uploading files to the cloud.',
      'hero.ctaDownload': 'Download · 7 Days Free',
      'hero.ctaDownloadWin': 'Download for Windows · 7 Days Free',
      'hero.ctaDownloadMac': 'Download for macOS · 7 Days Free',
      'hero.ctaTelegram': 'Telegram @sillkiin',
      'hero.subnoteDesktop': 'Windows Setup.exe (~20 MB) & macOS .dmg (~26 MB) · 7 days free, then offline activation key',
      'hero.subnoteWin': 'Windows Setup.exe (~20 MB) · 7 days free, then full mode via activation key · RU / EN',
      'hero.subnoteMac': 'macOS .dmg (~26 MB, Apple Silicon, macOS 12+) · 7 days free, then full mode via activation key · RU / EN',
      'hero.subnoteMobile': 'Browsing on mobile? Message @sillkiin on Telegram or copy this link for Windows / Mac',
      'hero.chipLeft': 'Playbook.docx · line 2',
      'hero.chipRight': '$0 cloud · 9 formats',
      'hero.tab1': 'Solution Cards',
      'hero.cap1': 'Cards tab: verified solutions with Helped / Didn’t help counters and automatic staleness alerts',
      'hero.tab2': 'Search in ~15 ms',
      'hero.cap2': 'Instant ~8 ms search: one-click format filters, exact file source, and outcome tracking',
      'hero.tab3': 'AI Breakdown',
      'hero.cap3': 'AI Breakdown: real-time response with clickable [1] line citations strictly grounded in your files',
      'hero.tab4': 'Privacy & Backup',
      'hero.cap4': 'Overview tab: background indexing, 1-click SQLite backup, and automatic password-file skipping',
      'hero.imgAlt': 'Radian v1.2.4 Windows interface',

      // KPI Strip
      'kpi.k1Title': 'formats out of the box',
      'kpi.k1Desc': 'Word, Excel, PowerPoint, PDF, CSV, HTML, Markdown, TXT, and logs',
      'kpi.k2Num': '~15 ms',
      'kpi.k2Title': 'average response time',
      'kpi.k2Desc': 'Delivered with exact file name, line number, and highlighted excerpt',
      'kpi.k3Title': 'verification checks passed',
      'kpi.k3Desc': 'In internal test scenarios — file-grounded with live edit checks on disk',
      'kpi.k4Title': 'global hotkey anywhere',
      'kpi.k4KeyLabel': 'any key',
      'kpi.k4Desc': 'Your own key combination — or no shortcut at all',

      // Pain & Solution + Roles
      'pain.eyebrow': 'Why It Matters Today',
      'pain.h2': 'Instant clarity across your files — not hours of digging',
      'pain.lead': 'Your SOPs, price lists, contracts, and past fixes are already on your drive — they are just impossible to pull up when you need them.',
      'pain.badBadge': 'Daily Friction',
      'pain.badTitle': 'What slows work down every day',
      'pain.bad1': '<strong>Files scattered across folders:</strong> hunting for one paragraph across Word, Excel, and PDF eats 15–30 minutes.',
      'pain.bad2': '<strong>Generic AI chatbots hallucinate:</strong> they cannot see your local folders, and manual uploads still invite made-up details.',
      'pain.bad3': '<strong>Data leak risk:</strong> uploading contracts, pricing, and internal playbooks to third-party clouds is unsafe or forbidden.',
      'pain.bad4': '<strong>Hard-won fixes vanish:</strong> you end up re-solving the same issue month after month.',
      'pain.goodBadge': 'The Radian Way',
      'pain.goodTitle': 'Private AI search right on your PC',
      'pain.good1': '<strong>Point to a folder and go:</strong> reads 9 document formats and automatically indexes new edits in the background.',
      'pain.good2': '<strong>Exact line citations:</strong> shows the exact file and line number so you verify the source instead of guessing.',
      'pain.good3': '<strong>Works completely offline:</strong> every document and search index stays strictly on your local drive.',
      'pain.good4': '<strong>Remembers what actually worked:</strong> proven fixes become reusable cards that surface first next time.',

      'roles.r1Badge': 'Support & Operations',
      'roles.r1Title': 'Answer clients in seconds',
      'roles.r1Text': 'Skip manual SOP hunting — get the verified next step and exact policy line in ~15 ms.',
      'roles.r2Badge': 'Sales, Legal, Finance',
      'roles.r2Title': 'Contracts & pricing without leaks',
      'roles.r2Text': 'Search Word, Excel, and PDF locally without uploading confidential documents to the cloud.',
      'roles.r3Badge': 'Engineers & Personal KB',
      'roles.r3Title': 'Freedom to pick any AI',
      'roles.r3Text': 'Work offline or connect any model on equal terms — all past fixes and notes stay one shortcut away.',

      // How It Works
      'how.eyebrow': 'Transparent Answer Statuses',
      'how.hint': 'Click any step or answer status',
      'how.tourPlay': '▶ Play flow',
      'how.tourStop': '❚❚ Pause',
      'how.h2': 'Clearly separates verified facts from reference excerpts',
      'how.lead': 'Before answering, Radian verifies source files on disk and labels every result honestly so you always know whether to act or double-check.',
      'how.s1Title': 'Your Question',
      'how.s1Sub': 'Plain language or error code',
      'how.s2Title': 'Intent Parsing',
      'how.s2Sub': 'Handles typos and real context',
      'how.s3Title': 'File Freshness Check',
      'how.s3Sub': 'Verifies source files on disk',
      'how.o1Badge': 'Verified Step',
      'how.o1Text': 'Exact confirmed action with file name, line number, and last verification date.',
      'how.o2Badge': 'Needs Clarification',
      'how.o2Text': 'When multiple variants match, asks one quick button question instead of guessing.',
      'how.o3Badge': 'Source Excerpt',
      'how.o3Text': 'Opens the matching Word, Excel, or PDF excerpt and highlights the exact line in 1 click.',
      'how.o4Badge': 'File Changed / Conflict',
      'how.o4Text': 'Detects disk edits or conflicting rules and warns you before you use stale advice.',
      flowDetails: {
        query: '<strong>1. Your Question:</strong> type naturally, paste an error code, or name a topic. Search runs locally on your PC in milliseconds — no internet required.',
        understand: '<strong>2. Intent Parsing:</strong> fixes typos, extracts error codes, and separates your current issue from examples or past mentions.',
        verify: '<strong>3. File Freshness Check:</strong> verifies source documents on disk right before answering so recent edits never lead to stale instructions.',
        verified: '<strong>Verified Step:</strong> found a confirmed solution — displays the immediate action, file name, line number, and verification date.',
        clarify: '<strong>Needs Clarification:</strong> when multiple models or conditions exist, Radian asks one short button-driven question instead of hallucinating.',
        source: '<strong>Source Excerpt:</strong> surfaces the exact passage from Word, Excel, PDF, or notes so you can verify it at a glance.',
        guard: '<strong>File Changed / Conflict:</strong> if the source file changed on disk or two rules conflict, Radian flags it honestly before you act.'
      },

      // Feature Blocks
      'feat.eyebrow': 'Native Windows Experience',
      'feat.h2': 'Everything you need for local documents and AI',
      'feat.lead': 'Click any screenshot to inspect the real Windows interface at full resolution.',
      'feat.b1Badge': '1 · File Search',
      'feat.b1Title': 'Reads 9 document formats in ~15 ms',
      'feat.b1Lead': 'Filter between Cards, Word, PDF, Excel, and Notes in one click, jump back to recent queries, and inspect the exact highlighted line.',
      'feat.fCsv': 'Tables',
      'feat.fHtml': 'Web',
      'feat.fTxt': 'Plain Text',
      'feat.fLog': 'Logs',
      'feat.b1p1': '<strong>Background folder sync:</strong> save an edit in Word or Excel and Radian updates the index automatically.',
      'feat.b1p2': '<strong>1-click path copy:</strong> jump straight to the exact source file and line number.',
      'feat.b1Tab1': 'Instant Search',
      'feat.b1Cap1': 'Instant search: exact ~8 ms result, quick format filters, and outcome buttons',
      'feat.b1Tab2': 'Exact Word Line',
      'feat.b1Cap2': 'Source drawer: highlights the exact matching line in a Word document with 1-click path copy',
      'feat.b1Alt': 'Document search in Radian',

      'feat.b2Badge': '2 · Solution Memory',
      'feat.b2Title': 'Remembers what actually solved the problem',
      'feat.b2Lead': 'Proven answers stop getting buried in chats — they live as readable plain-text files right inside your own folder.',
      'feat.b2p1': '<strong>One-click outcome tracking:</strong> mark “✓ Helped”, “✕ Didn’t help”, or “↗ Escalated” to track reliability.',
      'feat.b2p2': '<strong>Staleness alerts & card revival:</strong> failing advice surfaces for review; in v1.2.4 re-confirming a revoked card restores it to the active verified state.',
      'feat.b2p3': '<strong>Visual before/after diffs:</strong> review exact changes before saving so you never break a card by accident.',
      'feat.b2Tab1': 'Solution Cards',
      'feat.b2Cap1': 'Cards tab: verification badges, outcome counters, and staleness warnings',
      'feat.b2Tab2': 'Before / After Diff',
      'feat.b2Cap2': 'Card editor: clear before/after diff preview and version history note',
      'feat.b2Alt': 'Verified solution cards in Radian',

      'feat.b3Badge': '3 · AI Freedom',
      'feat.b3Title': 'Connect any AI model — or work completely offline',
      'feat.b3Lead': 'AI responds strictly from your files with clickable [1], [2] citations and turns a helpful breakdown into a verified card in one click.',
      'feat.groupApi': 'Cloud models with your own API key',
      'feat.groupLocal': 'Local runners without internet or API keys',
      'feat.ollama': 'Ollama (local)',
      'feat.b3p1': '<strong>Zero vendor lock-in:</strong> switch models anytime or run local search with zero API keys.',
      'feat.b3p2': '<strong>Built-in MCP memory, no Python:</strong> bundled right inside <code class="inline-code">Radian.exe</code> so external AI assistants connect on equal terms.',
      'feat.b3Tab1': 'Cited AI Breakdown',
      'feat.b3Cap1': 'AI Breakdown: streaming answer with clickable [1] citations pointing to exact document lines',
      'feat.b3Tab2': 'Save Card in 1 Click',
      'feat.b3Cap2': 'Draft card dialog: diff preview and mandatory human confirmation before saving',
      'feat.b3Alt': 'AI breakdown in Radian',

      'feat.b4Badge': '4 · Compact Mode',
      'feat.b4Title': 'Dock Radian neatly beside your work',
      'feat.b4Lead': 'The compact window sits cleanly beside Word, Excel, or your browser — crisp layout with nothing clipped or distracting.',
      'feat.b4p1': '<strong>Custom global hotkey:</strong> assign any combination — function keys included; you can turn the shortcut off. The window pops up over Word, Excel, or your browser instantly.',
      'feat.b4p2': '<strong>Fully RU / EN, including search replies:</strong> v1.2.4 localizes backend statuses and hints; two themes switch in one click.',
      'feat.b4p3': '<strong>Isolated project workspaces:</strong> keep client folders, work SOPs, and personal notes cleanly separated.',
      'feat.b4Alt': 'Compact Radian window on Windows',
      'feat.b4Cap': 'Compact Windows sidebar mode: stays neatly docked beside your work',

      // Privacy
      'priv.eyebrow': 'Private by Default',
      'priv.h2': 'Your documents belong strictly to you',
      'priv.lead': 'Built for commercial price lists, contracts, internal playbooks, and personal archives.',
      'priv.c1Badge': 'Local Drive',
      'priv.c1Title': 'Files never leave your PC',
      'priv.c1Text': 'Search, indexing, and history run 100% locally. Connecting an external AI model is completely optional.',
      'priv.c2Badge': 'Full Control',
      'priv.c2Title': 'Zero silent file edits',
      'priv.c2Text': 'Radian never modifies your documents behind your back — every change requires your explicit approval.',
      'priv.c3Badge': 'Secret Protection',
      'priv.c3Title': 'Password filter & Windows DPAPI',
      'priv.c3Text': 'Files containing passwords or tokens are skipped automatically, and API keys are encrypted via Windows DPAPI.',
      'priv.c4Badge': 'Reliability',
      'priv.c4Title': '1-click backup & restore',
      'priv.c4Text': 'Save a verified snapshot of your knowledge base from the Overview tab and restore it anytime. In v1.2.4 a WebView2 readiness watchdog prevents a blank window on startup.',
      'priv.imgAlt': 'Overview tab: backup, restore, and secret filtering',
      'priv.imgCap': 'Overview tab: background indexing, 1-click SQLite backup, and automatic password-file skipping',

      // Comparison
      'cmp.eyebrow': 'Honest Side-by-Side',
      'cmp.h2': 'Why Radian instead of cloud AI, Hermes, or Windows Search',
      'cmp.mCloud': 'vs Cloud AI',
      'cmp.mHermes': 'vs Hermes / Agents',
      'cmp.mWin': 'vs Windows Search',
      'cmp.th0': 'Criterion',
      'cmp.th1': 'Radian v1.2.4',
      'cmp.th2': 'Cloud AI & Wikis<br>(ChatGPT, Notion AI)',
      'cmp.th3': 'Hermes & CLI<br>AI Agents',
      'cmp.th4': 'Built-in Windows<br>Search / Folders',
      'cmp.r1c0': 'Setup & Ease',
      'cmp.r1c1': '<span class="cmp-good">✓ Windows .exe & macOS .dmg</span><br>Native installers (~20–26 MB), ready immediately (RU / EN)',
      'cmp.r1c2': '<span class="cmp-warn">Browser-based</span><br>Requires manually uploading files to the cloud',
      'cmp.r1c3': '<span class="cmp-warn">Developer-heavy</span><br>Terminal setup, runtime environments, and configs',
      'cmp.r1c4': '<span class="cmp-good">Built-in</span><br>No solution cards or structured Q&A',
      'cmp.r2c0': 'Offline & No API',
      'cmp.r2c1': '<span class="cmp-good">✓ Fully offline</span><br>Searches 9 formats in ~15 ms with zero API keys',
      'cmp.r2c2': '<span class="cmp-bad">✕ Online only</span><br>Requires internet access and a cloud account',
      'cmp.r2c3': '<span class="cmp-bad">✕ Needs an LLM</span><br>Depends on API spend or heavy local GPU hardware',
      'cmp.r2c4': '<span class="cmp-good">✓ Local</span><br>Matches filenames and exact substrings only',
      'cmp.r3c0': 'Accuracy & Trust',
      'cmp.r3c1': '<span class="cmp-good">✓ 100% file-grounded</span><br>Exact line citation, zero hallucinations, edit checks',
      'cmp.r3c2': '<span class="cmp-bad">Hallucination risk</span><br>Confidently invents details without strict verification',
      'cmp.r3c3': '<span class="cmp-warn">Autonomous memory</span><br>Agent rewrites memory files in the background',
      'cmp.r3c4': '<span class="cmp-warn">High noise</span><br>Returns a raw list of files without an answer',
      'cmp.r4c0': 'Data Privacy',
      'cmp.r4c1': '<span class="cmp-good">✓ 100% on your disk</span><br>Never edits silently, auto-skips secret files',
      'cmp.r4c2': '<span class="cmp-bad">✕ Third-party servers</span><br>Work documents leave your computer',
      'cmp.r4c3': '<span class="cmp-warn">Autonomous edits</span><br>Agent can alter notes unless tightly sandboxed',
      'cmp.r4c4': '<span class="cmp-good">Local</span><br>No knowledge-base backups or verified cards',
      'cmp.r5c0': 'Licensing & AI',
      'cmp.r5c1': '<span class="cmp-good">✓ 7 days free → lifetime</span><br>Any AI on equal terms, no mandatory subscription',
      'cmp.r5c2': '<span class="cmp-bad">Monthly subscription</span><br>Upload caps and single-vendor lock-in',
      'cmp.r5c3': '<span class="cmp-warn">Token burn</span><br>Background agent loops consume API balance',
      'cmp.r5c4': '<span class="cmp-bad">No AI</span><br>Cannot synthesize answers across documents',
      'cmp.footnote': 'Comparison is for informational purposes only. All product names and trademarks belong to their respective owners.',

      // Offer
      'offer.eyebrow': 'Risk-Free Start',
      'offer.h2': '7 days free to try on your own files',
      'offer.sub': 'Test every feature of Radian v1.2.4 on Windows or macOS with zero limits for 7 days. To continue in full mode, activate with an offline license key — no cloud fees or recurring subscriptions.',
      'offer.p1': 'Full functionality free for 7 days on Windows & macOS · no card required',
      'offer.p2': 'Full mode afterwards works via an offline activation key (no subscriptions)',
      'offer.p3': 'Windows Setup.exe (~20 MB) and macOS .dmg (~26 MB, Apple Silicon) — zero Python',
      'offer.p4': 'RU / EN interface, light & dark themes, DPAPI / Keychain protection & Telegram help',
      'offer.ctaDownload': 'Download Setup.exe (~20 MB)',
      'offer.ctaDownloadWin': 'Windows · Setup.exe (~20 MB)',
      'offer.ctaDownloadMac': 'macOS · .dmg (~26 MB)',
      'offer.ctaTelegram': 'Activation Key & Help · @sillkiin',
      'offer.stepsTitle': 'Ready in 1 Minute',
      'offer.st1Title': 'Run Setup.exe',
      'offer.st1Text': 'Standard ~20 MB installer for Windows 10 / 11 with zero complex setup.',
      'offer.st1TitleWin': 'Run Setup.exe',
      'offer.st1TextWin': 'Standard ~20 MB installer for Windows 10 / 11 with zero complex setup. 7 days free, then activate with a key.',
      'offer.st1TitleMac': 'Open .dmg & drag to Applications',
      'offer.st1TextMac': 'Native ~26 MB image for Mac (Apple Silicon, macOS 12+). 7 days free, then full mode via activation key.',
      'offer.st2Title': 'Pick your folder',
      'offer.st2Text': 'Word, Excel, PowerPoint, PDF, or notes — add as many projects as you like.',
      'offer.st3Title': 'Summon Radian with your own hotkey',
      'offer.st3Text': 'Assign any key combination in Radian or turn the shortcut off. The window appears over any app with the exact source line in ~15 ms.',

      // FAQ
      'faq.eyebrow': 'FAQ',
      'faq.h2': 'Key answers before you install',
      'faq.q1': 'Do my documents really never leave my computer?',
      'faq.a1': 'Yes. Indexing, ~15 ms local search, solution cards, and SQLite backups run 100% on your disk even without internet. External AI models are strictly opt-in (or you can run fully local Ollama / LM Studio).',
      'faq.q2': 'Do I need a powerful GPU or Python knowledge?',
      'faq.a2': 'No. Radian installs via a regular Windows Setup.exe (~20 MB) or macOS .dmg (~26 MB, Apple Silicon), needs zero Python, Docker, or dedicated GPU, and runs smoothly on any standard laptop.',
      'faq.q3': 'Do I have to pay for AI API keys?',
      'faq.a3': 'Not at all. Fast search across 9 formats, exact line highlighting, and verified solution cards work with zero API keys and no internet. When you want AI Breakdown, plug in any provider (Claude, Gemini, DeepSeek, Qwen, OpenAI, OpenRouter) or a free local model.',
      'faq.q4': 'What happens after the 7-day free trial?',
      'faq.a4': 'No automatic charges — no card is asked at install. Both Windows and macOS include a full 7-day free trial; afterwards, full mode works via an offline activation key (issued via Telegram @sillkiin). Your files and cards always remain plain files in your own folder.',
      'faq.q5': 'How is Radian better than Windows Search or uploading PDFs to ChatGPT?',
      'faq.a5': 'Windows Search only matches filenames and exact words, returning a noisy file list. ChatGPT requires uploading private files to a cloud and can hallucinate details. Radian gives you instant local search, exact line citations, and a living memory of verified fixes.',
      'faq.q6': 'I opened this link from Threads on my phone — how should I try it on PC?',
      'faq.a6': 'Tap “Telegram @sillkiin” (your chat and installer link sync automatically to Telegram Desktop) or tap “Download” and copy this link in 1 tap to open later on Windows or Mac.',
      'faq.q7': 'Can I assign my own hotkey?',
      'faq.a7': 'Yes. In Radian 1.2.4 the global call hotkey accepts any combination — function keys, Enter, and other combos work. Open the “Global call” field in the app, press it and type your combination, or turn the shortcut off. Radian then appears over Word, Excel, or your browser.',

      // Footer & Sticky & Download Modal
      'footer.tag': 'Private Local AI Search for Windows & macOS',
      'footer.legal': 'Legal & Privacy Notice',
      'footer.copy': '© 2026 Radian · Informational website, not a public offer',
      'legal.title': 'Legal Notice & Privacy',
      'legal.p1': '<strong>1. Personal Data:</strong> This website is purely informational and does not collect, store, or transmit personal data. There are no input forms, accounts, payment gateways, or ad trackers. Browser <code class="inline-code">localStorage</code> is used solely on your device to remember your chosen theme and language.',
      'legal.p2': '<strong>2. Local Operation:</strong> Radian indexes files and stores your knowledge base locally on your Windows PC or Mac without sending documents to the developer. Connecting third-party cloud LLM APIs is entirely optional and governed by the chosen provider’s terms.',
      'legal.p3': '<strong>3. Informational Notice:</strong> Metrics such as ~15 ms search latency and 130 internal verification checks reflect internal test benchmarks and are provided for informational purposes only. Current licensing details are confirmed via Telegram <code class="inline-code">@sillkiin</code>.',
      'legal.p4': '<strong>4. Trademarks:</strong> Windows, macOS, Apple, Word, Excel, PowerPoint, PDF, Telegram, ChatGPT, Notion, and other mentioned names belong to their respective owners.',
      'sticky.title': '7 Days Free',
      'sticky.sub': 'Windows & macOS · key after trial',
      'sticky.tg': 'Telegram',
      'sticky.dl': 'Download',

      'dlModal.title': 'Radian v1.2.4 · Windows & macOS',
      'dlModal.meta': '7-day free trial · full mode via activation key',
      'dlModal.descDesktop': 'Choose the installer for your OS. Both Windows and macOS include a full 7-day trial, followed by offline license key activation.',
      'dlModal.descMobile': 'Radian runs on Windows 10/11 and macOS (Apple Silicon). Message @sillkiin on Telegram or copy this link to open it on your PC or Mac.',
      'dlModal.btnDirect': 'Download Radian-1.2.4-Setup.exe',
      'dlModal.btnWin': 'Windows · Radian-1.2.4-Setup.exe (~20 MB)',
      'dlModal.btnMac': 'macOS (Apple Silicon) · Radian-1.2.4-macOS.dmg (~26 MB)',
      'dlModal.btnTg': 'Activation Key & Help · @sillkiin',
      'dlModal.btnCopy': 'Copy link for PC / Mac',
      'dlModal.copied': '✓ Link copied — open it on your Windows PC or Mac',
      'dlModal.copyFail': 'Copy the URL from your browser address bar'
    }
  };

  let currentLang = 'ru';

  function localizeScreenshotPath(path, lang = currentLang) {
    if (!path || typeof path !== 'string') return path;
    const match = path.match(/^(.*assets\/screenshots\/)(?:en\/)?([^/]+)$/);
    if (!match) return path;
    const [, prefix, filename] = match;
    if (lang === 'en' && EN_SCREENSHOTS.has(filename)) {
      return `${prefix}en/${filename}`;
    }
    return `${prefix}${filename}`;
  }

  function t(key) {
    const table = DICT[currentLang] || DICT.ru;
    if (key in table) return table[key];
    return DICT.ru[key] ?? key;
  }

  function getFlowDetails() {
    return (DICT[currentLang] || DICT.ru).flowDetails || DICT.ru.flowDetails;
  }

  function getInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get('lang') || '').toLowerCase();
      if (q === 'en' || q === 'ru') return q;
    } catch (_) {}
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'ru') return saved;
    } catch (_) {}
    return 'ru';
  }

  function applyLang(lang, { persist = true, updateUrl = false } = {}) {
    currentLang = lang === 'en' ? 'en' : 'ru';
    document.documentElement.lang = currentLang;

    document.title = t('meta.title');
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('meta.description'));

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      el.innerHTML = t(el.dataset.i18nHtml);
    });
    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      el.setAttribute('title', t(el.dataset.i18nTitle));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      el.setAttribute('aria-label', t(el.dataset.i18nAria));
    });
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      el.setAttribute('alt', t(el.dataset.i18nAlt));
    });

    // Update gallery tab data-img & data-cap
    document.querySelectorAll('.seg-tab[data-i18n-cap]').forEach((btn) => {
      btn.dataset.cap = t(btn.dataset.i18nCap);
    });
    document.querySelectorAll('.seg-tab[data-img]').forEach((btn) => {
      btn.dataset.img = localizeScreenshotPath(btn.dataset.img, currentLang);
    });

    // Sync active gallery screenshots & captions
    document.querySelectorAll('.seg-tabs[data-gallery]').forEach((group) => {
      const key = group.dataset.gallery;
      const activeBtn = group.querySelector('.seg-tab.active');
      const imgEl = document.getElementById(`img-${key}`);
      const capEl = document.getElementById(`cap-${key}`);
      if (activeBtn && imgEl) {
        imgEl.setAttribute('src', activeBtn.dataset.img);
      }
      if (activeBtn && capEl && activeBtn.dataset.cap) {
        capEl.textContent = activeBtn.dataset.cap;
      }
    });

    // Localize standalone screenshot images
    document.querySelectorAll('img[src*="assets/screenshots/"]').forEach((img) => {
      img.setAttribute('src', localizeScreenshotPath(img.getAttribute('src'), currentLang));
    });

    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, currentLang); } catch (_) {}
    }

    if (updateUrl && window.history && window.history.replaceState) {
      try {
        const url = new URL(window.location.href);
        if (currentLang === 'ru') url.searchParams.delete('lang');
        else url.searchParams.set('lang', currentLang);
        window.history.replaceState({}, '', url.toString());
      } catch (_) {}
    }

    window.dispatchEvent(new CustomEvent('radian:langchange', { detail: { lang: currentLang } }));
  }

  window.RADIAN_I18N = {
    t,
    getLang: () => currentLang,
    getInitialLang,
    applyLang,
    getFlowDetails,
    localizeScreenshotPath
  };
})();
