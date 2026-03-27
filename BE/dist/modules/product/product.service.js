"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductService = void 0;
const product_repository_1 = require("../../models/product/product.repository");
const cloudinary_1 = __importDefault(require("../../config/cloudinary"));
const factory_1 = require("./factory");
const offer_helpers_1 = require("../admin/offer.helpers");
class ProductService {
    productRepository = new product_repository_1.ProductRepository();
    productFactory = new factory_1.ProductFactory();
    constructor() { }
    getAllProducts = async (req, res, next) => {
        try {
            const dbProducts = await this.productRepository.getAllProducts({}, {}, {});
            const products = dbProducts.map(p => ({
                id: p._id,
                ...p.toObject()
            }));
            res.json({ message: "done successfully", data: products, success: true });
        }
        catch (error) {
            next(error);
        }
    };
    getProduct = async (req, res, next) => {
        try {
            const id = req.params.id;
            if (!id || typeof id !== "string") {
                res.status(400).json({ message: "Product ID is required", success: false });
                return;
            }
            const product = await this.productRepository.findById(id);
            if (!product) {
                res.status(404).json({ message: "Product not found", success: false });
                return;
            }
            res.json({ message: "done successfully", data: { id: product._id, ...product.toObject() }, success: true });
        }
        catch (error) {
            next(error);
        }
    };
    addProduct = async (req, res, next) => {
        try {
            const addProductDTO = req.body;
            const photo = req.file;
            if (!photo) {
                res.status(400).json({ message: "photo is required", success: false });
                return;
            }
            const { secure_url, public_id } = await cloudinary_1.default.uploader.upload(photo.path, {
                folder: `apple-store/${addProductDTO.category}/${addProductDTO.type}`
            });
            addProductDTO.image = secure_url;
            const product = await this.productFactory.addProduct(addProductDTO);
            // Auto-apply active offers for this category
            product.price = await offer_helpers_1.OfferHelper.calculatePriceWithActiveOffers(product.category, Number(product.originalPrice));
            const newProduct = await this.productRepository.create(product);
            res.json({ message: "product added successfully", data: newProduct, success: true });
        }
        catch (error) {
            next(error);
        }
    };
}
exports.ProductService = ProductService;
exports.default = new ProductService;
//# sourceMappingURL=product.service.js.map