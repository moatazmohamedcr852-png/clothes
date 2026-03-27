import { Double } from "mongoose";
export interface IUser {
    name: string;
    phone: string;
    password: string;
    email: string;
    otp?: string;
    otpExpiryDate?: Date;
}
export interface IProduct {
    price: Double;
    originalPrice: Double;
    stock: number;
    image: string;
    category: string;
    type: string;
    gender: string;
    description: string;
    name: string;
}
export interface OtpRecord {
    otp: string;
    expiresAt: Date;
    verified: boolean;
    resetToken?: string | null;
}
export interface IOffer {
    title: string;
    category: string;
    discountType: 'percentage' | 'fixed';
    discountValue: number;
    startDate: Date;
    expiryDate: Date;
    isActive: boolean;
}
//# sourceMappingURL=index.d.ts.map