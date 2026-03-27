import { z } from 'zod';
export declare const createUserSchema: z.ZodObject<{
    name: z.ZodString;
    email: z.ZodString;
    phone: z.ZodString;
    password: z.ZodString;
}, z.core.$strip>;
export declare const loginUserSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
}, z.core.$strip>;
export declare const forgetPasswordEmailSchema: z.ZodObject<{
    email: z.ZodString;
}, z.core.$strip>;
export declare const otpVerficationSchema: z.ZodObject<{
    email: z.ZodString;
    otp: z.ZodString;
}, z.core.$strip>;
export declare const resetPasswordSchema: z.ZodObject<{
    newPassword: z.ZodString;
    email: z.ZodString;
    resetToken: z.ZodString;
}, z.core.$strip>;
//# sourceMappingURL=user.validation.d.ts.map