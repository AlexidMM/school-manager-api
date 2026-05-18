import { Injectable, Module } from '@nestjs/common';
import { createCrudController } from '../../common/crud/crud.controller.factory';
import { CrudService } from '../../common/crud/crud.service';
import { PrismaModule } from '../../common/prisma/prisma.module';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
class PdfSchedulesService extends CrudService {
  constructor(prisma: PrismaService) {
    super(prisma, 'pdfSchedule');
  }
}

const PdfSchedulesController = createCrudController('pdf-schedules', PdfSchedulesService);

@Module({
  imports: [PrismaModule],
  controllers: [PdfSchedulesController],
  providers: [PdfSchedulesService],
})
export class PdfSchedulesModule {}
