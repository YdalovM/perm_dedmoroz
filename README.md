# Next.js Modern Web Application

картошка

Современное веб-приложение на Next.js с TypeScript, Tailwind CSS и полным набором инструментов для разработки.

## 🚀 Технологический стек

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + SCSS
- **Testing**: Vitest + Testing Library
- **Linting**: ESLint + Prettier
- **Git Hooks**: Husky + lint-staged
- **Package Manager**: npm/yarn

## 📦 Установка

```bash
# Клонирование репозитория
git clone <repository-url>
cd <project-name>

# Установка зависимостей
npm install

# Настройка git hooks
npm run prepare
```

## 🛠 Команды разработки

```bash
# Запуск в режиме разработки
npm run dev

# Сборка для продакшена
npm run build

# Запуск продакшен сервера
npm start

# Линтинг и форматирование
npm run lint          # Проверка и исправление
npm run lint:check    # Только проверка
npm run format        # Форматирование кода
npm run format:check  # Проверка форматирования

# Тестирование
npm run test          # Запуск тестов
npm run test:watch    # Тесты в watch режиме
npm run test:ui       # UI для тестов
npm run test:coverage # Покрытие кода

# Проверка типов
npm run type-check
```

## 📁 Структура проекта

```
├── app/                    # Next.js App Router
│   ├── globals.css        # Глобальные стили
│   ├── layout.tsx         # Корневой layout
│   └── page.tsx           # Главная страница
├── components/            # React компоненты
│   ├── layout/           # Layout компоненты
│   ├── sections/         # Секции страниц
│   └── ui/               # UI компоненты
├── lib/                  # Утилиты и хуки
│   ├── hooks.ts          # Custom React hooks
│   └── utils.ts          # Вспомогательные функции
├── types/                # TypeScript типы
├── public/               # Статические файлы
└── __tests__/            # Тесты
```

## 🎨 Стилизация

Проект использует комбинацию Tailwind CSS и SCSS:

- **Tailwind CSS**: Для быстрой разработки UI
- **CSS переменные**: Для темизации
- **SCSS модули**: Для компонент-специфичных стилей

### Цветовая схема

```css
:root {
  --bg-dark: #1a1215;
  --bg-mid: #241a1d;
  --gold: #d4a853;
  --text: #f8f4f0;
  /* ... другие переменные */
}
```

## 🧪 Тестирование

Настроено полное тестовое окружение:

- **Vitest**: Быстрый тест-раннер
- **Testing Library**: Тестирование React компонентов
- **Coverage**: Отчеты о покрытии кода
- **Mocks**: Готовые моки для Next.js

### Написание тестов

```typescript
import { render, screen } from '@testing-library/react'
import { MyComponent } from '@/components/MyComponent'

describe('MyComponent', () => {
  it('should render correctly', () => {
    render(<MyComponent />)
    expect(screen.getByText('Hello')).toBeInTheDocument()
  })
})
```

## 📝 Соглашения по коду

- **Именование файлов**: PascalCase для компонентов, camelCase для утилит
- **Импорты**: Абсолютные пути с алиасом `@/`
- **Типизация**: Строгая типизация TypeScript
- **Форматирование**: Prettier + ESLint

## 🔧 Конфигурация

### TypeScript

Настроена строгая типизация с дополнительными проверками:

```json
{
  "strict": true,
  "noUncheckedIndexedAccess": true,
  "noImplicitReturns": true,
  "noFallthroughCasesInSwitch": true
}
```

### Next.js

Оптимизированная конфигурация для производительности:

- Оптимизация изображений
- Минификация
- Сжатие
- Оптимизация импортов

## 🚀 Деплой

```bash
# Сборка проекта
npm run build

# Проверка сборки локально
npm start
```

## 📚 Полезные ресурсы

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Vitest](https://vitest.dev/)
- [Testing Library](https://testing-library.com/)

## 🤝 Участие в разработке

1. Форкните репозиторий
2. Создайте feature ветку
3. Внесите изменения
4. Добавьте тесты
5. Создайте Pull Request

## 📄 Лицензия

MIT License
