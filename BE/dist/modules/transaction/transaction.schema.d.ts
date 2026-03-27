import { z } from "zod";
export declare const createTransactionSchema: z.ZodObject<{
    name: z.ZodString;
    email: z.ZodString;
    phoneNumber: z.ZodString;
    city: z.ZodString;
    address: z.ZodString;
    paymentMethod: z.ZodEnum<{
        cash: "cash";
        visa: "visa";
    }>;
    totalPrice: z.ZodNumber;
    products: z.ZodRecord<z.ZodString, z.ZodObject<{
        quantity: z.ZodNumber;
        size: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    status: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export type CreateTransactionInput = z.infer<typeof createTransactionSchema>;
//# sourceMappingURL=transaction.schema.d.ts.map