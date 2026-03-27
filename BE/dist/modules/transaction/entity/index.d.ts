import { ObjectId } from "mongoose";
import { PAYMENT_METHID } from "../../../utils/common/enum";
export declare class Transaction {
    name: string;
    email: string;
    city: string;
    address: string;
    products: Record<string, {
        quantity: number;
        size?: string;
    }>;
    totalPrice: number;
    paymentMethod: PAYMENT_METHID;
    _id: ObjectId;
    status: boolean;
    phoneNumber: string;
}
//# sourceMappingURL=index.d.ts.map