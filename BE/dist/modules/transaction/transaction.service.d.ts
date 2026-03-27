import { NextFunction, Request, Response } from "express";
declare class TransactionService {
    private transactionRepository;
    private productRepository;
    getTransaction: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    createTransaction: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
}
declare const _default: TransactionService;
export default _default;
//# sourceMappingURL=transaction.service.d.ts.map