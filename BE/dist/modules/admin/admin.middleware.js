"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminAuth = void 0;
const token_1 = require("../../utils/token");
const adminAuth = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ success: false, message: "No token provided" });
        }
        const token = authHeader.split(" ")[1];
        if (!token) {
            return res.status(401).json({ success: false, message: "Malformed authorization header" });
        }
        const decoded = (0, token_1.verifyToken)(token);
        // Validate that this is an admin token, not a regular user token
        if (!decoded || decoded.role !== "admin") {
            return res.status(403).json({ success: false, message: "Access denied. Admin privileges required." });
        }
        req.admin = decoded;
        next();
    }
    catch (err) {
        return res.status(401).json({ success: false, message: "Invalid or expired token" });
    }
};
exports.adminAuth = adminAuth;
//# sourceMappingURL=admin.middleware.js.map