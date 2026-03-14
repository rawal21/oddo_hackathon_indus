export interface IOrderItem {
    product: string;
    quantity: number;
    price: number; 
}

export interface IOrder {
    id?: string;
    userId: string;
    items: IOrderItem[];
    totalAmount: number;
    status: "pending" | "completed" | "cancelled";
    createdAt?: Date;
    updatedAt?: Date;
}
