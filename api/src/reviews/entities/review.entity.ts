import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm'

export enum ReviewType {
  TEXT = 'text',
  VIDEO = 'video',
  PHOTO = 'photo',
  AUDIO = 'audio',
}

export enum EventType {
  BIRTHDAY = 'birthday',
  NEW_YEAR = 'new_year',
  CORPORATE = 'corporate',
  WEDDING = 'wedding',
  GRADUATION = 'graduation',
  OTHER = 'other',
}

@Entity('reviews')
export class Review {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column()
  authorName: string

  @Column({ nullable: true })
  authorPhoto: string

  @Column({ nullable: true })
  childName: string

  @Column({ nullable: true })
  childAge: number

  @Column('text')
  content: string

  @Column({ type: 'integer', default: 5 })
  rating: number

  @Column({
    type: 'simple-enum',
    enum: ReviewType,
    default: ReviewType.TEXT,
  })
  type: ReviewType

  @Column({
    type: 'simple-enum',
    enum: EventType,
    nullable: true,
  })
  eventType: EventType

  @Column({ nullable: true })
  eventDate: Date

  @Column({ nullable: true })
  eventLocation: string

  // Медиа файлы
  @Column({ nullable: true })
  videoUrl: string

  @Column({ nullable: true })
  audioUrl: string

  @Column('simple-array', { nullable: true })
  photoUrls: string[]

  // Эмоции и теги
  @Column('simple-array', { nullable: true })
  emotions: string[] // ['happy', 'excited', 'grateful', 'surprised']

  @Column('simple-array', { nullable: true })
  tags: string[] // ['профессионально', 'весело', 'креативно', 'пунктуально']

  // Оценки по категориям
  @Column({ type: 'integer', nullable: true })
  entertainmentRating: number // Развлекательная программа

  @Column({ type: 'integer', nullable: true })
  professionalismRating: number // Профессионализм

  @Column({ type: 'integer', nullable: true })
  punctualityRating: number // Пунктуальность

  @Column({ type: 'integer', nullable: true })
  creativityRating: number // Креативность

  @Column({ type: 'integer', nullable: true })
  communicationRating: number // Общение с детьми

  // Дополнительная информация
  @Column({ default: false })
  isRecommended: boolean // Рекомендует ли друзьям

  @Column({ default: false })
  isRepeatClient: boolean // Повторный клиент

  @Column({ nullable: true })
  favoriteCharacter: string // Любимый персонаж

  @Column('text', { nullable: true })
  suggestions: string // Предложения по улучшению

  // Модерация
  @Column({ default: false })
  isApproved: boolean

  @Column({ default: true })
  isActive: boolean

  @Column({ default: false })
  isFeatured: boolean // Избранный отзыв

  @Column({ default: 0 })
  helpfulCount: number // Количество "полезно"

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date
}
