import { NextFunction, Request, Response } from "express";
declare class UserService {
    private userRepository;
    private authRepository;
    private otpCache;
    constructor();
    getProfile: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    register: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    login: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    sendOtp: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    verifyOtp: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    resetPassword: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
}
declare const _default: UserService;
export default _default;
//# sourceMappingURL=user.service.d.ts.map