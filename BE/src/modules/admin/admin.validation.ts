import { z } from "zod";
import { safeString } from "../../utils/common/validation";

export const adminLoginSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: safeString(1),
});

export const updateProductSchema = z.object({
    name: safeString(1).optional(),
    price: z.number().positive("Price must be positive").optional(),
    stock: z.number().int().nonnegative("Stock must be 0 or greater").optional(),
    gender: z.enum(["men", "women", "unisex"]).optional(),
});

export const createProductSchema = z.object({
    name: safeString(1),
    price: z.coerce.number().positive("Price must be positive"),
    stock: z.coerce.number().int().nonnegative("Stock must be 0 or greater").default(0),
    gender: z.enum(["men", "women", "unisex"]),
    category: safeString(1),
    type: safeString(1),
    description: safeString(0).optional(),
    image: z.string().optional(),
});

export const createOfferSchema = z.object({
    title: safeString(1),
    category: safeString(1),
    discountType: z.enum(["percentage", "fixed"]),
    discountValue: z.number().positive("Discount value must be positive"),
    startDate: z.string().min(1, "Start date is required"),
    expiryDate: z.string().min(1, "Expiry date is required"),
});

export const updateOrderStatusSchema = z.object({
    status: z.boolean({ error: "Status is required" }),
});
