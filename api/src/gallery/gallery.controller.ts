import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  UploadedFile,
  Query,
  ParseFilePipe,
  MaxFileSizeValidator,
  FileTypeValidator,
} from '@nestjs/common'
import { FileInterceptor } from '@nestjs/platform-express'
import { diskStorage } from 'multer'
import { extname } from 'path'
import { v4 as uuidv4 } from 'uuid'
import type { Express } from 'express'

import { GalleryService } from './gallery.service'
import { CreateGalleryItemDto } from './dto/create-gallery-item.dto'
import { UpdateGalleryItemDto } from './dto/update-gallery-item.dto'
import { GalleryCategory } from './entities/gallery-item.entity'

@Controller('gallery')
export class GalleryController {
  constructor(private readonly galleryService: GalleryService) {}

  @Post()
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const uniqueName = `${uuidv4()}${extname(file.originalname)}`
          cb(null, uniqueName)
        },
      }),
    })
  )
  create(
    @Body() createGalleryItemDto: CreateGalleryItemDto,
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 10 * 1024 * 1024 }), // 10MB
          new FileTypeValidator({ fileType: /^image\/(jpeg|jpg|png|webp)$/ }),
        ],
      })
    )
    file: Express.Multer.File
  ) {
    return this.galleryService.create(createGalleryItemDto, file)
  }

  @Get()
  findAll(@Query('category') category?: GalleryCategory) {
    return this.galleryService.findAll(category)
  }

  @Get('categories')
  getCategories() {
    return this.galleryService.getCategories()
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.galleryService.findOne(id)
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateGalleryItemDto: UpdateGalleryItemDto) {
    return this.galleryService.update(id, updateGalleryItemDto)
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.galleryService.remove(id)
  }
}
