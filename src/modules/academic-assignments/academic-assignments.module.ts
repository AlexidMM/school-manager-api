import { Injectable, Module } from '@nestjs/common';
import { createCrudController } from '../../common/crud/crud.controller.factory';
import { CrudService } from '../../common/crud/crud.service';
import { PrismaModule } from '../../common/prisma/prisma.module';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
class AcademicAssignmentsService extends CrudService {
  constructor(prisma: PrismaService) {
    super(prisma, 'academicAssignment');
  }
}

const AcademicAssignmentsController = createCrudController(
  'academic-assignments',
  AcademicAssignmentsService,
);

@Module({
  imports: [PrismaModule],
  controllers: [AcademicAssignmentsController],
  providers: [AcademicAssignmentsService],
})
export class AcademicAssignmentsModule {}
