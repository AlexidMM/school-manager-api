import { Injectable, Module } from '@nestjs/common';
import { createCrudController } from '../../common/crud/crud.controller.factory';
import { CrudService } from '../../common/crud/crud.service';
import { PrismaModule } from '../../common/prisma/prisma.module';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
class StudentGroupsService extends CrudService {
  constructor(prisma: PrismaService) {
    super(prisma, 'studentGroup');
  }
}

const StudentGroupsController = createCrudController('student-groups', StudentGroupsService);

@Module({
  imports: [PrismaModule],
  controllers: [StudentGroupsController],
  providers: [StudentGroupsService],
})
export class StudentGroupsModule {}
