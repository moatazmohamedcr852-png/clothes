"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.safeString = void 0;
const zod_1 = require("zod");
// List of suspicious SQL keywords or characters
const forbiddenWords = ["select", "insert", "update", "delete", "drop", "truncate", "alter", "--", ";", "*"];
// Generic string validator to block SQL injections
const safeString = (minLength = 1) => zod_1.z
    .string()
    .trim()
    .min(minLength, `Must be at least ${minLength} characters`)
    .refine((val) => {
    const lower = val.toLowerCase();
    return !forbiddenWords.some(word => lower.includes(word));
}, { message: "Input contains forbidden characters or SQL keywords" });
exports.safeString = safeString;
//# sourceMappingURL=index.js.map