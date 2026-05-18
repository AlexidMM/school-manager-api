"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const auth_module_1 = require("./auth/auth.module");
const academic_assignments_module_1 = require("./modules/academic-assignments/academic-assignments.module");
const blog_announcement_groups_module_1 = require("./modules/blog-announcement-groups/blog-announcement-groups.module");
const blog_announcements_module_1 = require("./modules/blog-announcements/blog-announcements.module");
const buildings_module_1 = require("./modules/buildings/buildings.module");
const classrooms_module_1 = require("./modules/classrooms/classrooms.module");
const grades_module_1 = require("./modules/grades/grades.module");
const pdf_schedules_module_1 = require("./modules/pdf-schedules/pdf-schedules.module");
const subjects_module_1 = require("./modules/subjects/subjects.module");
const student_groups_module_1 = require("./modules/student-groups/student-groups.module");
const students_module_1 = require("./modules/students/students.module");
const teachers_module_1 = require("./modules/teachers/teachers.module");
const tutors_module_1 = require("./modules/tutors/tutors.module");
const users_module_1 = require("./modules/users/users.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            buildings_module_1.BuildingsModule,
            classrooms_module_1.ClassroomsModule,
            student_groups_module_1.StudentGroupsModule,
            tutors_module_1.TutorsModule,
            students_module_1.StudentsModule,
            subjects_module_1.SubjectsModule,
            teachers_module_1.TeachersModule,
            academic_assignments_module_1.AcademicAssignmentsModule,
            grades_module_1.GradesModule,
            pdf_schedules_module_1.PdfSchedulesModule,
            blog_announcements_module_1.BlogAnnouncementsModule,
            blog_announcement_groups_module_1.BlogAnnouncementGroupsModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map