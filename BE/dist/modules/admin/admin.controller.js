"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const admin_service_1 = __importDefault(require("./admin.service"));
const admin_middleware_1 = require("./admin.middleware");
const middlewear_1 = require("../../utils/middlewear");
const admin_validation_1 = require("./admin.validation");
const multer_1 = require("../../config/multer");
const router = (0, express_1.Router)();
// Public route — no auth needed
router.post("/login", (0, middlewear_1.validate)(admin_validation_1.adminLoginSchema), admin_service_1.default.login);
// All routes below this line require admin JWT
router.use(admin_middleware_1.adminAuth);
router.post("/product", multer_1.upload.single("image"), (0, middlewear_1.validate)(admin_validation_1.createProductSchema), admin_service_1.default.createProduct);
router.put("/product/:id", (0, middlewear_1.validate)(admin_validation_1.updateProductSchema), admin_service_1.default.updateProduct);
router.delete("/product/:id", admin_service_1.default.deleteProduct);
router.get("/orders", admin_service_1.default.getOrders);
router.get("/offers", admin_service_1.default.getOffers);
router.post("/offer", (0, middlewear_1.validate)(admin_validation_1.createOfferSchema), admin_service_1.default.createOffer);
router.delete("/offer/:id", admin_service_1.default.deleteOffer);
router.get("/stats", admin_service_1.default.getDashboardStats);
router.put("/order/:id/status", (0, middlewear_1.validate)(admin_validation_1.updateOrderStatusSchema), admin_service_1.default.updateOrderStatus);
exports.default = router;
//# sourceMappingURL=admin.controller.js.map