import { Repository } from 'typeorm';
import { Order, OrderStatus } from './entities/order.entity';
import { CreateOrderDto } from './dto/create-order.dto';
export declare class OrdersService {
    private ordersRepository;
    private readonly logger;
    constructor(ordersRepository: Repository<Order>);
    private sendMaxNotification;
    create(createOrderDto: CreateOrderDto): Promise<Order>;
    findAll(status?: OrderStatus): Promise<Order[]>;
    findOne(id: string): Promise<Order>;
    updateStatus(id: string, status: OrderStatus): Promise<Order>;
    updatePrice(id: string, price: number): Promise<Order>;
    addAdminNotes(id: string, notes: string): Promise<Order>;
    getStats(): Promise<{
        total: number;
        byStatus: {
            status: OrderStatus;
            count: number;
        }[];
        thisMonth: number;
    }>;
}
