import { z } from 'zod';

export const createProductSchema = z.object({
    name: z.string().min(1, 'Product name is required'),
    sku: z.string()
        .min(1, 'SKU is required')
        .regex(/^[A-Z0-9-]+$/, 'SKU must be uppercase alphanumeric with dashes'),
    price: z.coerce.number().positive('Price must be positive'),
    unitOfMeasure: z.string().min(1, 'Unit is required'),
    reorderLevel: z.coerce.number().min(0, 'Min qty cannot be negative'),
    categoryId: z.string().nullable().optional(),
});

export type CreateProductInput = z.infer<typeof createProductSchema>;
