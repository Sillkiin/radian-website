# Radian v1.2.4 — Коммерческий сайт (Midnight Studio B1)

Статический сайт продукта **Radian v1.2.4** на GitHub Pages: [https://sillkiin.github.io/radian-website/](https://sillkiin.github.io/radian-website/)

> **Статус скачивания:** прямое скачивание установщиков с сайта временно отключено, каталог `downloads/` удалён из текущей ветки. Запросить сборку и ключ активации можно в Telegram [@sillkiin](https://t.me/sillkiin).

## Структура сайта

```text
radian-website/
├── index.html                    # Главная страница: SEO/OG/JSON-LD, 9 секций, Lightbox и правовая модалка
├── styles.css                    # Стили: тёмная тема Midnight Studio по умолчанию + светлая тема, адаптив
├── i18n.js                       # Локализация RU / EN (?lang=en, localStorage) и переключение скриншотов
├── app.js                        # Логика интерфейса: тема, язык, галереи, интерактивный цикл, GSAP-анимации
├── assets/
│   ├── icon.png                  # Иконка приложения и favicon
│   ├── og-preview.jpg            # Open Graph / Twitter-превью (1344×756)
│   └── screenshots/              # 8 RU-скриншотов интерфейса Radian
│       └── en/                   # 8 EN-скриншотов интерфейса Radian
├── robots.txt                    # Правила индексации для поисковых систем
├── sitemap.xml                   # Карта сайта
├── .nojekyll                     # Отключение Jekyll на GitHub Pages
└── README.md                     # Описание и структура проекта
```

## Секции страницы (`index.html`)

1. **Header (`#site-header`)** — плавающая автоскрываемая шапка с навигацией, переключателем темы (Dark/Light) и языка (`RU`/`EN`).
2. **Hero B1 (`#hero`)** — заголовок, переключатель платформ (`Windows 10/11` / `macOS Apple Silicon`), кнопки Telegram и GitHub, интерактивное окно с 4 табами скриншотов.
3. **Trust KPI Strip** — 4 ключевые метрики (9 форматов, ~15 мс, 130/130 проверок, произвольный хоткей).
4. **Pain → Solution & Roles (`#for-whom`)** — сравнение болей и решения Radian + 3 карточки сценариев.
5. **How It Works (`#how-it-works`)** — интерактивная схема из 3 этапов и 4 статусов ответа с авто-туром.
6. **Feature Showcase (`#features`)** — 4 функциональных блока с реальными скриншотами и Lightbox-увеличением.
7. **Privacy & Comparison (`#compare`)** — 4 карточки приватности и таблица сравнения (с мобильным переключателем колонок).
8. **Trial & Access (`#pricing`)** — условия 7-дневного пробного периода, шаги старта и ссылки на Telegram / GitHub.
9. **FAQ (`#faq`) & Footer** — 7 раскрывающихся вопросов, футер со ссылками на GitHub, Telegram и модалку «Правовая информация и 152-ФЗ».

## Публикация

Сайт работает напрямую с ветки `main` на GitHub Pages без этапа сборки: достаточно `git push` в `main`.
