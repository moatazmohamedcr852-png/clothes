"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OfferRepository = void 0;
const abstract_repository_1 = require("../../DB/abstract.repository");
const offer_model_1 = __importDefault(require("./offer.model"));
class OfferRepository extends abstract_repository_1.AbstractRepository {
    constructor() {
        super(offer_model_1.default);
    }
    async getAllOffers(filter, projection, options) {
        return await offer_model_1.default.find(filter, projection, options);
    }
    async findById(id) {
        return this.model.findById(id).exec();
    }
    async deleteById(id) {
        return this.model.findByIdAndDelete(id).exec();
    }
    async update(id, updateData) {
        return this.model.findByIdAndUpdate(id, updateData).exec();
    }
}
exports.OfferRepository = OfferRepository;
//# sourceMappingURL=offer.repository.js.map