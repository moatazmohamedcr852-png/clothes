import { ProjectionType, QueryOptions, UpdateQuery } from "mongoose";
import { AbstractRepository } from "../../DB/abstract.repository";
import { IProduct } from "../../utils/common/interfaces";
export declare class ProductRepository extends AbstractRepository<IProduct> {
    constructor();
    getAllProducts(filter: Partial<IProduct>, projection: ProjectionType<IProduct>, options: QueryOptions<IProduct>): Promise<(import("mongoose").Document<unknown, {}, IProduct, {}, import("mongoose").DefaultSchemaOptions> & IProduct & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findById(id: string): Promise<(import("mongoose").Document<unknown, {}, IProduct, {}, import("mongoose").DefaultSchemaOptions> & IProduct & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    update(id: string, updateData: UpdateQuery<IProduct>, options?: QueryOptions<IProduct>): Promise<(import("mongoose").Document<unknown, {}, IProduct, {}, import("mongoose").DefaultSchemaOptions> & IProduct & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    deleteById(id: string): Promise<(import("mongoose").Document<unknown, {}, IProduct, {}, import("mongoose").DefaultSchemaOptions> & IProduct & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
//# sourceMappingURL=product.repository.d.ts.map