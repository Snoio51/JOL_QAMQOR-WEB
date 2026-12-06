# Qamqor Jol (50+) — Вариант 2: Сервер для Render

Готовый сервер на чистом Node.js (`server.js` + `package.json`), раздающий интерфейс `index.html`, `style.css`, `script.js` и отдающий `/api/health`. Внешних npm-пакетов нет, поэтому `npm install` проходит быстро и без сетевых сбоев.

## Настройка Web Service на Render
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Health Check Path (опционально):** `/api/health`
