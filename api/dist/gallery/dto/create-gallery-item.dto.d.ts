import { GalleryCategory } from '../entities/gallery-item.entity';
export declare class CreateGalleryItemDto {
    title: string;
    description?: string;
    category: GalleryCategory;
    isActive?: boolean;
    sortOrder?: number;
}
