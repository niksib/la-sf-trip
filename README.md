# Калифорния ’26 · Роудтрип

Мобильное веб-приложение для поездки 20–29 июня 2026: SF → Big Sur → LA → Sequoia → Yosemite → Sausalito.

Чистая статика без сборки: HTML + CSS + vanilla JS, карта — Leaflet + CARTO, данные и отметки «посетил» — в localStorage.

## Запуск локально

```bash
cd la-sf-trip
python3 -m http.server 8080
# открыть http://localhost:8080
```

## Деплой

### GitHub Pages
1. Создать репозиторий и запушить:
   ```bash
   git remote add origin git@github.com:USERNAME/la-sf-trip.git
   git push -u origin main
   ```
2. В репозитории: **Settings → Pages → Source: Deploy from a branch → main / root** → Save.
3. Через минуту страница доступна на `https://USERNAME.github.io/la-sf-trip/`.

### Cloudflare Pages
1. **Workers & Pages → Create → Pages → Connect to git** (или просто перетащить папку в Direct Upload).
2. Build command — пусто, output directory — `/`.
3. Готово: `https://la-sf-trip.pages.dev`.

## На телефоне

- Открыть страницу в Safari/Chrome → «Добавить на экран Домой» — будет работать как приложение (есть manifest + service worker, оболочка кешируется офлайн).
- Все отметки хранятся в localStorage этого браузера — смотри всегда с одного и того же.

## Структура

```
index.html          — оболочка, табы
css/styles.css      — стили (тёмный «дорожный журнал»)
js/data.js          — ВСЕ данные поездки: дни, точки, еда, опасные зоны
js/app.js           — логика: рендер, карта, localStorage
sw.js               — офлайн-кеш оболочки и картинок
```

Чтобы поправить точку/добавить место — редактируй `js/data.js`, структура самоописательная.
