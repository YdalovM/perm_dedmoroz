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
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const order_entity_1 = require("./entities/order.entity");
let OrdersService = class OrdersService {
    constructor(ordersRepository) {
        this.ordersRepository = ordersRepository;
    }
    async create(createOrderDto) {
        const order = this.ordersRepository.create({
            ...createOrderDto,
            eventDate: new Date(createOrderDto.eventDate),
        });
        return this.ordersRepository.save(order);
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
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], OrdersService);
//# sourceMappingURL=orders.service.js.map