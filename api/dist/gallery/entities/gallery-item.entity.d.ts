export declare enum GalleryCategory {
    BIRTHDAY = "birthday",
    NEW_YEAR = "new_year",
    CORPORATE = "corporate",
    WEDDING = "wedding",
    OTHER = "other"
}
export declare class GalleryItem {
    id: string;
    title: string;
    description: string;
    filename: string;
    originalName: string;
    mimeType: string;
    size: number;
    category: GalleryCategory;
    isActive: boolean;
    sortOrder: number;
    createdAt: Date;
    updatedAt: Date;
}
