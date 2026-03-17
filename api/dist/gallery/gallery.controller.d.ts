import { GalleryService } from './gallery.service';
import { CreateGalleryItemDto } from './dto/create-gallery-item.dto';
import { UpdateGalleryItemDto } from './dto/update-gallery-item.dto';
import { GalleryCategory } from './entities/gallery-item.entity';
export declare class GalleryController {
    private readonly galleryService;
    constructor(galleryService: GalleryService);
    create(createGalleryItemDto: CreateGalleryItemDto, file: Express.Multer.File): Promise<import("./entities/gallery-item.entity").GalleryItem>;
    findAll(category?: GalleryCategory): Promise<import("./entities/gallery-item.entity").GalleryItem[]>;
    getCategories(): Promise<{
        category: GalleryCategory;
        count: number;
    }[]>;
    findOne(id: string): Promise<import("./entities/gallery-item.entity").GalleryItem>;
    update(id: string, updateGalleryItemDto: UpdateGalleryItemDto): Promise<import("./entities/gallery-item.entity").GalleryItem>;
    remove(id: string): Promise<void>;
}
