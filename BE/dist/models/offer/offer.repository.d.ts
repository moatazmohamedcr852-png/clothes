import { ProjectionType, QueryOptions } from "mongoose";
import { AbstractRepository } from "../../DB/abstract.repository";
import { IOffer } from "../../utils/common/interfaces";
export declare class OfferRepository extends AbstractRepository<IOffer> {
    constructor();
    getAllOffers(filter: Partial<IOffer>, projection: ProjectionType<IOffer>, options: QueryOptions<IOffer>): Promise<(import("mongoose").Document<unknown, {}, IOffer, {}, import("mongoose").DefaultSchemaOptions> & IOffer & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findById(id: string): Promise<(import("mongoose").Document<unknown, {}, IOffer, {}, import("mongoose").DefaultSchemaOptions> & IOffer & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    deleteById(id: string): Promise<(import("mongoose").Document<unknown, {}, IOffer, {}, import("mongoose").DefaultSchemaOptions> & IOffer & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    update(id: string, updateData: any): Promise<(import("mongoose").Document<unknown, {}, IOffer, {}, import("mongoose").DefaultSchemaOptions> & IOffer & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
//# sourceMappingURL=offer.repository.d.ts.map