import { z } from 'zod';

export const createDeliverySchema = z.object({
    customerName: z.string().min(1, 'Customer name is required'),
    warehouseId: z.string().min(1, 'Warehouse is required'),
    sourceLocationId: z.string().min(1, 'Source location is required'),
    items: z.array(
        z.object({
            productId: z.string().min(1, 'Product is required'),
            quantity: z.coerce.number().min(1, 'Quantity must be at least 1'),
        })
    ).min(1, 'At least one product is required'),
});

export type CreateDeliveryInput = z.infer<typeof createDeliverySchema>;
