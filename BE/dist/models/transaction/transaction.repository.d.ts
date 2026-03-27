import { ProjectionType, QueryOptions } from "mongoose";
import { AbstractRepository } from "../../DB/abstract.repository";
import { ITransaction } from "../../utils/common/interfaces/transaction";
export declare class TransactionRepository extends AbstractRepository<ITransaction> {
    constructor();
    getAllTransactions(filter: Partial<ITransaction>, projection: ProjectionType<ITransaction>, options: QueryOptions<ITransaction>): Promise<(import("mongoose").Document<unknown, {}, ITransaction, {}, import("mongoose").DefaultSchemaOptions> & ITransaction & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    })[]>;
    createTransaction(transactionData: Partial<ITransaction>): Promise<import("mongoose").Document<unknown, {}, ITransaction, {}, import("mongoose").DefaultSchemaOptions> & ITransaction & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    findById(id: string): Promise<(import("mongoose").Document<unknown, {}, ITransaction, {}, import("mongoose").DefaultSchemaOptions> & ITransaction & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
//# sourceMappingURL=transaction.repository.d.ts.map