"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionRepository = void 0;
const abstract_repository_1 = require("../../DB/abstract.repository");
const transaction_model_1 = __importDefault(require("./transaction.model"));
class TransactionRepository extends abstract_repository_1.AbstractRepository {
    constructor() {
        super(transaction_model_1.default);
    }
    async getAllTransactions(filter, projection, options) {
        return await transaction_model_1.default.find(filter, projection, options);
    }
    async createTransaction(transactionData) {
        const transaction = await this.model.create(transactionData);
        return transaction.save();
    }
    async findById(id) {
        return this.model.findById(id).exec();
    }
}
exports.TransactionRepository = TransactionRepository;
//# sourceMappingURL=transaction.repository.js.map