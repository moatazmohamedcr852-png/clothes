import { NextFunction, Request, Response } from "express";
export declare class ProductService {
    private productRepository;
    private productFactory;
    constructor();
    getAllProducts: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    getProduct: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    addProduct: (req: Request, res: Response, next: NextFunction) => Promise<void>;
}
declare const _default: ProductService;
export default _default;
//# sourceMappingURL=product.service.d.ts.map