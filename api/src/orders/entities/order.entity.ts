import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm'

export enum OrderStatus {
  NEW = 'new',
  CONFIRMED = 'confirmed',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column()
  clientName: string

  @Column()
  clientPhone: string

  @Column({ nullable: true })
  clientEmail: string

  @Column()
  eventDate: Date

  @Column()
  eventTime: string

  @Column()
  eventAddress: string

  @Column()
  eventType: string

  @Column({ nullable: true })
  childAge: number

  @Column({ nullable: true })
  guestCount: number

  @Column('text', { nullable: true })
  specialRequests: string

  @Column({
    type: 'simple-enum',
    enum: OrderStatus,
    default: OrderStatus.NEW,
  })
  status: OrderStatus

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  estimatedPrice: number

  @Column('text', { nullable: true })
  adminNotes: string

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date
}
