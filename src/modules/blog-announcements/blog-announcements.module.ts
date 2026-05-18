import { Injectable, Module } from '@nestjs/common';
import { createCrudController } from '../../common/crud/crud.controller.factory';
import { CrudService } from '../../common/crud/crud.service';
import { PrismaModule } from '../../common/prisma/prisma.module';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
class BlogAnnouncementsService extends CrudService {
  constructor(prisma: PrismaService) {
    super(prisma, 'blogAnnouncement');
  }
}

const BlogAnnouncementsController = createCrudController(
  'blog-announcements',
  BlogAnnouncementsService,
);

@Module({
  imports: [PrismaModule],
  controllers: [BlogAnnouncementsController],
  providers: [BlogAnnouncementsService],
})
export class BlogAnnouncementsModule {}
