import { Injectable, Module } from '@nestjs/common';
import { createCrudController } from '../../common/crud/crud.controller.factory';
import { CrudService } from '../../common/crud/crud.service';
import { PrismaModule } from '../../common/prisma/prisma.module';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
class TutorsService extends CrudService {
  constructor(prisma: PrismaService) {
    super(prisma, 'tutor');
  }
}

const TutorsController = createCrudController('tutors', TutorsService);

@Module({
  imports: [PrismaModule],
  controllers: [TutorsController],
  providers: [TutorsService],
})
export class TutorsModule {}
