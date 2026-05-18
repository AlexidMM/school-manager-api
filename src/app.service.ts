import { Injectable } from '@nestjs/common';
import { PrismaService } from './common/prisma/prisma.service';

@Injectable()
export class AppService {
  constructor(private readonly prisma: PrismaService) {}

  health() {
    return {
      status: 'ok',
      service: 'projectschool-api',
    };
  }

  async databaseHealth() {
    const result = await this.prisma.$queryRaw<Array<{ ok: number }>>`SELECT 1 AS ok`;

    return {
      status: 'ok',
      database: 'reachable',
      probe: result[0]?.ok ?? null,
    };
  }
}
