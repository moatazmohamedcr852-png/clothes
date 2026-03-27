"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
// import { config } from "dotenv"
const console_1 = require("console");
const app_controller_1 = require("./app.controller");
const dev_env_1 = require("./config/dev.env");
const offer_cron_1 = require("./modules/admin/offer.cron");
const app = (0, express_1.default)();
const port = dev_env_1.devConfig.PORT;
// Start background jobs
(0, offer_cron_1.scheduleOfferExpiry)();
// Register routes and middleware BEFORE listening
(0, app_controller_1.bootstrap)(app, express_1.default);
app.listen(port, () => {
    (0, console_1.log)("application is running on port", port);
});
//# sourceMappingURL=index.js.map