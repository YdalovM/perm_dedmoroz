export declare enum OrderStatus {
    NEW = "new",
    CONFIRMED = "confirmed",
    IN_PROGRESS = "in_progress",
    COMPLETED = "completed",
    CANCELLED = "cancelled"
}
export declare class Order {
    id: string;
    clientName: string;
    clientPhone: string;
    clientEmail: string;
    eventDate: Date;
    eventTime: string;
    eventAddress: string;
    eventType: string;
    childAge: number;
    guestCount: number;
    specialRequests: string;
    status: OrderStatus;
    estimatedPrice: number;
    adminNotes: string;
    createdAt: Date;
    updatedAt: Date;
}
