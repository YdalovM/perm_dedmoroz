/**
 * Базовый URL сайта для метаданных, canonical, OG, JSON-LD.
 *
 * В проде задайте `NEXT_PUBLIC_SITE_URL=https://prazdnikiperm.ru` (без слэша в конце).
 * На Vercel при отсутствии переменной часто хватает `VERCEL_URL`.
 * Если env не заданы — используется прежний канонический origin (как раньше при захардкоженном URL).
 */
export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, '')
  if (fromEnv) return fromEnv

  const vercel = process.env.VERCEL_URL?.trim().replace(/^https?:\/\//, '')
  if (vercel) return `https://${vercel}`

  return 'https://prazdnikiperm.ru'
}

/**
 * Создание заказа — только бэкенд (Railway/Nest). На static hosting нет POST /api/orders на домене сайта.
 * В разработке по умолчанию ходим в локальный API на `localhost:3001`.
 * В проде задайте `NEXT_PUBLIC_ORDER_API_URL` в панели хостинга.
 */
const defaultOrderApiUrl =
  process.env.NODE_ENV === 'development'
    ? 'http://localhost:3001/api/orders'
    : 'https://permdedmoroz-production.up.railway.app/api/orders'

export const ORDER_API_URL =
  process.env.NEXT_PUBLIC_ORDER_API_URL?.trim() || defaultOrderApiUrl
