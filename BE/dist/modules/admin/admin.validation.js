"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateOrderStatusSchema = exports.createOfferSchema = exports.createProductSchema = exports.updateProductSchema = exports.adminLoginSchema = void 0;
const zod_1 = require("zod");
const validation_1 = require("../../utils/common/validation");
exports.adminLoginSchema = zod_1.z.object({
    email: zod_1.z.string().email("Invalid email address"),
    password: (0, validation_1.safeString)(1),
});
exports.updateProductSchema = zod_1.z.object({
    name: (0, validation_1.safeString)(1).optional(),
    price: zod_1.z.number().positive("Price must be positive").optional(),
    stock: zod_1.z.number().int().nonnegative("Stock must be 0 or greater").optional(),
    gender: zod_1.z.enum(["men", "women", "unisex"]).optional(),
});
exports.createProductSchema = zod_1.z.object({
    name: (0, validation_1.safeString)(1),
    price: zod_1.z.coerce.number().positive("Price must be positive"),
    stock: zod_1.z.coerce.number().int().nonnegative("Stock must be 0 or greater").default(0),
    gender: zod_1.z.enum(["men", "women", "unisex"]),
    category: (0, validation_1.safeString)(1),
    type: (0, validation_1.safeString)(1),
    description: (0, validation_1.safeString)(0).optional(),
    image: zod_1.z.string().optional(),
});
exports.createOfferSchema = zod_1.z.object({
    title: (0, validation_1.safeString)(1),
    category: (0, validation_1.safeString)(1),
    discountType: zod_1.z.enum(["percentage", "fixed"]),
    discountValue: zod_1.z.number().positive("Discount value must be positive"),
    startDate: zod_1.z.string().min(1, "Start date is required"),
    expiryDate: zod_1.z.string().min(1, "Expiry date is required"),
});
exports.updateOrderStatusSchema = zod_1.z.object({
    status: zod_1.z.boolean({ error: "Status is required" }),
});
//# sourceMappingURL=admin.validation.js.map