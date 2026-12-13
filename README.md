# Контрольная работа №5

Компонентная frontend-разработка на React с подготовкой проекта к подключению backend API.

TURIST bezgranits — одностраничная версия туристического магазина из КР №4. Из предыдущего проекта перенесены данные и фотографии девяти туров.

## Практическая работа №19

- Создан и локально запущен проект `kr5-react-shop` на React и Vite. Удалён демонстрационный шаблон.
- Подготовлены структура `src` и массив товаров в `src/data/products.js`.
- Реализованы функциональные компоненты `Header`, `ProductList` и `ProductCard` на JSX.
- Данные передаются через props. Список формируется через `map()` с ключом `key={product.id}`.
- В карточке отображаются фотография, описание, рейтинг, наличие мест и цена с учётом скидки.
- Добавлены адаптивная сетка и сообщение для пустого каталога.

## Запуск

```sh
npm install
npm run dev
```

Открыть адрес из строки Local. Проверка кода — `npm run lint`, сборка — `npm run build`.

## Структура проекта

```text
kr5-react-shop/
├── public/
│   ├── images/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── ProductCard.jsx
│   │   └── ProductList.jsx
│   ├── data/
│   │   └── products.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```
