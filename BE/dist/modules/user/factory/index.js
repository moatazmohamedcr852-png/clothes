"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthFactoryService = void 0;
const hashing_1 = require("../../../utils/hashing");
const entity_1 = require("../entity");
class AuthFactoryService {
    async register(registerDTO) {
        const user = new entity_1.User();
        user.name = registerDTO.name;
        user.email = registerDTO.email;
        user.phone = registerDTO.phone;
        user.password = await (0, hashing_1.hashing)(registerDTO.password);
        return user;
    }
}
exports.AuthFactoryService = AuthFactoryService;
//# sourceMappingURL=index.js.map