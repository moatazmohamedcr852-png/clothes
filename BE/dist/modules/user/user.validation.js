"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resetPasswordSchema = exports.otpVerficationSchema = exports.forgetPasswordEmailSchema = exports.loginUserSchema = exports.createUserSchema = void 0;
const zod_1 = require("zod");
const validation_1 = require("../../utils/common/validation");
exports.createUserSchema = zod_1.z.object({
    name: (0, validation_1.safeString)(2),
    email: zod_1.z.string().email("Invalid email address"),
    phone: (0, validation_1.safeString)(11),
    password: (0, validation_1.safeString)(8)
});
exports.loginUserSchema = zod_1.z.object({
    email: zod_1.z.string().email("Invalid email address"),
    password: (0, validation_1.safeString)(1)
});
exports.forgetPasswordEmailSchema = zod_1.z.object({
    email: zod_1.z.string().email("Invalid email address"),
});
exports.otpVerficationSchema = zod_1.z.object({
    email: zod_1.z.string().email("Invalid email address"),
    otp: (0, validation_1.safeString)(5),
});
exports.resetPasswordSchema = zod_1.z.object({
    newPassword: (0, validation_1.safeString)(8),
    email: zod_1.z.string().email("Invalid email address"),
    resetToken: zod_1.z.string(),
});
//# sourceMappingURL=user.validation.js.map