import { Injectable, Module } from '@nestjs/common';
import { createCrudController } from '../../common/crud/crud.controller.factory';
import { CrudService } from '../../common/crud/crud.service';
import { PrismaModule } from '../../common/prisma/prisma.module';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
class UsersService extends CrudService {
  constructor(prisma: PrismaService) {
    super(prisma, 'user');
  }
}

const UsersController = createCrudController('users', UsersService);

@Module({
  imports: [PrismaModule],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
