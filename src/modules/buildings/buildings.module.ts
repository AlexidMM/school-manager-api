import { Injectable, Module } from '@nestjs/common';
import { createCrudController } from '../../common/crud/crud.controller.factory';
import { CrudService } from '../../common/crud/crud.service';
import { PrismaModule } from '../../common/prisma/prisma.module';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
class BuildingsService extends CrudService {
  constructor(prisma: PrismaService) {
    super(prisma, 'building');
  }
}

const BuildingsController = createCrudController('buildings', BuildingsService);

@Module({
  imports: [PrismaModule],
  controllers: [BuildingsController],
  providers: [BuildingsService],
})
export class BuildingsModule {}
