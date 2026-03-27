"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const offer_schema_1 = __importDefault(require("./offer.schema"));
const Offer = (0, mongoose_1.model)("Offer", offer_schema_1.default);
exports.default = Offer;
//# sourceMappingURL=offer.model.js.map