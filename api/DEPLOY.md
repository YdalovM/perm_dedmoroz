# 🚀 Деплой API

## Быстрый деплой на Railway (рекомендуется)

### 1. Подготовка

```bash
cd api
node check-deploy.js  # Проверяем готовность
```

### 2. Деплой на Railway

1. Иди на https://railway.app
2. Войди через GitHub
3. Нажми "New Project" → "Deploy from GitHub repo"
4. Выбери свой репозиторий
5. Укажи папку: `api/`
6. Railway автоматически определит Node.js и развернет

### 3. Настройка переменных

В Railway добавь переменные окружения:

```
NODE_ENV=production
PORT=3001
DATABASE_PATH=./database.sqlite
FRONTEND_URL=https://permdedmoroz.vercel.app
JWT_SECRET=твой-секретный-ключ
MAX_FILE_SIZE=10485760
```

### 4. Получи URL

Railway даст тебе URL типа: `https://твой-проект.railway.app`

## Альтернатива: Render.com

### 1. Деплой на Render

1. Иди на https://render.com
2. Войди через GitHub
3. "New" → "Web Service"
4. Выбери репозиторий
5. Настройки:
   - **Root Directory**: `api`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run start:prod`

### 2. Переменные окружения

Добавь в Render те же переменные что и для Railway.

## После деплоя

### 1. Проверь API

```bash
curl https://твой-api-url.railway.app/api/gallery
```

### 2. Обнови фронтенд

В Next.js проекте создай файл `.env.local`:

```
NEXT_PUBLIC_API_URL=https://твой-api-url.railway.app/api
```

### 3. Тестируй интеграцию

- Создай тестовый заказ
- Загрузи тестовое фото
- Добавь тестовый отзыв

## 🔧 Локальная разработка

### Запуск API локально

```bash
cd api
npm run start:dev  # http://localhost:3001/api
```

### Запуск фронтенда локально

```bash
npm run dev  # http://localhost:3000
```

## 📊 Мониторинг

### Railway

- Логи: Railway Dashboard → твой проект → Deployments
- Метрики: автоматически в дашборде

### Render

- Логи: Render Dashboard → твой сервис → Logs
- Метрики: в разделе Metrics

## 🗄️ База данных

SQLite файл создается автоматически при первом запуске.
Для продакшена можно позже мигрировать на PostgreSQL.

## 🔒 Безопасность

- JWT_SECRET должен быть уникальным
- CORS настроен только для твоего домена
- Валидация всех входных данных
- Ограничения на размер файлов

## 🚨 Troubleshooting

### API не отвечает

1. Проверь логи в Railway/Render
2. Убедись что PORT правильный
3. Проверь переменные окружения

### CORS ошибки

1. Убедись что FRONTEND_URL правильный
2. Проверь что домен точно совпадает

### База данных

1. SQLite создается автоматически
2. Если проблемы - удали database.sqlite и перезапусти
