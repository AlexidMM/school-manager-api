import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export abstract class CrudService {
  protected constructor(
    protected readonly prisma: PrismaService,
    protected readonly delegateName: string,
  ) {}

  protected get delegate(): any {
    return (this.prisma as any)[this.delegateName];
  }

  findAll() {
    return this.delegate.findMany();
  }

  findOne(id: string) {
    return this.delegate.findUnique({ where: { id } });
  }

  create(data: Record<string, unknown>) {
    return this.delegate.create({ data });
  }

  update(id: string, data: Record<string, unknown>) {
    return this.delegate.update({ where: { id }, data });
  }
}
