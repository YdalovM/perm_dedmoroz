import { NestFactory } from '@nestjs/core'
import { ValidationPipe } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { AppModule } from './app.module'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  const configService = app.get(ConfigService)
  const port = configService.get('PORT') || 3001
  const frontendUrl = configService.get('FRONTEND_URL') || 'http://localhost:3000'

  // CORS для фронтенда
  app.enableCors({
    origin: [
      frontendUrl,
      'http://localhost:3000',
      'https://prazdnikiperm.ru',
      'https://www.prazdnikiperm.ru',
    ],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    credentials: true,
  })

  // Глобальная валидация
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    })
  )

  // Префикс для всех роутов
  app.setGlobalPrefix('api')

  await app.listen(port)
  console.log(`🚀 API запущен на http://localhost:${port}/api`)
}

bootstrap()
