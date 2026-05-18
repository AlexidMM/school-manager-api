import { Injectable, Module } from '@nestjs/common';
import { createCrudController } from '../../common/crud/crud.controller.factory';
import { CrudService } from '../../common/crud/crud.service';
import { PrismaModule } from '../../common/prisma/prisma.module';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
class GradesService extends CrudService {
  constructor(prisma: PrismaService) {
    super(prisma, 'grade');
  }
}

const GradesController = createCrudController('grades', GradesService);

@Module({
  imports: [PrismaModule],
  controllers: [GradesController],
  providers: [GradesService],
})
export class GradesModule {}
