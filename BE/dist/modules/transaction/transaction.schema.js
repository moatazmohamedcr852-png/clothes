"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createTransactionSchema = void 0;
const zod_1 = require("zod");
const validation_1 = require("../../utils/common/validation");
exports.createTransactionSchema = zod_1.z.object({
    name: (0, validation_1.safeString)(3),
    email: zod_1.z.string().email("Invalid email address"),
    phoneNumber: (0, validation_1.safeString)(11),
    city: (0, validation_1.safeString)(2),
    address: (0, validation_1.safeString)(10),
    paymentMethod: zod_1.z.enum(["cash", "visa"]),
    totalPrice: zod_1.z.number().positive("Total price must be positive"),
    products: zod_1.z
        .record(zod_1.z.string(), zod_1.z.object({
        quantity: zod_1.z.number().int().positive("Quantity must be positive integer"),
        size: zod_1.z.string().optional()
    }))
        .refine((val) => Object.keys(val).length > 0, {
        message: "Products cannot be empty",
    }),
    status: zod_1.z.boolean().optional(),
});
//# sourceMappingURL=transaction.schema.js.map