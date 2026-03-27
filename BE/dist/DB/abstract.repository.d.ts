import { Model, MongooseBaseQueryOptions, ProjectionType, QueryOptions, UpdateQuery } from "mongoose";
import type mongoose from "mongoose";
export declare abstract class AbstractRepository<T> {
    protected model: Model<T>;
    constructor(model: Model<T>);
    create(item: T): Promise<(mongoose.Document<unknown, {}, T, {}, mongoose.DefaultSchemaOptions> & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }) | (mongoose.Document<unknown, {}, T, {}, mongoose.DefaultSchemaOptions> & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | (mongoose.Document<unknown, {}, T, {}, mongoose.DefaultSchemaOptions> & {
        _id?: unknown;
    } & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }) | (mongoose.Document<unknown, {}, T, {}, mongoose.DefaultSchemaOptions> & {
        _id?: unknown;
    } & Required<{
        _id: unknown;
    }> & {
        __v: number;
    } & {
        id: string;
    })>;
    getOne(filter: Partial<T>, projection?: ProjectionType<T>, options?: QueryOptions): Promise<mongoose.IfAny<T, any, mongoose.Document<unknown, {}, T, {}, mongoose.DefaultSchemaOptions> & mongoose.Require_id<T> & {
        __v: number;
    } & mongoose.AddDefaultId<T, {}, mongoose.DefaultSchemaOptions>> | null>;
    exist(filter: Partial<T>, projection?: ProjectionType<T>, options?: QueryOptions): Promise<mongoose.IfAny<T, any, mongoose.Document<unknown, {}, T, {}, mongoose.DefaultSchemaOptions> & mongoose.Require_id<T> & {
        __v: number;
    } & mongoose.AddDefaultId<T, {}, mongoose.DefaultSchemaOptions>> | null>;
    updated(filter: Partial<T>, item: UpdateQuery<T>, options?: any): Promise<void>;
    delete(filter: Partial<T>, options?: MongooseBaseQueryOptions<T>): Promise<void>;
}
//# sourceMappingURL=abstract.repository.d.ts.map