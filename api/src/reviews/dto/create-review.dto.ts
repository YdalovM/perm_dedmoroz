import {
  IsString,
  IsOptional,
  IsNumber,
  Min,
  Max,
  IsDateString,
  IsEnum,
  IsArray,
  IsBoolean,
} from 'class-validator'
import { Transform } from 'class-transformer'
import { ReviewType, EventType } from '../entities/review.entity'

export class CreateReviewDto {
  @IsString()
  authorName: string

  @IsOptional()
  @IsString()
  childName?: string

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(18)
  @Transform(({ value }) => (value ? parseInt(value) : null))
  childAge?: number

  @IsString()
  content: string

  @IsNumber()
  @Min(1)
  @Max(5)
  @Transform(({ value }) => parseInt(value))
  rating: number

  @IsOptional()
  @IsEnum(ReviewType)
  type?: ReviewType = ReviewType.TEXT

  @IsOptional()
  @IsEnum(EventType)
  eventType?: EventType

  @IsOptional()
  @IsDateString()
  eventDate?: string

  @IsOptional()
  @IsString()
  eventLocation?: string

  // Медиа файлы
  @IsOptional()
  @IsString()
  videoUrl?: string

  @IsOptional()
  @IsString()
  audioUrl?: string

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  photoUrls?: string[]

  // Эмоции и теги
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  emotions?: string[]

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[]

  // Детальные оценки
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(5)
  @Transform(({ value }) => (value ? parseInt(value) : null))
  entertainmentRating?: number

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(5)
  @Transform(({ value }) => (value ? parseInt(value) : null))
  professionalismRating?: number

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(5)
  @Transform(({ value }) => (value ? parseInt(value) : null))
  punctualityRating?: number

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(5)
  @Transform(({ value }) => (value ? parseInt(value) : null))
  creativityRating?: number

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(5)
  @Transform(({ value }) => (value ? parseInt(value) : null))
  communicationRating?: number

  // Дополнительная информация
  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => value === 'true' || value === true)
  isRecommended?: boolean = false

  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => value === 'true' || value === true)
  isRepeatClient?: boolean = false

  @IsOptional()
  @IsString()
  favoriteCharacter?: string

  @IsOptional()
  @IsString()
  suggestions?: string
}
