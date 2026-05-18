import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { AcademicAssignmentsModule } from './modules/academic-assignments/academic-assignments.module';
import { BlogAnnouncementGroupsModule } from './modules/blog-announcement-groups/blog-announcement-groups.module';
import { BlogAnnouncementsModule } from './modules/blog-announcements/blog-announcements.module';
import { BuildingsModule } from './modules/buildings/buildings.module';
import { ClassroomsModule } from './modules/classrooms/classrooms.module';
import { GradesModule } from './modules/grades/grades.module';
import { PdfSchedulesModule } from './modules/pdf-schedules/pdf-schedules.module';
import { SubjectsModule } from './modules/subjects/subjects.module';
import { StudentGroupsModule } from './modules/student-groups/student-groups.module';
import { StudentsModule } from './modules/students/students.module';
import { TeachersModule } from './modules/teachers/teachers.module';
import { TutorsModule } from './modules/tutors/tutors.module';
import { UsersModule } from './modules/users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    AuthModule,
    UsersModule,
    BuildingsModule,
    ClassroomsModule,
    StudentGroupsModule,
    TutorsModule,
    StudentsModule,
    SubjectsModule,
    TeachersModule,
    AcademicAssignmentsModule,
    GradesModule,
    PdfSchedulesModule,
    BlogAnnouncementsModule,
    BlogAnnouncementGroupsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
