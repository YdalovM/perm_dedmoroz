# 🚀 Запуск API

## Быстрый старт

### 1. Запуск в разработке

```bash
# В отдельном терминале
cd api
npm run start:dev
```

### 2. Проверка работы API

```bash
# В другом терминале
cd api
node test-api.js
```

### 3. Тестирование эндпоинтов

**Получить все фото:**

```bash
curl http://localhost:3001/api/gallery
```

**Создать заказ:**

```bash
curl -X POST http://localhost:3001/api/orders \
  -H "Content-Type: application/json" \
  -d "{
    \"clientName\": \"Иван Иванов\",
    \"clientPhone\": \"+7 912 345 67 89\",
    \"eventDate\": \"2026-04-01\",
    \"eventTime\": \"15:00\",
    \"eventAddress\": \"ул. Ленина, 1\",
    \"eventType\": \"День рождения\"
  }"
```

**Загрузить фото:**

```bash
curl -X POST http://localhost:3001/api/gallery \
  -F "file=@path/to/image.jpg" \
  -F "title=Тестовое фото" \
  -F "category=birthday"
```

## 📁 Структура файлов

- `uploads/` - загруженные изображения
- `database.sqlite` - база данных (создается автоматически)
- `.env` - конфигурация

## 🔧 Полезные команды

```bash
# Сборка проекта
npm run build

# Запуск в продакшене
npm run start:prod

# Тесты
npm run test

# Линтинг
npm run lint
```
