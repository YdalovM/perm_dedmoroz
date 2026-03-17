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
exports.GalleryService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const promises_1 = require("fs/promises");
const path_1 = require("path");
const gallery_item_entity_1 = require("./entities/gallery-item.entity");
let GalleryService = class GalleryService {
    constructor(galleryRepository) {
        this.galleryRepository = galleryRepository;
    }
    async create(createGalleryItemDto, file) {
        const galleryItem = this.galleryRepository.create({
            ...createGalleryItemDto,
            filename: file.filename,
            originalName: file.originalname,
            mimeType: file.mimetype,
            size: file.size,
        });
        return this.galleryRepository.save(galleryItem);
    }
    async findAll(category) {
        const query = this.galleryRepository
            .createQueryBuilder('item')
            .where('item.isActive = :isActive', { isActive: true })
            .orderBy('item.sortOrder', 'ASC')
            .addOrderBy('item.createdAt', 'DESC');
        if (category) {
            query.andWhere('item.category = :category', { category });
        }
        return query.getMany();
    }
    async findOne(id) {
        const item = await this.galleryRepository.findOne({ where: { id } });
        if (!item) {
            throw new common_1.NotFoundException(`Элемент галереи с ID ${id} не найден`);
        }
        return item;
    }
    async update(id, updateGalleryItemDto) {
        const item = await this.findOne(id);
        Object.assign(item, updateGalleryItemDto);
        return this.galleryRepository.save(item);
    }
    async remove(id) {
        const item = await this.findOne(id);
        try {
            const filePath = (0, path_1.join)(process.cwd(), 'uploads', item.filename);
            await (0, promises_1.unlink)(filePath);
        }
        catch (error) {
            console.warn(`Не удалось удалить файл ${item.filename}:`, error.message);
        }
        await this.galleryRepository.remove(item);
    }
    async getCategories() {
        const result = await this.galleryRepository
            .createQueryBuilder('item')
            .select('item.category', 'category')
            .addSelect('COUNT(*)', 'count')
            .where('item.isActive = :isActive', { isActive: true })
            .groupBy('item.category')
            .getRawMany();
        return result.map(row => ({
            category: row.category,
            count: parseInt(row.count),
        }));
    }
};
exports.GalleryService = GalleryService;
exports.GalleryService = GalleryService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(gallery_item_entity_1.GalleryItem)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], GalleryService);
//# sourceMappingURL=gallery.service.js.map