"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PAYMENT_METHID = exports.PRODUCT_TYPE = exports.PRODUCT_GENDER = exports.PRODUCT_CATEGORY = exports.SYS_ROLES = exports.USER_AGENT = void 0;
var USER_AGENT;
(function (USER_AGENT) {
    USER_AGENT["local"] = "local";
    USER_AGENT["google"] = "google";
})(USER_AGENT || (exports.USER_AGENT = USER_AGENT = {}));
var SYS_ROLES;
(function (SYS_ROLES) {
    SYS_ROLES["user"] = "user";
    SYS_ROLES["admin"] = "admin";
    SYS_ROLES["superAdmin"] = "superAdmin";
})(SYS_ROLES || (exports.SYS_ROLES = SYS_ROLES = {}));
var PRODUCT_CATEGORY;
(function (PRODUCT_CATEGORY) {
    PRODUCT_CATEGORY["tops"] = "tops";
    PRODUCT_CATEGORY["bottoms"] = "bottoms";
    PRODUCT_CATEGORY["outerwear"] = "outerwear";
    PRODUCT_CATEGORY["knitwear"] = "knitwear";
    PRODUCT_CATEGORY["accessories"] = "accessories";
    PRODUCT_CATEGORY["basics"] = "basics";
    PRODUCT_CATEGORY["shirts"] = "shirts";
    PRODUCT_CATEGORY["dresses"] = "dresses";
})(PRODUCT_CATEGORY || (exports.PRODUCT_CATEGORY = PRODUCT_CATEGORY = {}));
var PRODUCT_GENDER;
(function (PRODUCT_GENDER) {
    PRODUCT_GENDER["men"] = "men";
    PRODUCT_GENDER["women"] = "women";
    PRODUCT_GENDER["unisex"] = "unisex";
})(PRODUCT_GENDER || (exports.PRODUCT_GENDER = PRODUCT_GENDER = {}));
var PRODUCT_TYPE;
(function (PRODUCT_TYPE) {
    PRODUCT_TYPE["casual"] = "casual";
    PRODUCT_TYPE["formal"] = "formal";
    PRODUCT_TYPE["sport"] = "sport";
    PRODUCT_TYPE["streetwear"] = "streetwear";
    PRODUCT_TYPE["classic"] = "classic";
    PRODUCT_TYPE["modern"] = "modern";
    PRODUCT_TYPE["vintage"] = "vintage";
    PRODUCT_TYPE["bohemian"] = "bohemian";
})(PRODUCT_TYPE || (exports.PRODUCT_TYPE = PRODUCT_TYPE = {}));
var PAYMENT_METHID;
(function (PAYMENT_METHID) {
    PAYMENT_METHID["cash"] = "cash";
    PAYMENT_METHID["visa"] = "visa";
})(PAYMENT_METHID || (exports.PAYMENT_METHID = PAYMENT_METHID = {}));
//# sourceMappingURL=index.js.map