import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { MulterModule } from '@nestjs/platform-express'

import { GalleryService } from './gallery.service'
import { GalleryController } from './gallery.controller'
import { GalleryItem } from './entities/gallery-item.entity'

@Module({
  imports: [
    TypeOrmModule.forFeature([GalleryItem]),
    MulterModule.register({
      dest: './uploads',
    }),
  ],
  controllers: [GalleryController],
  providers: [GalleryService],
  exports: [GalleryService],
})
export class GalleryModule {}
