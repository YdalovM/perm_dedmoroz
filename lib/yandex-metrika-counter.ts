/**
 * Номер счётчика prazdnikiperm.ru. Переопределение: `NEXT_PUBLIC_YM_COUNTER_ID` при сборке.
 */
export const YANDEX_METRIKA_COUNTER_ID_DEFAULT = 108560536

export function resolveYandexMetrikaCounterId(): number {
  const raw = process.env.NEXT_PUBLIC_YM_COUNTER_ID
  if (raw === undefined || raw === '') {
    return YANDEX_METRIKA_COUNTER_ID_DEFAULT
  }
  const n = Number.parseInt(String(raw).trim(), 10)
  if (!Number.isFinite(n) || n <= 0) {
    return YANDEX_METRIKA_COUNTER_ID_DEFAULT
  }
  return n
}
