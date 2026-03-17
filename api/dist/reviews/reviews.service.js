"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReviewsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const review_entity_1 = require("./entities/review.entity");
let ReviewsService = class ReviewsService {
    constructor(reviewsRepository) {
        this.reviewsRepository = reviewsRepository;
    }
    async create(createReviewDto) {
        const review = this.reviewsRepository.create({
            ...createReviewDto,
            eventDate: createReviewDto.eventDate ? new Date(createReviewDto.eventDate) : null,
        });
        return this.reviewsRepository.save(review);
    }
    async findAll(filters) {
        const query = this.reviewsRepository
            .createQueryBuilder('review')
            .where('review.isActive = :isActive', { isActive: true });
        if (filters?.approved !== undefined) {
            query.andWhere('review.isApproved = :isApproved', { isApproved: filters.approved });
        }
        if (filters?.type) {
            query.andWhere('review.type = :type', { type: filters.type });
        }
        if (filters?.eventType) {
            query.andWhere('review.eventType = :eventType', { eventType: filters.eventType });
        }
        if (filters?.featured) {
            query.andWhere('review.isFeatured = :isFeatured', { isFeatured: filters.featured });
        }
        query
            .orderBy('review.isFeatured', 'DESC')
            .addOrderBy('review.helpfulCount', 'DESC')
            .addOrderBy('review.createdAt', 'DESC');
        if (filters?.limit) {
            query.limit(filters.limit);
        }
        return query.getMany();
    }
    async findOne(id) {
        const review = await this.reviewsRepository.findOne({ where: { id } });
        if (!review) {
            throw new common_1.NotFoundException(`Отзыв с ID ${id} не найден`);
        }
        return review;
    }
    async approve(id) {
        const review = await this.findOne(id);
        review.isApproved = true;
        return this.reviewsRepository.save(review);
    }
    async toggleFeatured(id) {
        const review = await this.findOne(id);
        review.isFeatured = !review.isFeatured;
        return this.reviewsRepository.save(review);
    }
    async markHelpful(id) {
        const review = await this.findOne(id);
        review.helpfulCount += 1;
        return this.reviewsRepository.save(review);
    }
    async remove(id) {
        const review = await this.findOne(id);
        await this.reviewsRepository.remove(review);
    }
    async getStats() {
        const [total, approved, ratingResult] = await Promise.all([
            this.reviewsRepository.count({ where: { isActive: true } }),
            this.reviewsRepository.count({ where: { isActive: true, isApproved: true } }),
            this.reviewsRepository
                .createQueryBuilder('review')
                .select('AVG(review.rating)', 'average')
                .where('review.isActive = :isActive', { isActive: true })
                .andWhere('review.isApproved = :isApproved', { isApproved: true })
                .getRawOne(),
        ]);
        const byType = await this.reviewsRepository
            .createQueryBuilder('review')
            .select('review.type', 'type')
            .addSelect('COUNT(*)', 'count')
            .where('review.isActive = :isActive', { isActive: true })
            .andWhere('review.isApproved = :isApproved', { isApproved: true })
            .groupBy('review.type')
            .getRawMany();
        const byEventType = await this.reviewsRepository
            .createQueryBuilder('review')
            .select('review.eventType', 'eventType')
            .addSelect('COUNT(*)', 'count')
            .where('review.isActive = :isActive', { isActive: true })
            .andWhere('review.isApproved = :isApproved', { isApproved: true })
            .andWhere('review.eventType IS NOT NULL')
            .groupBy('review.eventType')
            .getRawMany();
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
            .getRawOne();
        const reviews = await this.reviewsRepository.find({
            where: { isActive: true, isApproved: true },
            select: ['tags', 'emotions'],
        });
        const tagCounts = new Map();
        const emotionCounts = new Map();
        reviews.forEach(review => {
            review.tags?.forEach(tag => {
                tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
            });
            review.emotions?.forEach(emotion => {
                emotionCounts.set(emotion, (emotionCounts.get(emotion) || 0) + 1);
            });
        });
        const topTags = Array.from(tagCounts.entries())
            .map(([tag, count]) => ({ tag, count }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 10);
        const topEmotions = Array.from(emotionCounts.entries())
            .map(([emotion, count]) => ({ emotion, count }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 10);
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
        };
    }
    async getFeatured(limit = 3) {
        return this.reviewsRepository.find({
            where: { isActive: true, isApproved: true, isFeatured: true },
            order: { helpfulCount: 'DESC', createdAt: 'DESC' },
            take: limit,
        });
    }
    async getByEventType(eventType, limit = 5) {
        return this.reviewsRepository.find({
            where: { isActive: true, isApproved: true, eventType },
            order: { rating: 'DESC', helpfulCount: 'DESC' },
            take: limit,
        });
    }
};
exports.ReviewsService = ReviewsService;
exports.ReviewsService = ReviewsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(review_entity_1.Review)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ReviewsService);
//# sourceMappingURL=reviews.service.js.map