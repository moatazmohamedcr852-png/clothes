import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../../utils/token";

export const adminAuth = (req: Request, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ success: false, message: "No token provided" });
        }
        const token = authHeader.split(" ")[1];
        if (!token) {
            return res.status(401).json({ success: false, message: "Malformed authorization header" });
        }

        const decoded: any = verifyToken(token);

        // Validate that this is an admin token, not a regular user token
        if (!decoded || decoded.role !== "admin") {
            return res.status(403).json({ success: false, message: "Access denied. Admin privileges required." });
        }

        (req as any).admin = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ success: false, message: "Invalid or expired token" });
    }
};
