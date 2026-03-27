"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const product_service_1 = __importDefault(require("./product.service"));
const multer_1 = require("../../config/multer");
const router = (0, express_1.Router)();
router.post("/add-product", multer_1.upload.single("photo"), product_service_1.default.addProduct);
router.get("/get-all-products", product_service_1.default.getAllProducts);
router.get("/get-product/:id", product_service_1.default.getProduct);
exports.default = router;
//# sourceMappingURL=product.controller.js.map