"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductFactory = void 0;
const entity_1 = require("../entity");
class ProductFactory {
    async addProduct(addProductDTO) {
        const product = new entity_1.Product();
        product.price = addProductDTO.price;
        product.originalPrice = addProductDTO.price; // Store original price before any discount
        product.stock = addProductDTO.stock;
        product.image = addProductDTO.image;
        product.category = addProductDTO.category;
        product.type = addProductDTO.type;
        product.description = addProductDTO.description;
        product.name = addProductDTO.name;
        return product;
    }
}
exports.ProductFactory = ProductFactory;
//# sourceMappingURL=index.js.map