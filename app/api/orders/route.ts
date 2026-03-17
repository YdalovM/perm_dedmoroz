import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

// Схема валидации заказа
const orderSchema = z.object({
  name: z.string().min(2, 'Имя должно содержать минимум 2 символа'),
  phone: z
    .string()
    .regex(
      /^(\+7|8)?[\s-]?\(?9\d{2}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}$/,
      'Некорректный номер телефона'
    ),
  email: z.string().email('Некорректный email').optional(),
  eventType: z.string().min(1, 'Выберите тип мероприятия'),
  eventDate: z.string().min(1, 'Укажите дату мероприятия'),
  eventTime: z.string().min(1, 'Укажите время мероприятия'),
  duration: z.number().min(1, 'Укажите продолжительность'),
  guestCount: z.number().min(1, 'Укажите количество гостей'),
  childAge: z.number().min(1).max(18).optional(),
  address: z.string().min(5, 'Укажите адрес проведения'),
  budget: z.string().optional(),
  specialRequests: z.string().optional(),
  source: z.string().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Валидация данных
    const validatedData = orderSchema.parse(body)

    // Здесь будет логика сохранения в базу данных
    // Пока что просто логируем и отправляем уведомление

    console.log('Новый заказ:', validatedData)

    // Отправка уведомления (в будущем - через email/telegram)
    await sendOrderNotification(validatedData)

    return NextResponse.json({
      success: true,
      message: 'Заказ успешно отправлен! Мы свяжемся с вами в течение часа.',
      orderId: generateOrderId(),
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          message: 'Ошибка валидации данных',
          errors: error.issues,
        },
        { status: 400 }
      )
    }

    console.error('Ошибка при создании заказа:', error)
    return NextResponse.json(
      {
        success: false,
        message: 'Произошла ошибка при отправке заказа. Попробуйте позже или позвоните нам.',
      },
      { status: 500 }
    )
  }
}

async function sendOrderNotification(orderData: any) {
  // Здесь будет отправка уведомления
  // Можно интегрировать с Telegram Bot API или email сервисом
  console.log('Отправка уведомления о заказе:', orderData.name)
}

function generateOrderId(): string {
  return `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}
