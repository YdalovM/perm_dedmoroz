/** Канонический origin сайта (SEO, absolute OG при необходимости). */
export const SITE_URL = 'https://prazdnikiperm.ru' as const

/**
 * Создание заказа — только бэкенд (Railway/Nest). На static hosting нет POST /api/orders на домене сайта.
 * При сборке можно задать NEXT_PUBLIC_ORDER_API_URL в панели хостинга.
 */
export const ORDER_API_URL =
  process.env.NEXT_PUBLIC_ORDER_API_URL ??
  'https://permdedmoroz-production.up.railway.app/api/orders'
