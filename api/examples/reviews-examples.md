# 🎭 Примеры работы с отзывами

## 📝 Создание расширенного отзыва

### Текстовый отзыв с детальными оценками

```bash
curl -X POST http://localhost:3001/api/reviews \
  -H "Content-Type: application/json" \
  -d '{
    "authorName": "Анна Петрова",
    "childName": "Максим",
    "childAge": 7,
    "content": "Потрясающий праздник! Дети были в восторге от Человека-паука. Аниматоры очень профессиональные и креативные.",
    "rating": 5,
    "type": "text",
    "eventType": "birthday",
    "eventDate": "2026-03-15",
    "eventLocation": "г. Пермь, ул. Ленина 50",
    "emotions": ["happy", "excited", "grateful"],
    "tags": ["профессионально", "креативно", "весело", "пунктуально"],
    "entertainmentRating": 5,
    "professionalismRating": 5,
    "punctualityRating": 4,
    "creativityRating": 5,
    "communicationRating": 5,
    "isRecommended": true,
    "favoriteCharacter": "Человек-паук",
    "suggestions": "Больше интерактивных игр"
  }'
```

### Отзыв с фото

```bash
curl -X POST http://localhost:3001/api/reviews \
  -H "Content-Type: application/json" \
  -d '{
    "authorName": "Елена Смирнова",
    "childName": "София",
    "childAge": 5,
    "content": "Новогодний праздник прошел на ура! Дед Мороз и Снегурочка были просто волшебными!",
    "rating": 5,
    "type": "photo",
    "eventType": "new_year",
    "photoUrls": ["photo1.jpg", "photo2.jpg"],
    "emotions": ["magical", "joyful", "surprised"],
    "tags": ["волшебно", "атмосферно", "качественно"],
    "isRepeatClient": true,
    "favoriteCharacter": "Дед Мороз"
  }'
```

### Видео отзыв

```bash
curl -X POST http://localhost:3001/api/reviews \
  -H "Content-Type: application/json" \
  -d '{
    "authorName": "Игорь Волков",
    "content": "Корпоративное мероприятие прошло отлично! Коллеги до сих пор обсуждают.",
    "rating": 4,
    "type": "video",
    "eventType": "corporate",
    "videoUrl": "https://youtube.com/watch?v=example",
    "emotions": ["professional", "fun"],
    "tags": ["корпоративно", "весело", "оригинально"],
    "isRecommended": true
  }'
```

## 🔍 Получение отзывов с фильтрами

### Все одобренные отзывы

```bash
curl "http://localhost:3001/api/reviews?approved=true"
```

### Отзывы по типу события

```bash
curl "http://localhost:3001/api/reviews?eventType=birthday&limit=10"
```

### Видео отзывы

```bash
curl "http://localhost:3001/api/reviews?type=video"
```

### Избранные отзывы

```bash
curl "http://localhost:3001/api/reviews/featured?limit=5"
```

### Отзывы о днях рождения

```bash
curl "http://localhost:3001/api/reviews/by-event/birthday?limit=3"
```

## 📊 Статистика отзывов

### Полная статистика

```bash
curl "http://localhost:3001/api/reviews/stats"
```

**Пример ответа:**

```json
{
  "total": 150,
  "approved": 142,
  "averageRating": 4.8,
  "byType": [
    { "type": "text", "count": 120 },
    { "type": "photo", "count": 25 },
    { "type": "video", "count": 5 }
  ],
  "byEventType": [
    { "eventType": "birthday", "count": 80 },
    { "eventType": "new_year", "count": 35 },
    { "eventType": "corporate", "count": 15 }
  ],
  "averageDetailedRatings": {
    "entertainment": 4.9,
    "professionalism": 4.8,
    "punctuality": 4.6,
    "creativity": 4.9,
    "communication": 4.8
  },
  "topTags": [
    { "tag": "профессионально", "count": 95 },
    { "tag": "весело", "count": 87 },
    { "tag": "креативно", "count": 76 }
  ],
  "topEmotions": [
    { "emotion": "happy", "count": 120 },
    { "emotion": "excited", "count": 89 },
    { "emotion": "grateful", "count": 67 }
  ]
}
```

## ⚡ Действия с отзывами

### Одобрить отзыв

```bash
curl -X PATCH "http://localhost:3001/api/reviews/{id}/approve"
```

### Сделать отзыв избранным

```bash
curl -X PATCH "http://localhost:3001/api/reviews/{id}/featured"
```

### Отметить как полезный

```bash
curl -X PATCH "http://localhost:3001/api/reviews/{id}/helpful"
```

## 🎯 Типы событий

- `birthday` - День рождения
- `new_year` - Новый год
- `corporate` - Корпоратив
- `wedding` - Свадьба
- `graduation` - Выпускной
- `other` - Другое

## 🎭 Типы отзывов

- `text` - Текстовый
- `video` - Видео
- `photo` - С фото
- `audio` - Аудио

## 😊 Популярные эмоции

- `happy`, `excited`, `grateful`, `surprised`, `magical`, `joyful`, `professional`, `fun`

## 🏷️ Популярные теги

- `профессионально`, `весело`, `креативно`, `пунктуально`, `волшебно`, `атмосферно`, `качественно`, `оригинально`
