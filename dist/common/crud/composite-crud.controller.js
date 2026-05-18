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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCompositeCrudController = createCompositeCrudController;
const common_1 = require("@nestjs/common");
function createCompositeCrudController(path, serviceToken) {
    let GeneratedCompositeCrudController = class GeneratedCompositeCrudController {
        service;
        constructor(service) {
            this.service = service;
        }
        findAll() {
            return this.service.findAll();
        }
        findOne(announcementId, studentGroupId) {
            return this.service.findOne(announcementId, studentGroupId);
        }
        create(body) {
            return this.service.create(body);
        }
        update(announcementId, studentGroupId, body) {
            return this.service.update(announcementId, studentGroupId, body);
        }
    };
    __decorate([
        (0, common_1.Get)(),
        __metadata("design:type", Function),
        __metadata("design:paramtypes", []),
        __metadata("design:returntype", void 0)
    ], GeneratedCompositeCrudController.prototype, "findAll", null);
    __decorate([
        (0, common_1.Get)(':announcementId/:studentGroupId'),
        __param(0, (0, common_1.Param)('announcementId')),
        __param(1, (0, common_1.Param)('studentGroupId')),
        __metadata("design:type", Function),
        __metadata("design:paramtypes", [String, String]),
        __metadata("design:returntype", void 0)
    ], GeneratedCompositeCrudController.prototype, "findOne", null);
    __decorate([
        (0, common_1.Post)(),
        __param(0, (0, common_1.Body)()),
        __metadata("design:type", Function),
        __metadata("design:paramtypes", [Object]),
        __metadata("design:returntype", void 0)
    ], GeneratedCompositeCrudController.prototype, "create", null);
    __decorate([
        (0, common_1.Patch)(':announcementId/:studentGroupId'),
        __param(0, (0, common_1.Param)('announcementId')),
        __param(1, (0, common_1.Param)('studentGroupId')),
        __param(2, (0, common_1.Body)()),
        __metadata("design:type", Function),
        __metadata("design:paramtypes", [String, String, Object]),
        __metadata("design:returntype", void 0)
    ], GeneratedCompositeCrudController.prototype, "update", null);
    GeneratedCompositeCrudController = __decorate([
        (0, common_1.Controller)(path),
        __param(0, (0, common_1.Inject)(serviceToken)),
        __metadata("design:paramtypes", [Object])
    ], GeneratedCompositeCrudController);
    return GeneratedCompositeCrudController;
}
//# sourceMappingURL=composite-crud.controller.js.map