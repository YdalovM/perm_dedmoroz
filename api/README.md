# Snigirev Duo API

REST API для сайта Дуэт Снигиревых на NestJS с TypeScript.

## 🚀 Быстрый старт

```bash
# Установка зависимостей
npm install

# Копирование конфигурации
cp .env.example .env

# Запуск в режиме разработки
npm run start:dev

# API будет доступен на http://localhost:3001/api
```

## 📁 Структура API

### Gallery (Галерея)

- `GET /api/gallery` - получить все фото (с фильтром по категории)
- `GET /api/gallery/categories` - получить категории с количеством
- `POST /api/gallery` - загрузить новое фото
- `GET /api/gallery/:id` - получить фото по ID
- `PATCH /api/gallery/:id` - обновить информацию о фото
- `DELETE /api/gallery/:id` - удалить фото

### Reviews (Отзывы)

- `GET /api/reviews` - получить все отзывы
- `GET /api/reviews/stats` - статистика отзывов
- `POST /api/reviews` - создать новый отзыв
- `PATCH /api/reviews/:id/approve` - одобрить отзыв
- `DELETE /api/reviews/:id` - удалить отзыв

### Orders (Заказы)

- `GET /api/orders` - получить все заказы
- `GET /api/orders/stats` - статистика заказов
- `POST /api/orders` - создать новый заказ
- `PATCH /api/orders/:id/status` - обновить статус заказа
- `PATCH /api/orders/:id/price` - установить цену
- `PATCH /api/orders/:id/notes` - добавить заметки

## 📸 Загрузка файлов

Загруженные изображения доступны по адресу:
`http://localhost:3001/api/uploads/filename.jpg`

## 🗄️ База данных

Используется SQLite для простоты разработки и деплоя.
Файл базы: `./database.sqlite`

## 🔧 Переменные окружения

```env
PORT=3001
DATABASE_PATH=./database.sqlite
JWT_SECRET=your-secret-key
UPLOAD_PATH=./uploads
FRONTEND_URL=http://localhost:3000
MAX_FILE_SIZE=10485760
```

## 📦 Деплой

### Docker

```bash
# Сборка образа
docker build -t snigirev-api .

# Запуск контейнера
docker run -p 3001:3001 snigirev-api
```

### VPS

```bash
# Сборка проекта
npm run build

# Запуск в продакшене
npm run start:prod
```

## 🛠️ Разработка

```bash
# Запуск тестов
npm run test

# Линтинг
npm run lint

# Форматирование
npm run format
```
