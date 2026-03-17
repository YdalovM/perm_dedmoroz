import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { Review, ReviewType, EventType } from './entities/review.entity'
import { CreateReviewDto } from './dto/create-review.dto'

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review)
    private reviewsRepository: Repository<Review>
  ) {}

  async create(createReviewDto: CreateReviewDto): Promise<Review> {
    const review = this.reviewsRepository.create({
      ...createReviewDto,
      eventDate: createReviewDto.eventDate ? new Date(createReviewDto.eventDate) : null,
    })

    return this.reviewsRepository.save(review)
  }

  async findAll(filters?: {
    approved?: boolean
    type?: ReviewType
    eventType?: EventType
    featured?: boolean
    limit?: number
  }): Promise<Review[]> {
    const query = this.reviewsRepository
      .createQueryBuilder('review')
      .where('review.isActive = :isActive', { isActive: true })

    if (filters?.approved !== undefined) {
      query.andWhere('review.isApproved = :isApproved', { isApproved: filters.approved })
    }

    if (filters?.type) {
      query.andWhere('review.type = :type', { type: filters.type })
    }

    if (filters?.eventType) {
      query.andWhere('review.eventType = :eventType', { eventType: filters.eventType })
    }

    if (filters?.featured) {
      query.andWhere('review.isFeatured = :isFeatured', { isFeatured: filters.featured })
    }

    query
      .orderBy('review.isFeatured', 'DESC')
      .addOrderBy('review.helpfulCount', 'DESC')
      .addOrderBy('review.createdAt', 'DESC')

    if (filters?.limit) {
      query.limit(filters.limit)
    }

    return query.getMany()
  }

  async findOne(id: string): Promise<Review> {
    const review = await this.reviewsRepository.findOne({ where: { id } })
    if (!review) {
      throw new NotFoundException(`Отзыв с ID ${id} не найден`)
    }
    return review
  }

  async approve(id: string): Promise<Review> {
    const review = await this.findOne(id)
    review.isApproved = true
    return this.reviewsRepository.save(review)
  }

  async toggleFeatured(id: string): Promise<Review> {
    const review = await this.findOne(id)
    review.isFeatured = !review.isFeatured
    return this.reviewsRepository.save(review)
  }

  async markHelpful(id: string): Promise<Review> {
    const review = await this.findOne(id)
    review.helpfulCount += 1
    return this.reviewsRepository.save(review)
  }

  async remove(id: string): Promise<void> {
    const review = await this.findOne(id)
    await this.reviewsRepository.remove(review)
  }

  async getStats(): Promise<{
    total: number
    approved: number
    averageRating: number
    byType: { type: ReviewType; count: number }[]
    byEventType: { eventType: EventType; count: number }[]
    averageDetailedRatings: {
      entertainment: number
      professionalism: number
      punctuality: number
      creativity: number
      communication: number
    }
    topTags: { tag: string; count: number }[]
    topEmotions: { emotion: string; count: number }[]
  }> {
    const [total, approved, ratingResult] = await Promise.all([
      this.reviewsRepository.count({ where: { isActive: true } }),
      this.reviewsRepository.count({ where: { isActive: true, isApproved: true } }),
      this.reviewsRepository
        .createQueryBuilder('review')
        .select('AVG(review.rating)', 'average')
        .where('review.isActive = :isActive', { isActive: true })
        .andWhere('review.isApproved = :isApproved', { isApproved: true })
        .getRawOne(),
    ])

    // Статистика по типам
    const byType = await this.reviewsRepository
      .createQueryBuilder('review')
      .select('review.type', 'type')
      .addSelect('COUNT(*)', 'count')
      .where('review.isActive = :isActive', { isActive: true })
      .andWhere('review.isApproved = :isApproved', { isApproved: true })
      .groupBy('review.type')
      .getRawMany()

    // Статистика по типам событий
    const byEventType = await this.reviewsRepository
      .createQueryBuilder('review')
      .select('review.eventType', 'eventType')
      .addSelect('COUNT(*)', 'count')
      .where('review.isActive = :isActive', { isActive: true })
      .andWhere('review.isApproved = :isApproved', { isApproved: true })
      .andWhere('review.eventType IS NOT NULL')
      .groupBy('review.eventType')
      .getRawMany()

    // Средние детальные оценки
    const detailedRatings = await this.reviewsRepository
      .createQueryBuilder('review')
      .select([
        'AVG(review.entertainmentRating) as entertainment',
        'AVG(review.professionalismRating) as professionalism',
        'AVG(review.punctualityRating) as punctuality',
        'AVG(review.creativityRating) as creativity',
        'AVG(review.communicationRating) as communication',
      ])
      .where('review.isActive = :isActive', { isActive: true })
      .andWhere('review.isApproved = :isApproved', { isApproved: true })
      .getRawOne()

    // Популярные теги и эмоции
    const reviews = await this.reviewsRepository.find({
      where: { isActive: true, isApproved: true },
      select: ['tags', 'emotions'],
    })

    const tagCounts = new Map<string, number>()
    const emotionCounts = new Map<string, number>()

    reviews.forEach(review => {
      review.tags?.forEach(tag => {
        tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1)
      })
      review.emotions?.forEach(emotion => {
        emotionCounts.set(emotion, (emotionCounts.get(emotion) || 0) + 1)
      })
    })

    const topTags = Array.from(tagCounts.entries())
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10)

    const topEmotions = Array.from(emotionCounts.entries())
      .map(([emotion, count]) => ({ emotion, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10)

    return {
      total,
      approved,
      averageRating: parseFloat(ratingResult?.average || '0'),
      byType: byType.map(row => ({
        type: row.type,
        count: parseInt(row.count),
      })),
      byEventType: byEventType.map(row => ({
        eventType: row.eventType,
        count: parseInt(row.count),
      })),
      averageDetailedRatings: {
        entertainment: parseFloat(detailedRatings?.entertainment || '0'),
        professionalism: parseFloat(detailedRatings?.professionalism || '0'),
        punctuality: parseFloat(detailedRatings?.punctuality || '0'),
        creativity: parseFloat(detailedRatings?.creativity || '0'),
        communication: parseFloat(detailedRatings?.communication || '0'),
      },
      topTags,
      topEmotions,
    }
  }

  async getFeatured(limit = 3): Promise<Review[]> {
    return this.reviewsRepository.find({
      where: { isActive: true, isApproved: true, isFeatured: true },
      order: { helpfulCount: 'DESC', createdAt: 'DESC' },
      take: limit,
    })
  }

  async getByEventType(eventType: EventType, limit = 5): Promise<Review[]> {
    return this.reviewsRepository.find({
      where: { isActive: true, isApproved: true, eventType },
      order: { rating: 'DESC', helpfulCount: 'DESC' },
      take: limit,
    })
  }
}
