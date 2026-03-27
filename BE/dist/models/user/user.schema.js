"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
// import { devConfig } from "../../config/dev.env";
// import { sendEmail } from "../../utils/mailer";
const schema = new mongoose_1.Schema({
    // isVerified: {
    //     type: Boolean,
    //     default: false
    // },
    name: {
        type: String,
        required: true,
        minlength: 3,
        maxLength: 50,
        trim: true
    },
    // credentialsUpdatedAt: {
    //     type: Date,
    //     default: Date.now()
    // },
    email: {
        type: String,
        unique: true,
    },
    // userAgent: {
    //     type: String,
    //     enum: USER_AGENT,
    //     default: USER_AGENT.local,
    //     lowercase: true
    // },
    password: {
        type: String,
        required: function () {
            // if (this.userAgent == USER_AGENT.google) {
            //     return false;
            // }
            return true;
        }
    },
    phone: {
        type: String,
        length: 11
    },
    otp: {
        type: String,
    },
    otpExpiryDate: {
        type: Date,
        default: Date.now()
    },
}, { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } });
exports.default = schema;
//# sourceMappingURL=user.schema.js.map