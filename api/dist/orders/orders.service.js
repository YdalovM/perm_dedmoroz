"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var OrdersService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const order_entity_1 = require("./entities/order.entity");
const EVENT_TYPE_LABELS = {
    birthday: 'День рождения',
    'new-year': 'Новогодняя программа',
    corporate: 'Корпоратив',
    maslenitsa: 'Масленица',
    graduation: 'Выпускной',
    other: 'Другое',
};
function cleanEnvValue(value) {
    if (value == null)
        return undefined;
    let v = value.trim();
    while ((v.startsWith('"') && v.endsWith('"')) ||
        (v.startsWith("'") && v.endsWith("'"))) {
        v = v.slice(1, -1).trim();
    }
    return v.length > 0 ? v : undefined;
}
let OrdersService = OrdersService_1 = class OrdersService {
    constructor(ordersRepository) {
        this.ordersRepository = ordersRepository;
        this.logger = new common_1.Logger(OrdersService_1.name);
    }
    async sendMaxNotification(order) {
        const token = cleanEnvValue(process.env.MAX_BOT_TOKEN);
        const chatId = cleanEnvValue(process.env.MAX_CHAT_ID);
        if (!token || !chatId) {
            this.logger.warn('MAX_BOT_TOKEN или MAX_CHAT_ID не заданы — уведомление пропущено');
            return;
        }
        if (!/^-?\d+$/.test(chatId)) {
            this.logger.error(`MAX_CHAT_ID должен быть числом (как в /updates), сейчас: ${chatId}`);
            return;
        }
        const eventDate = order.eventDate
            ? new Date(order.eventDate).toLocaleDateString('ru-RU')
            : '—';
        const text = [
            '📋 Новая заявка с сайта!',
            '',
            `Имя: ${order.clientName}`,
            `Телефон: ${order.clientPhone}`,
            `Тип: ${EVENT_TYPE_LABELS[order.eventType] ?? order.eventType}`,
            `Дата: ${eventDate} в ${order.eventTime}`,
            `Адрес: ${order.eventAddress}`,
            order.guestCount ? `Гостей: ${order.guestCount}` : '',
            order.specialRequests ? `Пожелания: ${order.specialRequests}` : '',
        ]
            .filter(Boolean)
            .join('\n');
        const useBearer = process.env.MAX_USE_BEARER_AUTH === '1';
        const bare = token.replace(/^bearer\s+/i, '');
        const authorization = useBearer || /^bearer\s+/i.test(token) ? `Bearer ${bare}` : token;
        const url = `https://platform-api.max.ru/messages?chat_id=${encodeURIComponent(chatId)}`;
        try {
            const res = await fetch(url, {
                method: 'POST',
                headers: {
                    Authorization: authorization,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ text }),
            });
            const bodyText = await res.text();
            if (!res.ok) {
                this.logger.error(`Max API POST /messages ${res.status}: ${bodyText}`);
                return;
            }
            this.logger.log(`Max: сообщение отправлено в chat_id=${chatId}, ответ: ${bodyText.slice(0, 300)}`);
        }
        catch (err) {
            this.logger.error('Ошибка сети при отправке в Max:', err);
        }
    }
    async create(createOrderDto) {
        const order = this.ordersRepository.create({
            ...createOrderDto,
            eventDate: new Date(createOrderDto.eventDate),
        });
        const saved = await this.ordersRepository.save(order);
        void this.sendMaxNotification(saved).catch((err) => {
            this.logger.error('sendMaxNotification:', err);
        });
        return saved;
    }
    async findAll(status) {
        const where = status ? { status } : {};
        return this.ordersRepository.find({
            where,
            order: { createdAt: 'DESC' },
        });
    }
    async findOne(id) {
        const order = await this.ordersRepository.findOne({ where: { id } });
        if (!order) {
            throw new common_1.NotFoundException(`Заказ с ID ${id} не найден`);
        }
        return order;
    }
    async updateStatus(id, status) {
        const order = await this.findOne(id);
        order.status = status;
        return this.ordersRepository.save(order);
    }
    async updatePrice(id, price) {
        const order = await this.findOne(id);
        order.estimatedPrice = price;
        return this.ordersRepository.save(order);
    }
    async addAdminNotes(id, notes) {
        const order = await this.findOne(id);
        order.adminNotes = notes;
        return this.ordersRepository.save(order);
    }
    async getStats() {
        const total = await this.ordersRepository.count();
        const byStatus = await this.ordersRepository
            .createQueryBuilder('order')
            .select('order.status', 'status')
            .addSelect('COUNT(*)', 'count')
            .groupBy('order.status')
            .getRawMany();
        const thisMonth = await this.ordersRepository
            .createQueryBuilder('order')
            .where('order.createdAt >= :startOfMonth', {
            startOfMonth: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
        })
            .getCount();
        return {
            total,
            byStatus: byStatus.map(row => ({
                status: row.status,
                count: parseInt(row.count),
            })),
            thisMonth,
        };
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = OrdersService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], OrdersService);
//# sourceMappingURL=orders.service.js.map