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
exports.ClassroomsModule = void 0;
const common_1 = require("@nestjs/common");
const crud_controller_factory_1 = require("../../common/crud/crud.controller.factory");
const crud_service_1 = require("../../common/crud/crud.service");
const prisma_module_1 = require("../../common/prisma/prisma.module");
const prisma_service_1 = require("../../common/prisma/prisma.service");
let ClassroomsService = class ClassroomsService extends crud_service_1.CrudService {
    constructor(prisma) {
        super(prisma, 'classroom');
    }
};
ClassroomsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ClassroomsService);
const ClassroomsController = (0, crud_controller_factory_1.createCrudController)('classrooms', ClassroomsService);
let ClassroomsModule = class ClassroomsModule {
};
exports.ClassroomsModule = ClassroomsModule;
exports.ClassroomsModule = ClassroomsModule = __decorate([
    (0, common_1.Module)({
        imports: [prisma_module_1.PrismaModule],
        controllers: [ClassroomsController],
        providers: [ClassroomsService],
    })
], ClassroomsModule);
//# sourceMappingURL=classrooms.module.js.map