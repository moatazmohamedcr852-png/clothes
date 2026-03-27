"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_service_1 = __importDefault(require("./user.service"));
const middlewear_1 = require("../../utils/middlewear");
const user_validation_1 = require("./user.validation");
const router = (0, express_1.Router)();
router.get("/profile", user_service_1.default.getProfile);
router.post("/register", (0, middlewear_1.validate)(user_validation_1.createUserSchema), user_service_1.default.register);
router.post("/login", (0, middlewear_1.validate)(user_validation_1.loginUserSchema), user_service_1.default.login);
router.post("/send-otp", (0, middlewear_1.validate)(user_validation_1.forgetPasswordEmailSchema), user_service_1.default.sendOtp);
router.post("/verify-otp", (0, middlewear_1.validate)(user_validation_1.otpVerficationSchema), user_service_1.default.verifyOtp);
router.post("/reset-password", (0, middlewear_1.validate)(user_validation_1.resetPasswordSchema), user_service_1.default.resetPassword);
exports.default = router;
//# sourceMappingURL=user.controller.js.map