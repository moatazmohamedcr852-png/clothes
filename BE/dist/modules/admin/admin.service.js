"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dev_env_1 = require("../../config/dev.env");
const token_1 = require("../../utils/token");
const product_repository_1 = require("../../models/product/product.repository");
const transaction_repository_1 = require("../../models/transaction/transaction.repository");
const offer_repository_1 = require("../../models/offer/offer.repository");
const product_model_1 = __importDefault(require("../../models/product/product.model"));
const transaction_model_1 = __importDefault(require("../../models/transaction/transaction.model"));
const offer_helpers_1 = require("./offer.helpers");
const cloudinary_1 = __importDefault(require("../../config/cloudinary"));
class AdminService {
    productRepository = new product_repository_1.ProductRepository();
    transactionRepository = new transaction_repository_1.TransactionRepository();
    offerRepository = new offer_repository_1.OfferRepository();
    // ========== AUTH ==========
    login = async (req, res, next) => {
        try {
            const { email, password } = req.body;
            if (!email || !password) {
                return res.status(400).json({ success: false, message: "Email and password are required" });
            }
            if (email !== dev_env_1.devConfig.ADMIN_EMAIL || password !== dev_env_1.devConfig.ADMIN_PASSWORD) {
                return res.status(401).json({ success: false, message: "Invalid admin credentials" });
            }
            const token = (0, token_1.generateToken)({ email, role: "admin" }, undefined, { expiresIn: "24h" });
            return res.status(200).json({
                success: true,
                message: "Admin login successful",
                token,
                data: { name: "Admin", email },
            });
        }
        catch (err) {
            next(err);
        }
    };
    // ========== PRODUCTS ==========
    createProduct = async (req, res, next) => {
        try {
            const { name, price, stock, gender, category, type, description } = req.body;
            const photo = req.file;
            let secure_url = "";
            if (photo) {
                const uploadResult = await cloudinary_1.default.uploader.upload(photo.path, {
                    folder: `apple-store/${category}/${type}`
                });
                secure_url = uploadResult.secure_url;
            }
            else if (req.body.image) {
                secure_url = req.body.image;
            }
            else {
                return res.status(400).json({ success: false, message: "Product image is required" });
            }
            const originalPrice = Number(price);
            // Automatically discount the item if an offer is currently running for this category
            const discountedPrice = await offer_helpers_1.OfferHelper.calculatePriceWithActiveOffers(category, originalPrice);
            const product = await this.productRepository.create({
                name,
                originalPrice,
                price: discountedPrice,
                stock: stock !== undefined ? Number(stock) : 0,
                gender,
                category,
                type,
                description: description || "",
                image: secure_url
            });
            return res.status(201).json({
                success: true,
                message: "Product created successfully",
                data: product,
            });
        }
        catch (err) {
            next(err);
        }
    };
    updateProduct = async (req, res, next) => {
        try {
            const id = req.params.id;
            const { name, price, stock, gender } = req.body;
            const product = await this.productRepository.findById(id);
            if (!product) {
                return res.status(404).json({ success: false, message: "Product not found" });
            }
            const updateData = {};
            if (name !== undefined)
                updateData.name = name;
            if (price !== undefined) {
                // The price from the frontend is the original price
                const originalPrice = Number(price);
                updateData.originalPrice = originalPrice;
                // Calculate if there's an active offer
                updateData.price = await offer_helpers_1.OfferHelper.calculatePriceWithActiveOffers(product.category, originalPrice);
            }
            if (stock !== undefined)
                updateData.stock = Number(stock);
            if (gender !== undefined)
                updateData.gender = gender;
            const updated = await this.productRepository.update(id, updateData);
            return res.status(200).json({
                success: true,
                message: "Product updated successfully",
                data: updated,
            });
        }
        catch (err) {
            next(err);
        }
    };
    deleteProduct = async (req, res, next) => {
        try {
            const id = req.params.id;
            const product = await this.productRepository.findById(id);
            if (!product) {
                return res.status(404).json({ success: false, message: "Product not found" });
            }
            await this.productRepository.deleteById(id);
            return res.status(200).json({
                success: true,
                message: "Product deleted successfully",
            });
        }
        catch (err) {
            next(err);
        }
    };
    // ========== ORDERS ==========
    getOrders = async (req, res, next) => {
        try {
            const transactions = await this.transactionRepository.getAllTransactions({}, {}, { sort: { createdAt: -1 } });
            // Populate product names for each transaction
            const orders = await Promise.all(transactions.map(async (t) => {
                const productsMap = t.products instanceof Map ? t.products : new Map(Object.entries(t.products || {}));
                const productsArr = [];
                for (const [key, value] of productsMap.entries()) {
                    const productId = key.split("_")[0];
                    const info = typeof value === "object" && value !== null ? value : { quantity: value };
                    const product = await this.productRepository.findById(productId);
                    productsArr.push({
                        name: product ? product.name : "Unknown Product",
                        quantity: info.quantity ?? info,
                    });
                }
                return {
                    _id: t._id,
                    name: t.name,
                    email: t.email,
                    phone: t.phoneNumber,
                    city: t.city,
                    address: t.address,
                    products: productsArr,
                    totalPrice: t.totalPrice,
                    status: t.status,
                    paymentMethod: t.paymentMethod,
                    createdAt: t.createdAt,
                };
            }));
            return res.status(200).json({
                success: true,
                data: orders,
            });
        }
        catch (err) {
            next(err);
        }
    };
    // ========== OFFERS ==========
    getOffers = async (req, res, next) => {
        try {
            const offers = await this.offerRepository.getAllOffers({}, {}, { sort: { createdAt: -1 } });
            return res.status(200).json({
                success: true,
                data: offers,
            });
        }
        catch (err) {
            next(err);
        }
    };
    createOffer = async (req, res, next) => {
        try {
            const { title, category, discountType, discountValue, startDate, expiryDate } = req.body;
            if (!title || !category || !discountType || discountValue === undefined || !startDate || !expiryDate) {
                return res.status(400).json({ success: false, message: "All fields are required" });
            }
            const offer = await this.offerRepository.create({
                title,
                category,
                discountType,
                discountValue: Number(discountValue),
                startDate: new Date(startDate),
                expiryDate: new Date(expiryDate),
                isActive: true,
            });
            // Apply offer to all products in the category
            await offer_helpers_1.OfferHelper.applyOfferToCategory(category, offer);
            return res.status(201).json({
                success: true,
                message: "Offer created successfully",
                data: offer,
            });
        }
        catch (err) {
            next(err);
        }
    };
    deleteOffer = async (req, res, next) => {
        try {
            const id = req.params.id;
            const offer = await this.offerRepository.findById(id);
            if (!offer) {
                return res.status(404).json({ success: false, message: "Offer not found" });
            }
            await this.offerRepository.deleteById(id);
            // Revert all products in the category (if no other offer is active)
            await offer_helpers_1.OfferHelper.revertOfferFromCategory(offer.category);
            return res.status(200).json({
                success: true,
                message: "Offer deleted successfully",
            });
        }
        catch (err) {
            next(err);
        }
    };
    // ========== DASHBOARD STATS ==========
    getDashboardStats = async (req, res, next) => {
        try {
            const totalProducts = await product_model_1.default.countDocuments();
            const totalOrders = await transaction_model_1.default.countDocuments();
            return res.status(200).json({
                success: true,
                data: { totalProducts, totalOrders },
            });
        }
        catch (err) {
            next(err);
        }
    };
    // ========== ORDER STATUS ==========
    updateOrderStatus = async (req, res, next) => {
        try {
            const id = req.params.id;
            const { status } = req.body;
            if (typeof status !== 'boolean') {
                return res.status(400).json({ success: false, message: "Status must be a boolean" });
            }
            const transaction = await this.transactionRepository.findById(id);
            if (!transaction) {
                return res.status(404).json({ success: false, message: "Order not found" });
            }
            await transaction_model_1.default.findByIdAndUpdate(id, { status });
            return res.status(200).json({
                success: true,
                message: `Order marked as ${status ? 'Completed' : 'Pending'}`,
            });
        }
        catch (err) {
            next(err);
        }
    };
}
exports.default = new AdminService();
//# sourceMappingURL=admin.service.js.map