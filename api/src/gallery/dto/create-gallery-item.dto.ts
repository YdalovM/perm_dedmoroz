import { IsString, IsOptional, IsEnum, IsBoolean, IsNumber } from 'class-validator'
import { Transform } from 'class-transformer'
import { GalleryCategory } from '../entities/gallery-item.entity'

export class CreateGalleryItemDto {
  @IsString()
  title: string

  @IsOptional()
  @IsString()
  description?: string

  @IsEnum(GalleryCategory)
  category: GalleryCategory

  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => value === 'true' || value === true)
  isActive?: boolean = true

  @IsOptional()
  @IsNumber()
  @Transform(({ value }) => parseInt(value))
  sortOrder?: number = 0
}
