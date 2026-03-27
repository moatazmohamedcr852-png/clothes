"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendTelegramMessage = void 0;
const axios_1 = __importDefault(require("axios"));
const dev_env_1 = require("../../config/dev.env");
const sendTelegramMessage = async (text) => {
    const url = `https://api.telegram.org/bot${dev_env_1.devConfig.TELEGRAM_BOT_TOKEN}/sendMessage`;
    await axios_1.default.post(url, {
        chat_id: dev_env_1.devConfig.TELEGRAM_CHAT_ID,
        text,
        parse_mode: "HTML",
    });
};
exports.sendTelegramMessage = sendTelegramMessage;
//# sourceMappingURL=index.js.map