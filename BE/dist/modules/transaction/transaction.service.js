"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const transaction_repository_1 = require("../../models/transaction/transaction.repository");
const Error_1 = require("../../utils/common/Error");
const product_repository_1 = require("../../models/product/product.repository"); // import your product repo
const dev_env_1 = require("../../config/dev.env");
const email_1 = require("../../utils/email");
const telegram_1 = require("../../utils/telegram");
class TransactionService {
    transactionRepository = new transaction_repository_1.TransactionRepository();
    productRepository = new product_repository_1.ProductRepository();
    getTransaction = async (req, res, next) => {
        res.json({ message: "done successfully", success: true });
    };
    createTransaction = async (req, res, next) => {
        try {
            const newTransaction = req.body;
            console.log('Received payload:', req.body);
            newTransaction.status = newTransaction.status ?? false;
            // Validate stock BEFORE creating the transaction record
            for (const key in newTransaction.products) {
                const productId = key.split("_")[0];
                const quantity = newTransaction.products[key].quantity;
                const product = await this.productRepository.findById(productId);
                if (!product) {
                    throw new Error_1.BadRequestError(`Product with ID ${productId} not found`);
                }
                if (product.stock < quantity) {
                    throw new Error_1.BadRequestError(`Not enough stock for ${product.name}`);
                }
            }
            // Stock is valid — now create the transaction
            const transaction = await this.transactionRepository.create(newTransaction);
            // Generate product list for email
            const productEntries = await Promise.all(Object.entries(newTransaction.products).map(async ([key, info]) => {
                const productId = key.split("_")[0]; // extract real ObjectId
                const product = await this.productRepository.findById(productId);
                if (!product)
                    return null;
                const sizeLabel = info.size ? ` (${info.size})` : '';
                return `<li>${product.name}${sizeLabel} × ${info.quantity}</li>`;
            }));
            const productListHtml = productEntries.filter(Boolean).join("");
            await (0, email_1.sendEmail)({
                from: `'Apple Store' <${dev_env_1.devConfig.EMAIL}>`,
                to: newTransaction.email,
                subject: "Order Confirmation - Apple Store",
                html: `
        <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e0e0e0; border-radius: 10px; overflow: hidden;">
            <div style="background-color: #000; padding: 20px; text-align: center;">
                <h1 style="color: #fff; margin: 0; font-size: 24px;">Order Confirmed</h1>
            </div>
            <div style="padding: 30px; color: #333;">
                <h2 style="margin-top: 0;">Hi ${newTransaction.name},</h2>
                <p>Thank you for shopping with us! Your order has been successfully placed.</p>
                <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
                    <thead>
                        <tr style="background-color: #f8f8f8;">
                            <th style="text-align: left; padding: 10px;">Item</th>
                            <th style="text-align: center; padding: 10px;">Qty</th>
                            <th style="text-align: right; padding: 10px;">Price</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${productListHtml}
                    </tbody>
                </table>
                <div style="text-align: right; font-size: 18px; margin-top: 10px;">
                    <strong>Total Amount: <span style="color: #28a745;">${newTransaction.totalPrice.toFixed(2)}LE</span></strong>
                </div>
            </div>
        </div>
        `,
            });
            // Update stock after successful transaction creation
            for (const key in newTransaction.products) {
                const productId = key.split("_")[0]; // extract real ObjectId
                const quantity = newTransaction.products[key].quantity;
                const product = await this.productRepository.findById(productId);
                if (product) {
                    product.stock -= quantity;
                    await this.productRepository.update(productId, { stock: product.stock });
                }
            }
            // Prepare Telegram message
            const telegramProducts = await Promise.all(Object.entries(newTransaction.products).map(async ([key, info]) => {
                const productId = key.split("_")[0];
                const product = await this.productRepository.findById(productId);
                if (!product)
                    return null;
                const sizeLabel = info.size ? ` (${info.size})` : '';
                return `• ${product.name}${sizeLabel} × ${info.quantity}`;
            }));
            const productsText = telegramProducts.filter(Boolean).join("\n");
            await (0, telegram_1.sendTelegramMessage)(`
🛒 <b>New Order Received</b>

👤 <b>Name:</b> ${newTransaction.name}
📧 <b>Email:</b> ${newTransaction.email}
📞 <b>Phone:</b> ${newTransaction.phoneNumber}
🏙 <b>City:</b> ${newTransaction.city}
📍 <b>Address:</b> ${newTransaction.address}

📦 <b>Products:</b>
${productsText}

💳 <b>Payment:</b> ${newTransaction.paymentMethod.toUpperCase()}
💰 <b>Total:</b> ${newTransaction.totalPrice} LE
`);
            return res.status(201).json({
                success: true,
                message: "Transaction created successfully.",
            });
        }
        catch (error) {
            next(error);
        }
    };
}
exports.default = new TransactionService();
//# sourceMappingURL=transaction.service.js.map