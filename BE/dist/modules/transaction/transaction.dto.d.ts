import { PAYMENT_METHID } from "../../utils/common/enum";
export interface TransactionDTO {
    name: string;
    email: string;
    city: string;
    address: string;
    phoneNumber: string;
    products: Record<string, {
        quantity: number;
        size?: string;
    }>;
    totalPrice: number;
    paymentMethod: PAYMENT_METHID;
    status: boolean;
}
//# sourceMappingURL=transaction.dto.d.ts.map