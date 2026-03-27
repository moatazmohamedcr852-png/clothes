"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user_repository_1 = require("../../models/user/user.repository");
const factory_1 = require("./factory");
const Error_1 = require("../../utils/common/Error");
const hashing_1 = require("../../utils/hashing");
const email_1 = require("../../utils/email");
const otp_1 = require("../../utils/otp");
const dev_env_1 = require("../../config/dev.env");
const token_1 = require("../../utils/token");
/** Return only safe, non-sensitive user fields */
function sanitizeUser(user) {
    return {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
    };
}
class UserService {
    userRepository = new user_repository_1.UserRepository();
    authRepository = new factory_1.AuthFactoryService();
    otpCache = {};
    constructor() { }
    getProfile = async (req, res, next) => {
        res.json({ message: "done successfully", success: true });
    };
    register = async (req, res, next) => {
        try {
            const registerDTO = req.body;
            const userExistance = await this.userRepository.exist({ email: registerDTO.email });
            if (userExistance) {
                throw new Error_1.ConflictError("User already Exist");
            }
            const user = await this.authRepository.register(registerDTO);
            const createdUser = await this.userRepository.create(user);
            res.
                status(201).
                json({ message: "User created successfully", success: true, data: sanitizeUser(createdUser) });
        }
        catch (error) {
            next(error);
        }
    };
    login = async (req, res, next) => {
        try {
            const loginDTO = req.body;
            if (!loginDTO.email || !loginDTO.password) {
                throw new Error_1.ConflictError("Email and password are required");
            }
            const user = await this.userRepository.exist({ email: loginDTO.email });
            if (!user) {
                throw new Error_1.NotFoundError("User not found");
            }
            const isPasswordValid = await (0, hashing_1.comparePassword)(loginDTO.password, user.password);
            if (!isPasswordValid) {
                throw new Error_1.AuthorityError("Invalid credentials");
            }
            const accessToken = (0, token_1.generateToken)({ email: user.email, name: user.name }, undefined, { expiresIn: "59m" });
            res
                .status(200)
                .json({ message: "Login successful", success: true, data: sanitizeUser(user), token: accessToken });
        }
        catch (error) {
            next(error);
        }
    };
    sendOtp = async (req, res, next) => {
        try {
            const { email } = req.body;
            const user = await this.userRepository.exist({ email });
            if (!user) {
                throw new Error_1.NotFoundError("User not found");
            }
            const existingOtp = this.otpCache[email];
            const otp = (0, otp_1.generateOtp)();
            const expiresAt = (0, otp_1.generateExpiryDate)(2 * 60 * 1000);
            this.otpCache[email] = {
                otp,
                expiresAt,
                verified: false,
                resetToken: null,
            };
            await (0, email_1.sendEmail)({
                from: `'Apple-Store' <${dev_env_1.devConfig.EMAIL}>`,
                to: email,
                subject: "Your OTP for password reset",
                html: `
    <div style="
        font-family: Arial, sans-serif; 
        max-width: 600px; 
        margin: auto; 
        border: 2px solid #4CAF50; 
        border-radius: 10px; 
        padding: 20px; 
        background: #fdfde3;
    ">
        <h2 style="color: #4CAF50; text-align: center;">Apple-Store Password Reset</h2>
        <p style="font-size: 16px; color: #333;">Hello,</p>
        <p style="font-size: 16px; color: #333;">
            You requested to reset your password. Please use the OTP below to verify your email:
        </p>
        <div style="
            background-color: #FFEB3B; 
            color: #000; 
            font-size: 28px; 
            font-weight: bold; 
            text-align: center; 
            padding: 15px; 
            border-radius: 8px;
            margin: 20px 0;
        ">
            ${otp}
        </div>
        <p style="font-size: 14px; color: #555;">
            This OTP will expire in 2 minutes. If you did not request this, please ignore this email.
        </p>
        <p style="font-size: 16px; color: #333;">Thank you,<br /><strong>Apple-Store Team</strong></p>
    </div>
`
            });
            res.status(200).json({
                message: "OTP sent successfully",
                success: true,
            });
        }
        catch (error) {
            next(error);
        }
    };
    verifyOtp = async (req, res, next) => {
        try {
            const { email, otp } = req.body;
            const record = this.otpCache[email];
            if (!record) {
                return next(new Error_1.NotFoundError("OTP not found or expired"));
            }
            if (record.expiresAt < new Date()) {
                delete this.otpCache[email];
                return next(new Error_1.BadRequestError("OTP expired"));
            }
            if (record.verified) {
                return next(new Error_1.BadRequestError("OTP already used"));
            }
            if (record.otp !== otp.toString().trim()) {
                return next(new Error_1.AuthorityError("Invalid OTP"));
            }
            const resetToken = (0, token_1.generateToken)({ email, purpose: "reset-password" }, undefined, { expiresIn: "5m" });
            record.verified = true;
            record.resetToken = resetToken;
            record.otp = "USED";
            res.status(200).json({
                message: "OTP verified successfully",
                resetToken,
            });
        }
        catch (error) {
            next(error);
        }
    };
    resetPassword = async (req, res, next) => {
        try {
            const { email, newPassword, resetToken } = req.body;
            if (!email || !newPassword || !resetToken) {
                return res.status(400).json({
                    message: "Email, new password and reset token are required",
                });
            }
            const record = this.otpCache[email];
            if (!record ||
                record.verified !== true ||
                record.resetToken !== resetToken) {
                return res.status(403).json({
                    message: "Unauthorized password reset",
                });
            }
            const user = await this.userRepository.exist({ email });
            if (!user) {
                throw new Error_1.NotFoundError("User not found");
            }
            const hashedPassword = await (0, hashing_1.hashing)(newPassword);
            await this.userRepository.updated({ email }, { password: hashedPassword });
            delete this.otpCache[email];
            res.status(200).json({
                message: "Password changed successfully",
                success: true,
            });
        }
        catch (error) {
            next(error);
        }
    };
}
exports.default = new UserService;
//# sourceMappingURL=user.service.js.map