"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdatePackDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_pack_dto_1 = require("./create-pack.dto");
class UpdatePackDto extends (0, mapped_types_1.PartialType)(create_pack_dto_1.CreatePackDto) {
}
exports.UpdatePackDto = UpdatePackDto;
//# sourceMappingURL=update-pack.dto.js.map