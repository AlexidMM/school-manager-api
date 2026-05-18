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
exports.BlogAnnouncementGroupsModule = void 0;
const common_1 = require("@nestjs/common");
const composite_crud_controller_1 = require("../../common/crud/composite-crud.controller");
const prisma_module_1 = require("../../common/prisma/prisma.module");
const prisma_service_1 = require("../../common/prisma/prisma.service");
let BlogAnnouncementGroupsService = class BlogAnnouncementGroupsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    findAll() {
        return this.prisma.blogAnnouncementGroup.findMany();
    }
    findOne(announcementId, studentGroupId) {
        return this.prisma.blogAnnouncementGroup.findUnique({
            where: {
                announcementId_studentGroupId: {
                    announcementId,
                    studentGroupId,
                },
            },
        });
    }
    create(data) {
        return this.prisma.blogAnnouncementGroup.create({ data: data });
    }
    update(announcementId, studentGroupId, data) {
        return this.prisma.blogAnnouncementGroup.update({
            where: {
                announcementId_studentGroupId: {
                    announcementId,
                    studentGroupId,
                },
            },
            data: data,
        });
    }
};
BlogAnnouncementGroupsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BlogAnnouncementGroupsService);
const BlogAnnouncementGroupsController = (0, composite_crud_controller_1.createCompositeCrudController)('blog-announcement-groups', BlogAnnouncementGroupsService);
let BlogAnnouncementGroupsModule = class BlogAnnouncementGroupsModule {
};
exports.BlogAnnouncementGroupsModule = BlogAnnouncementGroupsModule;
exports.BlogAnnouncementGroupsModule = BlogAnnouncementGroupsModule = __decorate([
    (0, common_1.Module)({
        imports: [prisma_module_1.PrismaModule],
        controllers: [BlogAnnouncementGroupsController],
        providers: [BlogAnnouncementGroupsService],
    })
], BlogAnnouncementGroupsModule);
//# sourceMappingURL=blog-announcement-groups.module.js.map