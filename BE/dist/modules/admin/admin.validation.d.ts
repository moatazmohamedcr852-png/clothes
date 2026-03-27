import { z } from "zod";
export declare const adminLoginSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
}, z.core.$strip>;
export declare const updateProductSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    price: z.ZodOptional<z.ZodNumber>;
    stock: z.ZodOptional<z.ZodNumber>;
    gender: z.ZodOptional<z.ZodEnum<{
        men: "men";
        women: "women";
        unisex: "unisex";
    }>>;
}, z.core.$strip>;
export declare const createProductSchema: z.ZodObject<{
    name: z.ZodString;
    price: z.ZodCoercedNumber<unknown>;
    stock: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    gender: z.ZodEnum<{
        men: "men";
        women: "women";
        unisex: "unisex";
    }>;
    category: z.ZodString;
    type: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    image: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const createOfferSchema: z.ZodObject<{
    title: z.ZodString;
    category: z.ZodString;
    discountType: z.ZodEnum<{
        fixed: "fixed";
        percentage: "percentage";
    }>;
    discountValue: z.ZodNumber;
    startDate: z.ZodString;
    expiryDate: z.ZodString;
}, z.core.$strip>;
export declare const updateOrderStatusSchema: z.ZodObject<{
    status: z.ZodBoolean;
}, z.core.$strip>;
//# sourceMappingURL=admin.validation.d.ts.map