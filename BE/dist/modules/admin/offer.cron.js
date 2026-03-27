"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.scheduleOfferExpiry = void 0;
const offer_repository_1 = require("../../models/offer/offer.repository");
const offer_helpers_1 = require("./offer.helpers");
const console_1 = require("console");
const scheduleOfferExpiry = () => {
    // Run every 60 seconds
    setInterval(async () => {
        try {
            const offerRepo = new offer_repository_1.OfferRepository();
            const now = new Date();
            // Find offers that have expired but are still marked as active
            const expiredOffers = await offerRepo.getAllOffers({
                isActive: true,
                expiryDate: { $lte: now }
            }, {}, {});
            for (const offer of expiredOffers) {
                (0, console_1.log)(`[CRON] Expiring offer: ${offer.title}`);
                await offerRepo.update(String(offer._id), { isActive: false });
                await offer_helpers_1.OfferHelper.revertOfferFromCategory(offer.category);
            }
        }
        catch (error) {
            (0, console_1.log)("[CRON] Error during offer expiry check:", error);
        }
    }, 60 * 1000);
};
exports.scheduleOfferExpiry = scheduleOfferExpiry;
//# sourceMappingURL=offer.cron.js.map