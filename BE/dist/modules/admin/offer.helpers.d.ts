import { IOffer } from "../../utils/common/interfaces";
export declare class OfferHelper {
    static calculateDiscountedPrice(originalPrice: number, discountType: string, discountValue: number): number;
    static applyOfferToCategory(category: string, offer: IOffer): Promise<void>;
    static revertOfferFromCategory(category: string): Promise<void>;
    static calculatePriceWithActiveOffers(category: string, price: number): Promise<number>;
}
//# sourceMappingURL=offer.helpers.d.ts.map