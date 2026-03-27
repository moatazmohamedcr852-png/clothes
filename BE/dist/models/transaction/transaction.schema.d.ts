import { Schema, Types } from "mongoose";
import { ITransaction } from "../../utils/common/interfaces/transaction";
import { PAYMENT_METHID } from "../../utils/common/enum";
declare const transSchema: Schema<ITransaction, import("mongoose").Model<ITransaction, any, any, any, (import("mongoose").Document<unknown, any, ITransaction, any, import("mongoose").DefaultSchemaOptions> & ITransaction & {
    _id: Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}) | (import("mongoose").Document<unknown, any, ITransaction, any, import("mongoose").DefaultSchemaOptions> & ITransaction & {
    _id: Types.ObjectId;
} & {
    __v: number;
}), any, ITransaction>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, ITransaction, import("mongoose").Document<unknown, {}, ITransaction, {
    id: string;
}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<ITransaction & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    name?: import("mongoose").SchemaDefinitionProperty<string, ITransaction, import("mongoose").Document<unknown, {}, ITransaction, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<ITransaction & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
    email?: import("mongoose").SchemaDefinitionProperty<string, ITransaction, import("mongoose").Document<unknown, {}, ITransaction, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<ITransaction & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
    city?: import("mongoose").SchemaDefinitionProperty<string, ITransaction, import("mongoose").Document<unknown, {}, ITransaction, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<ITransaction & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
    address?: import("mongoose").SchemaDefinitionProperty<string, ITransaction, import("mongoose").Document<unknown, {}, ITransaction, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<ITransaction & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
    products?: import("mongoose").SchemaDefinitionProperty<Record<string, {
        quantity: number;
        size?: string;
    }>, ITransaction, import("mongoose").Document<unknown, {}, ITransaction, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<ITransaction & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
    totalPrice?: import("mongoose").SchemaDefinitionProperty<number, ITransaction, import("mongoose").Document<unknown, {}, ITransaction, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<ITransaction & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
    paymentMethod?: import("mongoose").SchemaDefinitionProperty<PAYMENT_METHID, ITransaction, import("mongoose").Document<unknown, {}, ITransaction, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<ITransaction & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
    status?: import("mongoose").SchemaDefinitionProperty<boolean, ITransaction, import("mongoose").Document<unknown, {}, ITransaction, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<ITransaction & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
    phoneNumber?: import("mongoose").SchemaDefinitionProperty<string, ITransaction, import("mongoose").Document<unknown, {}, ITransaction, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<ITransaction & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
}, ITransaction>;
export default transSchema;
//# sourceMappingURL=transaction.schema.d.ts.map