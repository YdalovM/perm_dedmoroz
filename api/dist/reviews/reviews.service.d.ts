import { Repository } from 'typeorm';
import { Review, ReviewType, EventType } from './entities/review.entity';
import { CreateReviewDto } from './dto/create-review.dto';
export declare class ReviewsService {
    private reviewsRepository;
    constructor(reviewsRepository: Repository<Review>);
    create(createReviewDto: CreateReviewDto): Promise<Review>;
    findAll(filters?: {
        approved?: boolean;
        type?: ReviewType;
        eventType?: EventType;
        featured?: boolean;
        limit?: number;
    }): Promise<Review[]>;
    findOne(id: string): Promise<Review>;
    approve(id: string): Promise<Review>;
    toggleFeatured(id: string): Promise<Review>;
    markHelpful(id: string): Promise<Review>;
    remove(id: string): Promise<void>;
    getStats(): Promise<{
        total: number;
        approved: number;
        averageRating: number;
        byType: {
            type: ReviewType;
            count: number;
        }[];
        byEventType: {
            eventType: EventType;
            count: number;
        }[];
        averageDetailedRatings: {
            entertainment: number;
            professionalism: number;
            punctuality: number;
            creativity: number;
            communication: number;
        };
        topTags: {
            tag: string;
            count: number;
        }[];
        topEmotions: {
            emotion: string;
            count: number;
        }[];
    }>;
    getFeatured(limit?: number): Promise<Review[]>;
    getByEventType(eventType: EventType, limit?: number): Promise<Review[]>;
}
