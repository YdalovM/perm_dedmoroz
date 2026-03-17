# Design Document

## Overview

Данный документ описывает комплексный подход к мобильной адаптации веб-приложения "Дуэт Снигиревых". Дизайн основан на принципе mobile-first и направлен на создание безупречного пользовательского опыта на всех мобильных устройствах.

**Текущее состояние:** Приложение имеет частичную мобильную адаптацию - некоторые компоненты (Header, Hero) уже содержат базовые медиа-запросы, но многие секции (Services, Contacts, Reviews) требуют значительной доработки для корректного отображения на мобильных устройствах.

**Целевые устройства:**

- Смартфоны: 320px - 768px
- Планшеты: 768px - 1024px
- Устройства с высокой плотностью пикселей (Retina)

## Architecture

### Responsive Design Strategy

**Mobile-First подход:**

1. Базовые стили пишутся для мобильных устройств (320px+)
2. Медиа-запросы добавляют стили для больших экранов
3. Использование относительных единиц (rem, em, %, vw, vh)
4. Гибкие сетки на основе CSS Grid и Flexbox

**Breakpoints система:**

```scss
// Mobile First Breakpoints
$mobile-small: 320px;
$mobile: 480px;
$tablet: 768px;
$desktop: 1024px;
$desktop-large: 1200px;

// Mixins для медиа-запросов
@mixin mobile-up {
  @media (min-width: $mobile) {
    @content;
  }
}

@mixin tablet-up {
  @media (min-width: $tablet) {
    @content;
  }
}

@mixin desktop-up {
  @media (min-width: $desktop) {
    @content;
  }
}
```

### Layout System

**Container Strategy:**

- Адаптивные контейнеры с процентной шириной
- Динамические отступы в зависимости от размера экрана
- Максимальная ширина для предотвращения растягивания на больших экранах

**Grid System:**

- CSS Grid для основных макетов
- Flexbox для компонентов и выравнивания
- Автоматическое переключение с многоколоночных на одноколоночные макеты

## Components and Interfaces

### 1. Header Component

**Текущее состояние:** Частично адаптирован
**Требуемые улучшения:**

```typescript
interface MobileHeaderProps {
  isMobileMenuOpen: boolean
  setIsMobileMenuOpen: (open: boolean) => void
  showMobileActions: boolean // Показывать ли кнопки действий на мобильном
}
```

**Дизайн решения:**

- Скрытие десктопной навигации на экранах < 768px
- Гамбургер-меню с плавной анимацией
- Оптимизация размеров кнопок для тач-интерфейса (минимум 44px)
- Фиксированная позиция с backdrop-filter для читаемости

### 2. Hero Section

**Текущее состояние:** Базовая адаптация присутствует
**Требуемые улучшения:**

```scss
.hero {
  .container {
    // Mobile: одна колонка
    @media (max-width: 1023px) {
      grid-template-columns: 1fr;
      gap: 2rem;
      text-align: center;
    }
  }

  .title {
    // Адаптивная типографика
    font-size: clamp(2rem, 8vw, 4rem);
  }

  .actions {
    // Стекинг кнопок на мобильном
    @media (max-width: 767px) {
      flex-direction: column;
      width: 100%;

      .primaryButton,
      .phoneButton {
        width: 100%;
        justify-content: center;
      }
    }
  }
}
```

### 3. Services Section

**Текущее состояние:** Не адаптирован
**Новый дизайн:**

```scss
.services {
  &__list {
    // Адаптивная сетка карточек
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;

    @media (max-width: 767px) {
      grid-template-columns: 1fr;
      gap: 1rem;
    }
  }

  .container {
    width: 95%;
    padding: 0 1rem;

    h2 {
      font-size: clamp(2rem, 6vw, 3.2rem);
      text-align: center;
    }

    span {
      font-size: clamp(1rem, 3vw, 1.1rem);
      br {
        @media (max-width: 767px) {
          display: none;
        }
      }
    }
  }
}
```

### 4. Service Card Component

**Новый адаптивный дизайн:**

```typescript
interface ServiceCardProps {
  title: string
  description: string
  price: string
  features: string[]
  isMobile?: boolean
}
```

```scss
.serviceCard {
  // Базовые стили для мобильного
  padding: 1.5rem;
  border-radius: 12px;

  @include tablet-up {
    padding: 2rem;
    border-radius: 16px;
  }

  .cardTitle {
    font-size: clamp(1.2rem, 4vw, 1.5rem);
    margin-bottom: 1rem;
  }

  .cardDescription {
    font-size: clamp(0.9rem, 3vw, 1rem);
    line-height: 1.5;
  }

  .cardFeatures {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;

    @include tablet-up {
      gap: 0.75rem;
    }
  }
}
```

### 5. Contacts Section

**Текущее состояние:** Не адаптирован
**Новый дизайн:**

```scss
.contacts {
  .container {
    // Мобильный: одна колонка
    @media (max-width: 1023px) {
      grid-template-columns: 1fr;
      gap: 2rem;
    }

    width: 95%;
    padding: 0 1rem;
  }

  .aboutCard,
  .bookingCard {
    padding: 1.5rem;

    @include tablet-up {
      padding: 2rem;
    }
  }

  .quickStats {
    // Адаптивное расположение статистики
    @media (max-width: 767px) {
      flex-direction: column;
      gap: 0.5rem;

      .quickStat {
        max-width: none;
        min-width: auto;
      }
    }
  }
}
```

### 6. Reviews Section

**Новый компонент для мобильной адаптации:**

```typescript
interface ReviewsProps {
  reviews: Review[]
  displayMode: 'carousel' | 'grid'
}

interface Review {
  id: string
  author: string
  rating: number
  text: string
  date: string
}
```

