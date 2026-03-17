import { IsString, IsEmail, IsOptional, IsDateString, IsNumber, Min, Max } from 'class-validator'
import { Transform } from 'class-transformer'

export class CreateOrderDto {
  @IsString()
  clientName: string

  @IsString()
  clientPhone: string

  @IsOptional()
  @IsEmail()
  clientEmail?: string

  @IsDateString()
  eventDate: string

  @IsString()
  eventTime: string

  @IsString()
  eventAddress: string

  @IsString()
  eventType: string

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(18)
  @Transform(({ value }) => (value ? parseInt(value) : null))
  childAge?: number

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(100)
  @Transform(({ value }) => (value ? parseInt(value) : null))
  guestCount?: number

  @IsOptional()
  @IsString()
  specialRequests?: string
}
