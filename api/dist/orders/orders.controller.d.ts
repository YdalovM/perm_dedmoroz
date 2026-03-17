import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrderStatus } from './entities/order.entity';
export declare class OrdersController {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
    create(createOrderDto: CreateOrderDto): Promise<import("./entities/order.entity").Order>;
    findAll(status?: OrderStatus): Promise<import("./entities/order.entity").Order[]>;
    getStats(): Promise<{
        total: number;
        byStatus: {
            status: OrderStatus;
            count: number;
        }[];
        thisMonth: number;
    }>;
    findOne(id: string): Promise<import("./entities/order.entity").Order>;
    updateStatus(id: string, status: OrderStatus): Promise<import("./entities/order.entity").Order>;
    updatePrice(id: string, price: number): Promise<import("./entities/order.entity").Order>;
    addAdminNotes(id: string, notes: string): Promise<import("./entities/order.entity").Order>;
}
