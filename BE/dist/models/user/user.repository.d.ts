import { ProjectionType, QueryOptions } from "mongoose";
import { AbstractRepository } from "../../DB/abstract.repository";
import { IUser } from "../../utils/common/interfaces";
export declare class UserRepository extends AbstractRepository<IUser> {
    constructor();
    getAllUsers(filter: Partial<IUser>, projection: ProjectionType<IUser>, options: QueryOptions<IUser>): Promise<(import("mongoose").Document<unknown, {}, IUser, {}, import("mongoose").DefaultSchemaOptions> & IUser & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    })[]>;
}
//# sourceMappingURL=user.repository.d.ts.map