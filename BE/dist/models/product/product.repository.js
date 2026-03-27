"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductRepository = void 0;
const abstract_repository_1 = require("../../DB/abstract.repository");
const product_model_1 = __importDefault(require("./product.model"));
class ProductRepository extends abstract_repository_1.AbstractRepository {
    constructor() {
        super(product_model_1.default);
    }
    async getAllProducts(filter, projection, options) {
        return await product_model_1.default.find(filter, projection, options);
    }
    async findById(id) {
        return this.model.findById(id).exec();
    }
    async update(id, updateData, options = { new: true }) {
        return this.model.findByIdAndUpdate(id, updateData, options).exec();
    }
    async deleteById(id) {
        return this.model.findByIdAndDelete(id).exec();
    }
}
exports.ProductRepository = ProductRepository;
//# sourceMappingURL=product.repository.js.map