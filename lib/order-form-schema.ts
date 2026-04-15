import { z } from 'zod'

const eventTypeValues = [
  'birthday',
  'new-year',
  'corporate',
  'maslenitsa',
  'graduation',
  'other',
] as const

/**
 * Валидация заявки перед отправкой на API (совпадает с полями формы и DTO бэкенда).
 */
export const orderFormSchema = z.object({
  clientName: z.string().trim().min(1, 'Укажите имя'),
  clientPhone: z.string().trim().min(5, 'Укажите телефон'),
  clientEmail: z.union([z.literal(''), z.string().email('Некорректный email')]),
  eventType: z.enum(eventTypeValues),
  eventDate: z.string().min(1, 'Выберите дату'),
  eventTime: z.string().min(1, 'Укажите время'),
  guestCount: z.number().int().min(1, 'Минимум 1 гость').max(100),
  childAge: z.number().int().min(0).max(18).optional(),
  eventAddress: z.string().trim().min(1, 'Укажите адрес'),
  specialRequests: z.string().trim().optional(),
})

export type OrderFormValues = z.infer<typeof orderFormSchema>
/** Состояние полей до валидации (например `eventType: ''` до выбора). */
export type OrderFormInput = z.input<typeof orderFormSchema>

/** Плоский объект ошибок по имени поля (первое сообщение). */
export function orderFormFieldErrors(
  err: z.ZodError
): Partial<Record<keyof OrderFormInput, string>> {
  const out: Partial<Record<keyof OrderFormInput, string>> = {}
  for (const issue of err.issues) {
    const key = issue.path[0]
    if (key !== undefined && typeof key === 'string' && !out[key as keyof OrderFormInput]) {
      out[key as keyof OrderFormInput] = issue.message
    }
  }
  return out
}
