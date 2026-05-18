import { Injectable, Module } from '@nestjs/common';
import { createCompositeCrudController } from '../../common/crud/composite-crud.controller';
import { PrismaModule } from '../../common/prisma/prisma.module';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
class BlogAnnouncementGroupsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.blogAnnouncementGroup.findMany();
  }

  findOne(announcementId: string, studentGroupId: string) {
    return this.prisma.blogAnnouncementGroup.findUnique({
      where: {
        announcementId_studentGroupId: {
          announcementId,
          studentGroupId,
        },
      },
    });
  }

  create(data: Record<string, unknown>) {
    return this.prisma.blogAnnouncementGroup.create({ data: data as any });
  }

  update(announcementId: string, studentGroupId: string, data: Record<string, unknown>) {
    return this.prisma.blogAnnouncementGroup.update({
      where: {
        announcementId_studentGroupId: {
          announcementId,
          studentGroupId,
        },
      },
      data: data as any,
    });
  }
}

const BlogAnnouncementGroupsController = createCompositeCrudController(
  'blog-announcement-groups',
  BlogAnnouncementGroupsService,
);

@Module({
  imports: [PrismaModule],
  controllers: [BlogAnnouncementGroupsController],
  providers: [BlogAnnouncementGroupsService],
})
export class BlogAnnouncementGroupsModule {}
