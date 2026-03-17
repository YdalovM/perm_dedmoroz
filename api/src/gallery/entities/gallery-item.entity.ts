import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm'

export enum GalleryCategory {
  BIRTHDAY = 'birthday',
  NEW_YEAR = 'new_year',
  CORPORATE = 'corporate',
  WEDDING = 'wedding',
  OTHER = 'other',
}

@Entity('gallery_items')
export class GalleryItem {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column()
  title: string

  @Column({ nullable: true })
  description: string

  @Column()
  filename: string

  @Column()
  originalName: string

  @Column()
  mimeType: string

  @Column()
  size: number

  @Column({
    type: 'simple-enum',
    enum: GalleryCategory,
    default: GalleryCategory.OTHER,
  })
  category: GalleryCategory

  @Column({ default: true })
  isActive: boolean

  @Column({ default: 0 })
  sortOrder: number

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date
}
