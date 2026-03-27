"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OfferHelper = void 0;
const product_repository_1 = require("../../models/product/product.repository");
const offer_repository_1 = require("../../models/offer/offer.repository");
class OfferHelper {
    static calculateDiscountedPrice(originalPrice, discountType, discountValue) {
        if (discountType === 'percentage') {
            const discountAmount = originalPrice * (discountValue / 100);
            return Math.max(0, originalPrice - discountAmount);
        }
        else if (discountType === 'fixed') {
            return Math.max(0, originalPrice - discountValue);
        }
        return originalPrice;
    }
    static async applyOfferToCategory(category, offer) {
        const productRepo = new product_repository_1.ProductRepository();
        const products = await productRepo.getAllProducts({ category }, {}, {});
        for (const product of products) {
            const originalPrice = product.originalPrice ?? product.price;
            const newPrice = this.calculateDiscountedPrice(originalPrice, offer.discountType, offer.discountValue);
            await productRepo.update(String(product._id), {
                originalPrice: originalPrice,
                price: newPrice
            });
        }
    }
    static async revertOfferFromCategory(category) {
        const offerRepo = new offer_repository_1.OfferRepository();
        // Check if there is another active offer for this category with future expiry
        const now = new Date();
        const activeOffers = await offerRepo.getAllOffers({
            category,
            isActive: true,
            expiryDate: { $gt: now }
        }, {}, { sort: { createdAt: -1 } });
        const productRepo = new product_repository_1.ProductRepository();
        const products = await productRepo.getAllProducts({ category }, {}, {});
        if (activeOffers.length > 0) {
            // Apply the latest valid active offer
            const latestOffer = activeOffers[0];
            for (const product of products) {
                const originalPrice = product.originalPrice ?? product.price;
                const newPrice = this.calculateDiscountedPrice(originalPrice, latestOffer.discountType, latestOffer.discountValue);
                await productRepo.update(String(product._id), {
                    originalPrice: originalPrice,
                    price: newPrice
                });
            }
        }
        else {
            // Revert all products in this category to their original price
            for (const product of products) {
                const originalPrice = product.originalPrice ?? product.price;
                await productRepo.update(String(product._id), {
                    price: originalPrice,
                    originalPrice: originalPrice
                });
            }
        }
    }
    static async calculatePriceWithActiveOffers(category, price) {
        const offerRepo = new offer_repository_1.OfferRepository();
        const now = new Date();
        const activeOffers = await offerRepo.getAllOffers({
            category,
            isActive: true,
            expiryDate: { $gt: now }
        }, {}, { sort: { createdAt: -1 } });
        if (activeOffers.length > 0) {
            const latestOffer = activeOffers[0];
            return this.calculateDiscountedPrice(price, latestOffer.discountType, latestOffer.discountValue);
        }
        return price;
    }
}
exports.OfferHelper = OfferHelper;
//# sourceMappingURL=offer.helpers.js.map