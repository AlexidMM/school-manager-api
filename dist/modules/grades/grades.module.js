"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GradesModule = void 0;
const common_1 = require("@nestjs/common");
const crud_controller_factory_1 = require("../../common/crud/crud.controller.factory");
const crud_service_1 = require("../../common/crud/crud.service");
const prisma_module_1 = require("../../common/prisma/prisma.module");
const prisma_service_1 = require("../../common/prisma/prisma.service");
let GradesService = class GradesService extends crud_service_1.CrudService {
    constructor(prisma) {
        super(prisma, 'grade');
    }
};
GradesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], GradesService);
const GradesController = (0, crud_controller_factory_1.createCrudController)('grades', GradesService);
let GradesModule = class GradesModule {
};
exports.GradesModule = GradesModule;
exports.GradesModule = GradesModule = __decorate([
    (0, common_1.Module)({
        imports: [prisma_module_1.PrismaModule],
        controllers: [GradesController],
        providers: [GradesService],
    })
], GradesModule);
//# sourceMappingURL=grades.module.js.map