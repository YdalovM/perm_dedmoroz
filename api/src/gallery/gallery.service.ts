import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { unlink } from 'fs/promises'
import { join } from 'path'
import type { Express } from 'express'

import { GalleryItem, GalleryCategory } from './entities/gallery-item.entity'
import { CreateGalleryItemDto } from './dto/create-gallery-item.dto'
import { UpdateGalleryItemDto } from './dto/update-gallery-item.dto'

@Injectable()
export class GalleryService {
  constructor(
    @InjectRepository(GalleryItem)
    private galleryRepository: Repository<GalleryItem>
  ) {}

  async create(
    createGalleryItemDto: CreateGalleryItemDto,
    file: Express.Multer.File
  ): Promise<GalleryItem> {
    const galleryItem = this.galleryRepository.create({
      ...createGalleryItemDto,
      filename: file.filename,
      originalName: file.originalname,
      mimeType: file.mimetype,
      size: file.size,
    })

    return this.galleryRepository.save(galleryItem)
  }

  async findAll(category?: GalleryCategory): Promise<GalleryItem[]> {
    const query = this.galleryRepository
      .createQueryBuilder('item')
      .where('item.isActive = :isActive', { isActive: true })
      .orderBy('item.sortOrder', 'ASC')
      .addOrderBy('item.createdAt', 'DESC')

    if (category) {
      query.andWhere('item.category = :category', { category })
    }

    return query.getMany()
  }

  async findOne(id: string): Promise<GalleryItem> {
    const item = await this.galleryRepository.findOne({ where: { id } })
    if (!item) {
      throw new NotFoundException(`Элемент галереи с ID ${id} не найден`)
    }
    return item
  }

  async update(id: string, updateGalleryItemDto: UpdateGalleryItemDto): Promise<GalleryItem> {
    const item = await this.findOne(id)
    Object.assign(item, updateGalleryItemDto)
    return this.galleryRepository.save(item)
  }

  async remove(id: string): Promise<void> {
    const item = await this.findOne(id)

    // Удаляем файл с диска
    try {
      const filePath = join(process.cwd(), 'uploads', item.filename)
      await unlink(filePath)
    } catch (error) {
      console.warn(`Не удалось удалить файл ${item.filename}:`, error.message)
    }

    await this.galleryRepository.remove(item)
  }

  async getCategories(): Promise<{ category: GalleryCategory; count: number }[]> {
    const result = await this.galleryRepository
      .createQueryBuilder('item')
      .select('item.category', 'category')
      .addSelect('COUNT(*)', 'count')
      .where('item.isActive = :isActive', { isActive: true })
      .groupBy('item.category')
      .getRawMany()

    return result.map(row => ({
      category: row.category,
      count: parseInt(row.count),
    }))
  }
}
