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

@Injectable()
export class OrdersService {
  private readonly logger = new Logger(OrdersService.name)

  constructor(
    @InjectRepository(Order)
    private ordersRepository: Repository<Order>
  ) {}

  private async sendMaxNotification(order: Order): Promise<void> {
    const token = process.env.MAX_BOT_TOKEN?.trim()
    const chatId = process.env.MAX_CHAT_ID?.trim()

    if (!token || !chatId) {
      this.logger.warn('MAX_BOT_TOKEN или MAX_CHAT_ID не заданы — уведомление пропущено')
      return
    }

    const eventDate = order.eventDate
      ? new Date(order.eventDate).toLocaleDateString('ru-RU')
      : '—'

    const text = [
      '📋 **Новая заявка с сайта!**',
      '',
      `👤 **Имя:** ${order.clientName}`,
      `📞 **Телефон:** ${order.clientPhone}`,
      `🎉 **Тип:** ${EVENT_TYPE_LABELS[order.eventType] ?? order.eventType}`,
      `📅 **Дата:** ${eventDate} в ${order.eventTime}`,
      `📍 **Адрес:** ${order.eventAddress}`,
      order.guestCount ? `👥 **Гостей:** ${order.guestCount}` : '',
      order.specialRequests ? `💬 **Пожелания:** ${order.specialRequests}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    const chat_id = /^-?\d+$/.test(chatId) ? Number(chatId) : chatId
    const auth =
      token.toLowerCase().startsWith('bearer ') || process.env.MAX_AUTH_RAW === '1'
        ? token
        : `Bearer ${token}`

    try {
      const res = await fetch('https://platform-api.max.ru/messages', {
        method: 'POST',
        headers: {
          Authorization: auth,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id,
          text,
          format: 'markdown',
        }),
      })
      const bodyText = await res.text()
      if (!res.ok) {
        this.logger.error(`Max API ${res.status}: ${bodyText}`)
        return
      }
      this.logger.log(`Уведомление Max отправлено в chat_id=${chatId}`)
    } catch (err) {
      this.logger.error('Ошибка отправки в Max:', err)
    }
  }

  async create(createOrderDto: CreateOrderDto): Promise<Order> {
    const order = this.ordersRepository.create({
      ...createOrderDto,
      eventDate: new Date(createOrderDto.eventDate),
    })

    const saved = await this.ordersRepository.save(order)

    this.sendMaxNotification(saved).catch(() => null)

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
