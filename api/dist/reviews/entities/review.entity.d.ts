export declare enum ReviewType {
    TEXT = "text",
    VIDEO = "video",
    PHOTO = "photo",
    AUDIO = "audio"
}
export declare enum EventType {
    BIRTHDAY = "birthday",
    NEW_YEAR = "new_year",
    CORPORATE = "corporate",
    WEDDING = "wedding",
    GRADUATION = "graduation",
    OTHER = "other"
}
export declare class Review {
    id: string;
    authorName: string;
    authorPhoto: string;
    childName: string;
    childAge: number;
    content: string;
    rating: number;
    type: ReviewType;
    eventType: EventType;
    eventDate: Date;
    eventLocation: string;
    videoUrl: string;
    audioUrl: string;
    photoUrls: string[];
    emotions: string[];
    tags: string[];
    entertainmentRating: number;
    professionalismRating: number;
    punctualityRating: number;
    creativityRating: number;
    communicationRating: number;
    isRecommended: boolean;
    isRepeatClient: boolean;
    favoriteCharacter: string;
    suggestions: string;
    isApproved: boolean;
    isActive: boolean;
    isFeatured: boolean;
    helpfulCount: number;
    createdAt: Date;
    updatedAt: Date;
}
