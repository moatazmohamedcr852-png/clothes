import { Router } from "express";
import adminService from "./admin.service";
import { adminAuth } from "./admin.middleware";
import { validate } from "../../utils/middlewear";
import {
    adminLoginSchema,
    updateProductSchema,
    createProductSchema,
    createOfferSchema,
    updateOrderStatusSchema,
} from "./admin.validation";
import { upload } from "../../config/multer";

const router = Router();

// Public route — no auth needed
router.post("/login", validate(adminLoginSchema), adminService.login);

// All routes below this line require admin JWT
router.use(adminAuth);

router.post("/product", upload.single("image"), validate(createProductSchema), adminService.createProduct);
router.put("/product/:id", validate(updateProductSchema), adminService.updateProduct);
router.delete("/product/:id", adminService.deleteProduct);
router.get("/orders", adminService.getOrders);
router.get("/offers", adminService.getOffers);
router.post("/offer", validate(createOfferSchema), adminService.createOffer);
router.delete("/offer/:id", adminService.deleteOffer);
router.get("/stats", adminService.getDashboardStats);
router.put("/order/:id/status", validate(updateOrderStatusSchema), adminService.updateOrderStatus);

export default router;
