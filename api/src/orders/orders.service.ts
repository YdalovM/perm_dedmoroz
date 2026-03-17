import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { Order, OrderStatus } from './entities/order.entity'
import { CreateOrderDto } from './dto/create-order.dto'

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private ordersRepository: Repository<Order>
  ) {}

  async create(createOrderDto: CreateOrderDto): Promise<Order> {
    const order = this.ordersRepository.create({
      ...createOrderDto,
      eventDate: new Date(createOrderDto.eventDate),
    })

    return this.ordersRepository.save(order)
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
