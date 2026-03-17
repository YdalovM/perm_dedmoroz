import { ReviewType, EventType } from '../entities/review.entity';
export declare class CreateReviewDto {
    authorName: string;
    childName?: string;
    childAge?: number;
    content: string;
    rating: number;
    type?: ReviewType;
    eventType?: EventType;
    eventDate?: string;
    eventLocation?: string;
    videoUrl?: string;
    audioUrl?: string;
    photoUrls?: string[];
    emotions?: string[];
    tags?: string[];
    entertainmentRating?: number;
    professionalismRating?: number;
    punctualityRating?: number;
    creativityRating?: number;
    communicationRating?: number;
    isRecommended?: boolean;
    isRepeatClient?: boolean;
    favoriteCharacter?: string;
    suggestions?: string;
}
