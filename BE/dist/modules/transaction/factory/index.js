"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionFactory = void 0;
const entity_1 = require("../entity");
class TransactionFactory {
    async addProduct(transactionDTO) {
        const transaction = new entity_1.Transaction();
        transaction.name = transactionDTO.name;
        transaction.email = transactionDTO.email;
        transaction.phoneNumber = transactionDTO.phoneNumber;
        transaction.address = transactionDTO.address;
        transaction.products = transactionDTO.products;
        transaction.totalPrice = transactionDTO.totalPrice;
        transaction.paymentMethod = transactionDTO.paymentMethod;
        transaction.status = transactionDTO.status || false;
        return transaction;
    }
}
exports.TransactionFactory = TransactionFactory;
//# sourceMappingURL=index.js.map