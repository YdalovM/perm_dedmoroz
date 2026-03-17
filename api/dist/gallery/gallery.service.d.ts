import { Repository } from 'typeorm';
import { GalleryItem, GalleryCategory } from './entities/gallery-item.entity';
import { CreateGalleryItemDto } from './dto/create-gallery-item.dto';
import { UpdateGalleryItemDto } from './dto/update-gallery-item.dto';
export declare class GalleryService {
    private galleryRepository;
    constructor(galleryRepository: Repository<GalleryItem>);
    create(createGalleryItemDto: CreateGalleryItemDto, file: Express.Multer.File): Promise<GalleryItem>;
    findAll(category?: GalleryCategory): Promise<GalleryItem[]>;
    findOne(id: string): Promise<GalleryItem>;
    update(id: string, updateGalleryItemDto: UpdateGalleryItemDto): Promise<GalleryItem>;
    remove(id: string): Promise<void>;
    getCategories(): Promise<{
        category: GalleryCategory;
        count: number;
    }[]>;
}