```scss
.reviews {
  .reviewsContainer {
    // Карусель на мобильном, сетка на десктопе
    @media (max-width: 767px) {
      display: flex;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      gap: 1rem;
      padding: 0 1rem;

      .reviewCard {
        min-width: 280px;
        scroll-snap-align: start;
      }
    }

    @include tablet-up {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
    }
  }
}
```

## Data Models

### Responsive Configuration

```typescript
interface ResponsiveConfig {
  breakpoints: {
    mobile: number
    tablet: number
    desktop: number
  }
  containerWidths: {
    mobile: string
    tablet: string
    desktop: string
  }
  typography: {
    mobile: TypographyScale
    tablet: TypographyScale
    desktop: TypographyScale
  }
}

interface TypographyScale {
  h1: string
  h2: string
  h3: string
  body: string
  small: string
}

interface TouchTargetConfig {
  minSize: number // 44px minimum
  spacing: number // 8px minimum between targets
}
```

### Component State Management

```typescript
interface MobileAdaptationState {
  isMobile: boolean
  isTablet: boolean
  screenWidth: number
  orientation: 'portrait' | 'landscape'
  touchDevice: boolean
}

// Hook для определения устройства
const useMobileDetection = (): MobileAdaptationState => {
  // Реализация определения устройства
}
```

## Error Handling

### Responsive Fallbacks

```scss
// Fallback для старых браузеров
.container {
  width: 90%;
  max-width: 1200px;

  // Современные браузеры
  @supports (display: grid) {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  }

  // Fallback для браузеров без Grid
  @supports not (display: grid) {
    display: flex;
    flex-wrap: wrap;

    > * {
      flex: 1 1 300px;
    }
  }
}
```

### Image Loading Optimization

```typescript
interface ResponsiveImageProps {
  src: string
  alt: string
  sizes: string
  loading?: 'lazy' | 'eager'
  fallback?: string
}

// Компонент для адаптивных изображений
const ResponsiveImage: React.FC<ResponsiveImageProps> = ({
  src,
  alt,
  sizes,
  loading = 'lazy',
  fallback,
}) => {
  // Реализация с обработкой ошибок загрузки
}
```

## Testing Strategy

### Responsive Testing Approach

1. **Unit Tests для компонентов:**

   ```typescript
   describe('MobileHeader', () => {
     it('should show mobile menu on small screens', () => {
       // Тест мобильного меню
     })

     it('should hide desktop navigation on mobile', () => {
       // Тест скрытия десктопной навигации
     })
   })
   ```

2. **Integration Tests для адаптивности:**

   ```typescript
   describe('Responsive Layout', () => {
     it('should adapt to different screen sizes', () => {
       // Тест адаптации макета
     })
   })
   ```

3. **Visual Regression Tests:**
   - Скриншоты на разных разрешениях
   - Сравнение с эталонными изображениями
   - Автоматическое обнаружение визуальных изменений

4. **Performance Tests:**
   - Lighthouse Mobile Score
   - Core Web Vitals на мобильных устройствах
   - Тестирование на медленных соединениях

### Testing Tools Configuration

```javascript
// vitest.config.ts - дополнительная конфигурация
export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    globals: true,
  },
  // Добавить конфигурацию для тестирования адаптивности
})
```

### Accessibility Testing

```typescript
// Тесты доступности для мобильных устройств
describe('Mobile Accessibility', () => {
  it('should have sufficient touch target sizes', () => {
    // Проверка размеров тач-таргетов
  })

  it('should maintain focus visibility on mobile', () => {
    // Проверка видимости фокуса
  })

  it('should work with screen readers', () => {
    // Проверка совместимости со скринридерами
  })
})
```

## Performance Considerations

### Mobile Optimization Strategy

1. **Critical CSS Inlining:**
   - Инлайн критических стилей для мобильного
   - Ленивая загрузка некритических стилей

2. **Image Optimization:**
   - WebP формат с fallback
   - Адаптивные размеры изображений
   - Lazy loading для изображений вне viewport

3. **JavaScript Optimization:**
   - Code splitting по компонентам
   - Ленивая загрузка неиспользуемых компонентов
   - Оптимизация bundle size для мобильных

4. **Animation Performance:**

   ```scss
   // Оптимизированные анимации для мобильных
   @media (prefers-reduced-motion: reduce) {
     * {
       animation-duration: 0.01ms !important;
       animation-iteration-count: 1 !important;
       transition-duration: 0.01ms !important;
     }
   }

   // Использование transform вместо изменения layout properties
   .mobile-optimized-animation {
     will-change: transform;
     transform: translateZ(0); // Включение аппаратного ускорения
   }
   ```

## Implementation Notes

### CSS Architecture

```scss
// Структура SCSS файлов для мобильной адаптации
// styles/
//   ├── abstracts/
//   │   ├── _mixins.scss (медиа-запросы)
//   │   ├── _variables.scss (breakpoints)
//   │   └── _functions.scss (responsive utilities)
//   ├── base/
//   │   ├── _reset.scss
//   │   └── _typography.scss (адаптивная типографика)
//   ├── components/
//   │   └── _mobile-specific.scss
//   └── utilities/
//       └── _responsive-utilities.scss
```

### Component Development Guidelines

1. **Mobile-First Development:**
   - Начинать разработку с мобильной версии
   - Добавлять стили для больших экранов через медиа-запросы

2. **Touch-Friendly Design:**
   - Минимальный размер тач-таргетов: 44px
   - Достаточные отступы между интерактивными элементами
   - Hover эффекты заменять на active состояния

3. **Content Strategy:**
   - Приоритизация контента для мобильных устройств
   - Прогрессивное раскрытие информации
   - Оптимизация текста для чтения на маленьких экранах
