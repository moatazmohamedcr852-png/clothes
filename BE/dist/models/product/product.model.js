"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const product_schema_1 = __importDefault(require("../product/product.schema"));
const Product = (0, mongoose_1.model)("Product", product_schema_1.default);
exports.default = Product;
//# sourceMappingURL=product.model.js.map