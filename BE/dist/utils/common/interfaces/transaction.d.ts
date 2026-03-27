import { PAYMENT_METHID } from "../enum";
export interface ITransaction {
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
    status: boolean;
    phoneNumber: string;
}
//# sourceMappingURL=transaction.d.ts.map