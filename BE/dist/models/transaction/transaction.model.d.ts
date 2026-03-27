import { ITransaction } from "../../utils/common/interfaces/transaction";
declare const Transaction: import("mongoose").Model<ITransaction, {}, {}, {}, import("mongoose").Document<unknown, {}, ITransaction, {}, import("mongoose").DefaultSchemaOptions> & ITransaction & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, ITransaction>;
export default Transaction;
//# sourceMappingURL=transaction.model.d.ts.map