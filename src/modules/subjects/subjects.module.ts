import { Injectable, Module } from '@nestjs/common';
import { createCrudController } from '../../common/crud/crud.controller.factory';
import { CrudService } from '../../common/crud/crud.service';
import { PrismaModule } from '../../common/prisma/prisma.module';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
class SubjectsService extends CrudService {
  constructor(prisma: PrismaService) {
    super(prisma, 'subject');
  }
}

const SubjectsController = createCrudController('subjects', SubjectsService);

@Module({
  imports: [PrismaModule],
  controllers: [SubjectsController],
  providers: [SubjectsService],
})
export class SubjectsModule {}
