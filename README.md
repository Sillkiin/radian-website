# Radian v1.2.4 — Коммерческий сайт (Midnight Studio B1)

Отдельный статический сайт для продвижения **Radian v1.2.4** на собственном хостинге (с акцентом на mobile-first опыт во встроенном браузере **Threads**, быстрое понимание ценности и Open Graph превью).

## Структура проекта
- `index.html` — семантическая разметка, SEO / Open Graph / Twitter Card / JSON-LD, Hero B1 (Spotlight Window), 9 коммерческих секций, Lightbox и окно скачивания.
- `styles.css` — тёмная тема **Midnight Studio** по умолчанию + светлая тема по кнопке, адаптив под смартфоны (Threads WebView) и десктоп.
- `i18n.js` — полный словарь `RU` / `EN` (с поддержкой `?lang=en` и локализацией 8 RU + 8 EN скриншотов Radian).
- `app.js` — единая конфигурация ссылок `SITE_CONFIG`, device-smart приоритет кнопок (Desktop → `Setup.exe`, Mobile → `Telegram @sillkiin`), табы скриншотов, интерактивная схема работы, мобильный переключатель сравнения и Lightbox.
- `assets/og-preview.jpg` — фирменная Open Graph карточка `16:9` для красивого превью ссылок в постах Threads и Telegram.
- `assets/icon.png` и `assets/screenshots/` — только актуальные скриншоты с брендингом Radian (RU и EN).

## Публикация

Сайт опубликован на GitHub Pages: `https://sillkiin.github.io/radian-website/`. Сборка не требуется — достаточно `git push` в ветку `main`.

- **Установщик подключён:** `downloads/Radian-1.2.4-Setup.exe` (тот же файл, что в `dist` проекта Radian v1.2.4; 20 922 945 байт, SHA-256 `6ab5542395771e1e39ca0a894931263921a12554e2695157a69358eed9250e0f`). В `app.js` заданы `downloadUrl` на этот файл и `hasDirectFile: true`: на десктопе кнопка `"Скачать · 7 дней бесплатно"` запускает загрузку сразу, на телефоне остаётся окно с Telegram `@sillkiin` и копированием ссылки для ПК.
- **Тексты обновлены под 1.2.4:** горячая клавиша вызова окна назначается любой комбинацией (по умолчанию `Ctrl+Alt+K`, отключение через Backspace), сообщения поиска локализованы на RU/EN, отозванные карточки возвращаются в активное состояние после повторного подтверждения, watchdog WebView2 исключает пустое окно при запуске. Изменения 1.2.2–1.2.3: произвольные глобальные хоткеи, отсутствие вспышки при выводе окна из трея, более чистый toolbar поиска.
- При переносе на собственный домен замените URL в `canonical`, `og:url`, `og:image`, `twitter:image` (`index.html`), а также в `robots.txt` и `sitemap.xml`.
- При выпуске новой версии обновите версию в `index.html`, `i18n.js` и `app.js`, замените файл в `downloads/` и скорректируйте имя в `SITE_CONFIG.downloadUrl` и `dlModal.btnDirect`.
