import { Injectable, NotFoundException, Logger } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { Order, OrderStatus } from './entities/order.entity'
import { CreateOrderDto } from './dto/create-order.dto'

const EVENT_TYPE_LABELS: Record<string, string> = {
  birthday: 'День рождения',
  'new-year': 'Новогодняя программа',
  corporate: 'Корпоратив',
  maslenitsa: 'Масленица',
  graduation: 'Выпускной',
  other: 'Другое',
}

/** Убирает случайные кавычки из значений в Railway / .env */
function cleanEnvValue(value: string | undefined): string | undefined {
  if (value == null) return undefined
  let v = value.trim()
  while (
    (v.startsWith('"') && v.endsWith('"')) ||
    (v.startsWith("'") && v.endsWith("'"))
  ) {
    v = v.slice(1, -1).trim()
  }
  return v.length > 0 ? v : undefined
}

@Injectable()
export class OrdersService {
  private readonly logger = new Logger(OrdersService.name)

  constructor(
    @InjectRepository(Order)
    private ordersRepository: Repository<Order>
  ) {}

  private async sendMaxNotification(order: Order): Promise<void> {
    const token = cleanEnvValue(process.env.MAX_BOT_TOKEN)
    const chatId = cleanEnvValue(process.env.MAX_CHAT_ID)

    if (!token || !chatId) {
      this.logger.warn('MAX_BOT_TOKEN или MAX_CHAT_ID не заданы — уведомление пропущено')
      return
    }

    if (!/^-?\d+$/.test(chatId)) {
      this.logger.error(`MAX_CHAT_ID должен быть числом (как в /updates), сейчас: ${chatId}`)
      return
    }

    const eventDate = order.eventDate
      ? new Date(order.eventDate).toLocaleDateString('ru-RU')
      : '—'

    const text = [
      '📋 Новая заявка с сайта!',
      '',
      `Имя: ${order.clientName}`,
      `Телефон: ${order.clientPhone}`,
      `Тип: ${EVENT_TYPE_LABELS[order.eventType] ?? order.eventType}`,
      `Дата: ${eventDate} в ${order.eventTime}`,
      `Адрес: ${order.eventAddress}`,
      order.guestCount ? `Гостей: ${order.guestCount}` : '',
      order.specialRequests ? `Пожелания: ${order.specialRequests}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    // Как в рабочем curl к /updates: токен без префикса Bearer. Нужен Bearer — MAX_USE_BEARER_AUTH=1
    const useBearer = process.env.MAX_USE_BEARER_AUTH === '1'
    const bare = token.replace(/^bearer\s+/i, '')
    const authorization = useBearer || /^bearer\s+/i.test(token) ? `Bearer ${bare}` : token

    const url = `https://platform-api.max.ru/messages?chat_id=${encodeURIComponent(chatId)}`

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          Authorization: authorization,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      })
      const bodyText = await res.text()
      if (!res.ok) {
        this.logger.error(`Max API POST /messages ${res.status}: ${bodyText}`)
        return
      }
      this.logger.log(`Max: сообщение отправлено в chat_id=${chatId}, ответ: ${bodyText.slice(0, 300)}`)
    } catch (err) {
      this.logger.error('Ошибка сети при отправке в Max:', err)
    }
  }

  async create(createOrderDto: CreateOrderDto): Promise<Order> {
    const order = this.ordersRepository.create({
      ...createOrderDto,
      eventDate: new Date(createOrderDto.eventDate),
    })

    const saved = await this.ordersRepository.save(order)

    void this.sendMaxNotification(saved).catch((err) => {
      this.logger.error('sendMaxNotification:', err)
    })

    return saved
  }

  async findAll(status?: OrderStatus): Promise<Order[]> {
    const where = status ? { status } : {}
    return this.ordersRepository.find({
      where,
      order: { createdAt: 'DESC' },
    })
  }

  async findOne(id: string): Promise<Order> {
    const order = await this.ordersRepository.findOne({ where: { id } })
    if (!order) {
      throw new NotFoundException(`Заказ с ID ${id} не найден`)
    }
    return order
  }

  async updateStatus(id: string, status: OrderStatus): Promise<Order> {
    const order = await this.findOne(id)
    order.status = status
    return this.ordersRepository.save(order)
  }

  async updatePrice(id: string, price: number): Promise<Order> {
    const order = await this.findOne(id)
    order.estimatedPrice = price
    return this.ordersRepository.save(order)
  }

  async addAdminNotes(id: string, notes: string): Promise<Order> {
    const order = await this.findOne(id)
    order.adminNotes = notes
    return this.ordersRepository.save(order)
  }

  async getStats(): Promise<{
    total: number
    byStatus: { status: OrderStatus; count: number }[]
    thisMonth: number
  }> {
    const total = await this.ordersRepository.count()

    const byStatus = await this.ordersRepository
      .createQueryBuilder('order')
      .select('order.status', 'status')
      .addSelect('COUNT(*)', 'count')
      .groupBy('order.status')
      .getRawMany()

    const thisMonth = await this.ordersRepository
      .createQueryBuilder('order')
      .where('order.createdAt >= :startOfMonth', {
        startOfMonth: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
      })
      .getCount()

    return {
      total,
      byStatus: byStatus.map(row => ({
        status: row.status,
        count: parseInt(row.count),
      })),
      thisMonth,
    }
  }
}
