import { Schema } from "mongoose";
import { IOffer } from "../../utils/common/interfaces";
declare const offerSchema: Schema<IOffer, import("mongoose").Model<IOffer, any, any, any, (import("mongoose").Document<unknown, any, IOffer, any, import("mongoose").DefaultSchemaOptions> & IOffer & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}) | (import("mongoose").Document<unknown, any, IOffer, any, import("mongoose").DefaultSchemaOptions> & IOffer & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}), any, IOffer>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, IOffer, import("mongoose").Document<unknown, {}, IOffer, {
    id: string;
}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<IOffer & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    title?: import("mongoose").SchemaDefinitionProperty<string, IOffer, import("mongoose").Document<unknown, {}, IOffer, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<IOffer & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
    category?: import("mongoose").SchemaDefinitionProperty<string, IOffer, import("mongoose").Document<unknown, {}, IOffer, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<IOffer & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
    discountType?: import("mongoose").SchemaDefinitionProperty<"fixed" | "percentage", IOffer, import("mongoose").Document<unknown, {}, IOffer, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<IOffer & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
    discountValue?: import("mongoose").SchemaDefinitionProperty<number, IOffer, import("mongoose").Document<unknown, {}, IOffer, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<IOffer & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
    startDate?: import("mongoose").SchemaDefinitionProperty<Date, IOffer, import("mongoose").Document<unknown, {}, IOffer, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<IOffer & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
    expiryDate?: import("mongoose").SchemaDefinitionProperty<Date, IOffer, import("mongoose").Document<unknown, {}, IOffer, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<IOffer & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
    isActive?: import("mongoose").SchemaDefinitionProperty<boolean, IOffer, import("mongoose").Document<unknown, {}, IOffer, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<IOffer & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
}, IOffer>;
export default offerSchema;
//# sourceMappingURL=offer.schema.d.ts.map