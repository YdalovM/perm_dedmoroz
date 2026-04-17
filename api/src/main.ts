import { NestFactory } from '@nestjs/core'
import { ValidationPipe } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { AppModule } from './app.module'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  const configService = app.get(ConfigService)
  const port = configService.get('PORT') || 3001
  const frontendUrl = configService.get('FRONTEND_URL') || 'http://localhost:3000'
  const frontendUrls = String(configService.get('FRONTEND_URLS') || '')
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean)

  const allowedOrigins = new Set([
    frontendUrl,
    ...frontendUrls,
    'http://localhost:3000',
    'http://localhost:3001',
    'https://prazdnikiperm.ru',
    'https://www.prazdnikiperm.ru',
  ])

  const isAllowedOrigin = (origin: string) => {
    if (allowedOrigins.has(origin)) return true
    if (/^http:\/\/localhost:\d+$/.test(origin)) return true
    if (/^http:\/\/127\.0\.0\.1:\d+$/.test(origin)) return true
    return false
  }

  // CORS для фронтенда
  app.enableCors({
    origin: (origin, callback) => {
      // `origin` может отсутствовать у curl/Postman/health-checks.
      if (!origin || isAllowedOrigin(origin)) {
        callback(null, true)
        return
      }

      callback(new Error(`CORS blocked for origin: ${origin}`), false)
    },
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
