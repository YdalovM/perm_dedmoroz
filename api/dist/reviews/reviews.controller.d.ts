import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { ReviewType, EventType } from './entities/review.entity';
export declare class ReviewsController {
    private readonly reviewsService;
    constructor(reviewsService: ReviewsService);
    create(createReviewDto: CreateReviewDto): Promise<import("./entities/review.entity").Review>;
    findAll(approved?: string, type?: ReviewType, eventType?: EventType, featured?: string, limit?: string): Promise<import("./entities/review.entity").Review[]>;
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
    getFeatured(limit?: string): Promise<import("./entities/review.entity").Review[]>;
    getByEventType(eventType: EventType, limit?: string): Promise<import("./entities/review.entity").Review[]>;
    findOne(id: string): Promise<import("./entities/review.entity").Review>;
    approve(id: string): Promise<import("./entities/review.entity").Review>;
    toggleFeatured(id: string): Promise<import("./entities/review.entity").Review>;
    markHelpful(id: string): Promise<import("./entities/review.entity").Review>;
    remove(id: string): Promise<void>;
}
