"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const enum_1 = require("../../utils/common/enum");
const schema = new mongoose_1.Schema({
    price: {
        type: mongoose_1.Schema.Types.Double,
        required: true
    },
    originalPrice: {
        type: mongoose_1.Schema.Types.Double,
        default: null,
    },
    stock: {
        type: Number,
    },
    image: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: false
    },
    category: {
        type: String,
        enum: Object.values(enum_1.PRODUCT_CATEGORY),
        required: true,
        default: enum_1.PRODUCT_CATEGORY.tops,
    },
    gender: {
        type: String,
        enum: Object.values(enum_1.PRODUCT_GENDER),
        required: true,
        default: enum_1.PRODUCT_GENDER.men,
    },
    type: {
        type: String,
        enum: Object.values(enum_1.PRODUCT_TYPE),
        required: true
    },
    name: {
        type: String,
        required: true
    },
});
exports.default = schema;
//# sourceMappingURL=product.schema.js.map