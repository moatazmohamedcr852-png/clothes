"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validate = void 0;
const index_1 = require("../common/Error/index"); // عدّل المسار حسب مكانه
const validate = (schema) => (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
        return next(new index_1.BadRequestError("Validation failed", result.error.issues.map(issue => ({
            field: issue.path[0],
            message: issue.message
        }))));
    }
    req.body = result.data;
    next();
};
exports.validate = validate;
//# sourceMappingURL=index.js.map