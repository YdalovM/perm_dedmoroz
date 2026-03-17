import { Controller, Get, Post, Body, Param, Delete, Patch, Query } from '@nestjs/common'

import { ReviewsService } from './reviews.service'
import { CreateReviewDto } from './dto/create-review.dto'
import { ReviewType, EventType } from './entities/review.entity'

@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Post()
  create(@Body() createReviewDto: CreateReviewDto) {
    return this.reviewsService.create(createReviewDto)
  }

  @Get()
  findAll(
    @Query('approved') approved?: string,
    @Query('type') type?: ReviewType,
    @Query('eventType') eventType?: EventType,
    @Query('featured') featured?: string,
    @Query('limit') limit?: string
  ) {
    const filters = {
      approved: approved !== 'false',
      ...(type && { type }),
      ...(eventType && { eventType }),
      ...(featured === 'true' && { featured: true }),
      ...(limit && { limit: parseInt(limit) }),
    }
    return this.reviewsService.findAll(filters)
  }

  @Get('stats')
  getStats() {
    return this.reviewsService.getStats()
  }

  @Get('featured')
  getFeatured(@Query('limit') limit?: string) {
    const limitNum = limit ? parseInt(limit) : 3
    return this.reviewsService.getFeatured(limitNum)
  }

  @Get('by-event/:eventType')
  getByEventType(@Param('eventType') eventType: EventType, @Query('limit') limit?: string) {
    const limitNum = limit ? parseInt(limit) : 5
    return this.reviewsService.getByEventType(eventType, limitNum)
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.reviewsService.findOne(id)
  }

  @Patch(':id/approve')
  approve(@Param('id') id: string) {
    return this.reviewsService.approve(id)
  }

  @Patch(':id/featured')
  toggleFeatured(@Param('id') id: string) {
    return this.reviewsService.toggleFeatured(id)
  }

  @Patch(':id/helpful')
  markHelpful(@Param('id') id: string) {
    return this.reviewsService.markHelpful(id)
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.reviewsService.remove(id)
  }
}
