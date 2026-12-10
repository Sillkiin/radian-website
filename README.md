# Radian v1.2 — Коммерческий сайт (Midnight Studio B1)

Отдельный статический сайт для продвижения **Radian v1.2** на собственном хостинге (с акцентом на mobile-first опыт во встроенном браузере **Threads**, быстрое понимание ценности и Open Graph превью).

## Структура проекта
- `index.html` — семантическая разметка, SEO / Open Graph / Twitter Card / JSON-LD, Hero B1 (Spotlight Window), 9 коммерческих секций, Lightbox и окно скачивания.
- `styles.css` — тёмная тема **Midnight Studio** по умолчанию + светлая тема по кнопке, адаптив под смартфоны (Threads WebView) и десктоп.
- `i18n.js` — полный словарь `RU` / `EN` (с поддержкой `?lang=en` и локализацией 8 RU + 8 EN скриншотов Radian).
- `app.js` — единая конфигурация ссылок `SITE_CONFIG`, device-smart приоритет кнопок (Desktop → `Setup.exe`, Mobile → `Telegram @sillkiin`), табы скриншотов, интерактивная схема работы, мобильный переключатель сравнения и Lightbox.
- `assets/og-preview.jpg` — фирменная Open Graph карточка `16:9` для красивого превью ссылок в постах Threads и Telegram.
- `assets/icon.png` и `assets/screenshots/` — только актуальные скриншоты с брендингом Radian (RU и EN).

## Чеклист перед публикацией на хостинг (1 минута)

1. **Пропишите ваш домен** (замените `https://radian-app.ru` на реальный домен):
   - в `index.html` (`canonical`, `og:url`, `og:image`, `twitter:image`);
   - в `robots.txt` и `sitemap.xml`.
2. **Подключите прямой файл `Setup.exe`** в `app.js` (блок `SITE_CONFIG` в самом верху файла):
   - положите установщик в `downloads/Radian-Setup.exe` (или укажите прямую ссылку на GitHub Releases / CDN в `downloadUrl`);
   - переключите `hasDirectFile: true` — на Windows-ПК кнопка «Скачать · 7 дней бесплатно» начнёт мгновенную загрузку, а на телефонах в Threads сохранится удобное окно с переходом в Telegram `@sillkiin` и копированием ссылки для ПК.
3. **Залейте папку `radian-website` на любой хостинг** (Nginx / VPS, Cloudflare Pages, Vercel, Timeweb, Reg.ru, GitHub Pages) — сборка не требуется.
