import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { TypeOrmModule } from '@nestjs/typeorm'
import { ServeStaticModule } from '@nestjs/serve-static'
import { join } from 'path'

import { GalleryModule } from './gallery/gallery.module'
import { ReviewsModule } from './reviews/reviews.module'
import { OrdersModule } from './orders/orders.module'

@Module({
  imports: [
    // Конфигурация
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // База данных SQLite
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: process.env.DATABASE_PATH || './database.sqlite',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, // В продакшене поменять на false
      logging: process.env.NODE_ENV === 'development',
    }),

    // Статические файлы (загруженные изображения)
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'uploads'),
      serveRoot: '/api/uploads',
    }),

    // Модули приложения
    GalleryModule,
    ReviewsModule,
    OrdersModule,
  ],
})
export class AppModule {}
