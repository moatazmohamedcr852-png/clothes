"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const transaction_service_1 = __importDefault(require("./transaction.service"));
const transaction_schema_1 = require("./transaction.schema");
const middlewear_1 = require("../../utils/middlewear");
const router = (0, express_1.Router)();
router.get("/trans", transaction_service_1.default.getTransaction);
router.post("/add", (0, middlewear_1.validate)(transaction_schema_1.createTransactionSchema), transaction_service_1.default.createTransaction);
exports.default = router;
//# sourceMappingURL=transaction.controller.js.map