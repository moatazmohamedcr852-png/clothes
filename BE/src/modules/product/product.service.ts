import { NextFunction, Request, Response } from "express";
import { ProductRepository } from "../../models/product/product.repository";
import { AddProductDTO } from "./product.dto";
import cloudinary from "../../config/cloudinary";
import { ProductFactory } from "./factory";
import { OfferHelper } from "../admin/offer.helpers";

export class ProductService {
    private productRepository = new ProductRepository();
    private productFactory = new ProductFactory();
    constructor() { }
    public getAllProducts = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dbProducts = await this.productRepository.getAllProducts({}, {}, {});
            const products = dbProducts.map(p => ({
                id: p._id,
                ...p.toObject()
            }));
            res.json({ message: "done successfully", data: products, success: true });
        } catch (error) {
            next(error);
        }
    }
    public getProduct = async (req: Request, res: Response, next: NextFunction) => {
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
        } catch (error) {
            next(error);
        }
    }
    public addProduct = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const addProductDTO: AddProductDTO = req.body;
            const photo = req.file;
            if (!photo) {
                res.status(400).json({ message: "photo is required", success: false });
                return;
            }
            const { secure_url, public_id } = await cloudinary.uploader.upload(photo.path, {
                folder: `apple-store/${addProductDTO.category}/${addProductDTO.type}`
            })
            addProductDTO.image = secure_url;
            const product = await this.productFactory.addProduct(addProductDTO);

            // Auto-apply active offers for this category
            product.price = await OfferHelper.calculatePriceWithActiveOffers(product.category, Number(product.originalPrice)) as any;

            const newProduct = await this.productRepository.create(product);
            res.json({ message: "product added successfully", data: newProduct, success: true });
        } catch (error) {
            next(error);
        }
    }
}
export default new ProductService;