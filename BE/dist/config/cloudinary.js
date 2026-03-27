"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const cloudinary_1 = require("cloudinary");
const dev_env_1 = require("./dev.env");
cloudinary_1.v2.config({
    cloud_name: dev_env_1.devConfig.CLOUD_NAME,
    api_key: dev_env_1.devConfig.API_KEY,
    api_secret: dev_env_1.devConfig.API_SECRET,
});
exports.default = cloudinary_1.v2;
//# sourceMappingURL=cloudinary.js.map