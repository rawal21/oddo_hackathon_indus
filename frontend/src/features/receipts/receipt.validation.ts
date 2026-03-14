import { z } from 'zod';

export const createReceiptSchema = z.object({
    supplierId: z.string().min(1, 'Supplier is required'),
    warehouseId: z.string().min(1, 'Warehouse is required'),
    targetLocationId: z.string().min(1, 'Target location is required'),
    items: z.array(
        z.object({
            productId: z.string().min(1, 'Product is required'),
            quantity: z.coerce.number().min(1, 'Quantity must be at least 1'),
        })
    ).min(1, 'At least one product is required'),
});

export type CreateReceiptInput = z.infer<typeof createReceiptSchema>;
