import { Injectable, Module } from '@nestjs/common';
import { createCrudController } from '../../common/crud/crud.controller.factory';
import { CrudService } from '../../common/crud/crud.service';
import { PrismaModule } from '../../common/prisma/prisma.module';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
class StudentsService extends CrudService {
  constructor(prisma: PrismaService) {
    super(prisma, 'student');
  }
}

const StudentsController = createCrudController('students', StudentsService);

@Module({
  imports: [PrismaModule],
  controllers: [StudentsController],
  providers: [StudentsService],
})
export class StudentsModule {}
