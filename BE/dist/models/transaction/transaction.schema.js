"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const enum_1 = require("../../utils/common/enum");
const transSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
    },
    city: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    phoneNumber: {
        type: String,
        required: true
    },
    products: {
        type: Map,
        of: new mongoose_1.Schema({
            quantity: {
                type: Number,
                required: true
            },
            size: {
                type: String
            }
        }, { _id: false }),
        required: true
    },
    totalPrice: {
        type: Number,
        required: true
    },
    paymentMethod: {
        type: String,
        enum: enum_1.PAYMENT_METHID,
        default: enum_1.PAYMENT_METHID.cash,
        required: true
    },
    status: {
        type: Boolean,
        default: false
    },
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});
exports.default = transSchema;
//# sourceMappingURL=transaction.schema.js.map