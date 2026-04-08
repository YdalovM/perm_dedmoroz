"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const configService = app.get(config_1.ConfigService);
    const port = configService.get('PORT') || 3001;
    const frontendUrl = configService.get('FRONTEND_URL') || 'http://localhost:3000';
    app.enableCors({
        origin: [
            frontendUrl,
            'http://localhost:3000',
            'https://prazdnikiperm.ru',
            'https://www.prazdnikiperm.ru',
        ],
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
        credentials: true,
    });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    app.setGlobalPrefix('api');
    await app.listen(port);
    console.log(`🚀 API запущен на http://localhost:${port}/api`);
}
bootstrap();
//# sourceMappingURL=main.js.map