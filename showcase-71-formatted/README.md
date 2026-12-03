# Практическая работа №71 — Витрина

Учебный проект на Next.js 16 по заданию https://code.mu/ru/javascript/framework/next/book/prime/project/showcase/.

## Запуск

Требуется Node.js 20.9 или новее.

```bash
npm install
npm run dev
```

Открыть http://localhost:3000.

Главная страница содержит шесть карточек товаров. Каждая ведёт на `/prod/[id]`. Данные находятся в `src/app/data.js`. Изображения — локальные SVG-иллюстрации. Для отсутствующего товара отображается страница 404.
