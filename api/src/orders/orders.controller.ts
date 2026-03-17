import { Controller, Get, Post, Body, Param, Patch, Query } from '@nestjs/common'

import { OrdersService } from './orders.service'
import { CreateOrderDto } from './dto/create-order.dto'
import { OrderStatus } from './entities/order.entity'

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  create(@Body() createOrderDto: CreateOrderDto) {
    return this.ordersService.create(createOrderDto)
  }

  @Get()
  findAll(@Query('status') status?: OrderStatus) {
    return this.ordersService.findAll(status)
  }

  @Get('stats')
  getStats() {
    return this.ordersService.getStats()
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ordersService.findOne(id)
  }

  @Patch(':id/status')
  updateStatus(@Param('id') id: string, @Body('status') status: OrderStatus) {
    return this.ordersService.updateStatus(id, status)
  }

  @Patch(':id/price')
  updatePrice(@Param('id') id: string, @Body('price') price: number) {
    return this.ordersService.updatePrice(id, price)
  }

  @Patch(':id/notes')
  addAdminNotes(@Param('id') id: string, @Body('notes') notes: string) {
    return this.ordersService.addAdminNotes(id, notes)
  }
}
